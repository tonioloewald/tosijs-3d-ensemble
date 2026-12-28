# tosijs-3d-ensemble

<!--{"pin":"top","order":1}-->

**The tosijs-3d ensemble format, and a graphical editor for authoring it.**

An _ensemble_ is a reusable, JSON-described arrangement with declared
capabilities and relationships. No code, no engine types: plain data a game
loads, a tool authors, and a generator can emit.

**It is not a combat format, and that is the whole win.** An ensemble can be a
floating fortress of shields and turrets — or tosijs-3d's own standard scene:
sun, shadow rig, sky, ground plane, fog. Load that stack as data and a scene
reads as _"the standard setup, plus the thing I am actually showing you"_,
instead of burying the two interesting lines in boilerplate.

```html
<tosi-b3d>
  <tosi-ensemble src="/ensembles/standard-scene.json"></tosi-ensemble>
  <tosi-b3d-box size="1.5" y="0.75" color="#2f9e8f"></tosi-b3d-box>
</tosi-b3d>
```

(In a bundled app the tag needs your code to use `ensemble`, not just import
the package: see "One package, tree-shakeable" below.)

Hit points, turrets and shields are an **opt-in preset**, because most things in
most scenes can never be shot — and terrain that quietly accumulates damage and
disappears at 100 000 is a worse outcome than terrain that was never a
combatant:

```js
// sun, sky, ground, terrain, water…
import { registerSceneFeatures, registeredFeatures } from "tosijs-3d-ensemble";
// …and the fortification vocabulary, only if you want it
import { registerCombatPreset } from "tosijs-3d-ensemble/presets/combat";

registerSceneFeatures();
registerCombatPreset();

/*
  Both calls are idempotent, and this page has already made them — which is
  why the list below shows the combat vocabulary too. A game that never
  imports the second line simply does not have `destroyable`, `turret` or
  `protector` in this list, and `validate` does not know what a shield is.
*/
preview.append(
  Object.assign(document.createElement("p"), {
    textContent: registeredFeatures()
      .map((f) => f.name)
      .join(", "),
  })
);
```

**Status:** the format, validation, the registry and the instantiator are
built and tested, nested ensembles included; the editor is in use on the doc
site, [ensemble.tosijs.net](https://ensemble.tosijs.net) (try it at
[/editor/](https://ensemble.tosijs.net/editor/)). Its browser behaviour is
tested in real Chromium at every release.

On the site (these pages are not in the npm package):

- **[Plan](https://ensemble.tosijs.net/PLAN/)**: what to build, in what order,
  and what "done" means.
- **[Spec](https://ensemble.tosijs.net/SPEC/)**: the specification, including
  the design questions it answers.
- **[Nested ensembles](https://ensemble.tosijs.net/nest/)**: a piece that is a
  whole ensemble.
- **[Upstream](https://ensemble.tosijs.net/UPSTREAM/)**: what this project asked
  of tosijs-3d, and what it got.
- In the repository: `CLAUDE.md` / `AGENTS.md`, agent guidance (read the
  ecosystem practices first).

## Install

```bash
npm i tosijs-3d-ensemble tosijs tosijs-3d \
  @babylonjs/core @babylonjs/gui @babylonjs/loaders @babylonjs/materials
```

`tosijs` and `tosijs-3d` are peers. Babylon's four packages are tosijs-3d's
**optional** peers since its 0.12.5, so nothing installs them for you, and
`<tosi-b3d>` imports all four: leave one out and the bundler fails to resolve
it. See `MIGRATING.md` when upgrading.

## One package, tree-shakeable

The format, the instantiator and the editor ship as **one package**. A game
imports the first two; the editor is never reached and tree-shakes away.

```js
// a game
import { buildEnsemble, validate, placeMesh } from "tosijs-3d-ensemble";

// an author
import { ensembleEditor } from "tosijs-3d-ensemble";

// All four are real exports, which is not something this block could always
// claim: it named `registerBuiltInFeatures` — a function this package has
// never had — for as long as the example was unrunnable, and nothing noticed
// because nothing ran it.
preview.append(
  Object.assign(document.createElement("p"), {
    textContent: [
      ["buildEnsemble", buildEnsemble],
      ["validate", validate],
      ["placeMesh", placeMesh],
      ["ensembleEditor", ensembleEditor],
    ]
      .map(([name, value]) => `${name}: ${typeof value}`)
      .join(" · "),
  })
);
```

One package, because that is what makes the editor and the game call the _same_
instantiator — "what you author is what you get" holds by construction rather
than by discipline. A shipped game still carries no editor, but that is
guaranteed by **a test that bundles the game's imports and fails if any editor
module survives** (`src/tree-shaking.test.ts`), not by npm packaging. A stray
import from the format layer into the editor is exactly how this rots, and
nothing else would notice.

**What that costs: importing the package registers nothing by itself.** The
package is marked side-effect free (`"sideEffects": false`), which is what lets
a bundler drop the editor from a game, and a bundler drops the
`<tosi-ensemble>` and `<tosi-ensemble-editor>` registrations the same way
unless your code uses them. So a page that writes either tag in its HTML must
**use the creator in its code**: call it (`ensemble({ src })`) or export it.
A bare `import "tosijs-3d-ensemble"`, an import you never use, or one you only
mention (`void ensemble`) leaves a production build with an empty element and
no error. The same test file checks both halves.

The editor's UI is built on **tosijs-3d's SVG UI**, not DOM widgets, so it runs
in a headset as well as a browser: editing a 3D arrangement is a spatial task.
See `SPEC.md` open question 5 for the argument and its costs.

## Running it

```bash
bun install
bun start        # doc site + the editor at /editor/, on :8032
bun test
bun run build
```

## Prior art

A working prototype lives in `../manta-recon`, where this grew inside a game
before being extracted. `PLAN.md` §"Prior art" lists what to lift.

## Licence

Code is [Apache-2.0](LICENSE). Documentation, images, icons, models and other
content, including the code samples in the docs, are [CC0 1.0](LICENSE-CONTENT):
public domain, no attribution needed. The exception is the logo: it is
[CC BY 4.0](LICENSE-LOGOS), so use it freely, but credit it. Third-party
material, such as the model kits the demo scenes load, keeps its own licence.
What you make with it is yours.
