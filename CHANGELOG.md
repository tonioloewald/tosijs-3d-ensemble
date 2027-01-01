# Changelog

All notable changes to this project are documented here, in
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) format.

## [0.11.0] — 2027-01-01

The editor moves onto tosijs-3d's system bar and rings, in a browser and a
headset, on tosijs-3d 0.15. What a game imports is byte-identical.

Size, gzipped, against 0.10.0: a game's entry 16.20 kB (+0.00: the same
16 589 bytes), the format kernel 4.55 kB (+0.00), everything with the editor
47.05 kB (+3.85, +8.9%: the rings, the bar's menus, the headset's pointer,
stopping one piece's clips), `dist/**/*.js` unminified 247.52 kB (+12.87).

### ⚠️ Breaking

- **Peer `tosijs-3d` is `^0.15.0`** (board [#4411](https://virta.tosijs.net/?4411),
  [#6226](https://virta.tosijs.net/?6226)). See MIGRATING.md "Upgrading
  from 0.10 to 0.11". 0.15.0 breaks nothing and fixes the flat system bar's
  aim, a popup's size after its panel changes height, and a checklist
  answer that failed to send.
- **The Tools panel is gone: the tools are on the system bar.** Select,
  Insert and Pan are bar buttons, the current one lit, flat and in a
  headset, and slices of the system ring (both grips), ticked while
  current (the owner's ask; tosijs-3d 0.14.0's `barTools`, board [#4673](https://virta.tosijs.net/?4673)).
  Undo and Redo are bar buttons beside them. Duplicate and Delete stay on
  a piece's ring and its row in the piece list. A bar button cannot be
  greyed yet, so Undo with nothing to undo does nothing (tosijs-3d board
  [#4970](https://virta.tosijs.net/?4970)). The tool options panel is "Select options" (and so on), not
  "Select", so no two bar buttons share a name.

### Added

- **Panels open where you left them**, across reloads, on a screen and in
  a headset: tosijs-3d 0.14.0 keeps a moved system panel's spot under its
  id (board [#4672](https://virta.tosijs.net/?4672)), and each editor panel has one now. Holding a panel's
  bar button brings it home; holding the Time or Ensemble menu's button
  brings its panel home and opens it (board [#4689](https://virta.tosijs.net/?4689)).
- **In a headset the panels are laid out as they are on a screen**: the
  left and right columns ahead of you, under the bar, instead of one
  overlapping pile on the left drawn in a different order in each eye
  (tosijs-3d 0.14.0; board [#4671](https://virta.tosijs.net/?4671), [#4712](https://virta.tosijs.net/?4712), [#4713](https://virta.tosijs.net/?4713)). A panel can cover what
  is behind it there, and a press through it is the panel's.
- **A press and hold on a piece opens its ring** (tosijs-3d's `meshMenu`;
  board [#4411](https://virta.tosijs.net/?4411)): Disable or Enable, Duplicate and Delete, the actions its row
  in the piece list has, on a ring drawn where the press landed. Delete is
  set apart and gated. By mouse, touch or a headset's trigger; a quick press
  still selects, a press that moves first still turns the view, and a press
  on a handle stays the handle's however long it is held. The piece held is
  selected as the ring opens.
- **A press and hold on the scene opens the Time panel as a ring**: on the
  ground, the water or the sky, with the select tool. Pause or Animate,
  Speed, Pause at (a point through every clip) and Sim speed, each a slice
  or a sub-ring of presets with the one in force marked. The selection
  survives it; a quick press there still clears it. In a headset the sky
  opens it as well as the ground (tosijs-3d 0.14.0, board [#4637](https://virta.tosijs.net/?4637)).
- **The Time and Ensemble buttons on the system bar are menus**, as the
  character builder's Animation button is (the owner's ask): each starts
  with its panel's toggle, then the commands the panel is reached for.
  Time: Pause or Animate, Speed, Pause at, Sim speed, Animate all (the
  scene ring's choices). Ensemble: New, Open file…, Download, with a store
  Open, Save and History, and the AO preview. In a headset, squeezing both
  grips opens the system bar as a ring and each menu is a sub-ring, so the
  commands are reached without finding a panel. The other panels' buttons
  still show and hide them.
- **Insert from the scene ring**: a press and hold on the ground, a flick
  to Insert, then a kit, a family and a mesh (or a utility: a lamp, a
  terrain), and the piece stands where the press landed, selected, without
  switching to the insert tool or opening the palette. The levels are the
  palette's, a family of one is its mesh, and a level past seven pages
  through More. The first slice is the mesh the insert tool has armed, so
  another of the same is one slice; picking from the ring arms the insert
  tool too. Greyed on the sky. The insert tool and the ring place through
  one function (`insertAt`), so a piece is written the same either way.
- **One piece's animations can be stopped while the rest play**: its ring
  has Stop animating (and Animate to set it going), for a piece with clips
  the editor plays. Its clips stand at their first frame, the pose a game
  shows a library rig it never starts; a nested ensemble's ring stops the
  clips of the pieces inside it. A view setting like the rest of
  Time: the document is untouched, and a new document starts with every
  piece on. The Time panel counts the pieces stopped and has Animate all, as
  the scene ring does. From script: `animatePiece(id, on?)`,
  `animateAllPieces()`, `editor.time.stopped`.
- **A tool can be told its gesture was taken from it** (`onGesture.cancel`,
  `PointerHub.cancelGesture`). The editor cancels a gesture once tosijs-3d
  says the UI took the press (`ringTookPress` flat, `uiHolds(hand)` in a
  headset): the tool puts back what it moved and commits nothing.

### Changed

- **The system bar is centred at the top of the scene**, and the Time and
  Ensemble menus drop from their own buttons, where they opened at one end
  of the bar (tosijs-3d 0.14.2). The panels keep their columns at the
  sides, under the bar. In a headset the bar sits at the top of your view,
  and a panel folds to a tab only once more than half of it is out of view
  (0.14.1); both are yours to set in the settings panel's Headset view.
- **A ring keeps its slots** (tosijs-3d's guidelines: a ring is learned by
  the hand). The piece ring is Disable, Duplicate, Stop animating, Delete
  on every piece, Stop animating greyed on one with no clips (the piece
  list's row menu still leaves it out); the scene ring always ends with
  Animate all, greyed while no piece is stopped; Insert's first slot is the
  armed mesh's, greyed until one is placed. Before, these came and went, and
  the piece ring's Duplicate moved with them.
- **The Properties button on the bar has its own icon**, three faders. It
  wore `checkSquare`, which tosijs-3d gives the dev server's test
  checklist, so with a list posted the bar and the system ring showed two
  identical buttons. The editor registers it (`EDITOR_ICONS`) under an
  `ensemble`-prefixed name, so it cannot replace one of the host's icons.
- **Built with TypeScript 7** (dev; board [#4146](https://virta.tosijs.net/?4146)), with tosijs-ui 1.20.8.
  The published declarations are the same as TypeScript 5.9's: compared
  file for file, the one difference is a string literal type now in single
  quotes. `tsconfig.build.json` names its `rootDir`, which TypeScript 7
  requires. A consumer may compile against them with TypeScript 5.9 or 7.
- **Dependencies** (weekly maintenance
  [#5679](https://virta.tosijs.net/?5679),
  [#6012](https://virta.tosijs.net/?6012)), dev: tosijs-ui 1.22 (1.20.10
  closed two ways a web page could run code on, or drive, the machine
  serving `bun start`), TypeScript 7.1, Babylon 9.40, Playwright 1.66,
  Prettier 3.10.3, iwer 2.10, and tosijs-3d 0.15.0, the floor of the new peer
  range. `tosijs-schema` is `^1.17.0`: declared as a runtime dependency,
  though no shipped module imports it yet
  ([#4464](https://virta.tosijs.net/?4464)). chokidar stays at 5 until
  tosijs-ui's peer admits it ([#5758](https://virta.tosijs.net/?5758));
  tosijs stays at the peer's floor, 1.10.11. The publish workflow is the
  shared template's: it refuses a commit CI failed on, tags a release on an
  older line `latest-<line>` instead of `latest`, and its consumer typecheck
  reports another package's broken types (Babylon 9.40's WebGPU names)
  instead of failing on them.
- **The licence is stated in full**: `LICENSE-CONTENT` (CC0, for the docs
  and other content), `LICENSE-LOGOS` (CC BY 4.0, for the project's icon)
  and a Licence section in the README. The package ships both files. The
  code stays Apache-2.0.
- **The README says that importing the package registers no element by
  itself** (board [#5996](https://virta.tosijs.net/?5996)). `"sideEffects": false`, which keeps the editor out
  of a game's bundle, also lets a bundler drop `<tosi-ensemble>`'s
  registration from a page that only imports the package and writes the tag
  in HTML: the element comes out empty, with no error. In every release so
  far. A page must use the creator (`ensemble({ src })`); a test now checks
  both halves.

### Fixed

- **A command a consumer registers is a button on the system bar again**
  ([#6252](https://virta.tosijs.net/?6252), the 0.11.0 review). When the
  Tools panel went, only Undo and Redo reached the bar: a `registerCommand`
  under any other name was stored and never shown or run, with nothing
  reported, while the docs still said it appeared "in the palette". Every
  registered command but Duplicate and Delete (a piece's ring has those) is
  now a bar button beside Undo and Redo, in the order registered, and one
  registered after the editor mounted joins the bar at its next render. A
  bar button can't be greyed yet, so `enabled` is asked when it is pressed.
  The "Tools and commands" page says so, and its example gives `onGesture`
  as `{ start, move, end, cancel }`, where it showed a method no tool
  receives.
- **Undo straight after a document opened emptied the scene** (the owner:
  "Undo removes the scene which it probably shouldn't. Redo restores it
  though."). After Open file or New it brought back the document before.
  Opening a document cleared the history, but a frame later the editor
  recorded the previous document (on a fresh page, the empty one) as an
  undo step. An opened document now has nothing to undo, and neither does
  the rounding of its values to their precision. In every release since
  0.1.0.
- **Insert placed a mesh under the wrong kit after you browsed another**
  (board [#4662](https://virta.tosijs.net/?4662)). Choosing a mesh in kit A and then switching the library
  palette's picker to kit B left the mesh armed under kit B, so the next
  click wrote `library: "kit-b"` beside kit A's mesh name: another model,
  or nothing. Only an ensemble that declares several libraries writes a
  `library`, so only those were affected. The picker now changes what the
  palette shows, never what is armed. In every release since 0.1.0.
- **In a headset, with the test checklist open, a press on a piece or a
  handle did nothing** except close the checklist. Selecting took a long
  press, through the piece's ring, and handles could not be dragged (the
  owner, on a real headset). tosijs-3d makes the checklist panel exclusive,
  and in a headset a press on the scene closes exclusive panels and is
  spent doing so (tosijs-3d [#4717](https://virta.tosijs.net/?4717)). tosijs-3d 0.14.0 makes that panel
  non-exclusive, so the press is the scene's (the editor kept it open
  beside its own until then). Measured in the emulated headset with a list
  open: a quick press on a piece selects it and a handle drag moves it,
  and the checklist stays open.
- **A click on the sky with the insert tool placed the piece 5 km away.**
  A skybox is drawn at infinite distance but picked where its box is
  (measured on ocean-rig: `skybox_nocast`, 5000 m out). The pick for a
  placement now skips the sky, so a click there places nothing.
- **A handle drag that paused before letting go committed nothing**, and
  left the piece where it was dragged while the document kept the old value
  (the drag has measured this way since 0.1.0). It measured from the body it was moving, so the
  running value went back to its start a frame after the pointer stopped.
  It measures from where the body was at the grab now. The tests had pinned
  the origin, which removed the bug; `tests/piece-ring.pw.ts` now drags a
  real handle and checks the document.
- **⌘Z typed into a property field undid the scene under it** (board
  [#4411](https://virta.tosijs.net/?4411)). The shortcut stepped aside only for a DOM input; a field drawn in
  the scene is not one. It now asks tosijs-3d's `isTyping`.
- **In a headset the trigger did nothing to a piece** (board [#4411](https://virta.tosijs.net/?4411)). The XR
  pointer was written but nothing added it to the editor's pointer hub, while
  its page said it was wired. The editor now adds a pointer per controller on
  `<tosi-b3d>`'s `xrenter` and drops them on `xrexit`. A press tosijs-3d has
  taken for a panel or an open ring stays the UI's and selects nothing behind
  it. Checked in an emulated Quest 3 (`tests/xr-headset.pw.ts`, with
  tosijs-3d's `tosijs-3d/xr-emulate`, in the scene lane), not in a real
  headset.
- **A flat pointer left behind on every re-mount.** Each mount added a new
  pointer to the hub without taking out the last, and a scene rebuilt while
  connected left the old one's window listeners attached. A pointer frozen
  mid-press would have owned every gesture after it.

## [0.10.0] — 2026-11-30

### ⚠️ Breaking

- **Peer `tosijs-3d` is `^0.13.1`.** Since 0.12.5 Babylon's packages are
  its optional peers: install `@babylonjs/core`, `gui`, `loaders` and
  `materials` yourself (`<tosi-b3d>` imports all four). Since 0.12.0 its models are no longer drawn
  mirrored: every library piece now looks as its model was authored, not as
  its mirror image. A document's numbers are unchanged; an asymmetric piece
  placed by eye against the mirrored picture may need turning. See
  MIGRATING.md "Upgrading from 0.9 to 0.10". manta-recon pins 0.9.0 and
  tosijs-3d 0.11.4, so taking this release (and the Time panel it asked
  for) means re-checking its four ensembles' asymmetric pieces.
- **Property-panel sections open one at a time**, tosijs-3d 0.11.5's
  `foldSections` default. The piece list keeps several open, so no piece is
  hidden behind another category.

### Added

- **The editor's Time panel** (board #3355, for Manta's prefab bench): sim
  speed (`<tosi-b3d>`'s `timeScale`) and an animation transport, play /
  pause / speed / scrub, for every animation group the pieces carry. Library
  groups arrive stopped, so a rig no longer sits frozen in the editor.
  Slow motion slows the clips too (tosijs-3d#128, applied by tosijs-3d
  0.11.5 itself, so Speed is never multiplied twice). A view setting: nothing
  is written to the document. From script: `setTimeScale`,
  `playAnimations`, `setAnimationSpeed`, `scrubAnimations`, `editor.time`;
  each applies at once, including before mount and when called with the
  value it already has. A scrub holds groups that arrive later (a rebuild,
  an inserted piece) at the same place. It starts closed; its clock button
  on the system bar opens it.
- **`ownsAnimations` on a feature registration**: the Time panel's
  transport leaves alone the groups of a piece whose feature plays its own
  clips, so the editor shows the clip, speed and looping the game will. The
  world preset's `animation` sets it; a consumer's clip-playing feature
  sets it the same way.
- **A feature can say what it stands in for: `provides`** (board #4210,
  for pod-3d). The editor's fallback backdrop drops its light, sky, sea or
  grid ground when an enabled piece provides one, where it used to look for
  features NAMED `ground`, `terrain`, `sun` and so on. A game's own floor
  registers `provides: ["ground"]` and the grid no longer covers it, with no
  need for `backdrop="none"` (which dropped the sky and light as well).
  Omitted, a feature provides the part it is named for; `sun` declares
  `["light"]` and `terrain` `["ground"]`, so no built-in behaves differently.
  `featureProvides(name)` reads it.
- **New tosijs-3d fields on features we have** (board #2798). Ranges and
  sections are tosijs-3d's, as for every scene field. Picked, not
  render-verified: a browser check saw `sunSize` and a moon's `gas` reach
  their elements and `sunBrightness` light the scene, and nothing more:
  - `skybox`: `sunSize` and `sunBrightness` (the sun as seen from this
    world), `nebulaSize`, and `lightPollution` (a town's washed-out sky);
  - `light`: `groundColor`, and `nightIntensity`, the fill a day/night sky
    eases to after dark;
  - `moon`: a gas giant in the sky, with `gas`, `bands`, `bandColors`,
    `turbulence`, `storm`, `axisTilt`, `spin` and `seed`;
  - `terrain`: seasons, `biomeSeason` and `biomeSeasonality` (0, none, by
    default);
  - `cloudDeck`: `thickness`, `haze`, `transmission`, `shadowStrength`;
  - `sound`: `distanceModel` and `playbackRate`.

### Changed

- **Dependencies** (weekly maintenance #3715): tosijs-schema ^1.14.0, tosijs
  ^1.10.11; dev: Babylon 9.37, tosijs-ui 1.17.8 (1.16.31 or later is
  needed to edit through dev.tosijs.net since its key was rotated,
  board #3503), Playwright 1.65.1. The
  publish workflow is the shared template's again (its actions on their
  Node 24 releases, setup-node's cache off where the npm credential lives),
  and CI's checkout moved off Node 20.
- **`editor.dirty` is true for an edited document the store has never
  seen** (board #3495): after New, Open file… or a `src` the store cannot
  name, it read `false` however much was edited, so a host guarding unload
  let the work go. Such a document is clean until edited, as one from the
  store is, and a Download, a browser save or a `handleSave` that resolves
  clears it again. `save()` hands `handleSave` a copy of the document.
- **`NestBounds.measure` takes its children as a function**, called only
  when a measurement is due (the `./*` subpath `editor/nest-bounds`).
- **`registerFeature` warns about a schema that accepts no keys** (neither
  `properties` nor `x-accepts`, or an `x-accepts` list containing `"*"`).
  Since 0.9.0 such a feature receives an empty config, and until now the
  only sign was a `validate` warning per document. That warning
  (`unknown-feature-key`) now says what to do: fix the typo, or declare the
  key in the feature's schema.
- **Size, against 0.9.0** (KiB gz, measured by the release build against
  `dist-sizes.json`): game entry 16.20 (+0.65: the url walker refusing what
  it cannot follow, `provides`, the registration warnings, the new scene
  fields), format kernel 4.55 (+0.21), everything with the editor 43.21
  (+1.95, about 1 kB of it the Time panel), `dist/**/*.js` 234.65 (+8.16).
  The ceiling in `src/tree-shaking.test.ts` was raised 16 → 16.8 kB for
  this release, deliberately (it now sits 211 bytes under), and the test
  also fails when the ceiling has more than 8% slack.

### Security

- **Urls inside a consumer feature's structured data could pass unchecked**
  (0.10.0 review M6). **0.8.0 through 0.9.0 are affected**, for a consumer
  feature whose `x-data` schema nests recursively past 32 levels, uses a
  draft-07 `#/definitions/` ref, has a `$ref` that resolves to nothing, or
  chains refs more than 16 deep: the walker stopped there and passed the
  value through, so a `javascript:` or plain-http url reached the element
  with no `validate` problem. It now refuses what it cannot follow, follows
  `#/definitions/`, and `registerFeature` warns about a dangling ref. No
  built-in feature has such a schema. **No GHSA advisory or npm
  deprecation**, sized to the measured population (practices, "the
  security case"): about 30 downloads a week, 13 of them 0.9.0 and the
  rest a one-per-version mirror floor, with zero-download days; the named
  consumers were told directly (manta-recon declares no `x-data`; pod-3d
  was asked on its board).

### Fixed

- **Panels restack when one is opened or closed**: a closed panel left a
  gap, and one opened by its bar button could cover the panel below it
  until the next edit redrew the chrome.
- **A nested piece's selection box no longer re-measures every frame** when
  one of its children never loads (a missing library node): it retries,
  backing off to every 64 frames (board #3495).
- **A nested child's url is rebased once** when its schema says
  `uri-reference` both on a field and in that field's `anyOf`/`oneOf`
  (`/child//child/a.png`).
- **`bun run sizes` refuses a dist/ older than src/**, instead of recording
  the last build's size as the new baseline.

## [0.9.0] — 2026-10-25

### ⚠️ Breaking

- **A feature's allow-list fails closed** (board #3357, security). A feature
  whose schema declares neither `x-accepts` nor `properties` used to receive
  every key in a document's config, `innerHTML` included (every release
  through 0.8.1; before 0.3.0 no feature had an allow-list); it now receives none, and `validate` reports each dropped key (`unknown-feature-key`).
  Every built-in and preset feature declares its keys, so nothing here
  changes; a consumer feature that relied on pass-through declares its
  properties, or says `"x-accepts": "*"`.

### Added

- **`validate` checks every field that names a piece** (board #3360): a
  planet's `terrain`, a terrain's `planet`, a landform's `terrain`, a
  protector's `source`, and any consumer field marked `x-piece-ref`, reported
  `unknown-piece-ref` when the piece is not there (a path into a nested
  ensemble is left to the build). A legacy `terrain.surfaceType: "plane"` is
  reported `legacy-surface-type`, pointing at `migrate()`.

### Fixed

- **Clearing a field a preset wrote puts the preset's value back** (board
  #3356): removing a planet's `ocean` (written by its `world`) left the
  author's last value on the planet; a removed key with nothing to reset to
  now rebinds the feature.
- **An edit made while a save is in flight stays unsaved** (board #3392):
  the document is serialized once, before the write. Open and History
  failures dispatch `error` (as Save does) instead of unhandled rejections.
- **One schema walk finds the urls inside structured data** (#3439): the
  rebasing copy had drifted from the checking one and would have rebased a
  keyword (`none`) as if it were a url.
- **A nested piece's selection box waits for its slowest child** (#3440): it
  was cached as soon as anything measured, so a library still loading was
  left outside the box until the next build.
- **Folding a section no longer leaks its rows' subscriptions** (#3262): a
  row is bound when it is built, and the rows a fold leaves out never reached
  a panel, so nothing released them; every repaint of the editor's property
  panel and piece list, and every fold of a standalone `schemaPanel`, added a
  folded section's worth. `foldDisposing` disposes what a fold drops.
- **`<tosi-ensemble>` flattens each assigned document afresh** (#3441): a
  nested document assigned again after being changed in place built the
  flattening cached from before the change.
- **A feature registered with an unknown `group` is listed, and warned
  about** (#3394): a misspelled `"light"` hid it from the editor's piece
  list without a word. It now goes under "environment", and
  `registerFeature` says so once.
- **With the effect tool open, the piece's own fields do what they say**
  (#3437): the tool follows the piece when it moves, `activity` reaches
  the tool's player, and `scale`, `ground` and `autoplay`, which would
  reach only the set-aside element, show as read-only values. A schema
  property's `readOnly: true` renders that way in any panel.

### Changed

- **Size, against 0.8.1** (`bun bin/sizes.ts`, now printed by every build
  against the committed `dist-sizes.json`; #3220, #3358): game entry
  15.55 kB gz (+0.13), format kernel 4.34 kB (+0.41, +10.5%: piece-ref
  validation and the single url walker), everything with the editor
  41.25 kB (+0.58), `dist/**/*.js` 226.47 kB (+3.25).
- **tosijs-ui ^1.16.31** (dev): its test widget is in the header bar
  (tosijs-ui#233, ours, fixed in 1.16.29), so the browser tests no longer
  hide it, and a dangling wikilink fails the doc build (tosijs-ui#234,
  ours).
- **Peer `tosijs` is `^1.10.9`.**
- **Peer `tosijs-3d` is `^0.11.4`** (0.11 removed nothing).

## [0.8.1] — 2026-10-20

### Added

- **Edit an effect in place.** An effect piece's Properties have **Edit
  effect ✨**, which opens tosijs-3d's effect tool in the editor's own
  scene, on the piece, in the scene's light (tosijs-3d#122). Each finished
  gesture writes the recipe into the document as one undo step (and an
  undo, or a preset changed, while it is open is what it then plays);
  while the tool is open the piece's own effect is set aside so one plays,
  not two.
  **Done** (or choosing another piece) closes it and puts the camera back.

### Fixed

- **A nested child's recipe urls are its own** (#3428): a texture or sound
  inside an effect `recipe` in a nested ensemble is relative to that
  ensemble's url, as its libraries and other fetched urls already were.
- **Nine dead links in the docs**: wikilinks written as page titles
  (`[[The feature registry]]`) went to pages that do not exist (tosijs-ui
  slugifies the text; tosijs-ui#234).
- The selection box of a nested piece is measured once per build, not every
  frame (#3423).

### Changed

- **Peer `tosijs-3d` is `^0.10.20`**, whose rig and effect tools mount in a
  host's scene (tosijs-3d#122), and whose inline-SVG effect pictures no
  longer throw after a rebuild (tosijs-3d#124).

## [0.8.0] — 2026-10-20

### ⚠️ Breaking

- **Peer `tosijs-3d` is `^0.10.18`** (effects, landform schemas, slider
  stops, recipe url marks; and 0.10.15's panels that no longer blink).
- **A nested piece builds.** A document with `"ensemble": …` pieces used
  to fail validation (`nested-not-supported`) and build nothing for them;
  it now loads the child and builds its pieces. That code is gone.
- **`BuiltEnsemble.ensemble` is the FLATTENED document** (with nested
  pieces spliced in, path ids), which is what was built. For a document
  without nesting it is the same object as before.

### Added

- **Nested ensembles** (board #3362, from Manta). A piece with
  `"ensemble": "/assemblies/ocean-rig.json"` (or a bare name, `ocean-rig`)
  in place of `mesh` places a whole ensemble. It is spliced in when the
  parent builds: ids become paths (`rig-a/pump`), and so do the child's
  links, points, zones and feature fields that name a piece (`x-piece-ref`),
  so a child's reference never resolves against a same-named piece in the
  parent. Transforms compose (checked against Babylon's own parenting with a
  rotation, an offset and a scale at once), libraries merge (a clashing name
  is renamed for the child), and every load re-reads the child, so fixing a
  rig fixes every level that uses it. A loop (`nested-cycle`), more than 8
  levels (`nested-too-deep`) and a child that failed to load
  (`nested-missing`) are reported, never a hang. A nested url is fetched,
  so it meets the https rule. `loadEnsemble` and `<tosi-ensemble>` load the
  children; `collectNested` and `flattenEnsemble` are exported for hosts
  that build themselves.
- **Drill in and pop out, in the editor.** A nested ensemble is one piece
  from outside: a click anywhere inside it selects it, and it moves, turns
  and scales as a whole (the children follow when the edit lands). Its
  Properties name the ensemble and offer **Open inside ⤵**, which makes the
  child the document: its own undo history, its own store entry (through
  `idFor`), and Save writing its own file. A breadcrumb shows where you are,
  and **⤴ Back** returns to the parent, rebuilt with the child as you left
  it, saved or not, so you can check the change where it is used. Lamps and
  other marked features inside a nested ensemble show their beacons.
- **An `effect` feature**: tosijs-3d's effects (volcano, geyser, bubbles,
  black smoker, splash, explosion, fireball, sparks) as a placed piece, with
  `preset`, `activity`, `scale`, `ground` and `autoplay` from upstream's
  `effectSchema()`. Your own effect goes in `recipe` (as tosijs-3d's effect
  tool saves it). The images and sounds a recipe loads are held to the same
  https rule as every other url in a document: a recipe with a refused url
  is refused whole and reported at the url's own path. Inline SVG markup
  loads nothing and is fine.
- **Landforms: `volcano`, `crater`, `pad`, `gulley`, `cover`** as pieces
  that shape a terrain (tosijs-3d's landform factories; schemas from its
  `landformSchemas`, tosijs-3d#119). A volcano carries its own province
  (the caldera's glow) and its own vent: an effect the terrain places on the
  crater, as busy as the volcano's `activity`. Move the piece and the cone,
  glow and smoke move with it. A landform shapes every terrain, or the one
  its `terrain` names. Fields upstream works out from others (a crater's
  radius from the volcano's) stay out of the document and show their worked
  out value in the panel.
- **A document opened by `src` saves back to its store entry** (board
  #3417, from Manta). A store's optional `idFor(src)` maps the page url to
  its own id; `dataClientStore` implements it for same-origin urls in its
  folder (`servedAt`, default `dir` without `static/`). Save then writes the
  file the page opened instead of doing nothing, and a store given after
  the load still links, with earlier edits marked unsaved. The editor
  fires `loaded` (`{ src, storeId }`) when a load lands.
- **Sliders name their stops** (`x-stops`, through tosijs-3d 0.10.18's
  `slider3d({ stops })`): an effect's activity reads "0.50 semi-active".
- **`x-data` on a feature schema**: structured data a feature accepts and the
  panel does not show, with the urls inside it found by walking its schema
  (`deepFetchedProblems`), never by field names.

### Changed

- **The editor's in-scene panels no longer blink** when they rebuild
  (tosijs-3d 0.10.15 swaps content into the same plane; peer bump above).
- **A game's bundle grew 11.25 → 14.6 kB gz** (measured by
  `tree-shaking.test.ts`, whose ceiling went 14 → 16 kB): effects,
  landforms, the recipe url walk, and nested-ensemble loading and transform
  maths, all of which a game that loads such a document runs.

### Fixed

- **A load still in flight no longer lands over a document opened after
  it.** The page's own `src` fetch could finish after **Open** from the
  store, `ensemble =` or **New**, and replace that document. After Open it
  also dropped the store binding, so later edits never showed as unsaved.
  `load()` was the only path that claimed a generation; every way of
  changing the document does now.
- **Save clears the unsaved mark (•).** The title updated only when the
  store's file list changed, which a Save back to the same file never does,
  so the mark stayed after every Save.

## [0.7.0] — 2026-10-19

### ⚠️ Breaking

- **The editor's chrome is tosijs-3d system panels drawn in the scene**, no
  longer SVG overlays in its shadow root. A page that styled or positioned
  them (`.ensemble-editor-chrome`) has nothing left to style; `hideChrome`
  still removes them.

- **Peer `tosijs-3d` is `^0.10.14`** (was `^0.10.9`): projected AO now
  reaches library pieces (#107), `Panel3d` is typed with `dispose()` (#104,
  `DisposablePanel` is now an alias of it), a per-axis scale is the element's
  own `stretch` (#105; our render wrapper is gone), a system panel's content
  is swapped in place so no click is lost mid-swap (0.10.14), and the system panels the editor's chrome is on
  ship there (#106). The AO pixel test now holds `projected` to a visible
  change as well as `screen`.

### Added

- **Open and save through a store** (board #3363, from Manta). `editor.store`
  takes an `EnsembleStore` (list, read, write, and optionally history and
  read-a-revision); the Ensemble panel then offers Open, Save, Save as and
  History, and its title reads "Ensemble •" while there are unsaved changes.
  `dataClientStore(dataClient, { dir })` adapts tosijs-ui's dev-server data
  store (`editableData`, tosijs-ui 1.16.25+) without depending on tosijs-ui;
  `EnsembleEditor.defaultStore` gives every editor on a site one store. This
  site's editor saves `static/ensembles` on the dev server
  (`tests/store.pw.ts` saves as a scratch file with real clicks and reads the
  disk). Versioning (`commit: true`) is the store's, and is off here.

- **Colours are picked, not typed.** A `format: "color"` field is tosijs-3d's
  `colorPicker3d`: a swatch that opens the HSV(A) picker with presets and
  saved swatches. It had been a hex text field "until there is a picker",
  long after the picker shipped. `tests/color-picker.pw.ts` picks one with
  real clicks.

- **The editor's chrome is tosijs-3d's standard system panels** (#106, #111),
  drawn in the scene in flat view as in a headset (owner's choice). Each
  panel (Tools, Ensemble, Scene, the tool's options, Properties) has a button
  on the system bar and a compact title bar to move or close it; the columns
  re-stack as a panel grows, and a panel you drag stays where you put it.
  The Tools and Select panels are icon rows with the captions as tooltips
  (#112). A press on a panel no longer reaches the editor's tools, which had
  deselected the piece.

- **`hostActions`** on the editor (board #3364, from Manta: "run the level and
  see how well it plays"): the host's own buttons in the file panel, each
  handed a copy of the current document, unsaved edits included.
  `editor.hostActions = [{ label: 'Play', handleAction: (level) => … }]`.

- **The environment list** (owner, 2026-10-16). Every environment feature is in
  the piece list whether or not the document has it, so nothing needs finding
  on the Insert shelf first ("I don't seem to be able to toggle on terrain").
  - A one-per-scene feature (sky, sun, fog, wind, cloud deck…) is a fixed row
    whose circle is ON (✓) or OFF (○); tapping it turns the feature on or
    off, adding it to the document the first time. A singleton is never
    deleted, duplicated or renamed, and is named by its feature ("water",
    not its id "sea"), with no second heading in its panel.
  - A repeatable one (terrain, weather cell, sound, planet, moon) is a
    subgroup of its pieces, with an add icon on the subgroup's heading.
    Its circle toggles too; its ⋮ menu has Duplicate and Delete.
  - Three categories, each folding: environment, lights, objects.
- **A new terrain's sea level is the insert height.** It starts with
  `center: true`, so its land straddles the height it was placed at, instead
  of rising up to 295 m over everything, camera included. A feature declares
  a new piece's starting config with **`insertConfig`** on its registration;
  the Insert tool and the environment list share one placement rule
  (`insertPosition`).
- **Water has an underside.** `twoSided`, `underside`, `caustics` and the
  underwater colours are offered (they never were, so every ensemble sea was
  invisible from below), a newly inserted water starts two-sided, and the
  samples' seas are two-sided.
- **`single`** and **`group`** on a feature registration say which of those a
  primitive is, so a consumer's own feature lands in the right place.

### Fixed

- **A nested object field showed as a text box reading `[object Object]`**
  (board #3352, from Manta's `radar.boost`), and typing would have written that
  string over the object. A `type: "object"` property with `properties` is now
  drawn as its own fields under its title, and an edit writes the whole object
  back with the one field changed. Anything else non-scalar (an array, an
  object without properties) is shown read-only instead of as a destructive
  text field.

### Changed

- **tosijs-ui ^1.16.27** (dev): tunnel and preview-gate security fixes, and
  `bun run build` hands the build to a running dev server instead of racing
  it.

- **Enabling or disabling a piece updates both panels.** The properties
  toggle and the list's circle disagreed until something else redrew them.
- The piece list shows its selection as a **highlighted row** (tosijs-3d
  0.10.11's `selectionMarker: 'row'`, our #109) instead of a radio or a "▸"
  prefix, keeps the selected row in view across a rebuild with the panel's
  own `reveal` (#110, so it works in a headset too), and pins its filter above
  the scrolling list.


## [0.6.0] — 2026-10-16

### ⚠️ Breaking

- **Peer `tosijs-3d` is `^0.10.9`** (was `^0.9.0 || ^0.10.0`). The planet
  workflow below takes its schema and the terrain pin from 0.10.8
  (`planetSchema()`, terrain `lat`/`lon`) and the planet ↔ terrain links from
  0.10.9, and 0.10.8 fixes the two leaks we were working around. A consumer on
  tosijs-3d 0.9 must move to 0.10.9.
- **Deep exports removed** (reachable through `./*`; listed under Removed
  below, and breaking for anyone who imported them): `applyEuler` from
  `runtime/node-transform`, the `boxTracker` leak workaround, and
  `schemaPanel`'s old return type, now `DisposablePanel`. (Added to this
  entry after the release, from its review.)

### Added

- **Planets** (board #3317, the owner's "show the planet, tweak it, pin the
  terrain to a spot on it" for Manta). A `planet` feature puts a globe in the
  scene: its own world, or drawn from a sphere `terrain` piece it names, so
  the globe's coasts are the ground's. **Or the other way round**: a sphere
  terrain's `planet` names a planet piece and the ground takes the globe's
  sea, coasts and mountain ranges. Each follows the other's changes. The
  document names PIECES; the link phase writes the selectors tosijs-3d's
  elements read (0.10.9). `tests/planet.pw.ts` measures both directions, with
  an unlinked build as the control (sea/land agreement 0.875 linked, 0.465
  not). It takes the planet's `world` presets (moon, mars, venus…),
  gas giants, sea, air, clouds, craters and rings, in sections.
- **A sphere terrain can be pinned** to a place on its planet: `lat` / `lon`,
  the latitude and longitude of its origin (tosijs-3d's own attributes since
  0.10.8). Checked on the element: the terrain's `latLonAt` at its origin
  reads the pin back.
- **`terrain.center`** (tosijs-3d's): lowers the field by half its gross
  amplitude so a sea at 0 floods the valleys. A world with a sea wants it.
- **`x-apply-default: false`** on a schema property: its default is SHOWN in
  the panel but never WRITTEN by a bind. For fields a preset fills in (a
  planet's `world` writes its own sea, air and craters), where writing the
  default on every edit would undo the preset. A scene primitive gets it from
  upstream's `x-preset-written`.
- **`schemaPanel(…)` returns a `DisposablePanel`** (`editor/schema-panel`, a
  deep import): call `dispose()` when you drop it, and its bound rows let go of their boxes. Any panel it has handed
  out disposes whichever is current, so a reference held across a fold still
  works.
- New sample: `/ensembles/planet.json`; `tests/planet.pw.ts`.

### Fixed

- **A new terrain's panel said "cylinder" while the scene got "plane".** Our
  authoring default for `terrain.surfaceType` was "plane", which tosijs-3d's
  enum (cylinder | torus | sphere) no longer has; anything but torus or sphere
  samples as a cylinder. The override is gone (upstream's default applies),
  `migrate()` rewrites a document's "plane" to "cylinder" (what it rendered
  as), two samples are updated, and `scene-schemas.test.ts` now fails on any
  offered default outside its own enum.

- **Rotation from the property panel was not live.** Scrubbing a piece's
  rotation (or typing a position or scale) rebuilt the whole scene on every
  step, so the piece could not show the change until you let go, and a key-
  ordering slip made a piece's FIRST rotation look structural even where the
  live path existed. A transform-only edit is now written to the piece in
  place, as a drag is (`tests/rotate-drag.pw.ts`: the same instance turns 60°
  over a four-step scrub).
- **"Ambient occlusion" in the editor showed nothing.** tosijs-3d's default
  method, `projected`, measures at frame-noise level on library pieces
  (tosijs-3d#107). The preview now offers the method (`projected` | `screen`),
  remembered per browser like the switch and never written to the document,
  and `tests/ao-preview.pw.ts` holds `screen` to a visible change in pixels.

- **A stretched piece lost its stretch the first time it was moved or turned.**
  A per-axis `scale` was written to the instance's node, and since tosijs-3d
  0.8.1 `b3d-destroyable` resets that node to its uniform `scale` on every
  render. A uniform scale now goes to the element's own `scale`, and a
  per-axis one is re-applied after each of the element's renders
  (`tests/library-transform.pw.ts` measures the footprints; tosijs-3d#105
  asks for a way not to need it).

### Changed

- **`clouds` is off the Insert shelf** in favour of `cloudDeck` (owner: "we can
  revisit clouds later when they're better"). A document with a `clouds` piece
  still loads and builds.

- Components use tosijs's `withAttributes()` again (tosijs#38 is fixed).

### Removed

- Our rotation write onto a library piece's node, and the timer that waited
  for the node to exist: the element turns it from `rx`/`ry`/`rz` itself since
  tosijs-3d 0.8.1 (#48), and applies both after its node loads.
  `applyEuler` is gone from `runtime/node-transform`; `scaleElement` is new.
- `refreshSkyWhenSunExists`, which polled a still sky's `updateSky` until the
  sun existed (tosijs-3d#55, fixed upstream in 0.8.1). `tests/still-sky.pw.ts`
  measures five cold loads of the standard scene, looking up, against a 1 am
  control: lit every time.
- The two leak workarounds tosijs-3d 0.10.8 makes unnecessary: `boxTracker`
  (in `editor/schema-panel`, never on the package entry; #100, bound widgets now unsubscribe in
  `dispose()`, and the editor disposes every panel it drops) and
  `detachLibraryMaterials` (#102, a library's materials are no longer disposed
  with its last instance). The rapid-edits lane still checks that no piece
  turns white.

## [0.5.2] — 2026-10-13

### Changed

- **Peer `tosijs-3d` is `^0.9.0 || ^0.10.0`** (was `^0.9.0`, which under 0.x
  semver excludes 0.10). Widened, not raised, so a consumer on 0.9 is not
  forced to move. We develop against the 0.9.0 floor as before; 0.10.0 was
  checked by running every suite against it (unit, the scene lane and the
  re-parent lane), and 0.10's removed `onX` callback names were already
  absent here (0.5.0).

### Fixed

- **A refused feature url clears the old value instead of leaving it live**
  (#2625). The policy dropped the key, so an update with a refused url left the
  element holding whatever it had: refusing a new `http://` sky in the editor
  kept the old sky up. A refused url now becomes `""` ("no url"), which
  fetches nothing and clears the old one.
- **Loading a missing or non-JSON ensemble in the editor** was an unhandled
  JSON-parse rejection. One fetch now serves `loadEnsemble`, `<tosi-ensemble>`
  and the editor (`fetchEnsembleData`): it rejects, naming the url, on a bad
  status, on an HTML page served at 200, and on JSON that is not an ensemble
  (no `pieces` array), which would otherwise have replaced the author's open
  document in the editor. The editor's `load()` still rejects and now also
  dispatches an `error` event.
- **The standalone `schemaPanel` leaked box observers on every section fold**
  (tosijs-3d#100's class). It now releases them before each fold's rebuild,
  through the same `boxTracker` the editor's chrome uses. A panel that is
  thrown away still keeps its subscriptions until tosijs-3d#100 lands; the
  editor's own panels are released on every rebuild and on disconnect.
- **The editor's docs said it had no manipulator.** It has its own move /
  turn / scale grips; the docs say so.

## [0.5.1] — 2026-10-10

### Fixed

- **`<tosi-ensemble>` is declarative all the way.** Four gaps, each now
  checked:
  - **No setup call.** It registers the scene features itself the first time
    one connects, so a page that is only HTML works. A feature a consumer
    already registered under the same name (their own `fog`, say) is kept,
    not replaced: `registerSceneFeatures({ keepExisting: true })`, which the
    editor now uses on connect too. Presets (combat, world) stay opt-in.
    Checked in a fresh process, since in a shared one something else
    registers them first.
  - **Live attributes.** Changing `src` loads the new document, and a slower
    earlier response cannot overwrite it (nor can it overwrite a document
    assigned to `.ensemble` meanwhile); changing `at` rebuilds at the new
    origin. Both were read once, on connect.
  - **Survives a move.** A document assigned to `.ensemble` was lost on a DOM
    move (dispose on disconnect, and reconnect only refetched `src`); it is
    rebuilt from what the element holds. Every build now mounts the
    document's libraries first, not only a fetched one, so a document with a
    library assigned to `.ensemble`, or moved into another scene, builds its
    real meshes instead of placeholders.
  - **Events.** `built` (`{ built, problems }`) after every build, and `error`
    (`{ error, src }`) instead of an unhandled promise rejection.

  `tests/ensemble-element.pw.ts` drives all of it on the element's doc page.
  Each check was made to fail with its fix removed: the move, the race (the
  first response is held back while the second `src` arrives), the library
  mount, and the consumer-override check. Review:
  `reviews/0.5.1-always-on-triage.md`.

## [0.5.0] — 2026-10-09

### ⚠️ Breaking

- **Peer floors: `tosijs-3d` `^0.9.0` (was `^0.8.4`) and `tosijs` `^1.10.3`
  (was `^1.10.1`).** 0.8.9 carries the schemas we now pick from (moon, sound,
  weather, sections) and the `inputField` leak fix; the editor also uses
  0.8.8's `foldSections` (below). 0.8.10 stops the `skybox` overwriting the
  background colour for a camera that cannot see it, and stops glow whiting out
  under a fading full-screen mesh (both from manta-recon). 0.8.11 adds ambient occlusion (`<tosi-b3d ssao>`), the host's to switch on; 0.8.12 kept the screen-space kind out of a headset, where 0.8.11's broke the stereo frame, and 0.8.14 made `projected` AO the default, which does run in a headset. 0.8.13 describes `<tosi-b3d>`'s own attributes (`b3dSchema()`, our #101), which the AO recommendation sliders take their ranges from. 0.9.0 changes `biomeTemperature` to a real temperature scale (see below and MIGRATING.md).
  tosijs-3d 0.8.5–0.8.7 brings weather (lightning, light
  shafts, storms that darken the day), world presets, crater fields and
  self-fitting scene panels; and fixes the cloud deck's local weather, which
  was mirrored north-south (an orographic cloud sat at the mirror image of its
  mountain). The tosijs step is for our doc tooling — tosijs-ui 1.16 needs
  1.10.3 — and we develop against the floor.

- **`terrain.biomeTemperature` is a temperature now** (tosijs-3d 0.9.0): `0`
  is 0 °C and each unit is 50 °C, with no limit either way. It was the biome
  chart's `0…1` axis. A document that sets it renders a different climate:
  convert with `(old - 0.36) / 0.8`. The default is `0.45` and looks the same.
  None of our shipped samples set it. **The old "default", `-1`, is still read
  as the default** (it would otherwise be a frozen -50 °C world that still
  validates; #13): the terrain feature treats exactly `-1` as unset and warns
  once, and `migrate()` removes it from the file. Any other value is left
  alone, since it could be in either scale.
- **An unset field now gets its SCHEMA default, not the element's** — the
  value the editor's panel always showed. Nothing applied schema defaults
  before, so an author who inserted a primitive and left a field alone saw
  one value and rendered another: a new `ground` showed 400 × 400 m checker
  and drew a 4 × 4 m plain plane; a `sun` showed 400 m of shadow and cast 30;
  a `skybox` showed 11:00 and rendered 6:30. 47 fields across 13 features
  differ, so **a document that leaves fields unset renders differently**:
  `light`, `sun`, `skybox`, `ground`, `sound`, `reflections`, `terrain`,
  `water`, `clouds`, `fog`, `camera`, and the new `weatherCell` (counts
  measured on tosijs-3d 0.8.9). It applies to EVERY registered feature, a
  consumer's own included, for top-level defaults only (a default nested in an
  object property is not applied). To keep the old look, write the old value
  into the document. Removing a key from a
  document now resets that field to its default instead of leaving the last
  value in place.

### Added

- **Ambient occlusion: a preview toggle in the editor, and recommendations
  in the document.** Whether AO runs is the viewer's choice (owner: "AO is a
  consumer choice"), so the editor's toggle is remembered per browser and
  never written to the file. How AO should LOOK in a scene is the author's: a
  document may carry `recommends: { ssaoStrength, ssaoRadius }`, the preview
  uses it, and a viewer that turns AO on applies it with
  `applyRecommendations(ensemble, scene)`. Nothing applies it for you, so a
  viewer's own tuning is never overwritten. `validate` warns on an unknown
  recommendation and errors on a bad value. While the preview is on, sliders
  under the toggle edit them, with ranges from tosijs-3d's `b3dSchema()`
  (0.8.13, our #101). `tests/ao-preview.pw.ts` checks the
  SSAO pipeline actually attaches.
- **Weather: `weatherCell`, `lightning` and `lightShafts`** (tosijs-3d
  0.8.5/0.8.6, schemas in 0.8.9 from our tosijs-3d#97). A storm is a
  `weatherCell` where the storm is (the piece's position; as many as you
  like) plus one `lightning` anywhere, which strikes under every stormy cell;
  `lightShafts` adds sunbeams through a broken cloud deck. A new cell is a
  storm, not the element's all-zero calm. On/off attributes are booleans in
  the format, as `cloudDeck.follow` is. New sample: `/ensembles/storm.json`;
  `tests/storm.pw.ts` watches real strikes land inside the cell.
- **The Quaternius nature library on the editor's kit shelf**
  (`https://cdn.tosijs.net/quaternius/libraries/nature.glb`): 64 curated
  models (common, birch, pine, willow and palm trees, dead trees, bushes,
  cacti, grass, flowers, plants, a stump and a log), with categories for the
  palette. New sample: `/ensembles/glade.json`, a clearing built from it.
- **Scene wind: `wind`.** Sets `<tosi-b3d>`'s own `windSpeed`,
  `windBearingDeg` and `windGust` (ranges from tosijs-3d 0.8.13's
  `b3dSchema()`), so a `weatherCell` with `drift: "wind"` travels across the
  scene. Wind is part of what a scene IS, so a document may set it (owner);
  the feature accepts those three keys and nothing else on the host, so it
  cannot be used to switch on AO or change the background. Removing the piece
  restores the host's previous wind. `tests/wind.pw.ts` watches a storm drift
  east and stop.
- **Ready for tosijs-3d 0.10's removed callback names.** 0.10 ignores the
  `onX` callback options (and the trigger's and manipulator's old names) with
  a one-time warning, which reads as a control that stopped working. We use
  none: checked in the source, and by sweeping every sample and panel on both
  0.9.0 and tosijs-3d's unreleased main for deprecation warnings (none).
  `src/no-removed-callbacks.test.ts` fails if one is ever added.
- **`multipleOf` steps a slider**, so a count or a seed moves in whole
  numbers.
- **The property panel has sections, and they fold.** The sky was thirty
  fields in one column; it now folds by tosijs-3d's own sections (Sky, Tint,
  Sun & moon, Stars, Space, Assets, Advanced), first open and the rest
  folded, and what you open is remembered. Water and the cloud deck fold the
  same way. A schema declares sections as tosijs-3d does,
  `x-sections: [{ title, icon?, keys }]`, so a consumer's feature gets them
  identically; every feature heading is a collapsible header too. Folding is
  tosijs-3d 0.8.8's `foldSections` (tosijs-3d#99) and the sections are 0.8.9's
  (tosijs-3d#98), both asked for from here.
  `tests/property-sections.pw.ts` folds one section and opens another.

### Changed

- **`moon` and `sound` take their schemas from tosijs-3d** (`moonSchema`,
  `soundSchema`, 0.8.9, tosijs-3d#93/#95), the last two we described by hand.
  Both hand copies had drifted, so the ranges `validate` and the panel accept
  WIDEN: a moon's `size` now goes down to 0.05° (was 0.1°); a sound's
  `volume` to 2 (was 1), `refDistance` to 0–1000 m (was 0.1–100) and
  `maxDistance` to 0–10000 m (was 1–2000). A placed sound keeps our authoring
  defaults (looping, autoplaying, spatial, audible to 60 m).

- **Prettier no longer formats markdown** (tosijs-ui 1.16's rule,
  `requirePragma` for `*.md`). Markdown is authored prose; all Prettier did to
  it was rewrite it. This also ends the build-versus-format fight over
  `editor.md`, which is back in the format check.

### Fixed

- **Library pieces rendered flat white after the first rebuild**, for every
  kit: the pirate cove's Kenney pieces and the new Quaternius nature library
  alike. tosijs-3d's element teardown disposes any material no mesh in the
  scene still uses, and a library's source meshes are not in the scene (they
  live in its AssetContainer), so removing the last instance of a model
  disposed that model's shared materials out from under the library
  (tosijs-3d#102, filed with the trace). The editor rebuilds on every edit and
  load, so a kit lost its colour on the first one. Placed library instances
  now hand their materials back before their element is removed.
  `tests/rapid-edits.pw.ts` counts placed meshes left without a material
  (fails without the workaround). Present in 0.4.0.
- **The editor leaked, and a session slowed down the longer it ran.** Three
  causes, found in turn with heap snapshots and a per-trip probe:
  - tosijs-3d's `inputField` kept every field alive (tosijs-3d#96, fixed in
    0.8.9);
  - every widget bound to the document kept its panel alive, because
    tosijs-3d's `boundValue` never unsubscribes (tosijs-3d#100, still open).
    The editor now releases those subscriptions itself on every rebuild and
    on disconnect;
  - our own field group stayed attached after the editor left the page.

  Separately, a 12 s poll per removed piece, guarding against a tosijs-3d bug
  fixed in 0.8.1, was still running on every edit: 38 timers at 20 Hz per
  rebuild of the pirate cove, about 2,700 timer ticks a second after two
  visits. It is removed, and `tests/rapid-edits.pw.ts` holds the regression it
  guarded (a burst of edits settles at the same mesh count).

  Measured: per-visit listeners are flat (were +45), per-rebuild listeners
  flat (were +12), and the re-parent lane's 20 trips hold at 4–5 s (they
  slowed from 5 s to 40 s and failed). 0.4.0 had all of this.

- **Every page of the doc site ran its code twice**, which we had filtered for
  weeks as "Cannot redefine property: onBeforeViewRenderObservable, Linux
  only". tosijs-ui 1.16.0 (#191, our report) names the entry
  `hydrate-<hash>.js`, so the page and its chunks agree on one URL. Measured: 10
  errors and 2 shader-compile failures per load before, 0 and 0 after. The
  test filter that hid it is gone.

## [0.4.0] — 2026-09-26

A **minor**: the peer floor moved to tosijs-3d `^0.8.4`, and every url a
document carries is held to https — enforced, not only reported. Three review
passes shaped that rule; `reviews/0.4.0-*.md` record each.

### ⚠️ Breaking

- **`tosijs-3d` is now `^0.8.4`** (was `^0.8.1`). The cloud deck, the
  encoded galaxy, a world's own air, moons and live terrain climate are all
  0.8.2–0.8.4, and we develop against the floor. Two visible changes come with
  it, which upstream calls "visible, not breaking" and an author who tuned by
  eye will see anyway: the sun now runs a northern-hemisphere arc and
  `starfieldTilt` no longer moves it (0.8.3), and every `PRNG`-seeded output
  re-rolls (0.8.4, xoshiro128\*\* for the Mersenne Twister), so a seeded
  galaxy, cloud field or crowd looks different with the same document.
- **A feature's fetched URLs must be https too** (or relative). `starfieldData`, `starfieldCube`, `nebulaTexture`,
  `ground.texture`, `water.normalMap` and `clouds.model` are fetched by a
  reader's browser the moment a shared document opens, which is the threat the
  library rule exists for. New error codes `insecure-feature-url` and
  `unsupported-feature-url`. Possible now because upstream marks fetched
  fields `format: 'uri-reference'` (tosijs-3d#91, ours); keywords like
  `texture: 'checker'` pass.

  **Enforced, not only reported.** `validate` reports a refused url as an
  error, and the loaders refuse to fetch it: a refused library is never
  mounted, and a refused feature url never reaches its element. Before the
  0.4.0 review the rule existed only in `validate`, which runs after the
  libraries have already been mounted, so a document could still reach any
  host while this entry said it could not.

  **Classified the way the browser parses it.** `" http://evil…"` and
  `"java\nscript:…"` used to read as relative and pass. The browser's URL
  parser strips spaces and deletes tabs and newlines, so they resolve to http
  and script urls. A protocol-relative `//other.host/…` is refused too: it
  names another host and leaves the scheme to the page.

  **Fails closed.** A fetched field holding anything but a url string — an
  array, an object, a number — is refused, not stringified: the second review
  found `["http://…"]` passing every check while the element `String()`ed it
  back into a url and fetched it. `sound.url` is now marked as fetched too; it
  was the one built-in url the rule could not see. A default-deny test now
  requires every free-text string field of every built-in feature, nested ones
  included, to be marked fetched or listed with the reason it is not.

  **For your own features:** mark a fetched field `format: 'uri-reference'`
  (with `x-keywords` for any non-url values it takes). An unmarked field is
  not checked — the rule cannot know a string is fetched unless you say so.

  **What it covers, exactly:** the urls a DOCUMENT carries — its libraries and
  its pieces' feature fields. Not covered, deliberately: the address you load a
  document FROM (`loadEnsemble(url)`, `<tosi-ensemble src>` and `.load()`, the
  editor's `load()`), which is the embedding page's choice, not the
  document's; and link payloads, which no built-in fetches from (a consumer
  link kind that does is refused at bind but not reported by `validate`).

  **Known gap, in the editor:** refusing a url drops the field, and the element
  keeps whatever it last had — so typing an `http://` url over a working one
  leaves the old sky up rather than clearing it. Reported by `validate`, but
  the scene does not visibly change.

  **No localhost exemption.** `http://localhost` was allowed during 0.4.0's
  development, "because local development is not the threat". The review
  confirmed it applied on EVERY page, so a document opened on a public site
  could send plaintext GETs to the reader's own machine; every loopback
  spelling (`127.1`, `0x7f000001`, `[::1]`) normalises to it. Dropped: local
  development uses a relative url or `https://localhost`, which both pass.

  What the rule is NOT: a host allow-list. Any https host is accepted. It
  stops plaintext, script and data urls, not a document choosing an https
  server.

  **Migrating:** a document with an `http://`, protocol-relative
  or non-string library or feature url now loses that library or field at
  load, and `validate` says which. Serve it over https or make it relative.

- **A library url must be https** (or relative).
  `validate` reported nothing but "is it non-empty" before, so a shared
  ensemble could point a reader's browser at any host the moment they opened
  it, and `javascript:` or `data:` reached an element attribute unexamined.
  An ensemble is a document people share; that is the whole pitch, and it is
  also the threat.

  | url                      | verdict                                   |
  | ------------------------ | ----------------------------------------- |
  | `https://…`              | fine                                      |
  | `/kits/x.glb`, `./x.glb` | fine — relative, so it inherits the page  |
  | `https://localhost/…`    | fine — use it, or a relative url, locally |
  | `http://localhost/…`     | `insecure-library-url` — see above        |
  | `http://cdn.example/…`   | `insecure-library-url` (error)            |
  | anything else            | `unsupported-library-url` (error)         |

  **ERROR, not warning**, because the severity IS the contract: an editor
  shows everything and keeps working, a generator decides whether to emit. A
  warning would let a build ship a document that chooses its reader's network.
  So a document that validated clean under 0.3.0 can fail under this one
  without having changed — check your library urls before upgrading.

  `blob:` is deliberately not allowed. The editor's only `createObjectURL` is
  the file download, so no library url is ever a blob today, and admitting a
  scheme "just in case" is how an allow-list stops being one.

  Owner: _"we should require https in general."_ Related: tosijs#43, the same
  trust boundary one layer down.

### Fixed

- **Our doc site ran its own code twice on every page**, and it was blamed on
  Linux for three weeks. The page loads `hydrate.js?v=<hash>`; the code-split
  chunks import `../hydrate.js`. Two URLs, two module instances, so Babylon's
  once-only prototype patch threw
  `Cannot redefine property: onBeforeViewRenderObservable` and the `layer` and
  `line` shaders failed to compile. We had filed it upstream as tosijs-3d#78,
  "Linux/SwiftShader only, non-fatal", and filtered it in our tests — which is
  why nobody saw it happen on every machine. Measured by rewriting the page to
  the bare URL: 10 errors and 2 shader failures become 0 and 0. It is the build
  tool's to fix (tosijs-ui#191); corrected on #78, and the filter now names the
  real cause. **Not yet fixed** — this entry records that it is understood.
- **Renaming a piece typed every character twice** on tosijs-3d 0.8.4: `X`
  into `flagship` gave `flagXXship`. Renaming re-renders the property panel,
  and it did so inside the keystroke; 0.8.4's key routing then delivered the
  same key again to the field whose group had just been replaced. The rename
  now runs after the event (filed as tosijs-3d#94, since a key should never be
  delivered twice). The rename test types two characters and fails with
  `flagXXYship` when the rename is synchronous again; the property test now
  counts keys rather than checking one arrived.
- **The re-parent test runs twenty trips and is no longer `fixme`.**
  tosijs-3d 0.8.4 stopped leaking WebGL contexts (#79): one canvas, 74 meshes,
  no GL error, twenty times.

- **A document's galaxy never reached the sky.** `b3d-skybox` reads every
  starfield attribute once, in `sceneReady`, and the editor's backdrop has
  already made the sky by the time a document loads — so `starfieldData` was
  assigned to an element that would never read it. Zero requests for the data
  cube, a sky with no stars, no error. The skybox feature now re-mounts the
  element when one of those keys changes (tosijs-3d#88), and
  `tests/land-and-sky.pw.ts` asserts all six faces arrive; with the re-mount
  removed it failed with "no /sky/ requests at all". tosijs-3d 0.8.4 made
  those attributes live (#88) and the re-mount is gone again; the test is what
  says the upstream fix holds.

- **The sky panel's `azimuth` slider did nothing, and has gone.** The skybox
  writes it to a material property it defines with a no-op setter; upstream's
  schema also calls it degrees while the element calls it a fraction of a turn
  (tosijs-3d#86). A file that sets it still validates.

- **The rename test was skipped, and the TODO said it was covering the fix.**
  `piece-list.pw.ts`'s id-field test stayed `test.fixme` after the
  group-ordering fix landed, so nothing watched the one interaction that had
  just been repaired. Un-skipped — and it failed, on its own assertion rather
  than on the editor: a typed character lands at the CARET, so `X` into
  `flagship` gives `flagXship`, and the test demanded an id that still
  `includes('flagship')`, which no successful rename can produce. It would have
  been red on the day the fix shipped, for the opposite reason.

  Nothing about the editor changed here. What changed is that the claim is now
  true. A fix is not covered until the test covering it has run green once.

### Added

- **Moons.** A `moon` feature, one piece per moon, up to four: azimuth and
  elevation on the star sphere, size, colour, brightness. Its phase follows the
  real sun, so a moon near it is a crescent. Drawn by the sky, so it attaches in
  `link` — a moon listed before the sky in the file still lands inside it, and
  `land-and-sky.json` does exactly that to keep it tested. Its schema is ours
  until `moonSchema()` exists (tosijs-3d#93).
- **A world's own air.** The sky panel gains `atmosphere` (1 Earth … 0 the
  Moon: black noon, stars out, a hard sun), `dust`, `zenithTint`,
  `horizonTint` and `tintStrength` — a butterscotch Mars, a green alien sky —
  and the star look: `starfieldGain`, `starfieldFloor`, `starfieldTwinkle`.
  All from tosijs-3d 0.8.4, answering our #89.
- **The useful band on a slider.** A schema's `x-useful` is drawn as a shaded
  band on the track (tosijs-3d#83); the handle still reaches both ends.

- **The sky, the weather and the climate from tosijs-3d 0.8.3.** An ensemble
  can now describe a world like upstream's Land and Sky demo, and
  `static/ensembles/land-and-sky.json` does exactly that:

  - **Sky:** the atmosphere (`rayleigh`, `mieCoefficient`, `mieDirectionalG`
    beside `turbidity` and `luminance`), the night sky (`starfieldData` and
    `starfieldCube` — the encoded galaxy, hosted at pinned, versioned URLs,
    `https://3d.tosijs.net/sky/0.8.4/stars` and `…/nebula` (tosijs-3d#90) —
    plus `starfieldTilt`, the
    procedural `starfield`/`nebulae` counts and `starfieldSeed`), and the edge
    of space (`spaceStart`, `spaceFull`, `spaceColor`). The three decode
    parameters of the data cube are accepted but not offered: they describe how
    an asset was encoded, not a choice about a sky.
  - **`cloudDeck`**, a new feature: the layer of cloud you look up at, where
    `clouds` is the blobs you fly between. Coverage, altitude, thickening,
    cirrus, wind, evolve, orographic, colours, shadows. Its schema is
    upstream's `cloudDeckSchema()` (tosijs-3d#87, ours); retiring our
    hand-written copy found it had capped `altitude` at 5 km where upstream
    allows 12.
  - **Terrain climate:** `biomeTemperature`, `biomeMoisture`,
    `biomeVolcanicScale`, shown when `biome` is on.

- **Every shipped sample is validated, warnings included.** A new sweep fails
  on `unknown-feature` or `unknown-feature-key` in `static/ensembles/`, since
  in our own files either is a typo that renders as nothing. Falsified with a
  misspelt `starfeildTilt`.

- **A frequency slider says what it means.** tosijs-3d's scene schemas mark
  `terrain.grossScale` and `detailScale` with `x-unit: '1/m'` and
  `x-wavelength: true`; the panel now reads both, so the slider's readout is
  `0.015 1/m ≈66.7 m` instead of `0.015`.

  That field is the reason the annotation exists — a number called a _scale_
  that gets SMALLER as the hills get BIGGER. Owner, filing it upstream: _"it's
  not at all obvious when a scale is actually a frequency and where the useful
  values are."_ The reciprocal UNIT is parsed out of `x-unit` rather than
  annotated separately, because a second annotation is a second thing that can
  disagree with the first.

  Any number with an `x-unit` gets it on the value too — `radius` peeks as
  `1000 m`. Numbers without one keep `slider3d`'s own step-derived formatting;
  overriding every readout to fix two would be a much larger change than the
  one being made.

  **`x-useful` is read by nothing, on purpose** (tosijs-3d#83). `slider3d`
  takes a `min` and a `max` and has nowhere to put a soft band, and both local
  options are wrong: narrowing the track makes a documented range unreachable,
  and a glyph in the readout invents a vocabulary the panel has nowhere else.
  The `FieldSpec` comment says so where a reader will look. Measured, the
  urgency is low — both annotated fields are also `x-scale: 'log'`, where their
  useful bands already occupy 32% and 25% of the travel, so the pathology is
  already fixed and only the _showing_ is missing.

  Pinned by two tests that each cover what the other cannot: `numberReadout`
  under `bun test` for the arithmetic, which cannot see whether `format` is
  wired to anything, and `tests/schema-readout.pw.ts` hovering a real slider
  for what an author sees, which cannot cover the arithmetic. Both fail with
  the single `format:` line removed.

### Changed

- **A game's bundle grew 8.2 → 9.3 kB gzipped (+13%)**, and the format kernel
  alone 2.2 → 2.8 kB. That pays for the url policy, fetched-field
  detection, the cloud deck, moons and the wider sky and terrain panels. The
  size test now prints the number it checks. It used to be silent until its
  14 kB ceiling, which is how this growth went unreported until the 0.4.0
  review measured it.

### Documentation

- **Markdown is Prettier-default again — the single-quote override is gone.**
  It existed because tosijs-ui's live-example parser accepted only
  `'single-quoted'` import specifiers while Prettier normalises fenced code in
  `.md` to double, so formatting the docs silently turned every runnable
  example into a display-only one. That is how the README's headline example
  sat unrunnable for the life of the repo, naming a function this package has
  never exported.

  Fixed upstream in tosijs-ui 1.14.0 (#141), which we have been on since 0.3.0.
  Every fence in the repo is now double-quoted.

  Checked as a pair rather than a single green run: the build's live-example
  checker reported **one** unrunnable block with the override on and the **same
  one** with it off — MIGRATING.md's `./prefab`, which is manta's
  pre-migration code and cannot resolve by design — and `doc-tests.pw.ts`
  stayed green. One run after the change would not have told "double quotes
  work now" apart from "nothing ran".

## [0.3.0] — 2026-09-13

A **minor**: the peer floor moved, which is a decision about who gets broken
(`src/peer-range.test.ts`).

### ⚠️ Breaking

- **`tosijs-3d` is now `^0.8.1`** (was `^0.7.8`) and **`tosijs` is `^1.10.1`**
  (was `^1.7.8`). Both are floors we develop against, not versions we merely
  tolerate, so an adopter must move with us.

  Taken deliberately rather than deferred: 0.8.0 carries `scene.whenDisposed`,
  which we had already written the editor against, and the `handleX` rename,
  whose old spelling is removed in 0.9. Sitting on the old floor only makes the
  same migration bigger later.

- **`validate` and `buildEnsemble` report problems on documents that used to
  come back clean.** Three new codes: `no-placer` and `no-body` at severity
  **error**, `meshes-unchecked` as a warning. All three are honesty fixes — the
  old silence is what let manta-recon see "20 of 20 built, zero problems" and
  no geometry — but a consumer whose gate is
  `problems.some((p) => p.severity === 'error')`, which is the DOCUMENTED gate,
  behaves differently on upgrade.

  This sits in Breaking rather than in Fixed because that is where somebody
  deciding whether to take the version will look. Nothing about a document
  changed; what changed is what we are willing to say about it. See
  MIGRATING.md.

### Added

- **`sceneFloorplan` / `floorplanDiff` — visual regression without pixels.** A
  structural snapshot of what the camera can see, at world geometry, and a
  named diff between two of them.

  Tonio's observation about `tosijs-floorplan`, applied to a renderer: floorplan
  compares a DOM page as `{caption, bounds}` records rather than as an image,
  and **a scene graph already is that data** — Babylon keeps an authoritative
  post-culling draw list because it has to. An image diff reports "3.2% of
  pixels changed" and leaves you to decide whether antialiasing moved or the
  ground did; this reports `ground: moved (0,0,0) → (0,-12,0)`. Tolerance is a
  number you set rather than a rendering artefact you fight.

  It deliberately does not capture colour, material or lighting — it makes the
  LAYOUT claim, not the appearance one. What it buys is that layout no longer
  has to borrow the picture's flakiness in order to get checked.

  The split is the tier argument in one module: taking the snapshot needs a
  real renderer and lives in a fence; deciding what changed is pure data and
  runs in `bun test` in a millisecond. The fence uses it for the assertion an
  editor most needs and could least make — **a rebuild must not move the
  picture** — since it rebuilds on every edit.

- **Feature tests as ` ```test ` fences, next to the features they test.**
  tosijs-ui's doc browser runs every page-with-tests in hidden iframes and
  resolves `window.__docTestResults`, so one navigation gates the corpus —
  `tests/doc-tests.pw.ts` is now the whole browser lane, and Playwright's job is
  reduced to driving a browser and reading one promise. The assertions live in
  the docs, run in a plain browser, and are visible to a human who refreshes the
  page: the same signal, automated rather than replaced.

  `runtime/features-scene.ts` tests the scene primitives in ISOLATION and in
  COMBINATION, which immediately mattered — `sun.intensity` stops being the
  light's intensity once a `skybox` is in the same ensemble, because the skybox
  takes ownership of the day/night cycle and treats the authored number as a
  multiplier. A per-feature unit test cannot see that; it is a property of the
  pair.

  It also carries the cheap stand-in for "does it look right":
  `scene.getActiveMeshes()` is the post-culling draw list, so a non-empty one
  means the camera is pointed at geometry being rendered this frame. That
  catches "it built fine and the page is black" — an empty scene, a camera
  facing the wrong way, a floor below the eye — none of which a mesh count or a
  problems array can see, and without the flakiness of comparing screenshots.

- **Two defects in the README's most-read example**, found by the corpus's free
  "example loads without error" test within a minute of switching it on: it had
  never run, and it named `registerBuiltInFeatures` — a function this package
  has never exported. The cause was quoting, of all things (tosijs-ui#141), and
  `.prettierrc` now pins single quotes in markdown so `bun format` stops
  re-breaking it.

- **A scene lane — real Chromium, real WebGL, asserting the renderer.**
  `tests/*.pw.ts`, run with `bun run test:scene`. Everything else here runs
  under happy-dom, which has no WebGL, no layout and no render loop, so
  CLAUDE.md has said all along that what the features actually DO was unchecked.

  The cost of not having it is measured rather than theoretical: in one week, a
  `smart` turret that never led its target, an `underwaterFog` toggle writing a
  boolean to a number, an ambient `preset` naming something the element falls
  back from, a fog `mode` that rendered its opposite, and a `placePiece` that
  placed nothing while reporting 20 of 20 built. Every one was found by
  adopting a schema or by a consumer. None by a test, because no test could see
  a scene.

  WebGL2 headless was verified BEFORE anything was built on it, since the lane
  is worthless without it: SwiftShader, 49 content meshes, three lights, zero
  page errors. It covers the standard scene's sun, fill, skybox, camera, ground
  extent and fog mode/density, each read from the FILE rather than hard-coded so
  editing the sample cannot leave the test asserting history.

- **The piece list is a filtered table with per-row actions.** One field
  narrows hundreds of rows; a row's ⋯ offers Enable/Disable, Duplicate and
  Delete.

  The filter reaches the LIVE tables through `setFilter` rather than
  re-rendering the panel, which is the whole reason the feature had to be
  upstream (tosijs-3d#67, ours): re-rendering would discard the scroll
  position, the selection and the focus index the table owns — and the field
  itself, mid-word. Measured: filtering out the selected `flagship` left it
  selected, and it came back when the filter cleared. Hiding is a view state.

  Delete and Duplicate run the REGISTERED commands rather than reimplementing
  them, so a consumer that replaces `delete` replaces it here too and the undo
  entry reads the same however it was invoked.

  ⚠️ **`kind: 'icon'` is deliberately NOT used**, though that is what we asked
  #64 for. An icon column reads its value as an `iconGlyph` NAME, and our
  feature icons are EMOJI — `registerFeature({ icon: '☀️' })` is the registry's
  contract, and it is what lets a consumer's own feature appear in this list
  with a glyph the editor never knew about. Names would make every consumer
  register an SVG icon too, to gain nothing an author can see.

- **The kit shelf says it is loading.** The insert palette opens listing
  whatever is already mounted — usually the ensemble's own one library — and a
  few seconds later silently became four. Nothing marked the gap, so the honest
  reading of the first frame was "this kit is all there is" (tosijs-3d#60,
  ours). Measured with cache-busted kit URLs: "loading 4 kits…" up from 1.0s to
  2.0s, then gone. It clears on failure too — a spinner that never stops is a
  lie about work still being done.

- **The schema dispatch is pinned by test.** `x-widget: 'curve'` and
  `'light-program'` have never run in this repo — the lamp hands its whole
  `settings` field to `lightEditor3d`, so the nested curves never reach the
  dispatch. They are not dead code: they are the receiving end of a contract,
  and the first schema to use one will come from OUTSIDE (a consumer's feature,
  or tosijs-3d's `provinceClimateSchema()`, whose three channels are curves
  today). That is exactly the arrangement where a broken branch is found by
  somebody else, months later, as "the panel shows a label where a curve should
  be".

- **Strings are editable, including colours.** This branch rendered a muted
  label — "show the value rather than hide the field", pending the SVG
  keyboard. The keyboard has been available since 0.7.4 and the label stayed,
  so every string property in every scene feature was read-only:
  `ground.texture`, `water.normalMap`, `clouds.model`, and — once we adopted
  tosijs-3d's own scene schemas — seven colour fields, four on the sky alone.

  ⚠️ A colour deserves better than a hex field and there is nothing to give it:
  tosijs-3d has no colour control at all, and its own `skyboxSchema()` declares
  four `format: 'color'` properties its widget set cannot edit. Filed as
  tosijs-3d#72 rather than hand-rolled — a widget belongs to its owner.
  `x-widget: "color"` is preserved so a picker drops in without touching a
  schema.

- **The format kernel is pinned as engine-free and DOM-free.** It has been true
  in practice — `placePiece` deliberately does not default to `placeMesh` so
  `build.js` imports under plain Node — but nothing was checking it, and the
  layering question in #9 wants to build on it.

  Measured: the format layer alone is six modules, 13.71 KB, zero Babylon, zero
  tosijs-3d, zero DOM globals, and it validates a document under plain Node 22.

  The existing "no engine binding" test could not have caught a regression: it
  marks the engine EXTERNAL, so a format module importing tosijs-3d leaves an
  untouched import statement and still passes its marker checks. The new
  assertion looks for the import SPECIFIER, which is exactly what external
  leaves behind — with a companion asserting a runtime placer DOES import
  tosijs-3d, so it cannot pass vacuously.

### Changed

- **The sky's `realtimeScale` is a log slider with a zero stop, not a cycler.**
  The named-decade enum (`Off / realtime / 10× / 1 min/s …`) stood in for a
  control that could span 0..3600 and still reach zero, and 0.8.0's `slider3d`
  has one (tosijs-3d#62, ours) — which is how upstream's own `skyboxSchema()`
  already spells it. `schema-panel` reads `x-zero-stop`. A still sky is still
  the default, because an ensemble is a static description and has to be
  reproducible.

- **Callbacks passed to tosijs-3d widgets are `handleX`.** `handleChange`,
  `handleSelect`, `handleClick`, `handleCommit` — at every call site in
  `ensemble-editor.ts` and `schema-panel.ts`, and on `SchemaPanelOptions`
  itself, which is ours.

  Both spellings work through tosijs-3d 0.8.x and `onX` is removed in 0.9, so
  this is not urgent — but a _half_-migrated codebase is what caused three of
  the bugs 0.8.0 fixed upstream, where one widget took `handleChange` and its
  neighbour took `onChange` and neither complained about the other. Renaming
  ours too means there is no longer a spelling question to get wrong.

- **`scene.whenDisposed` is no longer optional-chained.** It was written before
  the method existed (tosijs-3d#22), and `?.()` meant a missing method left the
  editor silently never observing scene disposal — precisely the failure the
  callback exists to prevent, arriving as nothing at all. The peer floor now
  guarantees it.

- **`src/editor/tosi-store.test.ts` asserts the FIXED behaviour of a held
  proxy.** tosijs 1.9.2 fixed tosijs#35 (ours): `.value`, `valueOf()` and
  `toJSON()` follow the path now instead of returning the object the proxy was
  created over. The test pinned the bug, so the upgrade is what failed it —
  which is what a test like that is for. `_store` stays a getter.

- **The licence is Apache-2.0, and there is now a file.** `package.json` said
  `MIT` and no `LICENSE` shipped at all — which is neither of the two things a
  licence has to be: present, and the same as the rest of the ecosystem.
  `tosijs`, `tosijs-ui` and `tosijs-3d` are all Apache-2.0. Caught by the
  mechanical release gate, and the canonical Apache text is used rather than a
  reworded one.

- **`peer-range` exemptions now carry a reason, and `@babylonjs/core` has one**
  — tosijs-3d owns that range and we only re-declare it, so the floor rule that
  applies to `tosijs` and `tosijs-3d` would be a false positive here.

### Fixed

- **The safety filter added above deleted real content, and the re-review
  caught it within the hour.** `declaredConfig` narrowed a feature's config to
  the keys its SCHEMA declared — but for a scene feature that list is
  **editorial**: `pick()` chooses which properties an author sees in a panel,
  17 of terrain's 30, leaving `poolSize` and `fillBudget` out as engine tuning.
  It is the wrong list for deciding what a DOCUMENT may carry. Measured:
  `terrain { surfaceType: 'torus', majorRadius: 500, minorRadius: 80 }` came
  out as `{ surfaceType: 'torus' }` — the panel offering a torus while the
  format refused to carry its two dimensions.

  A safety filter that silently deletes what it was protecting is worse than
  the injection it was added to stop. The allow-list now comes from
  `x-accepts`, the element's FULL upstream property set, so `majorRadius`
  survives and `innerHTML` still does not.

  ⚠️ **And it is no longer silent.** `validate` reports every dropped key as
  `unknown-feature-key` (warning), because a key that vanished on the way to
  the scene looks exactly like a feature that does not work — which is the
  failure this repo keeps fixing.

- **A link's scalar payload was boxed and then narrowed away.**
  `links: [{ from, to, delay: 1.5 }]` is the documented scalar convention and
  arrives as `{ value: 1.5 }`; narrowing that against a schema declaring
  `delay` handed the feature `{}`. It narrows BEFORE boxing now — a scalar was
  never a key an author wrote, so there is nothing to check it against.

- **Every property-panel text field was outside the keyboard group, and
  keystrokes landed on the selected piece's POSITION.** The editor's only
  `ui.fieldGroup` was built from the piece's position, rotation and scale
  vectors; `attach()` makes tosijs-3d's window key listener return early for
  everyone and routes the key to the GROUP's active field. Measured against the
  real 0.8.1 modules: focus X, tap the colour field (two lit carets), type
  `123` → the colour field's `handleChange` fired **zero** times and the vector
  committed `{ x: 1123 }`.

  The tap / on-screen-keyboard route always worked, which is why "strings are
  editable now" read as true. `schemaWidgets` reports the fields it created,
  the panel folds them into its group, and the tool-options panel collects into
  the same one — the properties panel renders last and is where the group is
  built. Same OUT-parameter shape as `boundKeys`, for the same reason: the fact
  belongs to the widget that made it.

- **Editing an already-set string or colour property wrote NOTHING.** Found by
  the pre-release review and the reason it returned BLOCK — it is the release's
  own headline editor entry, "strings are editable now, including colours".

  `ui.inputField` types `value` as `string`, so the string/colour branch cannot
  bind a box. The editor, meanwhile, skipped its own write whenever a box
  EXISTED for the key — a rule it re-derived from `boundIfSet` rather than
  learning from the widget. The two agreed by inspection until a branch got a
  box it could not use: guard declines, widget never writes through it, no
  error. Ten fields across the registered scene schemas, and shipped samples
  hit it on open (`standard-scene.json` sets `ground.texture`,
  `pirate-cove.json` sets `light.diffuse`). Unset fields wrote once, then died
  at the next panel rebuild.

  ⚠️ **This is the same defect as "unbinding those fields stopped them writing
  at all" above, in the other direction, and the comment written at the time
  named re-deriving the rule as the cause.** It got re-derived anyway. So
  `schemaWidgets` now REPORTS the keys it actually bound, through a
  `boundKeys` set it fills as each branch uses its box, and the guard reads
  that fact instead of recomputing the rule.

- **A feature's config was written verbatim onto DOM elements, so an ensemble
  file could execute script in the host page.** Ten of thirteen scene features
  hand their config to an element as `{...cfg}` or through `updateAttrs`, and a
  tosijs element creator applies unknown keys as PROPERTIES. Confirmed
  executing in real Chromium:

  ```text
  b3dLight({ intensity: 0.9, innerHTML: '<img src=x onerror=…>' })
    -> <tosi-b3d-light><img src="x" onerror="…"></tosi-b3d-light>
  ```

  Nothing gated it: `parseEnsemble` is `JSON.parse` plus `Array.isArray`,
  `validate` checks only that the feature NAME is registered, and no schema set
  `additionalProperties`. Opening a file somebody shared ran script in the
  page's origin — which holds every `ensemble:*` draft, and the host app's
  session wherever `<tosi-ensemble>` is embedded. Latent since 0.2.0; what
  changed is that this release made scene features the documented authoring
  surface.

  `declaredConfig` narrows a config to the keys its schema declares, applied on
  all three roads from document to element: `bind`, link `bind`, and the
  editor's live `update`. An ALLOW-list, because the set of dangerous property
  names is not enumerable — `innerHTML`, `outerHTML`, `srcdoc`, every `on*`,
  and whatever an element adds next. The schema is already the exact list of
  what a feature accepts, so a key outside it is one no author could have set
  through the editor either. `src/runtime/hostile-input.test.ts` is its
  anti-vacuity companion, confirmed to fail without the filter.

- **A PARTIAL library mount read as "checked", and accused good content.**
  `meshesByLibrary` only records a library that ANSWERED, so one slow or
  404ing kit out of several left a non-empty Map — therefore checkable,
  therefore no `meshes-unchecked` warning — and every mesh in the missing kit
  came back `unknown-mesh` at severity **error**. The exact false accusation
  the skip exists to prevent, arriving through the door marked checked.
  `city-block.json` is a shipped four-library ensemble that does this.

  The hole was in the honesty warning added earlier in this same release. It is
  per-library now: a declared library that answered with nothing is named in
  the warning, and the union fallback for unqualified pieces is suppressed
  while any declared library is still missing. The editor passes the MAP and
  the library list rather than a flattened Set, which had thrown away the
  attribution that makes a qualified piece checkable at all.

- **`_renderChrome()` re-entered itself on the Insert tool.** `_mountShelf()`
  runs inside `_renderLibraryPalette`, which `_renderChrome` calls — so the
  redraw it fired rebuilt the panel stack mid-pass. Seven panels, palette and
  properties doubled, for the whole shelf load; and because `_renderProperties`
  detaches the field group before re-attaching, the outer pass detached the
  inner panel's keyboard: **a visible property panel whose inputs were wired to
  nothing**, in exactly the window the new spinner exists to be honest about.
  Deterministic rather than racy, and live on the documented four-kit demo.
  Deferred to a microtask. The comment claiming the mount "may resolve
  synchronously from cache" described something an `async function` cannot do.

- **`floorplanDiff` paired same-named meshes by array index**, so two barrels
  swapping creation order across a rebuild reported two `moved` changes for a
  pixel-identical picture — in the module whose entire selling point is
  non-flaky signal. `sceneFloorplan` sorts by name only and `Array.sort` is
  stable, so same-named records keep scene order, which the module's own
  comment calls non-visual and refuses to report on. It matches by PLACE first
  now; only what cannot be matched in place is movement.

- **Scene-derived mount records survived a scene disposal.** `_shelfMounted`
  was never cleared in `_onSceneDisposed`, so after any disposal the Insert
  palette stayed permanently empty — with no spinner, because nothing thought
  there was anything to load. A re-parent hands us a brand new `<tosi-b3d>`
  with a brand new Babylon scene, and everything cached from the old one is
  rubbish; that lesson was recorded for `_sceneReady` and not applied here.

- **The barrel does not import under Node, and this release had started saying
  it does.** `node -e "import('./dist/index.js')"` throws
  `ReferenceError: HTMLElement is not defined`, because the entry exports
  `ensembleEditor` — a custom element — and evaluating it needs a DOM.
  `dist/runtime/build.js` and `dist/format/validate.js` both import fine, which
  is what `placePiece` not defaulting actually buys.

  **Same shape as v0.1.3** ("the published package could not be imported by
  Node at all"), and it recurred because every deep-import test was green both
  times. The docs now name the deep import a generator should use, and
  `src/node-import.test.ts` pins all three facts — including that the barrel
  does NOT import, so nobody "fixes" that by moving the editor into a game's
  runtime.

- **`libraryUrl` computed its library name twice and disagreed on whitespace**,
  so a url with spaces mounted under one name and was offered in the palette
  under another. One definition now. (Both halves were added earlier in this
  same release; the review caught them within the hour.)

- **An attribute that had no type, for as long as it has existed.** tosijs
  1.10.0 removed `Component`'s `[key: string]: any` index signature
  (tosijs#36), which propagated to every subclass and made any misspelling on
  `this` compile. One thing fell out of it here: `seabed` is in the editor's
  `initAttributes` and never got a matching `declare` line, so `this.seabed`
  typed as `any`.

  Nothing was broken at runtime — but the same omission on a name that did NOT
  exist would have compiled just as quietly, which is the worst shape a type
  error can have: the tool that exists to catch it reports success.

  Both components now type their attributes FROM the values, so there is no
  second declaration to drift:

  ```ts
  export interface EnsembleEditor
    extends ComponentAttrs<typeof EnsembleEditor.initAttributes> {}
  ```

  ⚠️ Not `withAttributes()`, which is what tosijs's own migration note
  recommends. Its return type is not nameable from `'tosijs'`, so declaration
  emit fails with TS2742 and `bun run build` refuses — filed as tosijs#38,
  already fixed upstream and unpublished. `bun run build` running the SECOND
  typecheck is the only reason we know; `bun run typecheck` passes either way.

- **The peer-floor test guarded one peer of three.** It has said since 0.1.0
  that we develop against the FLOOR of the range we advertise — because that is
  how 0.1.0 shipped a symbol its own range did not guarantee — and it only ever
  checked `tosijs-3d`. Meanwhile the `tosijs` floor was raised by hand twice in
  one day with nothing checking it, and `tosijs` is precisely the dependency
  whose types we compile against.

  It now loops over every peer, with an exemption list that must carry a
  reason. It failed on its first run: the `tosijs` devDependency was a caret,
  free to float above the floor on any install, exactly as the comment in that
  file warns.

- **A load was overtaken by the page's own `src`.** The mount defers, sets
  `_loadedSrc` and starts fetching — a guard about STARTING a load, not about
  it landing. So an editor on a page with `src` accepted an explicit `load()`
  and then silently replaced the result when the older fetch resolved:

  ```
  t=102ms   ensemble.name  "standard-scene"   ← the explicit load
  t=870ms   ensemble.name  "pirate-cove"      ← the mount's, landing
  ```

  This is 0.1.2's data loss through the other door — that fix stopped a second
  load from STARTING, and nothing stopped the first from FINISHING. `load()`
  carries a generation now and discards a superseded result, checked twice
  because `mountLibraries` awaits as well. The newest REQUEST wins, not the
  fastest response. Found by the scene lane on its first run.

- **A log-scaled value was rounded to death when a file was opened.** Rounding
  is three decimals, which is a LINEAR idea, and fog density runs `0 .. 1` with
  everything anyone wants below `0.01`. So `standard-scene.json`'s authored
  `0.0015` became `0.002` in the document — a 33% change, applied on OPEN,
  before any edit — and the renderer got the rounded value, so the file, the
  document and the picture disagreed with nothing to say so. Terrain's
  `grossScale` sits one decimal from the same fate.

  `x-scale: 'log'` already says a quantity is multiplicative, so it now also
  says how to round it: `roundSignificant` keeps three significant FIGURES.
  `0.0015` stays `0.0015`, `20.651162790697676` still becomes `20.7`.

- **`buildEnsemble` reported "20 of 20 built, zero problems" and put no
  geometry in the scene** (manta-recon#3). `pieces` counted every piece it
  REACHED, not every piece it gave a body to, so a caller could not tell
  "built" from "recorded" — which is the one thing that number is for. 0.2.0's
  link phase produced a second witness for the same fault: every `LinkEnd`
  arrived with `element` and `node` both empty, for pieces the map counted as
  built.

  The cause was one word. `placePiece` was destructured with **no default**
  while its own doc comment said it defaulted to `placeMesh`, and it is invoked
  as `placePiece?.(…)` — so for any caller who did not pass one, every piece
  was recorded and none was placed. Nothing here could notice: all three call
  sites in this repo pass it explicitly and every test stubbed it. Two of our
  own tests were, it turns out, asserting that silence.

  ⚠️ **It still does not default, and now says so.** `placeMesh` imports
  tosijs-3d, which needs a DOM at module load, while `dist/runtime/build.js`
  imports cleanly under plain Node — measured — which is what lets a generator
  validate and build headlessly. The DOM dependency is the caller's to declare.

  What changed is that omitting it is no longer silent, and the check is on the
  OUTPUT rather than the option: a piece that names a mesh and ends with no
  body is reported as **`no-placer`** (nothing was supplied — one problem, with
  the fix in it) or **`no-body`** (the placer declined this piece, usually a
  mesh that is in no mounted library). A piece with no mesh is not reported —
  an environment primitive IS its feature — and neither is a disabled one.

  `MIGRATING.md` now shows the whole call.

- **A pass and an absence were the same report.** `validate` skips unknown-mesh
  checking when it has no `meshes` set — deliberately and documented, because
  "a validation error that is really a loading race is worse than none". That
  is right, and it left the caller unable to tell _checked and clean_ from _not
  checked_: an ensemble full of typo'd mesh names passed silently, and a gate
  reading `problems.length === 0` was told everything was fine. Named by
  manta-recon in #3 alongside the placement fault.

  **`validate` now emits a `meshes-unchecked` warning** when pieces name meshes
  and nothing could verify them, naming the libraries the caller asked for. A
  warning rather than an error, because skipping really is correct during a
  load race — the defect was saying nothing, not the skipping.

  ⚠️ In `validate`, not only in `buildEnsemble`, which is where the first pass
  put it. manta-recon measured the silence in a DIRECT call — `validate(bogus)`
  → `[]` with a deliberately misspelled mesh — and that is the caller who most
  needs telling: a generator has no scene, so no mounted libraries, so nothing
  to derive a set from. `buildEnsemble` still derives one when it can and
  passes it through, so a build warns only when it genuinely could not look.

- **An EMPTY mesh set accused every mesh of being unknown.** A library that
  answered with no names, or a `meshesByLibrary` that found nothing mounted,
  produced `unknown-mesh` for every piece in the document — the exact
  false-accusation case the skip exists to prevent, arriving through the door
  marked "checked". An empty set now means _cannot check_, and routes to the
  warning. Found by writing the test for the warning above.

- **The scene schemas were hand-copied, and every kind of drift was silent.**
  Ranges, units, enums and log scales for the ten scene primitives now come
  from `tosijs-3d`'s own `sceneSchemas` (tosijs-3d#63, our ask). Adopting them
  turned up four more controls that could not do what they said:

  | ours                             | the element                             |
  | -------------------------------- | --------------------------------------- |
  | `water.underwaterFog: boolean`   | a NUMBER 0..1 — the toggle wrote `true` |
  | `ambient.preset` default `birds` | unknown preset → falls back to `motes`  |
  | `ambient.where` default `air`    | not in `always \| underwater \| above`  |
  | `fog.mode` offered `none`        | unknown mode → falls back to LINEAR     |

  So the fog setting an author picks _in order to see the horizon_ rendered
  linear fog, and the ambient default named a preset that does not exist. None
  of it was reported by anything.

  `migrate()` rewrites all four in a file already written, because a migration
  exists to make a document say what it already does. `"none"` becomes
  `"linear"` and the note says to delete the piece if no fog was the intent —
  that call is the author's.

  Two things stay ours and are documented as decisions rather than copies:
  **which** properties an author sees (`terrainSchema()` has 30, of which five
  are engine tuning) and a handful of authoring defaults. A test pins both:
  every key we name must still exist upstream, and we may not restate a range,
  unit, enum or scale — with exactly four listed exceptions.

  The sky panel went from 6 properties to 11. Nobody had decided to drop the
  other five; they were simply never copied.

- **A property the document had not set displayed as the BOTTOM of its range.**
  The sky panel read `latitude -90` and `luminance 0` while the element sat at
  40 and 1. `box(key)` answers for any addressable key, set or not, and a box
  over an absent path has no value — so `?? spec.default` never ran, because a
  box is an object and `??` only falls through on nullish.

  That is a control that LIES rather than one that does nothing, which is
  worse: it invites trust in a reading nothing produced. Visible now because
  adopting the upstream schemas took the sky to eleven properties of which an
  untouched file sets two.

- **…and unbinding those fields stopped them writing at all.** The fix above
  left the write path still asking `this._box(key)` directly, which answers for
  any addressable key — so every unset field read correctly and silently
  refused to be edited. One rule in two expressions that agreed by inspection
  until one of them changed; they are one function now. Caught in a browser by
  dragging a field the document did not set, which no test here would have
  done, because both halves were individually right.

- **A `smart` turret never led its target, and under tosijs 1.9 it aimed at
  `NaN` instead.** `presets/combat` wrote `smart: "on" | "off"` to
  `<tosi-b3d-turret>`, whose `smart` is a NUMBER — a 0..1 skill curve, where
  lead ramps to full by 0.5 and gravity-drop compensation by 1.

  tosijs used to discard a wrong-typed write to an `initAttributes` prop
  **silently**, so `smart: true` in an ensemble had always been a no-op and
  nothing anywhere said so. tosijs 1.9 warns and **applies** the value instead,
  which turned the dead write into `Math.max(0, Math.min(1, "off"))` → `NaN`
  through the aim maths — for both spellings.

  The boolean stays in our schema and maps to the curve's endpoints. Found by
  the upgrade: the new warning names the element, the prop and the value, which
  is the whole argument for the change upstream.

  ⚠️ **This is the project's own rule again** — _verify the OUTPUT, not the
  mechanism_. The attribute was set, the element accepted it, the tests passed,
  and the turret aimed exactly where it would have with no `smart` at all.

- **The drift test caught upstream agreeing with us.** tosijs-3d 0.8.1 added
  `x-scale: log` to `terrainSchema()`'s `radius`, which we had been overriding
  for the same reason — so the override stopped being a deviation and became a
  restatement, the one thing `scene-schemas.test.ts` exists to forbid. It
  failed on the upgrade and named the stale exception.

  That is the test working in the direction nobody designs for: not "upstream
  broke something" but "upstream fixed something and your workaround is now
  noise". 0.8.1 also answered tosijs-3d#66 directly — `grossScale` and
  `detailScale` now carry `x-unit: '1/m'` and `x-wavelength`, so the schema
  says outright that they are FREQUENCIES, which is what we got wrong twice by
  hand.

- **`EnsembleEditor.libraryUrl` was declared, documented and never read** (#10).
  It appeared exactly twice in `ensemble-editor.ts` — once in the class doc's
  usage example, once in `initAttributes` — with no third occurrence, so no
  `<tosi-b3d-library>` was ever created. An editor mounted exactly as the docs
  show came up with zero library elements, `getNames()` 0 and an empty insert
  palette, while the `.glb` served a perfectly good 1.29 MB. Measured by a
  consumer, not by us.

  The failure had the shape this project keeps warning about: it mounted, it
  rendered a backdrop, and it reported `no-pieces` — an accurate, unrelated,
  **reassuring** message. Nothing said "no library", so the reasonable
  conclusion was bad content. And it is the prop a first-time adopter is most
  likely to use, because it is the one in the doc example.

  It mounts EAGERLY, unlike the kit shelf, and that is the distinction between
  them: the shelf is what an author may INSERT from and costs megabytes nobody
  asked for, so it waits for the palette; this is what the ensemble's pieces
  RENDER from, so waiting means every piece is a placeholder box. A
  `libraryUrl` with no `library` takes its name from the file's basename.

  Nothing else needed changing — `_rebuildWhenLibraryReady` already polls
  `libraryNames(ensemble, this.library)`, so the wait for this library had been
  written and was correct. Only the mount was missing.

  `tests/editor-library.pw.ts` asserts the output the consumer measured,
  inverted: the element exists and the scene can NAME meshes from it. Confirmed
  to fail without the fix, because "the attribute is set" was always true and is
  exactly what made this invisible.

- **The milestone 1 gate had been silently skipping since it was MET.**
  `manta-mvp.test.ts` reads a sibling checkout and skips when absent — right,
  because a test needing somebody else's working copy is not one anybody else
  can run. But it hard-coded `static/prefabs`, and manta-recon renamed that
  directory to `static/assemblies` as part of completing the migration. So the
  gate stopped reporting at the exact moment it started passing, and a skip read
  as a pass in the summary line.

  It now looks for either name. **The gate is met**: manta-recon has deleted
  `prefab.ts` and `prefab-runtime.ts`, depends on `tosijs-3d-ensemble`, and all
  four of its assemblies load through this package — 13 assertions, zero
  migration changes needed on any of the four files.

### Documentation

- **`TILES.md` — tile-based maps, planned against the real Kenney kits.** Edge
  codes and rotation as data; the three loci on a lattice (face, edge, vertex)
  and why the two tile families are duals; what the 3D extension does to that
  duality; seeded variety with the seed as the consumer's to override; an
  ensemble as a resource for another ensemble; where baking may and may not
  happen. A plan, not an implementation — and the milestone list says what
  "done" means for each step.

- **SPEC gained "How an ensemble meets the world"** — `placement` as declared
  metadata, in four modes, so an engine placing an ensemble in a larger context
  knows what the origin MEANS. Three positions in it are load-bearing: it is a
  DECLARATION rather than a placer (resolving it here would mean this package
  knows what terrain is), it is a promise that the origin is the contact point
  (which makes it weakly checkable), and it applies to the ROOT of a build only
  (nesting is a black box).

  The angle question is recorded as advisory and shaped as a NUMBER rather than
  a verb: the engine placing the thing has the strongest opinion, so a
  requirement ("ground within 4° across 12 m") is useful to a site selector, a
  terrain modifier and an after-the-fact check, where `tilt: true` is useful to
  none of them.

  Also records that **the insertion API cannot do this yet**: `BuildOptions`
  offers `origin` and nothing else, and the placer contract has no slot for an
  orientation to arrive in.

### Known limitations

- ⚠️ **The doc-test corpus gate is not running.** tosijs-ui 1.14 removed
  `doc-browser` from the barrel and documents `import 'tosijs-ui/doc-browser'`
  as the fix — but that module has no top-level side effect, so the import is a
  no-op the bundler removes. Measured on a clean build: `tosi-tests-done`,
  `pagesWithTests` and `createDocBrowser` are all absent from the emitted
  bundle while `live-example`'s strings are present. The site renders and
  `window.__docTestResults` never appears.

  So the in-page ` ```test ` fences still run when a human opens a page, but
  nothing gates them. Marked `test.fixme` rather than `skip` or deleted, so
  "we didn't look" and "we looked and it's fine" do not produce the same
  output. Filed as tosijs-ui#158.

- **`x-useful` and `x-wavelength` are not read yet.** Soft bounds on a slider
  are the obvious use and are not urgent.

## [0.2.0] — 2026-09-04

### Added

- **The link phase the instantiator documented and never had.** `buildEnsemble`'s
  header has promised since the beginning that it "wires the ensemble's `links`
  (chain reactions)". Nothing read `ensemble.links` — the string appeared only in
  that comment — so an ensemble with links built cleanly, reported no problems,
  and silently did nothing. Reported by the first consumer that had any (#2).

  **Links are a registry, keyed by payload key**, exactly as a piece's features
  are keyed by name:

  ```js
  registerLink({
    name: 'delay',
    bind: (cfg, { from, to, onDispose }) => { … },
  })
  ```

  So `{ from: 'reactor', to: 'field', delay: 0.4, beam: true }` invokes whatever
  is registered for `delay` and for `beam`, and a consumer's own link kind is
  indistinguishable from a built-in.

  ⚠️ **The instantiator implements neither.** A chain reaction is a combat rule
  and a beam is a visual one; this package also has to load a botanical garden.
  The mechanism is here, the meaning is the domain's — the same split that keeps
  `destroyable` in `presets/combat` and `radar` in the consumer that needs it.

  A link handler gets BOTH ends resolved, which a feature `link` hook could not:
  a chain is a property of the LINK, so whichever endpoint wired it would have
  to reach across, and two endpoints both trying leaves teardown ambiguous.

  The payload is read from the top level AND from `values` — the type documents
  `values`, files in the wild use the top level, so both work and `values` wins a
  collision. A dangling end resolves to `undefined` rather than throwing, since
  `validate` already reports it and an exception would cost an author the rest of
  a scene they are mid-edit on.

## [0.1.3] — 2026-09-04

### Fixed

- **The published package could not be imported by Node at all.** Every relative
  import in `dist` was extensionless — `from "./format/roles"` — and Node's ESM
  resolver requires the extension:

  ```
  Error [ERR_MODULE_NOT_FOUND]: Cannot find module '…/dist/format/roles'
  ```

  Bundlers resolve it, which is why nothing caught it: this project's own loop
  is Bun and a bundler, and so is the doc site, and so was the first consumer.
  **0.1.0, 0.1.1 and 0.1.2 are all affected.** It falsified the claim that
  `validate` and `buildEnsemble` work headlessly — which a generator emitting
  ensembles depends on.

  204 imports across 56 files now carry `.js`, and a test asserts it of the
  SOURCE, so it fails at authoring time rather than after a publish.

  ⚠️ **The barrel still cannot be imported by Node**, because `tosijs-3d` has
  the identical problem one level down. Filed upstream. The headless route works
  today through subpaths, verified against the published tarball in a clean
  install:

  ```js
  import { validate } from "tosijs-3d-ensemble/format/validate";
  import { migrate } from "tosijs-3d-ensemble/format/migrate";
  ```

## [0.1.2] — 2026-09-04

⚠️ **Correction:** this entry originally said 0.1.1 never reached npm. It did —
the registry showed only `0.1.0` when checked, and `0.1.1` appeared afterwards,
so the publish landed late or the read lagged it. 0.1.2 was cut rather than
publishing the 0.1.1 tarball because `main` had moved eight commits past that
tag, and it carries 0.1.1's fix as well.

### Fixed

- **A re-parent reloaded `src` over the author's work.** The doc system
  re-parents this element, a re-parent is a disconnect plus a connect, and
  `connectedCallback` re-fetched `src` — replacing whatever was loaded or
  edited, with no error and no undo entry, since a document swap clears the
  history by design. Loaded once per `src` now, not once per connect.
- **`terrain` produced no ground at all.** The element preallocates a tile pool
  and fills it only on `regenerate()`, which nothing called. Its first outing in
  a live scene, and it had never worked.
- **The camera framed a terrain from inside it.** Framing used authored
  positions, and a terrain sits at the origin contributing nothing to the span.
  It now reads extent from the ensemble — `reach`, or `tileSize × 2^lodLevels`.
- **Every terrain slider value was invented, and wrong.** `grossScale` is a
  FREQUENCY (0.005–0.3, default 0.015); it was declared as metres, 1–1,000,000,
  defaulting to 4000. The whole set now comes from tosijs-3d's own terrain demo.
  `horizScale` was missing entirely, so two of three interacting quantities were
  adjustable and the third invisible.
- **`reach` could hang the tab.** Finest tiles go as `(2·reach / tileSize)²` and
  they are separate controls, so the product bites. `tileSize` now has a floor,
  which is the term driving the square.
- **Toggling `biome` did nothing visible.** It wrote and regenerated, but the
  fields it gates could not appear, because the code path that stops a slider
  being destroyed mid-drag also suppressed the re-render.
- **Sliders behaved as sliders.** The panel is no longer re-rendered on a value
  change, so a drag keeps the widget it started on. One drag is one undo step.

### Added

- **A `utilities` library in the insert palette** — sun, sky, terrain, water,
  lamp, camera, sound and the rest. The format always allowed a piece whose
  features are its body; nothing could create one, because the palette lists
  meshes. `registerFeature({ primitive: true })` marks a feature that can stand
  alone, so a consumer's own appears there too.
- **`insertAt`** — where an inserted primitive goes: the clicked point, the
  clicked height only (a terrain has no x/z), or a fixed position (a skybox has
  no position; `sun`'s `at` is a direction).
- **A `New` button**, which starts a scene with the things that shape it — sun,
  light and sky enabled, terrain and water present but disabled. An empty
  document had nothing to change the light with. It is an edit, so it undoes.
- **Piece renaming**, from the property panel, re-pointing `links` and any
  feature field declared `"x-widget": "ref"`.
- **`preview.pieces`** — scenery for the author that no consumer ever builds,
  drawn faded and unpickable.
- **`Piece.enabled`** — `false` skips a piece at build without deleting it.
- **Three decimal places** on values entering the document, so a pointer drag
  stops writing `20.651162790697676`.

## [0.1.1] — 2026-09-03

### Fixed

- **0.1.0 could not be imported at all.** It imports `DEFAULT_LIGHT` from
  `tosijs-3d`, a symbol published only in **0.7.8**, while the peer range said
  `^0.7.0`. An adopter on 0.7.4 — inside the advertised range — got
  `SyntaxError: Export named 'DEFAULT_LIGHT' not found`, and because
  `features-scene` is re-exported from the barrel it took `validate`,
  `buildEnsemble` and `registerFeature` down with it. The first import line in
  `MIGRATING.md` was the one that could not work. Reported as #1 by the first
  consumer to install it.

  **0.7.4, 0.7.5, 0.7.6 and 0.7.7 are all affected** — the range promised four
  published versions that every one of them failed. If you installed 0.1.0, you
  need both this release and `tosijs-3d@^0.7.8`.

  The peer range is now `^0.7.8`, which is the version the code was actually
  written against.

### Added

- **A test that the peer range is a promise we keep.** No test of the CODE could
  have caught this — the code is correct against the version on disk; what was
  wrong was the promise. So `src/peer-range.test.ts` asserts we develop against
  the **floor** of the range we advertise, and that the dev dependency is pinned
  to that floor rather than a caret that drifts upward silently. With that
  invariant, anything importable exists in the floor by construction.

## [0.1.0] — 2026-09-03

First release. The **ensemble** format, its instantiator, and a graphical editor
for authoring them: a reusable, JSON-described arrangement of library meshes with
declared capabilities and relationships. No code, no engine types — plain data a
game loads, a tool authors, and a generator can emit.

### Added

- **The format** — `pieces` with `id`, `mesh`, `at`, `rot`, `scale` and
  `features`; `links`, `points`, `zones`, `libraries`, and a `preview` block of
  scenery for the author that no consumer ever builds.
- **`validate()`** — returns `{severity, code, message, path}[]` and never
  throws, so an editor can show everything and keep working while a generator
  decides whether to emit.
- **`buildEnsemble()`** — the instantiator, with two-phase `bind`/`link` so a
  feature reaching sideways cannot race array order.
- **Registries, open to consumers** — `registerFeature`, `registerRole`,
  `registerCheck`. A consumer's feature is indistinguishable from a built-in in
  the format, the editor and the file.
- **Scene features** — `sun`, `light`, `lamp`, `ambient`, `skybox`, `clouds`,
  `fog`, `reflections`, `ground`, `terrain`, `water`, `camera`, `sound`. The
  standard demo scene is an ensemble, and loading it is one line.
- **Presets** — `presets/world` (doors, locks, animation, spin, triggers) and
  `presets/combat` (the fortification vocabulary and its unreachable-shield
  rule), both tree-shaken out of a scene-only import.
- **`ensembleEditor`** — a working editor component: piece list, schema-driven
  property panels, a fused transform widget, insert, duplicate, delete, undo,
  and load/save. Tree-shakes away entirely for a consumer that only builds.
- **`migrate()` and `bin/migrate.ts`** — bring a legacy prefab up to the format:
  ids from mesh names (never from array indices), and `hp` lifted into
  `features.destroyable`. Idempotent and non-mutating; dry by default.

### Known limitations

Stated plainly because the alternative is somebody discovering them:

- **The built-in features are thin bindings that have not been exercised in a
  scene.** Validation, role merging, bind/link ordering, idempotent rebuilds and
  tree-shaking are all covered by tests; turrets firing, chains, protection and
  terrain shape are not. Treat them as unverified.
- **The editor has never run in a headset**, which is the reason its chrome is
  built on tosijs-3d's SVG UI rather than DOM widgets.
- **No manipulator upstream** — the transform widget is this project's own.
- **`radar` and other consumer features are the consumer's to register.**
  `validate` warns about an unregistered feature rather than failing, so a file
  can be authored against a vocabulary the validator has never seen.

### Requires

`tosijs-3d ^0.7.0` — never a prerelease range; `0.7.0-rc.1` was published before
the betas and semver sorts beta below rc, so `^0.7.0-beta.6` resolves backwards.

[0.2.0]: https://github.com/tonioloewald/tosijs-3d-ensemble/releases/tag/v0.2.0
[0.1.3]: https://github.com/tonioloewald/tosijs-3d-ensemble/releases/tag/v0.1.3
[0.1.2]: https://github.com/tonioloewald/tosijs-3d-ensemble/releases/tag/v0.1.2
[0.1.1]: https://github.com/tonioloewald/tosijs-3d-ensemble/releases/tag/v0.1.1
[0.1.0]: https://github.com/tonioloewald/tosijs-3d-ensemble/releases/tag/v0.1.0
