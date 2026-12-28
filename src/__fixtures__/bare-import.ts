/*
  A page that imports the package and USES NOTHING: `import "tosijs-3d-ensemble"`
  followed by `<tosi-ensemble>` in its HTML. Used by `tree-shaking.test.ts`.

  `"sideEffects": false` lets a bundler drop every module nothing uses, which
  is what keeps the editor out of a game, and it drops the element
  registrations here with it: this bundles to nothing at all (board #5996).
  README "One package, tree-shakeable" tells a page to use the creator.
*/
import "../index.js";
