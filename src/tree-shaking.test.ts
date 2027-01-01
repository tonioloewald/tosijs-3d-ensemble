import { describe, expect, it } from "bun:test";

/*
  THE SPLIT IS ASSERTED HERE, NOT BY PACKAGING.

  A game imports the format and the instantiator and must not carry the editor:
  no SVG UI chrome, no property panel. There is ONE package precisely so the
  editor and the runtime share an implementation — which means the only thing
  keeping a game's bundle honest is that this test fails when a stray import
  ties the two together.

  It bundles through `src/index.ts`, the real entry point, because that is what
  a consumer imports. Testing a hand-written entry that skips the barrel would
  prove nothing about what a consumer actually gets — the barrel is where an
  editor import would leak in.

  Engine and framework are external on purpose: what is under test is whether
  OUR editor modules survive, not how big Babylon is.
*/
const bundle = async (entry: string) => {
  const result = await Bun.build({
    entrypoints: [entry],
    external: ["tosijs", "tosijs-3d", "tosijs-schema", "@babylonjs/*"],
    minify: true,
    target: "browser",
  });
  expect(result.success).toBe(true);
  return result.outputs[0]!.text();
};

/** Markers unique to the editor. Any survivor means a game ships the tool. */
const EDITOR_MARKERS = [
  // A storage key only the editor has. (Was `ensemble-editor-chrome`, the
  // overlay panels' class, until the chrome moved onto system panels.)
  "tosi-ensemble-editor:ao-method",
  "tosi-ensemble-editor",
  "panel3d",
];

/**
 * Markers unique to the combat preset.
 *
 * The format is not a combat format, so a scene that never asks for hit points
 * must not carry them — no `b3d-destroyable` binding, no `shield` role, no
 * unreachable-shield rule. This is the same discipline as the editor split, one
 * layer down.
 */
const COMBAT_MARKERS = ["unreachable-shield", "b3dTurret", "launchpad"];

describe("tree-shaking", () => {
  it("a game importing the format does not get the editor", async () => {
    const code = await bundle("./src/__fixtures__/game-import.ts");
    for (const marker of EDITOR_MARKERS) expect(code).not.toContain(marker);
  });

  it("a scene-only import does not get the combat preset", async () => {
    const code = await bundle("./src/__fixtures__/game-import.ts");
    for (const marker of COMBAT_MARKERS) expect(code).not.toContain(marker);
  });

  it("the combat preset DOES carry its vocabulary (the check can fail)", async () => {
    const code = await bundle("./src/presets/combat.ts");
    expect(code).toContain("unreachable-shield");
  });

  it("the editor entry DOES include the chrome (the check can fail)", async () => {
    // Guards the test above: if the markers stopped appearing for an unrelated
    // reason (renamed, minified away), the first test would pass vacuously.
    const code = await bundle("./src/editor/ensemble-editor.ts");
    expect(code).toContain("tosi-ensemble-editor");
  });

  /*
    WHAT THE SPLIT COSTS, PINNED (board #5996).

    `"sideEffects": false` in package.json is what lets the bundler drop the
    editor above: without it a game's bundle carries the whole editor
    (measured 2026-12-28, the first test fails). It drops the element
    registrations the same way, so a page that only imports the package, or
    only mentions a creator (`void ensemble` is dropped too), gets an empty
    `<tosi-ensemble>` with no error. README "One package, tree-shakeable"
    tells a page to USE the creator; these two cases are that claim checked.
    `elementCreator` is the registration call, and survives minifying as a
    property name.

    If the first one starts failing, a bare import registers now: say so in
    the README rather than deleting the test.
  */
  it("a bare import registers no element (the README says why)", async () => {
    const code = await bundle("./src/__fixtures__/bare-import.ts");
    expect(code).not.toContain("elementCreator");
  });

  it("a page that uses the creator keeps its element's registration", async () => {
    const code = await bundle("./src/__fixtures__/uses-creator.ts");
    expect(code).toContain("elementCreator");
    // …and still no editor: using the runtime element does not pull it in.
    for (const marker of EDITOR_MARKERS) expect(code).not.toContain(marker);
  });

  it("the format layer alone pulls in no engine binding", async () => {
    const code = await bundle("./src/format/validate.ts");
    expect(code).not.toContain("b3dDestroyable");
    expect(code).not.toContain("b3dTerrain");
  });

  /*
    THE KERNEL IS ENGINE-FREE AND DOM-FREE, AND THAT IS NOW A TEST.

    Asked directly by tosijs-3d#9: if a UI format were to share this format
    kernel, would an adopter need Babylon to validate a menu? The answer has
    been "no, in practice" — `build.js` imports under plain Node, which is why
    `placePiece` deliberately does not default to `placeMesh`. But "in practice"
    is a property nothing was checking, and the layering question above wants
    to build on it.

    The test above cannot answer it: `bundle` marks the engine EXTERNAL, so a
    format module importing tosijs-3d would leave an untouched `import` and
    still pass its marker checks. Here the import SPECIFIER is what is asserted,
    which is exactly what external leaves behind.

    Measured when written: 13.7 KB, six modules, and it validates a document
    under plain Node 22 with no globals beyond the language.
  */
  const ENGINE_IMPORTS = ["tosijs-3d", "@babylonjs"];
  const DOM_GLOBALS = ["customElements", "HTMLElement", "document."];

  it("the format kernel imports no engine and touches no DOM", async () => {
    const code = await bundle("./src/format/validate.ts");
    for (const spec of ENGINE_IMPORTS) expect(code).not.toContain(spec);
    for (const g of DOM_GLOBALS) expect(code).not.toContain(g);
  });

  /*
    A SIZE CEILING, because nothing was watching the number at all.

    `bun run build` prints the DOC SITE's sizes — never the library entry a
    consumer ships, and never a delta. The thing that would actually hurt an
    adopter is a step change: the editor leaking into a game's bundle takes it
    from 8 kB to 74 kB, and the marker assertions above catch exactly that one
    cause. This catches the others — a heavy dependency pulled in by a feature,
    a preset that stops being opt-in — without anybody having to think of them
    in advance.

    GZIPPED, because that is what crosses the wire, and it is far less noisy
    than raw bytes under a minifier's whims.

    The ceiling MOVES ON PURPOSE, both ways (owner, 2026-10-26: "happy to
    raise limits but not by accident"; practices/releasing.md "Limits move
    on purpose"). Over it: find out why, then cut or raise, and a raise
    says why here, in the commit and in the CHANGELOG. Never squeeze to fit:
    91ec3669 shortened two warnings until the bundle fitted, which kept this
    green and dodged the decision. And it RATCHETS: a ceiling far above the
    measurement enforces nothing, so the test also fails when the headroom
    passes 8%, asking for the ceiling to come down.

    It PRINTS the number, because a smoke alarm that is silent until it goes
    off let 0.4.0 grow the game entry 8.2 → 9.3 kB gz (+13%) and the format
    kernel 2.2 → 2.8 kB with nothing reporting it; the 0.4.0 review found it by
    hand. The growth is justified (the url policy, `fetchedKeys`, the cloud
    deck, moons, the wider sky and terrain picks) and recorded in the
    changelog. Measured history: 8.5 kB when written (0.3.0 era), 9.28 kB at 0.4.0,
    11.25 kB at 0.7.0, 12.55 kB with effects, landforms and recipe url checks,
    14.55 kB with nested ensembles (flattening, transform maths, the loader:
    all of it is what a game that loads a level of rigs runs). Ceiling raised
    14 → 16 kB for that, 2026-10-20. 15.68 kB after 0.9.0 (#3495: the
    registration warning for a schema that accepts no keys, the remedy in
    the unknown-feature-key warning, a single url rebase); ceiling raised
    16 → 16.8 kB for that, 2026-10-26. 16.20 KiB (16 589 bytes) at
    0.10.0: the url walker failing closed, `provides`, more registration
    warnings and the newer scene fields. 211 bytes (1.3%) under the
    ceiling, which is stated in DECIMAL bytes while this prints KiB.
    Byte-identical at 0.11.0 (16 589 bytes): that release was the editor's.
    ⚠️ So the next runtime feature over ~200 bytes gz (tosijs-pinball's
    first, say) needs the ceiling raised on purpose, as above, not a squeeze.
    From 0.8.1 on, each release's sizes and delta are `bin/sizes.ts`'s, printed
    by the build against `dist-sizes.json`; this stays the alarm.
  */
  it("a game's bundle stays about the size a game's bundle should be", async () => {
    const code = await bundle("./src/__fixtures__/game-import.ts");
    const gzipped = Bun.gzipSync(Buffer.from(code)).byteLength;
    /*
      ⚠️ The fixture CONSUMES its imports, and that is load-bearing for this
      assertion. It used to be a bare re-export, which Bun shook down to a
      101-byte stub — so a ceiling here would have been asserting against 101
      bytes while the real entry grew without limit.
    */
    console.log(`game entry: ${(gzipped / 1024).toFixed(2)} kB gz`);
    expect(gzipped).toBeGreaterThan(4_000);
    const ceiling = 16_800;
    expect(
      gzipped,
      "over the ceiling: cut, or raise it ON PURPOSE (see above)"
    ).toBeLessThan(ceiling);
    // The ratchet: slack this large enforces nothing.
    expect(
      gzipped,
      `${ceiling - gzipped} bytes under the ceiling: lower it to about ${
        Math.ceil((gzipped * 1.04) / 100) * 100
      }`
    ).toBeGreaterThan(ceiling * 0.92);
  });

  it("a runtime placer DOES import the engine (the check can fail)", async () => {
    // Without this, the assertion above would pass just as happily if the
    // specifier had been renamed or the bundle had come out empty.
    const code = await bundle("./src/runtime/place-mesh.ts");
    expect(code).toContain("tosijs-3d");
  });
});
