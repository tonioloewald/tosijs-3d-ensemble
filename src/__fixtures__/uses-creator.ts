/*
  A page that USES the element creator, as README "One package,
  tree-shakeable" says to. Used by `tree-shaking.test.ts`: using `ensemble`
  keeps the module that registers `<tosi-ensemble>` (board #5996).
*/
import { ensemble } from "../index.js";

document.body.append(ensemble({ src: "/ensembles/standard-scene.json" }));
