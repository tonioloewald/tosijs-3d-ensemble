import { afterEach, describe, expect, it, spyOn } from "bun:test";
import {
  declaredConfig,
  registerFeature,
  unregisterFeature,
} from "./registry.js";
import { validate } from "./validate.js";
import { deepFetchedProblems } from "./url-policy.js";
import type { Ensemble } from "./types.js";

/*
  THE URL WALKER FAILS CLOSED (0.10.0 review M6).

  Structured data a feature accepts (`x-data`) is walked against its own
  schema to find the urls inside it. Where the walker could not follow the
  schema it stopped and passed the value through unchecked: a recursive
  `$defs` tree nested 32 levels or more, a draft-07 `#/definitions/` ref, a
  dangling ref, a ref chain past 16. So `javascript:` and plain-http urls
  reached a consumer's element with no `validate` problem, 0.8.0 to 0.9.0.
  No built-in feature has such a schema; a consumer's could.
*/

const EVIL = "javascript:alert(1)";

/** A tree whose nodes carry a fetched `url` and `children`, `depth` deep. */
function tree(depth: number, url = EVIL): Record<string, unknown> {
  let node: Record<string, unknown> = { url };
  for (let i = 0; i < depth; i++) node = { children: [node] };
  return node;
}

const NODE = {
  type: "object",
  properties: {
    url: { type: "string", format: "uri-reference" },
    children: { type: "array", items: { $ref: "#/$defs/node" } },
  },
};

function register(schema: Record<string, unknown>) {
  registerFeature({
    name: "scenery",
    schema: { type: "object", "x-accepts": ["tree"], ...schema },
  });
}

const reg = () => ({
  schema: {
    type: "object",
    "x-accepts": ["tree"],
    ...current,
  },
});
let current: Record<string, unknown> = {};

afterEach(() => {
  unregisterFeature("scenery");
});

function refusedEverywhere(schema: Record<string, unknown>, value: unknown) {
  current = schema;
  register(schema);
  // declaredConfig refuses the data whole...
  expect(declaredConfig(reg(), { tree: value }).tree).toBeNull();
  // ...and validate says so.
  const doc = {
    name: "t",
    version: 1,
    pieces: [
      { id: "a", at: [0, 0, 0], features: { scenery: { tree: value } } },
    ],
  } as unknown as Ensemble;
  expect(validate(doc).some((p) => p.code === "unsupported-feature-url")).toBe(
    true
  );
}

describe("data the walker cannot follow is refused, not passed (M6)", () => {
  it("a control: a shallow recursive tree is checked, a good url passes", () => {
    const schema = {
      $defs: { node: NODE },
      "x-data": { tree: { $ref: "#/$defs/node" } },
    };
    expect(
      deepFetchedProblems({ $ref: "#/$defs/node" }, tree(3, "/ok.png"), schema)
    ).toEqual([]);
    refusedEverywhere(schema, tree(1));
  });

  it("a tree nested 40 levels deep", () => {
    refusedEverywhere(
      { $defs: { node: NODE }, "x-data": { tree: { $ref: "#/$defs/node" } } },
      tree(40)
    );
  });

  it("a draft-07 #/definitions ref is followed, and its bad url found", () => {
    const def = {
      ...NODE,
      properties: {
        ...NODE.properties,
        children: { type: "array", items: { $ref: "#/definitions/node" } },
      },
    };
    refusedEverywhere(
      {
        definitions: { node: def },
        "x-data": { tree: { $ref: "#/definitions/node" } },
      },
      tree(2)
    );
  });

  it("a dangling ref", () => {
    const warn = spyOn(console, "warn").mockImplementation(() => {});
    refusedEverywhere(
      { $defs: {}, "x-data": { tree: { $ref: "#/$defs/nope" } } },
      tree(0)
    );
    // Said at registration, not first discovered by a document.
    expect(
      warn.mock.calls.some((c) => String(c[0]).includes("#/$defs/nope"))
    ).toBe(true);
    warn.mockRestore();
  });

  it("a ref chain longer than the walker follows", () => {
    const $defs: Record<string, unknown> = { n0: NODE };
    for (let i = 1; i <= 20; i++)
      $defs[`n${i}`] = { $ref: `#/$defs/n${i - 1}` };
    refusedEverywhere(
      { $defs, "x-data": { tree: { $ref: "#/$defs/n20" } } },
      tree(0)
    );
  });
});
