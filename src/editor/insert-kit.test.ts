import { beforeAll, describe, expect, it } from "bun:test";
import { ensembleEditor } from "./ensemble-editor.js";
import { registerEditorTools } from "./tools/built-in.js";
import { getTool, type CatalogEntry } from "./tools/tool-registry.js";
import type { Ensemble, Vec3 } from "../format/types.js";

/*
  BROWSING ANOTHER KIT DOES NOT CHANGE THE ARMED MESH'S KIT (board #4662).

  The insert tool's `library` option did two jobs: the kit the library
  palette was SHOWING (its picker wrote it) and the kit of the ARMED mesh
  (the list wrote mesh and library together). Arming kit A's barrel and
  then browsing kit B left the barrel armed under kit B, so the next click
  wrote `{ mesh: "barrel", library: "kit-b" }`, which resolves in kit B to
  another model or to nothing. The picker writes `browse` now.

  The palette's three actions are the editor's own methods, called here
  directly as `load-undo.test.ts` calls `_watchDocument`; placing goes
  through the insert tool with the options the editor holds, as a click
  does.
*/

type Ed = HTMLElement & {
  ensemble: Ensemble;
  setTool(name: string): void;
  _browseKit(kit: string): void;
  _armMesh(entry: CatalogEntry): void;
  _armUtility(name: string): void;
  _insertFromRing(
    drop: Vec3,
    what: { mesh?: string; library?: string; feature?: string },
    family?: string
  ): string | null;
  _toolSettings: Map<string, Record<string, unknown>>;
  _toolOptions: Record<string, unknown>;
};

const twoKits = (): Ensemble => ({
  name: "two kits",
  libraries: [
    { name: "kit-a", url: "/a.glb" },
    { name: "kit-b", url: "/b.glb" },
  ],
  pieces: [],
});

const barrelA: CatalogEntry = {
  library: "kit-a",
  mesh: "barrel",
  category: "barrel",
};

/** A click on the ground with these insert options, as the tool sees it. */
function click(options: Record<string, unknown>): Ensemble {
  const doc = twoKits();
  const ray = { origin: [0, 5, 0] as Vec3, direction: [0, -1, 0] as Vec3 };
  const gesture = { primary: { ray: () => ray } } as never;
  const ctx = {
    ensemble: doc,
    select: () => {},
    edit: (_d: string, mutate: (e: Ensemble) => void) => mutate(doc),
    options: { gridSnap: 0, ...options },
    pickPoint: () => [3, 0, 0] as Vec3,
  } as never;
  const tool = getTool("insert")!;
  tool.onGesture!.start!(gesture, ctx);
  tool.onGesture!.end!(gesture, ctx);
  return doc;
}

beforeAll(() => registerEditorTools());

/*
  An editor with no Babylon scene: a bare element stands in for its
  `<tosi-b3d>`, as in `bar-menus.test.ts`, so the handle and selection syncs
  that follow an option change find no scene and do nothing.
*/
function make(): Ed {
  const ed = ensembleEditor() as unknown as Ed;
  (ed as unknown as { _scene: unknown })._scene = document.createElement("div");
  ed.ensemble = twoKits();
  return ed;
}

describe("the palette's kit picker and the armed mesh", () => {
  it("a mesh armed in kit A is placed from kit A after browsing kit B", () => {
    const ed = make();
    ed._armMesh(barrelA);
    ed._browseKit("kit-b");
    expect(ed._toolOptions.browse).toBe("kit-b");
    const placed = click(ed._toolOptions).pieces;
    expect(placed).toEqual([
      { id: "barrel", mesh: "barrel", library: "kit-a", at: [3, 0, 0] },
    ]);
  });

  it("arming a mesh in the kit on show still places from that kit", () => {
    // The control: browse to B, arm B's barrel, and B is what is written.
    const ed = make();
    ed._armMesh(barrelA);
    ed._browseKit("kit-b");
    ed._armMesh({ ...barrelA, library: "kit-b" });
    expect(click(ed._toolOptions).pieces[0]!.library).toBe("kit-b");
  });

  it("browsing another kit forgets the family, which was the old kit's", () => {
    const ed = make();
    ed.setTool("insert");
    ed._toolOptions = { ...ed._toolOptions, family: "barrel" };
    ed._browseKit("kit-b");
    expect(ed._toolOptions.family).toBeUndefined();
  });

  it("arming a utility clears the armed mesh", () => {
    const ed = make();
    ed._armMesh(barrelA);
    ed._armUtility("sun");
    expect(ed._toolOptions.mesh).toBeUndefined();
    expect(click(ed._toolOptions).pieces[0]!.features).toEqual({ sun: {} });
  });
});

describe("the scene ring arms what it placed", () => {
  it("a mesh: its kit is armed, and the palette shows that kit", () => {
    const ed = make();
    ed._browseKit("kit-a");
    ed._insertFromRing([0, 0, 0], { mesh: "tower", library: "kit-b" }, "tower");
    const armed = ed._toolSettings.get("insert")!;
    expect(armed.library).toBe("kit-b");
    expect(armed.browse).toBe("kit-b");
    expect(ed.ensemble.pieces[0]).toMatchObject({
      mesh: "tower",
      library: "kit-b",
    });
  });

  it("a feature: the palette shows the utilities", () => {
    const ed = make();
    ed._insertFromRing([0, 0, 0], { feature: "sun" });
    const armed = ed._toolSettings.get("insert")!;
    expect(armed.feature).toBe("sun");
    expect(armed.mesh).toBeUndefined();
    expect(armed.browse).toBe("utilities");
  });
});
