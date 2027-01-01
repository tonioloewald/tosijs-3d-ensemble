/*#
# <tosi-ensemble-editor>

The editor is a **component**, not an application. Drop it on a page, give it a
library and an ensemble, and it edits — the doc site's `/editor/` is one
such page and has no privileged access to anything.

```html
<tosi-ensemble-editor
  library-url="https://cdn.tosijs.net/enemies.glb"
  library="enemies"
  src="/ensembles/ocean-rig.json"
  backdrop="aquatic"
></tosi-ensemble-editor>
```

```typescript
import { ensembleEditor, registerSceneFeatures } from 'tosijs-3d-ensemble'

registerSceneFeatures()
document.body.append(
  ensembleEditor({
    library: 'enemies',
    libraryUrl: '/enemies.glb',
    backdrop: 'aquatic',
    handleSave: async (data) => localStorage.setItem('draft', JSON.stringify(data)),
  })
)
```

## The chrome is tosijs-3d's system panels

Every panel (the pieces, a piece's properties, the tool's options, the
Ensemble file panel) is a tosijs-3d **system panel**: a button on the scene's
system bar opens it, and its title bar moves it and closes it (×). The tools
themselves are buttons on the bar, the current one lit, and so are Undo,
Redo and any command a consumer registers ([[tool-registry|Tools and
commands]]). They are drawn
IN the scene, flat on a screen as in a headset, by one SVG UI implementation,
so the same editor runs in a browser and in a headset. Editing a 3D
arrangement is a spatial task performed at arm's length: judging whether a
fortress reads, whether a turret covers the approach, whether a gap is
flyable are exactly the questions a flat viewport answers badly.

Panels stay open together and keep where you dragged them across edits.
`hide-chrome` (`hideChrome: true`) takes them and their bar buttons away,
for a host that shows the scene without the tool.

Two buttons on the system bar are **menus**, as the character builder's
Animation button is: **Time** and **Ensemble**. Each starts with its
panel's toggle (ticked while it shows), then the commands the panel is
reached for, so they are one press from the bar without opening the
panel. In a headset, squeezing both grips opens the system bar as a ring,
and each menu is a sub-ring of it. The other panels' buttons show and hide
them.

## Time

The **Time** panel runs the world slower or faster and plays the pieces'
animations, for watching a scenario in slow motion and judging the moving
parts a rig exists to show. Library animation groups arrive stopped; the
editor starts them. Nothing here is written to the document. It starts
closed. Its clock button on the system bar is a menu: Pause or Animate,
the **Time panel** itself, Speed, Pause at and Sim speed presets, and
Animate all (the scene ring's choices, as a list).

- **Sim speed** is the scene's `timeScale` (1 real time, 0 stopped). It is
  the editor's only slow-motion control: tosijs-3d 0.13.0 removed the
  settings panel's Slow motion button.
- **Animate**, **Speed** and **Scrub** drive every animation group the pieces
  carry, except those of a piece whose feature plays its own clips (the
  world preset's `animation`, or any feature registered with
  `ownsAnimations: true`), which play as the game plays them. Scrubbing pauses
  them that far through each clip. A clip's speed is Speed times the sim
  speed (see [the transport](/transport/)).

- **One piece can be stopped while the rest play**, from its ring (below):
  its clips stand at their first frame, the pose a game shows a library rig
  it never starts (a nested ensemble's, every piece inside it). The panel
  counts the pieces stopped, and its **Animate all** sets them going again
  (greyed in the rings and the menu while none is: a ring keeps its slots).

From script: `setTimeScale(n)`, `playAnimations(on?)`,
`setAnimationSpeed(n)`, `scrubAnimations(t)`, `animatePiece(id, on?)`,
`animateAllPieces()`, and `editor.time` for what the panel shows
(`time.stopped` lists the pieces stopped on their own).

## Press and hold

A press held still for a moment opens a ring where it landed, with a mouse,
a finger or a headset's trigger: drag toward a slice and let go (in a
headset, aim, or point the right thumbstick). Let go in the middle and
nothing happens. A quick press still selects, and a press that moves first
still turns the view or drags a handle.

- **On a piece:** its own actions, the ones its row in the piece list
  offers: Disable or Enable, Duplicate, **Stop animating** or **Animate**
  for a piece with clips the editor plays (greyed on any other), and
  Delete, set apart below the rest and gated so it is not picked by
  accident. The same four slots on every piece, in the same places: a ring
  is learned by the hand, so what cannot act is greyed, never left out.
- **On the scene** (the ground, the water, the sky; the select tool only):
  **Insert**, and the Time panel's settings. Insert is the library palette
  as rings (kit, family, mesh, with the utilities as a kit of their own; a
  long level pages through **More**): pick a mesh and it stands where the
  press landed, selected, without leaving the select tool. Its first slice
  is what the insert tool has armed, so another of the same is one slice
  away (greyed until something is placed); a pick from the ring arms it
  in turn. Greyed on the sky, where there is nowhere to put a piece. Then
  Pause or Animate, Speed, Pause at (a point through every clip), Sim
  speed, and Animate all (greyed until a piece is stopped). In a headset
  the sky cannot open it yet: a press there reports nothing under it (see
  UPSTREAM.md).

## Opening and saving

The component owns no persistence; its host does, one of two ways:

The **Ensemble** button on the system bar is a menu with the panel's
commands that need no typing: New, Open file…, Download, and with a store
Open, Save and History; and the ambient-occlusion preview. Save as is in
the panel (it needs a name).

- **A store** (`editor.store`, see [the store page](/store/)): the Ensemble
  panel offers Open, Save, Save as and History, and `editor.dirty` says
  whether the document differs from what was last opened or saved (or,
  for one the store has never seen, from how it arrived). A
  failure dispatches `error`.
- **No store**: the editor keeps a local draft, and the panel's New,
  Download and Open file… (there either way) are the whole of it. A host
  that wants the document calls `editor.save()`, which hands a copy to
  `handleSave(ensemble)`. `editor.dirty` compares against how the document
  arrived, and a Download, a browser save or a `handleSave` that resolves
  each count as keeping it, so they clear the mark.

`src` loads a document by url; `loaded` (`{ src, storeId }`) fires when it
lands and `error` (`{ error, src }`) when it fails, leaving the current
document alone.

## Host actions

A host's own buttons go in the Ensemble panel: "Play" for a game that wants
to run the level being edited. Each gets a COPY of the current document,
saved or not:

```js:static
editor.hostActions = [
  { label: "Play", handleAction: (level) => openGame(level) },
]
```

## The backdrop is not part of the ensemble

`backdrop` mounts a sample world — ground or sea, sky, and the ambient
conditions — for the ensemble to be judged **against**. It is authoring
context: it is never saved, and dragging the ensemble over it is the point.
An ensemble that carries its OWN landform does so as a piece with a `terrain`
feature, which is a different thing and does get saved.

Both planes are pinned to the origin. A bench looks at one thing from many
angles, so the world holds still and the camera moves.

## Moving pieces

The **select** tool carries the editor's own transform grips: move, turn and
scale, chosen as cells in its options panel, with grid and angle snapping
(`tools/transform.ts`). A drag writes back to the document as one undo step.
The numbers in the property panel edit the same fields.

tosijs-3d has since shipped `<tosi-b3d-manipulator>`; whether it should replace
these grips is an open comparison (board #2794).
*/
/*{"parent":"Editing","order":1}*/
import { tosi, withAttributes } from "tosijs";
import {
  b3d,
  b3dGround,
  b3dLibrary,
  spinner3d,
  b3dLight,
  b3dSkybox,
  b3dWater,
  button3d,
  label3d,
  list3d,
  panel3d,
  b3dPanel,
  row3d,
  iconBar3d,
  picker3d,
  select3d,
  euler3d,
  slider3d,
  toggle3d,
  ui,
  vector3d,
  sceneSchemas,
  effectPreset,
  isTyping,
  barMenu,
  barTools,
  barAction,
  registerIcons,
} from "tosijs-3d";
import type { EffectRecipe } from "tosijs-3d";
import { mountEffectTool } from "tosijs-3d/effect-tool";
import type { EffectToolHandle } from "tosijs-3d/effect-tool";
import { Quaternion, Ray, TransformNode, Vector3 } from "@babylonjs/core";
import {
  buildEnsemble,
  collectNested,
  fetchEnsembleData,
} from "../runtime/build.js";
import { flattenEnsemble, nestedRefs, nestedUrl } from "../format/nest.js";
import { reapUnclaimedSingletons } from "../runtime/features-scene.js";
import {
  libraryCatalogue,
  libraryNames,
  meshesByLibrary,
  mountLibraries,
  basenameOf,
} from "../runtime/libraries.js";
import { FlatPointer } from "./input/flat-pointer.js";
import { xrPointers } from "./input/xr-pointer.js";
import type { XrControllerLike } from "./input/xr-pointer.js";
import { PointerHub } from "./input/pointer.js";
import { bodyIndex, owningPiece, pickPiece } from "./selection.js";
import {
  defaultOptions,
  getTool,
  registeredCommands,
  registeredTools,
} from "./tools/tool-registry.js";
import {
  insertAt,
  isSingle,
  registerEditorTools,
  uniqueId,
  type InsertWhat,
} from "./tools/built-in.js";
import { slugify } from "../format/migrate.js";
import type { EnsembleStore, StoreEntry, StoreRevision } from "./store.js";
import { registerTransformTool, transformsOf } from "./tools/transform.js";
import { createHandles } from "./handles-view.js";
import { createHistory } from "./history.js";
import { AnimationTransport, groupsOf } from "./transport.js";
import type { TransportGroup } from "./transport.js";
import { createSelectionView } from "./selection-view.js";
import type { SelectionView } from "./selection-view.js";
import type { HandlesView } from "./handles-view.js";
import { axisVector, noTransforms, normaliseDegrees } from "./handles.js";
import type { Grip } from "./handles.js";
import {
  applyRecommendations,
  RECOMMENDED_KEYS,
} from "../runtime/recommendations.js";
import {
  boundIfSet,
  foldDisposing,
  schemaWidgets,
  type BoxLike,
  type DisposablePanel,
} from "./schema-panel.js";
import { DEFAULT_PRECISION, roundDeep } from "../format/round.js";
import {
  createBeaconView,
  type Beacon,
  type BeaconView,
} from "./beacon-view.js";
import {
  effectiveConfig,
  featureProvides,
  featureRegistration,
  listedGroup,
  insertPosition,
  pieceRefKeys,
  registeredFeatures,
} from "../format/registry.js";
import type { EditorRay } from "./input/pointer.js";
import type {
  CatalogEntry,
  CommandRegistration,
  ToolContext,
} from "./tools/tool-registry.js";
import { placeMesh } from "../runtime/place-mesh.js";
import { registerSceneFeatures } from "../runtime/features-scene.js";
import { validate } from "../format/validate.js";
import type { BuiltEnsemble } from "../runtime/build.js";
import type {
  Ensemble,
  Euler,
  Piece,
  Vec3,
  LibraryRef,
} from "../format/types.js";
import { narrowScale, scaleVector } from "../format/scale.js";
import { writeTransform } from "./transform-write.js";
import { NestBounds } from "./nest-bounds.js";
import type { Transform } from "./transform-write.js";
import {
  fileNameFor,
  parseEnsemble,
  readSaved,
  savedNames,
  serialise,
  writeSaved,
} from "./storage.js";
import type { FeatureSchema, SceneElement } from "../format/registry.js";
import type {
  B3dPanel,
  BarMenu,
  BarMenuOption,
  BarTools,
  MenuAction,
  Panel3d,
  RadialItem,
  Table,
  TableRow,
} from "tosijs-3d";
import { BAR_HEIGHT } from "tosijs-3d/system-bar";

/** Where tosijs-3d opens a system panel under its bar (its `UNDER_BAR`). */
const UNDER_BAR = 8 + BAR_HEIGHT + 8;
/**
 * The title bar a system panel draws over its content (tosijs-3d's
 * `TITLE_BAR` in widgets3d, 28, not exported): counted when stacking.
 */
const TITLE_BAR = 28;

/**
 * A tosijs store holding one ensemble.
 *
 * Typed loosely on purpose: the proxy's shape is a path-addressed view of the
 * document, not the document, and pretending otherwise in the types invites
 * exactly the mistake the note on `_store` records.
 */
interface TosiStore {
  value: Ensemble;
  /*
    THROUGH `.tosi`, NOT THE BARE PROPERTIES. The accessor is the collision-free
    API: a document with its own `value` or `observe` key would shadow the
    direct forms, and `observe` in particular is typed differently on the two —
    the bare one is a path notifier, this one takes the callback.
  */
  tosi: {
    value: Ensemble;
    touch: () => void;
    observe: (callback: (path: string) => void) => () => void;
  };
}

/** Distinguishes each editor's store path — see `_store`. */
let documents = 0;

/** The piece, feature and field a document path points at. */
interface FeatureField {
  id: string;
  feature: string;
  key: string;
}

/**
 * Read `pieces[id=sky].features.skybox.timeOfDay` back into its three parts.
 *
 * Returns null for anything else — a structural change, a rename, a position —
 * so the observer can tell a bound field write from everything else without
 * the writer having to announce itself.
 */
function parseFeaturePath(path: string): FeatureField | null {
  /*
    ⚠️ NOT anchored at the start. An observed path is prefixed with the STORE
    KEY — `ensemble-editor-1.pieces[id=sky].features.skybox.timeOfDay` — and a
    `^pieces` anchor silently matched nothing.

    The failure was not silent for long but it was well disguised: with no
    field parsed, the write skipped rounding AND fell through to `chrome:
    true`, which re-rendered the panel and destroyed the slider under the
    pointer on the first frame of a drag. So the one bug looked like the
    original "sliders don't work as sliders", after the fix for that had
    landed.
  */
  const match = /pieces\[id=([^\]]+)\]\.features\.([^.]+)\.([^.]+)$/.exec(path);
  return match ? { id: match[1]!, feature: match[2]!, key: match[3]! } : null;
}

/** A sample world to author against. Never saved with the ensemble. */
export type Backdrop = "none" | "land" | "aquatic";

/** The two calls `_attachXr` makes on a Babylon controller observable. */
interface XrObservable {
  add(cb: (controller: XrControllerLike) => void): unknown;
  remove(observer: unknown): unknown;
}

/**
 * What `<tosi-b3d>` says about whose a press was (tosijs-3d 0.13.4), and the
 * press and hold on a mesh that opens a ring.
 */
interface PressReports {
  /** A radial menu opened on the latest press, or it landed on one open. */
  readonly ringTookPress?: boolean;
  /** In a headset: this hand's trigger is the UI's until it is let go. */
  uiHolds?(hand: "left" | "right"): boolean;
  /** `menu` is told the mesh held (0.14.0, our board #4612). */
  meshMenu?(
    target: (mesh: unknown) => boolean,
    action: { title?: string; menu?: (mesh: unknown) => RadialItem[] }
  ): () => void;
}

interface SceneWithCamera {
  activeCamera?: {
    detachControl?: () => void;
    attachControl?: (
      element: HTMLCanvasElement,
      preventDefault?: boolean
    ) => void;
  };
  getEngine?: () => { getRenderingCanvas?: () => HTMLCanvasElement | null };
}

/** Trim trailing zeros so a coordinate reads as a number, not a measurement. */
const format = (n: number): string =>
  Number.isInteger(n) ? String(n) : String(Number(n.toFixed(3)));

const EMPTY: Ensemble = { name: "untitled", pieces: [] };

/**
 * How many steps back an author can go.
 *
 * Generous, because the whole document is small and the drags are coarse — a
 * long editing session is hundreds of edits, not millions. Bounded anyway, so
 * a session left open overnight cannot grow without limit.
 */
const HISTORY_LIMIT = 200;

/*
  Backdrop grid, tiled so ONE TILE IS TEN METRES. That makes it metric rather
  than decorative — 1 m cells with emphasis at 5 m and the tile boundary at
  10 m — so an author judging whether a gap is flyable can count it.

  Two assets, and the difference is which numbers are round:

  - `/grid-10.svg` — 10 cells, 5th heavier, boundary heaviest. Decimal, so it
    suits a metric world and is the default here.
  - `/grid-4.svg` — 16 faint subdivisions, every 4th normal, 8th heavier,
    boundary heaviest. Binary; at a SIXTEEN-metre tile it also lands on 1 m
    cells, with emphasis at 4 m, 8 m and 16 m.

  Both put their lines on exact values and straddle the tile boundary, so the
  heaviest line is where it claims to be — worth keeping if either is redrawn,
  because that line is the one an author aligns against.
*/
const GRID_TEXTURE = "/grid-10.svg";
/** Metres per tile. Keep this and the scene ensembles agreeing, or a cell
 *  means one thing in the editor and another in the scene it authors. */
const GRID_METRES = 10;

/**
 * One width for the whole left column.
 *
 * The palette, the file panel and the scene graph / library are a COLUMN, and a
 * column of three different widths reads as three unrelated things that happen
 * to be stacked. They were 184, 150 and 200 because each was sized to its own
 * content as it was written.
 *
 * The right-hand panels take it too, so the two edges of the viewport match.
 * They were 240, which fitted their content only in the sense that it did not
 * overflow: `shadowDarkness` and `activeDistance` collided with their own
 * sliders, and a vector row put three fields and three keyboard buttons in the
 * space of two. A property panel is where the numbers are READ, so it is the
 * last place to be economical about width.
 */
/** localStorage key for the AO preview switch: per browser, never per document. */
const AO_PREVIEW_KEY = "tosi-ensemble-editor:ao-preview";
/** localStorage key for the AO preview's METHOD: a view setting, like the switch. */
const AO_METHOD_KEY = "tosi-ensemble-editor:ao-method";

/** `<tosi-b3d>`'s own `ssaoMethod` spec: its options are tosijs-3d's, never ours. */
const AO_METHOD_SPEC = () =>
  (
    sceneSchemas.b3d() as {
      properties: Record<string, Record<string, unknown>>;
    }
  ).properties.ssaoMethod!;

/** `<tosi-b3d>`'s own `timeScale` spec: the Time panel's sim speed (#3355). */
const TIME_SCALE_SPEC = () =>
  (
    sceneSchemas.b3d() as {
      properties: Record<string, Record<string, unknown>>;
    }
  ).properties.timeScale!;

/*
  The transport's own fields. These are OURS, unlike a scene field's: they
  describe the editor's playback, not anything an element accepts.
*/
const TRANSPORT_SPECS = {
  speed: {
    type: "number",
    title: "Speed",
    minimum: 0,
    maximum: 4,
    default: 1,
    "x-unit": "×",
  },
  scrub: {
    type: "number",
    title: "Scrub",
    minimum: 0,
    maximum: 1,
    default: 0,
    description: "Pause every clip this far through it.",
  },
} as const;

/*
  THE SCENE RING'S PRESETS (a press and hold on the scene: `_sceneRing`),
  inside TRANSPORT_SPECS' speed range and `<tosi-b3d>`'s `timeScale` range.
*/
const ANIMATION_SPEEDS: [string, number][] = [
  ["¼×", 0.25],
  ["½×", 0.5],
  ["1×", 1],
  ["2×", 2],
  ["4×", 4],
];
const SCRUB_POINTS: [string, number][] = [
  ["Start", 0],
  ["¼", 0.25],
  ["½", 0.5],
  ["¾", 0.75],
  ["End", 1],
];
const SIM_SPEEDS: [string, number][] = [
  ["Stop", 0],
  ["¼×", 0.25],
  ["½×", 0.5],
  ["1×", 1],
  ["2×", 2],
  ["4×", 4],
];

/** The scene ring's icons (`svgIcons` names). */
export const SCENE_RING_ICONS = {
  insert: "plus",
  utilities: "sun",
  more: "moreVertical",
  play: "play",
  pause: "pause",
  speed: "motion",
  pauseAt: "pauseCircle",
  sim: "clock",
  all: "playCircle",
} as const;

/**
 * Slices a ring level holds before it pages: "up to eight read well"
 * (tosijs-3d's radial menu). A sub-ring's back slice is one of them.
 */
const RING_SLICES = 8;

/**
 * One ring level of at most `room` slices: past that, the first `room - 1`
 * and a "More" sub-ring holding the rest, paged the same way.
 */
export function pagedRing(
  items: RadialItem[],
  room = RING_SLICES - 1
): RadialItem[] {
  if (items.length <= room) return items;
  const rest = items.slice(room - 1);
  return [
    ...items.slice(0, room - 1),
    {
      label: `More (${rest.length})`,
      icon: SCENE_RING_ICONS.more,
      items: () => pagedRing(rest),
    },
  ];
}

/**
 * A mesh's name without its family's prefix: every row of a family repeats
 * it, which costs the width that would show what differs (`car_debris-a` in
 * `car` is `debris-a`).
 */
export function shortMeshName(entry: { mesh: string; category: string }) {
  return (
    (entry.mesh.startsWith(entry.category)
      ? entry.mesh.slice(entry.category.length).replace(/^[_-]/, "")
      : entry.mesh) || entry.mesh
  );
}

/** A name as a slice label: words a ring can break over two lines. */
const ringLabel = (name: string) => name.replace(/[_-]+/g, " ").trim() || name;

/** Names as a reader sorts them: `Boat` beside `boom`, `crate-2` before `crate-10`. */
const byName = (a: string, b: string) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

/** `<tosi-b3d>`'s own specs for the recommendations we store (tosijs-3d 0.8.13). */
const AO_RECOMMENDATION_SPECS = () => {
  const props = (
    sceneSchemas.b3d() as {
      properties: Record<string, Record<string, unknown>>;
    }
  ).properties;
  return Object.fromEntries(
    RECOMMENDED_KEYS.map((k) => [k, props[k]!])
  ) as Record<string, Record<string, unknown>>;
};

const PANEL_WIDTH = 320;

/*
  THE MENU STRINGS, so the picker and the handler cannot disagree about them.
*/
/**
 * Hand the browser a file to save.
 *
 * A blob URL and a synthetic click is the whole of it, and the revoke matters:
 * the URL pins the blob in memory until it is released, and an editor that
 * saves often would otherwise accumulate every version it ever wrote.
 */
function download(fileName: string, text: string): void {
  if (typeof document === "undefined") return;
  const url = URL.createObjectURL(
    new Blob([text], { type: "application/json" })
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

/**
 * Ask for a file, without leaving one behind.
 *
 * The input is never added to the document — `click()` works on a detached
 * element, and an `<input type="file">` parked in the DOM is a stray control
 * that can be tabbed to.
 */
function pickFile(onText: (text: string) => void): void {
  if (typeof document === "undefined") return;
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json,application/json";
  input.addEventListener("change", () => {
    const file = input.files?.[0];
    if (!file) return;
    void file.text().then(onText);
  });
  input.click();
}

/*
  ATTRIBUTES ARE DECLARED BY THEIR VALUES, not twice.

  This used to be `static initAttributes` plus a hand-written `declare` line
  per attribute, and the two drifted: `seabed` never got its line, so
  `this.seabed` was `any` — invisible, because `Component` carried a
  `[key: string]: any` index signature that made EVERY misspelling on `this`
  compile. tosijs 1.10.0 dropped it (tosijs#36) and `tsc` reported the one
  place we had been getting away with it.

  `withAttributes({…})` types every attribute from its value, so there is no
  second declaration to keep in step and a new attribute needs no new line at
  all. `backdrop` carries an `as Backdrop` because a literal widens to
  `string` otherwise, and the union is the point.

  (Until tosijs#38 shipped this was a `ComponentAttrs` interface beside a
  `static initAttributes`: `withAttributes()`'s return type was not nameable
  from 'tosijs', so our `.d.ts` emit failed TS2742. `bun run build` is the
  check that would notice it coming back.)
*/
/**
 * Glyphs the piece list's row menu draws.
 *
 * A module-level constant rather than literals inside the menu builder, so
 * `icon-names.test.ts` can check them WITHOUT constructing an editor. An icon
 * name is a string and a wrong one fails quietly — `iconGlyph` draws a
 * fallback box — which is how `cornerUpLeft` shipped as an empty square where
 * Undo should be, reported twice before anyone traced it.
 */
/** Does this piece carry any feature? (Its features may read its transform.) */
const hasFeatures = (piece: Piece): boolean =>
  Object.keys(piece.features ?? {}).length > 0;

/**
 * Did an edit change the transform of a piece that carries features? The
 * drag-release path writes the body and skips the rebuild, which leaves a
 * feature that placed itself from `at`/`rot`/`scale` behind (0.6.0 review M2).
 */
const movedWithFeatures = (before: Ensemble, after: Ensemble): boolean => {
  const was = new Map(before.pieces.map((p) => [p.id, p] as const));
  return after.pieces.some((piece) => {
    const prev = was.get(piece.id);
    return (
      !!prev &&
      hasFeatures(piece) &&
      JSON.stringify([piece.at, piece.rot, piece.scale]) !==
        JSON.stringify([prev.at, prev.rot, prev.scale])
    );
  });
};

/**
 * What a one-per-scene piece is CALLED: its feature ("water"), not its id
 * ("sea"). The id stays in the file; an author sees one name, once (owner,
 * 2026-10-17: "It should just be 'water' and not renamable and not have a
 * redundant heading").
 */
const singleName = (piece: Piece): string | null =>
  Object.keys(piece.features ?? {}).find(
    (name) => featureRegistration(name)?.single === true
  ) ?? null;

/** A host's own button in the editor (see `hostActions`). */
export interface HostAction {
  label: string;
  /** Called with a copy of the current document, saved or not. */
  handleAction: (ensemble: Ensemble) => void;
}

/**
 * The editor's own icons, for what tosijs-3d's set has no glyph for. Names
 * start with `ensemble` so they cannot replace an icon of the host app's
 * (`registerIcons` replaces silently, by design). Registered when an editor
 * connects; `registerEditorIcons` may be called again.
 */
export const EDITOR_ICONS = {
  // Three faders: the property panel. It was `checkSquare`, which tosijs-3d
  // gives the dev server's test checklist (0.13.2), so a posted list put two
  // identical buttons side by side on the bar and in the system ring.
  ensembleProperties:
    '<svg class="stroked" viewBox="0 0 24 24"><line x1="6" y1="3" x2="6" y2="21"></line><line x1="12" y1="3" x2="12" y2="21"></line><line x1="18" y1="3" x2="18" y2="21"></line><line x1="3" y1="15" x2="9" y2="15"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="15" y1="13" x2="21" y2="13"></line></svg>',
} as const;

export function registerEditorIcons(): void {
  registerIcons(EDITOR_ICONS);
}

/**
 * Each chrome panel's system-bar button and title (tosijs-3d system panels,
 * #106/#111). Names are checked by `icon-names.test.ts`: a wrong one draws
 * an empty square and says nothing.
 */
export const PANEL_ICONS = {
  file: "bookOpen",
  pieces: "menu",
  library: "backpack",
  options: "settings",
  properties: "ensembleProperties",
  time: "clock",
} as const;

/**
 * The commands a piece's ring owns (`_pieceRing`): they act on that piece,
 * so they are on its ring and its row in the piece list, not the bar.
 */
export const RING_COMMANDS = ["duplicate", "delete"] as const;

/**
 * The commands with a button on the system bar (`_syncBarTools`): every
 * registered command but the piece ring's, in the order registered, so a
 * consumer's `registerCommand` is a bar button exactly as Undo and Redo
 * are. Through 0.10.0 the Tools panel listed every command; when it went,
 * only a fixed Undo and Redo reached the bar, and any other command was
 * stored and never shown (0.11.0 review, board #6252).
 */
export function barCommands(): CommandRegistration[] {
  const ring: readonly string[] = RING_COMMANDS;
  return registeredCommands().filter((command) => !ring.includes(command.name));
}

/** Which system panel a chrome panel is: its key, button and title. */
interface PanelSlot {
  key: string;
  icon: string;
  title: string;
  /** Start closed: its bar button opens it (the Time panel). */
  closed?: boolean;
  /**
   * Its bar button is a MENU (see `_barMenuFor`): this panel's toggle
   * first, then these, the commands it is reached for.
   */
  menu?: () => BarMenuOption[];
}

/** The icons of the bar menus' own items (`svgIcons` names). */
export const MENU_ICONS = {
  /** Show or hide the panel the menu stands for. */
  panel: "maximize",
  new: "plus",
  openFile: "upload",
  download: "download",
  openStored: "downloadCloud",
  save: "uploadCloud",
} as const;

/**
 * Ring slices as a bar menu's items, the same choices (a bar menu is a ring
 * in the system ring, and a list flat).
 */
export function barOptions(items: RadialItem[]): BarMenuOption[] {
  return items.map((item) => {
    const sub = item.items;
    return {
      label: item.label,
      ...(typeof item.icon === "string" ? { icon: item.icon } : {}),
      ...(item.disabled ? { disabled: true } : {}),
      ...(item.checked ? { checked: true } : {}),
      ...(item.handleSelect ? { handleSelect: item.handleSelect } : {}),
      ...(sub
        ? {
            items: () => barOptions(typeof sub === "function" ? sub() : sub),
          }
        : {}),
    };
  });
}

/** Row-id prefix for a feature the document does not have (never a piece id). */
const ABSENT = "+";

export const PIECE_ROW_ICONS = {
  /** The row's own ⋯ button. */
  menu: "moreVertical",
  enable: "checkSquare",
  disable: "square",
  duplicate: "copy",
  delete: "trash",
  /** A piece stopped on its own, set going again. */
  animate: "play",
  /** A piece's clips stopped at their first frame. */
  still: "pause",
  /** An environment row's state circle: in the document and on... */
  stateOn: "checkCircle",
  /** ...disabled, or (a one-per-scene feature) not in the document at all. */
  stateOff: "circle",
} as const;

export class EnsembleEditor extends withAttributes({
  /**
   * Library `type` to instantiate meshes from. Empty means "no library":
   * pieces render as placeholder cubes, which is the useful failure — the
   * arrangement is most of what an author is judging.
   */
  library: "",
  /** URL of a `.glb` library to load. Optional if the page loads its own. */
  libraryUrl: "",
  /**
   * Libraries an AUTHOR may insert from, as JSON: `[{"name","url"}]`.
   *
   * Distinct from the ensemble's own `libraries`, which are what the file
   * NEEDS to render. These are what the editor OFFERS — a kit shelf. An
   * ensemble that uses none of them still loads unchanged, and one that uses
   * a mesh from one gains the declaration when the piece is inserted.
   */
  libraries: "",
  /** Ensemble JSON to load on connect. */
  src: "",
  /*
      SNAP IS THE EDITOR'S, NOT EACH TOOL'S.

      Insert and the transform tool both used to carry their own `gridSnap`, so
      the same idea had two values that drifted the moment either was touched:
      set 0.25 while nudging, switch to Insert, and pieces landed on a 1m grid.
      A control that quietly disagrees with the one beside it is worse than no
      control. Tool MODES stay per-tool and sticky — that is genuinely per-tool
      — but a snap distance is a property of the workspace.
    */
  // 0.25m, not 1m: a metre is coarser than the things being arranged, so the
  // default fought the author instead of helping.
  gridSnap: 0.25,
  angleSnap: 5,
  /** Sample world to author against — authoring context, never saved. */
  backdrop: "land" as Backdrop,
  /**
   * Metres between the water surface and the backdrop's grid plane.
   *
   * The grid plane used to be SUPPRESSED whenever anything supplied water,
   * because two surfaces at the same level z-fight. But suppressing it threw
   * away the one thing that makes a sea authorable — a floor with a scale on
   * it — so a cove looked like ships floating in a void. Below rather than
   * absent: no coincident surfaces, and the seabed reads as a seabed.
   *
   * Customisable because the right depth is a judgement about the scene: too
   * shallow and the grid shows through the water it is meant to sit under;
   * too deep and it is invisible haze. Zero puts them back in the same plane
   * and brings back the flicker, so the floor is a centimetre.
   */
  seabed: 12,
  /**
   * Hide the piece list and property panel.
   *
   * Inverted on purpose: an HTML boolean attribute is false-by-default
   * (presence = true), so a `chrome: true` default cannot reflect and tosijs
   * refuses it outright rather than letting it silently become false.
   */
  hideChrome: false,
}) {
  static override preferredTagName = "tosi-ensemble-editor";

  /** The `src` this editor has already fetched. See the note in the mount. */
  private _loadedSrc: string | null = null;

  /** The ensemble being edited. Assign to load one from memory. */
  get ensemble(): Ensemble {
    return this._ensemble;
  }
  set ensemble(value: Ensemble) {
    this._setDocument(value, null);
  }

  /**
   * Make `value` the document. `loaded` is the url it came from and its
   * text as it arrived, set BEFORE the build so its nested refs resolve
   * against that url (0.8.0 review M1: through the setter, `load()` built
   * with no url, resolved them against the page, and a reload of the same
   * document lost its nested pieces).
   */
  private _setDocument(
    value: Ensemble,
    loaded: { url: string; json: string } | null
  ): void {
    /*
      ANY document handed over SUPERSEDES a load still in flight. Only other
      loads advanced the generation, so the page's own `src` fetch landed
      over a document opened from the store (and, since M2, dropped its
      store id). `load()` assigns through here after its own checks, so this
      bump costs it nothing.
    */
    this._loadGeneration++;
    this._ensemble = value;
    // A piece stopped on its own is a view of THAT document's piece.
    this._stillPieces.clear();
    /*
      A NEW DOCUMENT HAS NO STORE ID until something says otherwise. Kept,
      Save wrote the new document over the one that was open before (0.7.0
      review M2), New and Open file included. `openFromStore` and
      `openRevision` set them again straight after this.
    */
    this._storeId = null;
    this._loaded = loaded;
    /*
      THE DOCUMENT AS HANDED OVER IS THE BASELINE for `dirty`, stored or
      not (#3495, from the 0.9.0 review): it was null until a store named
      the document, so after New, Open file… or a `src` the store cannot
      name, any amount of editing read clean and a host guarding unload let
      it go. Unsaved edits are dirty whether or not there is a store entry
      to compare with.
    */
    this._savedJson = loaded?.json ?? JSON.stringify(value);
    /*
      A NEW DOCUMENT IS NOT INSIDE ANYTHING (0.8.0 review M3): opening one
      while drilled in left the stack, and Back then put it in as the child.
      And its nested ensembles are read again: every load re-reads them.
    */
    this._contexts = [];
    this._nested = new Map();
    this._nestedSaved = new Map();
    this.closeEffect({ rebuild: false });
    this._nestedTried = "";
    this._selected = value.pieces[0]?.id ?? null;
    // A NEW arrangement earns a new view. An edit to the current one does not —
    // see the note in `rebuild`.
    this._needsFraming = true;
    // History does not cross documents: an undo that reached back into the
    // previous ensemble would restore pieces this one has never heard of.
    this._history.clear();
    /*
      AND THIS DOCUMENT IS THE OBSERVER'S BASELINE, rounded as it will be.
      Assigning it wrote the store, and the store tells `_onDocumentWrite` on
      the next frame, after the clear above. Its snapshot was still the
      previous document (on a fresh page, the empty one), so it recorded that
      as a step: the first Undo emptied the scene, and after Open file it
      brought back the ensemble before (the owner, 2026-12-11 checklist).
      Rounded here too, or the observer's own rounding is a step that changes
      nothing you can see. `load-undo.test.ts`.
    */
    this._roundDocument();
    this._markRecorded();
    this.rebuild();
  }
  /*
    THE DOCUMENT LIVES IN A TOSIJS STORE, AND THAT IS NOT BOOKKEEPING.

    tosijs is OBSERVANT, not reactive: the DOM is its own source of truth, there
    is no virtual DOM, and a write queues an rAF update that touches the one
    bound node that changed. Measured here rather than taken on faith — **50
    writes to one path produce 1 notification.** Every mechanism I had written
    by hand (coalescing an undo run by `describe`, deciding when to re-render
    the chrome, deciding what counts as a structural change) is a worse
    reimplementation of something the store does for free and tests heavily.

    ⚠️ A tosijs proxy is NOT transparent to ordinary reads, and assuming it is
    would break everything downstream. Measured: `pieces.find(p => p.id === 'a')`
    returns `{}` because `p.id` is a BOX rather than a string, `p.id === 'a'` is
    false, and `structuredClone` throws `DataCloneError`.

    **This is not a gap somebody forgot to close — it is not closeable in
    JavaScript.** An object wrapper is always truthy, so `new Boolean(false)` is
    truthy, and no proxy can make a boxed `false` behave like `false` in a
    condition. Owner: *"There's no workaround within typescript or javascript
    for ridiculous shit like new Boolean(false) is truthy."* Fixing it means
    fixing the language, which is what `tjs-lang` is for — in a `.tjs` file
    native `==` is a footgun-free `===` that UNWRAPS BOXED PRIMITIVES, so
    `box == "a"` is simply true. We are in `.ts`, so we do not get that.

    The consequence to hold onto here: **never put a box in a condition and
    never compare one with `===`.** `if (box)` is true for a box holding
    `false`, and `piece.enabled === false` — a test this file depends on —
    silently stops being true. So the proxy is used for exactly one thing,
    binding and observing, and `.value` unwraps the plain document that
    `buildEnsemble`, `validate`, `serialise` and the history have always been
    handed.

    Each editor gets its own store key, because `tosi` registers a global path
    namespace and two editors on one page would otherwise share a document.
  */
  /**
   * The tosijs BOX for one feature field, or undefined if there is no piece.
   *
   * Addressed by piece ID, never by array index — `pieces[id=sky].features…`.
   * That is this format's own invariant ("derived ids mean every insertion
   * renumbers the world") and xin's path syntax happens to agree, so a binding
   * keeps pointing at its piece when something is inserted above it. Measured
   * in `tosi-store.test.ts`, not assumed.
   */
  /*
    A DROPPED PANEL IS DISPOSED, or its bound rows keep it alive.

    A widget bound to a box subscribes to it, and the subscription sits in
    tosijs's GLOBAL list holding the widget, its panel, our shadow root and so
    the whole editor. Until tosijs-3d 0.10.8 nothing released it: +5,360 DOM
    nodes and +125 listeners per ten panel rebuilds (tosijs-3d#100, and our
    `boxTracker` wrapper meanwhile). Now `panel3d(…).dispose()` releases its
    rows, and the chrome calls it on every panel it drops: on each repaint,
    and on disconnect.
  */
  private _disposePanels(): void {
    for (const panel of this._panels) {
      (panel as DisposablePanel).dispose?.();
      panel.remove();
    }
    this._panels = [];
  }

  private _box(id: string, feature: string, key: string): BoxLike | undefined {
    if (!this._ensemble.pieces.some((piece) => piece.id === id)) {
      return undefined;
    }
    /*
      THE ONE CAST, at the boundary where it is true. A tosijs store indexed by
      a path STRING is untyped by construction; what comes back is a box. The
      three casts this replaces sat at the widgets instead, where they erased
      which widget could bind one (tosijs-3d#76).
    */
    return (this._store as unknown as Record<string, BoxLike | undefined>)[
      `pieces[id=${id}].features.${feature}.${key}`
    ];
  }

  /**
   * The document as of the last history entry, and its serialisation.
   *
   * The serialisation is the cheap test for "did anything actually change",
   * which is what lets ONE observer serve both mutation paths without
   * double-recording. `edit()` records its own step and calls `_markRecorded`,
   * so by the time its notification arrives the snapshot already matches and
   * the observer does nothing. A write straight through a bound widget leaves
   * the snapshot stale, and the observer picks it up.
   *
   * Stringifying a small JSON document once per frame is nothing next to the
   * scene rebuild it precedes — the same argument that lets `pick` rebuild its
   * index per pick.
   */
  private _snapshot: Ensemble = EMPTY;

  private _snapshotJson = "";

  /** Coalescing key for the run in progress — the PATH being written. */
  private _lastWritePath: string | null = null;

  /**
   * Attach the one document observer (the mount calls this). Its own method
   * so `load-undo.test.ts` drives the same wiring without a scene.
   */
  private _watchDocument(): void {
    this._unobserve?.();
    this._unobserve = this._store.tosi.observe((path) =>
      this._onDocumentWrite(String(path))
    );
  }

  /** This document is now the baseline; nothing pending for the observer. */
  private _markRecorded(): void {
    this._snapshot = structuredClone(this._ensemble);
    this._snapshotJson = JSON.stringify(this._ensemble);
    this._lastWritePath = null;
  }

  /**
   * A bound widget wrote to the document. Do what `updateFeature` used to.
   *
   * Undo coalesces on the PATH, which is the observant model's actual point:
   * every write carries a stable global address, so "is this the same edit
   * continuing?" is a string comparison rather than a `describe` string I
   * invented and had to keep unique. One drag of one slider is one step.
   *
   * The scene rebuild rides tosijs's batching — notifications arrive on an rAF,
   * so fifty pointer-moves rebuild the scene once per frame instead of fifty
   * times. That is the other half of "applying change too aggressively", and it
   * came free with the store rather than needing a debounce of my own.
   */
  private _onDocumentWrite(path: string): void {
    /*
      ROUND FIRST, and by MUTATING THE RAW DOCUMENT rather than writing a box.

      Writing a box here would notify again, and that second notification looks
      like a fresh edit — a new undo step for a change the author did not make.
      Mutating the plain object under the store sidesteps the cycle entirely,
      and costs nothing that matters: the widget is the one displaying the
      value, it already shows what the pointer is doing, and the document is
      what the rounding is FOR.
    */
    this._roundDocument();

    const json = JSON.stringify(this._ensemble);
    // Nothing new — including every notification raised by `edit()` itself,
    // which has already recorded its own step.
    if (json === this._snapshotJson) return;

    /*
      Coalesce on the PATH, which is the observant model's actual point: every
      write carries a stable global address, so "is this the same edit
      continuing?" is a string comparison rather than a `describe` string I
      invented and had to keep unique. One drag of one slider is one step.
    */
    if (path !== this._lastWritePath) {
      this._history.record(path, this._snapshot);
      this._lastWritePath = path;
    }
    /*
      APPLY, DON'T REBUILD, when the feature knows how.

      A rebuild disposes and re-instantiates every piece, and `place-mesh`
      applies rotation on a RETRY over several frames — so rebuilding once per
      frame means no piece's rotation ever settles. Dragging a sky slider
      straightened every ship in the cove until the drag ended. (Not new: the
      old `updateFeature` rebuilt too. It only became visible once the slider
      survived long enough to produce a sustained drag.)

      The snapshot is still the pre-change document at this point, so it is what
      says WHICH configs moved.
    */
    const applied = this._applyFeatureUpdates(this._snapshot);

    this._snapshot = structuredClone(this._ensemble);
    this._snapshotJson = json;
    this._syncDirty(json);

    /*
      NEVER the chrome. A bound widget is already showing its own value, and
      re-rendering would destroy the one the pointer is holding — which is the
      bug this whole change exists to fix. Panel SHAPE changes do not come
      through here at all: a field other fields are gated on is deliberately
      left unbound, so it travels the explicit `updateFeature` path instead.
    */
    if (!applied) this.rebuild({ chrome: false });
    // An in-place edit (a preset, an undo) can change what the open effect
    // tool should be playing; a rebuild syncs it there, this syncs it here.
    else this._syncEffectTool();
  }

  /**
   * Push changed feature configs into the live scene. True if ALL of them went.
   *
   * False means something changed that no feature could apply — a piece added
   * or removed, a mesh swapped, a feature without an `update` — and the caller
   * falls back to a rebuild. All-or-nothing on purpose: a partial application
   * would leave the scene disagreeing with the document in a way nothing would
   * report.
   */
  private _applyFeatureUpdates(before: Ensemble): boolean {
    const built = this._built;
    if (!built) return false;
    let transformed = false;

    const previous = new Map(
      before.pieces.map((piece) => [piece.id, piece] as const)
    );
    if (previous.size !== this._ensemble.pieces.length) return false;

    for (const piece of this._ensemble.pieces) {
      const was = previous.get(piece.id);
      // A new, renamed or removed piece is structural.
      if (!was) return false;
      // Anything outside `features` and the transform — mesh, enabled, id —
      // is structural.
      /*
        By what is LEFT once those are removed: spreading nulls over them
        instead reorders the keys whenever one side lacks a `rot` (a piece
        gains its first rotation), so identical pieces compared unequal and
        every first turn fell back to a rebuild.
      */
      const rest = ({
        features: _f,
        at: _a,
        rot: _r,
        scale: _s,
        ...other
      }: Piece) => JSON.stringify(other);
      if (rest(piece) !== rest(was)) return false;
      /*
        A TRANSFORM IS WRITTEN TO THE BODY, LIVE, as a drag writes it.

        This returned false for any change to `at`, `rot` or `scale`, so
        scrubbing the panel's rotation field REBUILT THE SCENE EVERY FRAME:
        every piece disposed and re-instantiated, its library instance arriving
        a frame or more later, so the piece could not settle until you stopped.
        The owner: "Rotation doesn't seem to be live" — while the ring drag,
        which writes the body, was. The position is a DELTA on where the body
        is now, so a piece in a nested ensemble keeps its parent's offset.
      */
      if (
        JSON.stringify([piece.at, piece.rot, piece.scale]) !==
        JSON.stringify([was.at, was.rot, was.scale])
      ) {
        // A FEATURE placed itself from the piece's transform when it bound (a
        // turret's mount, a trigger's volume, a door's rest pose), and a body
        // write cannot move it: rebuild (0.6.0 review M2).
        if (hasFeatures(piece)) return false;
        /*
          A NESTED piece's body is a stand-in: its CHILDREN must move. Written
          in place when none of them carries a feature (0.8.0 review: this
          rebuilt the scene on every scrub step, the old "rotation isn't
          live" regression); otherwise rebuilt, as any feature piece is.
        */
        if (piece.ensemble) {
          if (!this._moveNestInPlace(piece)) return false;
          transformed = true;
          continue;
        }
        const body = built.pieces.get(piece.id);
        if (!body || (!body.element && !body.node)) return false;
        const transform: Transform = {};
        if (JSON.stringify(piece.at) !== JSON.stringify(was.at)) {
          const el = body.element as {
            x?: number;
            y?: number;
            z?: number;
          } | null;
          const node = body.node as {
            position?: { x: number; y: number; z: number };
          } | null;
          const now: Vec3 | null = el
            ? [Number(el.x ?? 0), Number(el.y ?? 0), Number(el.z ?? 0)]
            : node?.position
              ? [node.position.x, node.position.y, node.position.z]
              : null;
          if (!now) return false;
          const to = piece.at ?? [0, 0, 0];
          const from = was.at ?? [0, 0, 0];
          transform.at = [
            now[0] + to[0] - from[0],
            now[1] + to[1] - from[1],
            now[2] + to[2] - from[2],
          ];
        }
        if (JSON.stringify(piece.rot) !== JSON.stringify(was.rot))
          transform.rot = piece.rot ?? [0, 0, 0];
        if (JSON.stringify(piece.scale) !== JSON.stringify(was.scale))
          transform.scale = piece.scale ?? 1;
        writeTransform(
          { element: body.element as never, node: body.node },
          transform
        );
        transformed = true;
      }
      const names = new Set([
        ...Object.keys(piece.features ?? {}),
        ...Object.keys(was.features ?? {}),
      ]);
      for (const name of names) {
        const now = piece.features?.[name];
        const then = was.features?.[name];
        if (JSON.stringify(now) === JSON.stringify(then)) continue;
        // A feature gained or lost is structural, not a value change.
        if (!now || !then) return false;
        const registration = featureRegistration(name);
        const handle = built.pieces.get(piece.id)?.handles.get(name);
        if (!registration?.update || handle === undefined) return false;
        // Narrowed, exactly as `buildEnsemble` narrows a bind: the live
        // update path reaches the same elements from the same document,
        // and an allow-list applied on only one of two roads is not one.
        // With the schema's defaults under it, as `buildEnsemble` binds —
        // so a key removed from the document resets to its default.
        const effective = effectiveConfig(
          registration,
          now as Record<string, unknown>
        );
        /*
          A REMOVED KEY WITH NOTHING TO RESET TO rebinds (board #3356). A
          field a preset writes (a planet's `ocean` under its `world`) has
          no default on purpose, so an update left the element holding the
          author's last value; only a fresh bind applies the preset again.
        */
        if (
          Object.keys(then as object).some(
            (key) => !(key in (now as object)) && !(key in effective)
          )
        )
          return false;
        if (!registration.update(handle as never, effective, piece)) {
          return false;
        }
      }
    }
    // The marker and the handles read the body: let them follow it now.
    if (transformed) {
      this._syncSelection();
      this._syncHandles();
    }
    return true;
  }

  /**
   * Round every feature value in the document, in place.
   *
   * Whole-document rather than "the field the path names", because an observed
   * path is not always a field: tosijs may report the store ROOT for a change
   * underneath it, and a rounder that depended on parsing the path quietly did
   * nothing in exactly that case. Walking a small JSON document is nothing next
   * to the scene rebuild it precedes.
   *
   * Per-field precision survives the change, since the walk knows which feature
   * and key it is on and can ask the schema.
   */
  private _roundDocument(): void {
    for (const piece of this._ensemble.pieces) {
      for (const [feature, config] of Object.entries(piece.features ?? {})) {
        const values = config as Record<string, unknown>;
        if (!values || typeof values !== "object") continue;
        for (const key of Object.keys(values)) {
          const rounded = roundDeep(
            values[key],
            this._precisionFor(feature, key),
            this._isLogScaled(feature, key)
          );
          // Assign only on a real change: `roundDeep` rebuilds objects, so an
          // unconditional write would replace equal structures every frame.
          if (JSON.stringify(rounded) !== JSON.stringify(values[key])) {
            values[key] = rounded;
          }
        }
      }
    }
  }

  /** This editor's key in the global tosijs namespace. Declared FIRST. */
  private _storeKey = `ensemble-editor-${++documents}`;

  private _stores = tosi({
    // CLONED. `EMPTY` is a module constant, and handing the same object to two
    // stores would alias two editors' documents together.
    [this._storeKey]: structuredClone(EMPTY),
  }) as unknown as Record<string, TosiStore>;

  private get _store(): TosiStore {
    return this._stores[this._storeKey]!;
  }

  /** The plain document. Boxes are for binding; everything else reads this. */
  private get _ensemble(): Ensemble {
    return this._store.tosi.value;
  }

  /*
    ⚠️ NEVER HOLD A BOXED PROXY. A HELD ONE DISAGREES WITH ITSELF.

    A box carries a PATH and resolves live, so traversing a captured box is
    correct. `.value` is the exception: it returns the target the box was built
    over, permanently, however many times the path is reassigned. One object,
    two answers — and the wrong one is the cheap read everything reaches for.

    Held in a field, `_ensemble` returned an empty document while the bound
    widgets, which traverse, had the real one. Loading looked like a silent
    no-op and the afternoon went to the writer. tosijs#35.

    So `_store` is a GETTER over `_stores[_storeKey]`: every access mints a
    fresh proxy — `store.q === store.q` is false — and nothing is ever held.
    Pinned in `tosi-store.test.ts`.
  */
  private set _ensemble(value: Ensemble) {
    (this._stores as unknown as Record<string, Ensemble>)[this._storeKey] =
      value;
  }

  /**
   * Host owns persistence — the component calls this, it picks no backend.
   *
   * Named `handleSave`, not `onSave`: the elements factory treats `on<Event>`
   * property names as event-handler sugar, so `ensembleEditor({ onSave })`
   * would attach a "save" LISTENER instead of assigning the property, and the
   * component could never read it.
   */
  handleSave: ((ensemble: Ensemble) => void | Promise<void>) | null = null;

  /**
   * THE HOST'S OWN BUTTONS (board #3364, from Manta: "run the level and see
   * how well it plays"). The game is the host's, so the editor cannot know how
   * to run it; it gives the host a place to put that button. Each action is a
   * button in the file panel, handed a COPY of the current document, saved or
   * not, so the host can open the game on it and nothing it does to that copy
   * reaches the editor except through an edit.
   *
   * ```js
   * editor.hostActions = [
   *   { label: 'Play', handleAction: (level) => openGame(level) },
   * ]
   * ```
   *
   * JS-only, like `handleSave`. Setting it redraws the panel.
   */
  get hostActions(): HostAction[] {
    return this._hostActions;
  }
  set hostActions(actions: HostAction[] | null | undefined) {
    this._hostActions = Array.isArray(actions) ? [...actions] : [];
    if (this.isConnected) this._renderChrome();
  }
  private _hostActions: HostAction[] = [];

  /**
   * WHERE DOCUMENTS LIVE, as the host defines it (board #3363; see
   * `store.ts`). JS-only, like `handleSave`. With one, the Ensemble panel
   * offers Open, Save, Save as and History; without, a local draft and a
   * download, as before.
   */
  /**
   * The store an editor uses when its host gives it none: set once by a site
   * for every editor on it (ours does, on the dev server).
   */
  static defaultStore: EnsembleStore | null = null;

  get store(): EnsembleStore | null {
    return this._store_;
  }
  set store(next: EnsembleStore | null) {
    this._store_ = next;
    this._storeEntries = [];
    this._storeHistory = [];
    // A store given AFTER `src` loaded still finds the document (#3417).
    this._linkLoaded();
    if (next) void this._refreshStore();
    else if (this.isConnected) this._renderChrome();
  }
  private _store_: EnsembleStore | null = null;
  /** The store's id of the open document, or null when it has none. */
  private _storeId: string | null = null;
  /** The url `load()` last opened, and the document as it arrived. */
  private _loaded: { url: string; json: string } | null = null;

  /**
   * A DOCUMENT OPENED BY `src` IS THE STORE'S DOCUMENT TOO, when the store
   * can say so (board #3417, from Manta). Manta's pages open
   * `<tosi-ensemble-editor src="/assemblies/ocean-rig.json">` and give it a
   * store over `static/assemblies`, which holds that same file; without
   * this the open document had no store id, Save did nothing, and the
   * author retyped the name into Save as. The store's optional `idFor` maps
   * the url; the document AS IT ARRIVED is the saved copy, so an edit made
   * before the store was linked still reads as unsaved.
   */
  private _linkLoaded(): void {
    const store = this._store_;
    if (this._storeId || !this._loaded || !store?.idFor) return;
    const id = store.idFor(this._loaded.url);
    if (!id) return;
    this._storeId = id;
    this._savedJson = this._loaded.json;
    this._syncDirty();
  }
  /**
   * The document as last opened, handed over or saved, to tell whether it
   * changed. Null only before the first document.
   */
  private _savedJson: string | null = null;
  private _storeEntries: StoreEntry[] = [];
  private _storeHistory: StoreRevision[] = [];
  private _saveAsName = "";

  /** The Ensemble panel's title: marked while the document has unsaved changes. */
  private _fileTitle(): string {
    return this.dirty ? "Ensemble •" : "Ensemble";
  }

  /*
    THE DIRTY MARK IS THE PANEL'S TITLE, updated after every edit without a
    chrome render: most edits deliberately skip one (it would steal the
    focus mid-typing), so a mark drawn in the panel's content went stale.
  */
  private _syncDirty(json?: string): void {
    const el = this._systemPanels.get("file");
    // `json`: the document as a write already serialized it, so a scrub
    // does not stringify it twice a frame (#3394).
    const title = this._isDirty(json) ? "Ensemble •" : "Ensemble";
    if (el && el.title !== title) el.title = title;
    const menu = this._barMenus.get("file");
    if (menu && menu.title !== title) menu.title = title;
  }

  /** Has the document changed since it was opened from or saved to the store? */
  get dirty(): boolean {
    return this._isDirty();
  }

  private _isDirty(json?: string): boolean {
    return (
      this._savedJson !== null &&
      (json ?? JSON.stringify(this._ensemble)) !== this._savedJson
    );
  }

  private async _refreshStore(): Promise<void> {
    const store = this._store_;
    if (!store) return;
    /*
      RE-RENDER ONLY ON A CHANGE. Every chrome render swaps each panel's
      content, which reopens it, and a click that lands mid-swap is lost: an
      unconditional render here made host-actions.pw.ts fail 1 run in 4.
    */
    const before = JSON.stringify([this._storeEntries, this._storeHistory]);
    try {
      this._storeEntries = await store.list();
      this._storeHistory =
        this._storeId && store.history
          ? await store.history(this._storeId)
          : [];
    } catch (error) {
      this._storeEntries = [];
      this._storeHistory = [];
      this.dispatchEvent(new CustomEvent("error", { detail: { error } }));
    }
    const after = JSON.stringify([this._storeEntries, this._storeHistory]);
    if (this.isConnected && after !== before) this._renderChrome();
  }

  /**
   * A store call that fails dispatches `error` (as Save does) and rejects
   * (board #3392): Open and History failed as unhandled rejections, with
   * nothing a host could listen for.
   */
  private async _reported<T>(pending: Promise<T>): Promise<T> {
    try {
      return await pending;
    } catch (error) {
      this.dispatchEvent(new CustomEvent("error", { detail: { error } }));
      throw error;
    }
  }

  /** Open a document from the store by its id. */
  async openFromStore(id: string): Promise<void> {
    if (!this._store_) return;
    // Claims the generation BEFORE the read: a later open or load wins.
    const generation = ++this._loadGeneration;
    const doc = await this._reported(this._store_.read(id));
    if (generation !== this._loadGeneration) return;
    this.ensemble = doc;
    this._storeId = id;
    this._savedJson = JSON.stringify(this._ensemble);
    this._syncDirty();
    await this._refreshStore();
  }

  /**
   * Save to the store: back to the document's own id, or to `id` (Save as).
   * Rejects, and dispatches `error`, if the store refuses; the document is
   * then still dirty, which is the truth.
   */
  async saveToStore(id?: string): Promise<void> {
    const store = this._store_;
    const target = id ?? this._storeId;
    if (!store || !target) return;
    /*
      WHAT IS WRITTEN IS WHAT IS SAVED (board #3392): serialized ONCE,
      before the write. It was serialized after the write resolved, so an
      edit made while the write was in flight was marked saved and never
      written.
    */
    const json = JSON.stringify(this._ensemble);
    try {
      const result = await store.write(target, JSON.parse(json) as Ensemble);
      this._storeId = (result && result.id) || target;
      this._savedJson = json;
      // Inside a nested ensemble: this is now its saved state (M2).
      if (this._contexts.length && this._loaded)
        this._nestedSaved.set(this._loaded.url, this._savedJson);
      /*
        The title says so HERE. It used to wait for `_refreshStore` to see the
        store's list change and re-render, which a Save back to the same file
        never does: the "•" outlived every Save.
      */
      this._syncDirty();
    } catch (error) {
      this.dispatchEvent(new CustomEvent("error", { detail: { error } }));
      throw error;
    } finally {
      await this._refreshStore();
    }
  }

  /** Open an earlier version of the open document (unsaved until you save). */
  async openRevision(revision: string): Promise<void> {
    const store = this._store_;
    if (!store?.readRevision || !this._storeId) return;
    const id = this._storeId;
    const generation = ++this._loadGeneration;
    const doc = await this._reported(store.readRevision(id, revision));
    if (generation !== this._loadGeneration) return;
    this.ensemble = doc;
    this._storeId = id;
    await this._refreshStore();
  }

  /** The Ensemble panel's store rows (none without a store). */
  private _storeRows(): unknown[] {
    if (!this._store_) return [];
    const rows: unknown[] = [
      picker3d({
        label: "Open",
        value: this._storeId ?? "",
        placeholder: "a saved ensemble…",
        options: this._storeEntries.map((e) => ({
          value: e.id,
          label: e.name ?? e.id,
        })),
        // Reported by the `error` event; caught here, as Save is.
        handleChange: (id: string) =>
          void this.openFromStore(id).catch(() => {}),
      }),
    ];
    if (this._storeId)
      rows.push(
        button3d({
          label: "Save",
          handleClick: () => void this.saveToStore().catch(() => {}),
        })
      );
    const saveAs = ui.inputField({
      value: this._saveAsName,
      placeholder: "save as…",
      handleChange: (text: string) => {
        this._saveAsName = text;
      },
    });
    rows.push(
      row3d(
        { weights: [3, 2], gap: 6 },
        this._collectField(saveAs) as never,
        button3d({
          label: "Save as",
          handleClick: () => {
            const name = this._saveAsName.trim();
            if (name) void this.saveToStore(name).catch(() => {});
          },
        })
      )
    );
    if (this._storeHistory.length)
      rows.push(
        picker3d({
          label: "History",
          value: "",
          placeholder: `${this._storeHistory.length} versions`,
          options: this._storeHistory.map((h) => ({
            value: h.revision,
            label: `${h.at ?? ""} ${
              h.message ?? h.revision.slice(0, 7)
            }`.trim(),
          })),
          handleChange: (revision: string) =>
            void this.openRevision(revision).catch(() => {}),
        })
      );
    return rows;
  }

  private _built: BuiltEnsemble | null = null;
  private _hub = new PointerHub();
  private _pointer: FlatPointer | null = null;
  /** Takes `_pointer` back out of the hub. */
  private _unhubPointer: (() => void) | null = null;
  /** Stops listening for sessions and drops any hands (see `_attachXr`). */
  private _detachXr: (() => void) | null = null;
  /** Takes the piece ring and the scene ring off `<tosi-b3d>` (`_attachRings`). */
  private _detachRings: (() => void) | null = null;
  /** A tool has grabbed something with the press in flight (`captureCamera`). */
  private _cameraHeld = false;
  /** Node → piece id, rebuilt with the ensemble. A stale one selects nothing. */
  private _index = new Map<unknown, string>();
  private _tool = "select";
  private _toolOptions: Record<string, unknown> = {};
  /** Detaches the document observer. Called on disconnect. */
  private _unobserve: (() => void) | null = null;

  private _stopFrames: (() => void) | null = null;
  private _handles: HandlesView | null = null;
  private _selected: string | null = null;
  private _scene: SceneElement | null = null;
  private _panels: SVGSVGElement[] = [];

  // No declarative content: the scene and the chrome are built imperatively in
  // `connectedCallback`, into whichever root this component actually got.
  override content = null;

  static override shadowStyleSpec = {
    ":host": {
      display: "block",
      position: "relative",
      width: "100%",
      height: "100%",
    },
    "tosi-b3d": { display: "block", width: "100%", height: "100%" },
  };

  /*
    The component is given a SHADOW ROOT, so `this.querySelector` sees nothing
    and anything appended to `this` never renders. An earlier version mounted
    the scene by looking up a `content` div that way: no error, no scene, a
    white page — the exact silent-failure shape this project's notes warn about.
    Resolve the root once and hold it.
  */
  private get _root(): ParentNode & { append: (...nodes: Node[]) => void } {
    return (this.shadowRoot ?? this) as ParentNode & {
      append: (...nodes: Node[]) => void;
    };
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this._store_ && EnsembleEditor.defaultStore)
      this.store = EnsembleEditor.defaultStore;
    // Scene primitives only. The editor does not assume a domain — a host that
    // wants hit points registers the combat preset itself.
    registerSceneFeatures({ keepExisting: true });
    registerEditorTools();
    registerEditorIcons();
    this._registerTransformTool();
    /*
      MOUNT OUT OF SOMEBODY ELSE'S RENDER FRAME.

      The doc system creates this element from inside a `requestAnimationFrame`
      render pass:

          connectedCallback  ensemble-editor.ts
          render             doc-system.js:489
          requestAnimationFrame
          queueRender

      so building a Babylon engine here happens *during* another component's
      frame. That is the one difference that has survived every test: an editor
      mounted after the page settles renders correctly every time, while the one
      the doc system mounts during initial load fails most of the time — dark
      sky, white meshes, or no content, all three being materials and programs
      resolving against the wrong thing.

      A macrotask puts the whole mount after that frame completes. It is not a
      delay for its own sake: it is the difference between the two populations
      measured.
    */
    this._deferredMount = setTimeout(() => {
      this._deferredMount = null;
      if (!this.isConnected) return;
      this._mountScene();
      this.setTool(this._tool);
      // Draw the chrome even with nothing loaded. `rebuild` is otherwise the
      // only caller, so an empty editor came up with no panel at all — which
      // reads as a broken tool rather than an empty one.
      this.rebuild();
      /*
        ⚠️ ONCE PER `src`, NOT ONCE PER CONNECT.

        This element is RE-PARENTED by the doc system — that is the whole
        subject of the DOM-move note above — and a re-parent is a disconnect
        followed by a connect, so `connectedCallback` runs again on an editor
        that is already holding an author's work. Loading `src` there throws it
        away and silently replaces it with the file the page started with.

        Found by accident: a delete landed on `pirate-cove` while the editor was
        supposed to be showing `terrain-test`, because the document had swapped
        underneath between selecting and clicking. It had been making every
        browser check that day unreliable, and I had been blaming the checks.

        Setting `src` to something new still loads it; returning to a page does
        not.
      */
      if (this.src && this.src !== this._loadedSrc) {
        this._loadedSrc = this.src;
        this.load(this.src).catch(() => {}); // reported by the `error` event
      }
    }, 0);
  }

  /*
    The manipulator is registered with HOOKS rather than given the editor, so
    the tool never learns what a scene, an element or a Babylon node is. That is
    also what let its drag maths be tested without a browser.
  */
  private _registerTransformTool(): void {
    registerTransformTool({
      nearGrip: (hand) => this._handles?.nearestGrip(hand) ?? null,
      farGrip: (ray) => {
        const scene = (this._scene as unknown as { scene?: unknown }).scene as
          | {
              pickWithRay: (
                r: unknown,
                p?: (m: unknown) => boolean
              ) => { pickedMesh?: unknown } | null;
            }
          | undefined;
        if (!scene || !this._handles) return null;
        const babylonRay = new Ray(
          new Vector3(ray.origin[0], ray.origin[1], ray.origin[2]),
          new Vector3(ray.direction[0], ray.direction[1], ray.direction[2])
        );
        /*
          TWO PASSES: what you AIMED at, then what you were REACHING for.

          Pass one considers only the handles you can see. A hit there is
          unambiguous — it is the geometry under the pointer. Pass two falls
          back to the fat invisible targets, which exist so a grip can be caught
          without pixel accuracy.

          One pass over both was the bug: the fat targets overlap by design, so
          the nearest SURFACE was regularly a ring's tube passing in front of
          the arrowhead squarely under the cursor.
        */
        const drawn = scene.pickWithRay(
          babylonRay,
          (mesh) => this._handles?.isDrawn(mesh) === true
        );
        const aimed = this._handles.gripOf(drawn?.pickedMesh) as Grip | null;
        if (aimed) return aimed;
        const hit = scene.pickWithRay(
          babylonRay,
          (mesh) => this._handles?.gripOf(mesh) !== null
        );
        return (this._handles.gripOf(hit?.pickedMesh) as Grip | null) ?? null;
      },
      bodyOf: (id) => {
        const built = this._built?.pieces.get(id);
        if (!built) return null;
        return { element: built.element as never, node: built.node };
      },
      /*
        WHERE THE BODY IS, NOT WHERE THE LAST BUILD PUT IT.

        This read `built.at`, which a drag release no longer refreshes: since
        committing a transform stopped rebuilding the scene (to kill the flash),
        `built.at` holds the position from the last STRUCTURAL build. Move a
        piece, then start a rotate: the drag takes the stale origin, and because
        `worldAt` writes `origin + (at - startAt)` every frame — zero for a
        rotate — it puts the piece back where it used to be and turns it there.
        Reported as "the rowboat snaps back to its previous position and rotates
        on that spot".

        `_liveOrigin` reads the body itself and already backs the marker and the
        handles, which is why THEY followed the piece while the drag maths did
        not. One source of truth for "where is it", and this was the last
        caller not using it.
      */
      worldOrigin: () => {
        const built = this.selection
          ? this._built?.pieces.get(this.selection.id)
          : null;
        return built ? this._liveOrigin(built) : [0, 0, 0];
      },
      axisDirection: (axis) => this._pieceAxes()?.[axis] ?? axisVector(axis),
      composeRotation: (start, axis, degrees) =>
        composeLocalRotation(start, axis, degrees),
    });
  }

  /** The active tool's name. */
  get tool(): string {
    return this._tool;
  }

  /**
   * Switch tools.
   *
   * Options are re-derived from the incoming tool's SCHEMA rather than carried
   * over, so a stale `snap` from the last tool cannot quietly apply to this one.
   */
  setTool(name: string): void {
    const previous = getTool(this._tool);
    previous?.deactivate?.(this._toolContext());
    // Remember where this tool was left before moving off it.
    this._toolSettings.set(this._tool, { ...this._toolOptions });
    this._tool = name;
    const tool = getTool(name);
    /*
      TOOLS REMEMBER THEIR SETTINGS.

      Options used to be re-derived from the schema on every switch, so a trip
      to Insert and back reset the transform mode, both snap steps and
      copy-on-drag. That is a tool forgetting what it was doing while you did
      something else, and it makes reaching for another tool feel expensive.

      Defaults still fill any gap, so a tool whose schema GAINS a property picks
      it up rather than being stuck with an old shape.
    */
    const remembered = this._toolSettings.get(name);
    this._toolOptions = {
      ...defaultOptions(tool?.optionsSchema),
      ...(remembered ?? {}),
    };
    tool?.activate?.(this._toolContext());
    this._syncHandles();
    this._hub.setHandlers({
      onStart: (g) => tool?.onGesture?.start?.(g, this._toolContext()),
      onMove: (g) => tool?.onGesture?.move?.(g, this._toolContext()),
      onEnd: (g) => tool?.onGesture?.end?.(g, this._toolContext()),
      onCancel: (g) => {
        const ctx = this._toolContext();
        tool?.onGesture?.cancel?.(g, ctx);
        // Whatever the tool grabbed, the camera comes back with the press.
        ctx.captureCamera(false);
      },
    });
    this._renderChrome();
  }

  private readonly _toolSettings = new Map<string, Record<string, unknown>>();

  /** Set one option on the current tool. */
  /**
   * What the current tool's options ARE — its own, with the workspace's snaps
   * laid over the top.
   *
   * One accessor because there are two readers and they must agree: the tools,
   * and the panel that draws the controls. The panel was reading
   * `_toolOptions` alone, so once the snaps moved to the element the controls
   * showed a schema default and never reflected a change — "I can't change them
   * any more". The value was being written; nothing was reading it back.
   */
  private _optionValues(): Record<string, unknown> {
    return {
      ...this._toolOptions,
      gridSnap: this.gridSnap,
      angleSnap: this.angleSnap,
    };
  }

  setToolOption(key: string, value: unknown): void {
    // The snaps belong to the workspace; everything else to the current tool.
    if (key === "gridSnap" || key === "angleSnap") {
      this[key] = Number(value);
      this._syncHandles();
      this._renderChrome();
      return;
    }
    this._toolOptions = { ...this._toolOptions, [key]: value };
    this._toolSettings.set(this._tool, { ...this._toolOptions });
    // The mode option changes which handles exist, so they are rebuilt here
    // rather than only when the selection changes.
    this._syncHandles();
    this._renderChrome();
  }

  /**
   * Ray-pick a piece. Exposed so a tool can ask "what is under this hand?"
   * without knowing the engine or how bodies are indexed.
   */
  pick(ray: EditorRay): string | null {
    const scene = (this._scene as unknown as { scene?: unknown }).scene;
    if (!scene) return null;
    return pickPiece(
      scene as never,
      this._pickIndex(),
      ray,
      (r) =>
        new Ray(
          new Vector3(r.origin[0], r.origin[1], r.origin[2]),
          new Vector3(r.direction[0], r.direction[1], r.direction[2])
        )
    );
  }

  /** Every pickable node, mapped to the top-level piece a hit on it selects. */
  private _pickIndex(): Map<unknown, string> {
    /*
      Index at PICK time, not at build time.

      An element's Babylon mesh is created when the element joins the scene, not
      when `buildEnsemble` returns — so an index taken straight after a build is
      empty for every element-backed piece, and picking silently finds nothing.
      Rebuilding per pick is a walk over the pieces; that is cheap next to the
      raycast it precedes.
    */
    this._index = bodyIndex(this._built);
    /*
      Beacons are pickable BODIES for picking purposes, not chrome to skip.
      `pickPiece`'s predicate only accepts meshes that are in this index, so
      adding them here is the whole of making a lamp clickable — and nothing
      else in the editor has to learn what a beacon is.
    */
    for (const [mesh, id] of this._beacons?.index() ?? []) {
      this._index.set(mesh, id);
    }
    /*
      A NESTED ENSEMBLE IS A BLACK BOX (SPEC: "to do stuff internal to it you
      would switch context"): a hit anywhere inside `rig-a/post/bulb`
      selects `rig-a`. Drill in to reach the bulb. After the beacons, which
      are bodies too, so a nested lamp's beacon selects its nesting piece.
    */
    for (const [node, id] of this._index)
      this._index.set(node, this._topLevelId(id));
    return this._index;
  }

  /*
    A PRESS THE UI TOOK IS NOT THE TOOL'S, EVEN HALF-WAY THROUGH.

    A press and hold on a piece opens its ring AFTER the hold, by which time
    the press is already a gesture here: the select tool selects on release,
    and a grabbed handle drags as the pointer heads for a slice. So once
    `<tosi-b3d>` says the ring took the press, the gesture is cancelled: the
    tool puts back what it moved and selects nothing, and the release is the
    ring's. Flat, that is `ringTookPress`. In a headset, `uiHolds(hand)`,
    per hand and decided by tosijs-3d's own read of the trigger, which also
    covers a hold that opened a ring (0.13.4).
  */
  private _standDownForUi(): void {
    const gesture = this._hub.current;
    if (!gesture) return;
    const b3d = this._scene as unknown as PressReports | null;
    if (!b3d) return;
    const { primary } = gesture;
    const taken =
      primary.kind === "xr"
        ? b3d.uiHolds?.(primary.id as "left" | "right") === true
        : b3d.ringTookPress === true;
    if (taken) this._hub.cancelGesture();
  }

  /*
    A PRESS AND HOLD IS A MENU (tosijs-3d's `meshMenu`), by mouse, touch, pad
    or a headset's trigger, on a ring drawn where the press landed. On a
    piece, the piece's own actions, the ones its row in the piece list
    offers. Anywhere else (the ground, the sky, the water), the scene's:
    Insert, at the point the press landed (`_insertRing`), and the Time
    panel's settings, so the animations are one hold away from wherever
    you are looking. A quick press still selects (or clears the selection),
    and a press that moves first still turns the view or drags a handle.

    No `tap`: a quick press is left to the select tool, so selecting works
    the same with or without the ring. `menu` runs when the hold opens the
    ring and is told the mesh held (tosijs-3d 0.14.0, our board #4612;
    before it, the test remembered the piece for it).

    A PRESS A TOOL HAS GRABBED SOMETHING WITH IS NOT A HOLD. A rotate ring
    is thin and the piece behind it is what the scene's own pick finds, so a
    press on the handle counted as a press on a piece: hold it still for the
    hold time before dragging, as a hand does, and the ring opened and the
    turn was cancelled (the scene lane's rotate drag, 3 of 3). A tool that
    grabs captures the camera, so with the camera held `menu` offers
    nothing, and an empty menu opens no ring.

    THE SCENE RING IS THE SELECT TOOL'S ONLY. Insert places on the ground a
    press lands on, and a slow click there is a placement, not a menu.

    ⚠️ IN A HEADSET A HOLD IS TIME ALONE: tosijs-3d has no screen point to
    measure a move from, so a trigger held on anything opens its ring. A
    press on a panel is the panel's (`uiHolds`), and a panel's meshes are
    nobody's piece, so the scene ring stands down for a trigger the UI has.
  */
  private _attachRings(): void {
    this._detachRings?.();
    this._detachRings = null;
    const b3d = this._scene as unknown as PressReports | null;
    if (!b3d?.meshMenu) return;
    const offPiece = b3d.meshMenu(
      (mesh) => owningPiece(this._pickIndex(), mesh as never) !== null,
      {
        menu: (mesh) => {
          const held = owningPiece(this._pickIndex(), mesh as never);
          if (held === null) return [];
          if (this._hub.current && this._cameraHeld) return [];
          // The piece you are holding is the one the ring acts on: show it.
          this.select(held);
          return this._pieceRing(held);
        },
      }
    );
    const offScene = b3d.meshMenu(
      (mesh) =>
        owningPiece(this._pickIndex(), mesh as never) === null &&
        this._handles?.gripOf(mesh) == null,
      {
        title: "Scene",
        menu: () => {
          if (this._tool !== "select") return [];
          if (this._hub.current && this._cameraHeld) return [];
          if (b3d.uiHolds?.("left") || b3d.uiHolds?.("right")) return [];
          // Where the press landed is where Insert puts a piece.
          const ray = this._hub.current?.startRay ?? null;
          return this._sceneRing(ray ? this.pickPoint(ray) : null);
        },
      }
    );
    this._detachRings = () => {
      offPiece();
      offScene();
    };
  }

  /**
   * A piece's actions as ring slices. One the command would refuse (a sky
   * cannot be duplicated) is greyed; Delete is set apart and gated, since
   * picked by accident it loses the piece.
   */
  private _pieceRing(id: string): RadialItem[] {
    const ctx = this._toolContext();
    const refuses = (name: string) => {
      const command = registeredCommands().find((c) => c.name === name);
      return command === undefined || command.enabled?.(ctx) === false;
    };
    return this._pieceActions(id).map(
      ({ label, icon, run, command, inapplicable }) => ({
        label,
        icon,
        handleSelect: run,
        ...(inapplicable || (command !== undefined && refuses(command))
          ? { disabled: true }
          : {}),
        ...(command === "delete" ? { apart: true, gated: true } : {}),
      })
    );
  }

  /**
   * Where a ray meets the scene, in world space.
   *
   * Excludes the manipulator's own handles: they draw on top of everything, so
   * without this an insert would land ON the gizmo rather than the ground under
   * it — and the handles are exactly where the author is most likely aiming.
   *
   * And the sky: a skybox is drawn at infinite distance but picked where its
   * box is, so a click on the sky with Insert placed a piece 5 km out
   * (measured on ocean-rig: `skybox_nocast`, distance 5000). Now it meets
   * nothing, and nothing is placed.
   */
  pickPoint(ray: EditorRay): Vec3 | null {
    const scene = (this._scene as unknown as { scene?: unknown }).scene as
      | {
          pickWithRay: (
            r: unknown,
            p?: (m: unknown) => boolean
          ) => {
            hit?: boolean;
            pickedPoint?: { x: number; y: number; z: number } | null;
          } | null;
        }
      | undefined;
    if (!scene) return null;
    const hit = scene.pickWithRay(
      new Ray(
        new Vector3(ray.origin[0], ray.origin[1], ray.origin[2]),
        new Vector3(ray.direction[0], ray.direction[1], ray.direction[2])
      ),
      (mesh) =>
        this._handles?.gripOf(mesh) == null &&
        (mesh as { infiniteDistance?: boolean }).infiniteDistance !== true
    );
    const point = hit?.pickedPoint;
    return point ? [point.x, point.y, point.z] : null;
  }

  /*
    THE CAMERA'S TOUCH GESTURES ARE NOT OURS TO TUNE.

    There was a `_configureTouchCamera` here setting Babylon's
    `multiTouchPanAndZoom`, `multiTouchPanning` and `pinchToPanMaxDistance`,
    trying to make two fingers pan and a pinch zoom. It did not work — reported
    from a real device as "two fingered drag (vertical) still scales, nothing
    pans, pinch to zoom is broken" — and the second half of that is the
    important part: it made pinch WORSE.

    Removed rather than tuned further. The camera belongs to tosijs-3d, the
    gesture map in Babylon 9 goes through `camera.movement.input`, and I was
    setting legacy flags on a device I cannot test. Guessing at input mapping
    from a machine with no touchscreen is how you ship a regression that only
    the owner can see. Filed as tosijs-3d#51.
  */

  /**
   * Detach or reattach the camera's own input.
   *
   * Reattaching uses the canvas the scene is actually rendering into rather
   * than a remembered one — the editor can be moved in the DOM, and a camera
   * reattached to a stale canvas stops responding entirely.
   */
  /**
   * Move the view by a world vector, without turning it.
   *
   * An `ArcRotateCamera` orbits a target, so panning IS moving the target —
   * position follows from radius, alpha and beta. Writing `position` instead
   * would be undone on the next frame, which is the same trap as writing a
   * managed mesh's transform.
   */
  panCamera(delta: Vec3): void {
    const scene = (this._scene as unknown as { scene?: SceneWithCamera }).scene;
    const camera = scene?.activeCamera as unknown as {
      target?: { x: number; y: number; z: number };
    } | null;
    if (!camera?.target) return;
    camera.target.x += delta[0];
    camera.target.y += delta[1];
    camera.target.z += delta[2];
  }

  captureCamera(capture: boolean): void {
    /*
      Capturing the camera is also what marks the gesture EXCLUSIVE: a tool only
      captures once it has actually grabbed a handle, which is exactly when a
      stray second contact must not be allowed to cancel the drag.
    */
    if (this._pointer) this._pointer.exclusive = capture;
    this._cameraHeld = capture;
    const scene = (this._scene as unknown as { scene?: SceneWithCamera }).scene;
    const camera = scene?.activeCamera;
    if (!camera) return;
    if (capture) {
      camera.detachControl?.();
      return;
    }
    const canvas = scene?.getEngine?.()?.getRenderingCanvas?.();
    if (canvas) camera.attachControl?.(canvas, false);
    /*
      CLEAR THE CAMERA'S CACHED DRAG ORIGIN BEFORE GIVING IT BACK.

      `BaseCameraPointersInput` records `_pointA` on pointerdown and diffs every
      later move against it. `detachControl()` clears the modifier and button
      state but NOT `_pointA` — so the sequence is: press (camera stores the
      press point), we detach, the user drags a handle right across the screen,
      we re-attach on release, and the next mouse move diffs against a point
      from before the drag. The camera swings by the whole drag distance in one
      frame.

      Reported as "the move worked but upon ending the drag the view was changed
      by the stored delta", which is precisely what it is. Nothing errors, and
      it only shows up when something detaches the camera MID-gesture — which is
      exactly what a manipulator does.

      `_pointA`/`_pointB` are private, hence the guarded cast: no public API
      resets this, and the alternative (synthesising a window `blur`, the one
      event whose handler does clear them) reaches further and breaks more.
    */
    const pointers = (
      camera as unknown as {
        inputs?: {
          attached?: { pointers?: { _pointA?: unknown; _pointB?: unknown } };
        };
      }
    ).inputs?.attached?.pointers;
    if (pointers) {
      pointers._pointA = null;
      pointers._pointB = null;
    }
  }

  private _toolContext(): ToolContext {
    return {
      ensemble: this._ensemble,
      selection: this.selection,
      select: (id) => this.select(id),
      scene: this._scene as SceneElement,
      edit: (describe, mutate, options) => this.edit(describe, mutate, options),
      /*
        The tool's own options, with the workspace's snaps laid over the top.
        Tools keep reading `ctx.options.gridSnap`, so none of them had to learn
        where the value now lives.
      */
      options: this._optionValues(),
      pick: (ray) => this.pick(ray),
      pickPoint: (ray) => this.pickPoint(ray),
      captureCamera: (capture) => this.captureCamera(capture),
      panCamera: (delta) => this.panCamera(delta),
      undo: () => this.undo(),
      redo: () => this.redo(),
      canUndo: () => this.canUndo(),
      canRedo: () => this.canRedo(),
      meshNames: () => [...(this._meshNames() ?? [])],
      meshCatalog: () => this.meshCatalog(),
    } as ToolContext;
  }

  /**
   * THE mutation path. Every edit goes through here.
   *
   * Undo is still a v1 non-goal, but one path is what makes adding it a single
   * change rather than an archaeology exercise across the editor.
   */
  edit(
    describe: string,
    mutate: (ensemble: Ensemble) => void,
    options?: { rebuild?: boolean; chrome?: boolean; coalesce?: boolean }
  ): void {
    /*
      SNAPSHOT BEFORE, not a diff.

      An ensemble is a small JSON document and an edit is coarse — one drag
      release, one typed field, one insert. Cloning the whole thing costs less
      than the rebuild that follows it, and it cannot get out of step with a
      mutation it did not model. Undo was a v1 non-goal on the strength of
      "everything goes through one path, so adding it later is cheap"; this is
      that promise being cashed, and it was one function.
    */
    this._history.record(describe, this._ensemble, options?.coalesce);
    const before = structuredClone(this._ensemble);
    mutate(this._ensemble);
    /*
      MUTATED THE RAW DOCUMENT, so tell the store — bound widgets are watching
      paths, and a mutation they never hear about leaves the panel showing the
      old number. `touch` is the notification; `_markRecorded` is what stops
      that notification being mistaken for a fresh edit by the observer, since
      this function has already recorded its own step.
    */
    this._markRecorded();
    this._store.tosi.touch();
    this._syncDirty();

    /*
      A DRAG RELEASE HAS NOTHING TO REBUILD.

      Rebuilding disposes every piece element and instantiates it again, and for
      a transform commit that work is not merely wasted — you can SEE it. The
      piece the drag just placed blinks out and back as its library instance is
      destroyed and re-adopted: "there's a slight flash on release which is a
      bit ugly".

      Nothing structural changed, and the body is ALREADY showing the committed
      value because the drag wrote it there live. So the JSON is updated, the
      chrome and the selection views are refreshed, and the scene is left alone.
      This is what PLAN.md asked for originally — "write the ensemble JSON
      without a full rebuild, since the body already holds the value. Rebuild
      stays for structural changes" — and it went in as an unconditional rebuild
      because one path was simpler than two.

      Structural edits — insert, delete, a feature change — still rebuild, and
      say so by omitting the option.
    */
    if (
      options?.rebuild === false &&
      !movedWithFeatures(before, this._ensemble)
    ) {
      this._syncSelection();
      this._syncHandles();
      if (options.chrome !== false) this._renderChrome();
      return;
    }
    /*
      APPLY IN PLACE WHEN NOTHING STRUCTURAL CHANGED — a typed or scrubbed
      transform, a feature value. The panel's rotation field came through here
      and rebuilt the whole scene on every step of a scrub, so a piece never
      showed its rotation until you let go (owner: "Rotation doesn't seem to
      be live").
    */
    if (this._applyFeatureUpdates(before)) {
      this._syncEffectTool();
      if (options?.chrome !== false) this._renderChrome();
      return;
    }
    this.rebuild({ chrome: options?.chrome });
  }

  private _history = createHistory<Ensemble>(
    (e) => structuredClone(e),
    HISTORY_LIMIT
  );

  canUndo(): boolean {
    return this._history.canUndo();
  }

  canRedo(): boolean {
    return this._history.canRedo();
  }

  /** Step back one edit. */
  undo(): void {
    const step = this._history.undo(this._ensemble);
    if (step) this._restore(step.state);
  }

  /** Step forward again. */
  redo(): void {
    const step = this._history.redo(this._ensemble);
    if (step) this._restore(step.state);
  }

  /**
   * Put a remembered ensemble back.
   *
   * NOT through the `ensemble` setter: that one re-frames the camera and resets
   * the selection, which is right for loading a different arrangement and wrong
   * for stepping back one edit — an author undoing a nudge expects to be
   * looking at the same thing from the same place.
   */
  private _restore(ensemble: Ensemble): void {
    this._ensemble = ensemble;
    // An undo is not an edit. Rebase the baseline so the observer does not
    // record the restoration as a new step you would then have to undo.
    this._markRecorded();
    if (
      this._selected &&
      !ensemble.pieces.some((p) => p.id === this._selected)
    ) {
      // The piece the selection pointed at may not exist in this version.
      this._selected = null;
    }
    this.rebuild();
  }

  /*
    Pointers are polled per frame, not driven by DOM events, because that is the
    only shape both sources can honestly take: a flat pointer has events, an XR
    trigger is a float you read. Unify at the lower common denominator and the
    tool layer never learns which one it is talking to.
  */
  /*
    A LIBRARY IS NOT LOADED WHEN IT IS MOUNTED.

    `buildEnsemble` runs as soon as an ensemble is set, which is normally before
    a multi-megabyte `.glb` has arrived — so `library.instantiate()` returns null
    and every piece falls back to a placeholder box. Nothing errors; the scene
    just looks like an ensemble whose meshes are all missing.

    `<tosi-b3d-library>` exposes a `ready` promise, so wait on it and rebuild.
    The first build still happens immediately, which is the point: boxes in the
    right places beat an empty viewport while a library downloads.
  */
  private async _rebuildWhenLibraryReady(): Promise<void> {
    /*
      WAIT FOR THE ANSWER, NOT FOR A PROMISE.

      This used to grab each library element's `ready` ONCE and rebuild when it
      resolved. Two ways that leaves an editor full of placeholder cubes:

      - `ready` is REPLACED when a library reloads. Measured on a dead load:
        `loadGeneration: 3` — so the promise we awaited belonged to a load two
        generations stale, and the rebuild it triggered ran against a library
        that was empty again.
      - `ready` resolving is not the same as the scene being able to ANSWER.
        `placeMesh` asks `scene.getLibrary(name)`, which stays null until the
        library registers itself; resolve-then-register is a window, and a
        rebuild inside it makes every piece a box.

      Both end identically and silently: 19 `tosi-b3d-box` elements where 19
      `tosi-b3d-destroyable` should be, a library sitting there with all 72
      names loaded, and nothing in the console.

      So poll for the OUTCOME — can the scene name the meshes yet — and rebuild
      once it can. On a TIMER, because a backgrounded tab stops rAF and this has
      to converge whether or not anyone is looking at the page; that is the same
      reason the transform waits in `place-mesh.ts` are timer-driven.
    */
    const scene = this._scene;
    if (!scene) return;
    const wanted = libraryNames(this._ensemble, this.library || undefined);
    if (!wanted.length) return;

    const host = scene as unknown as {
      getLibrary?: (name: string) => { getNames?: () => string[] } | null;
    };
    const answered = () =>
      wanted.every(
        (name) => (host.getLibrary?.(name)?.getNames?.() ?? []).length > 0
      );

    // ~6s: long enough for a cold CDN fetch, short enough that a library which
    // will never load still gets its honest box-shaped failure.
    for (let tick = 0; tick < 40; tick++) {
      if (!this.isConnected) return;
      if (answered()) break;
      await new Promise((resolve) => setTimeout(resolve, 150));
    }
    if (!this.isConnected) return;
    this.rebuild();
  }

  /*
    HANDS ARRIVE WITH A SESSION AND LEAVE WITH IT.

    `<tosi-b3d>` dispatches `xrenter` and `xrexit` around every session. In
    between, each controller with a hand is a pointer in the hub, added as
    Babylon reports it (a controller can connect after the session starts)
    and removed with it. Through 0.10.0 none of this existed, and a headset's
    trigger did nothing to a piece (see the XR pointer's page).

    A press tosijs-3d has taken for a panel or a ring is the UI's, read per
    hand from `b3d.uiHolds(hand)` (tosijs-3d 0.13.4; before it, the same Set
    undocumented as `padMenuOwns`).
  */
  private _attachXr(): void {
    this._detachXr?.();
    const b3d = this._scene as unknown as HTMLElement &
      PressReports & {
        xrActive?: boolean;
        xrHelper?: {
          input?: {
            controllers: XrControllerLike[];
            onControllerAddedObservable: XrObservable;
            onControllerRemovedObservable: XrObservable;
          };
        };
      };
    if (!b3d) return;
    const claimedByUi = (hand: "left" | "right") =>
      b3d.uiHolds?.(hand) === true;
    let endSession: (() => void) | null = null;
    const enter = () => {
      endSession?.();
      const input = b3d.xrHelper?.input;
      if (!input) return;
      const hands = new Map<XrControllerLike, () => void>();
      const add = (controller: XrControllerLike) => {
        if (hands.has(controller)) return;
        for (const pointer of xrPointers([controller], claimedByUi)) {
          const remove = this._hub.add(pointer);
          hands.set(controller, () => {
            // A drag in flight with this hand ends now, not on a dead read.
            if (this._hub.current?.primary === pointer) this._hub.endGesture();
            remove();
          });
        }
      };
      const drop = (controller: XrControllerLike) => {
        hands.get(controller)?.();
        hands.delete(controller);
      };
      for (const controller of input.controllers) add(controller);
      const added = input.onControllerAddedObservable.add(add);
      const removed = input.onControllerRemovedObservable.add(drop);
      endSession = () => {
        input.onControllerAddedObservable.remove(added);
        input.onControllerRemovedObservable.remove(removed);
        for (const controller of [...hands.keys()]) drop(controller);
        endSession = null;
      };
    };
    const exit = () => endSession?.();
    b3d.addEventListener("xrenter", enter);
    b3d.addEventListener("xrexit", exit);
    if (b3d.xrActive) enter();
    this._detachXr = () => {
      b3d.removeEventListener("xrenter", enter);
      b3d.removeEventListener("xrexit", exit);
      exit();
    };
  }

  private _attachPointers(): void {
    const scene = (
      this._scene as unknown as {
        scene?: {
          getEngine?: () => {
            getRenderingCanvas?: () => HTMLCanvasElement | null;
          };
        };
      }
    ).scene;
    const canvas = scene?.getEngine?.()?.getRenderingCanvas?.();
    if (!scene || !canvas) return;
    /*
      ONE FLAT POINTER, HOWEVER OFTEN THIS RUNS. It runs on every mount, and
      a re-adopted scene that rebuilds runs it again while connected. The
      pointer it replaced stayed in the hub, and undisposed its listeners
      stayed on the window: an emulated session counted two in the hub. One
      frozen mid-press would own every gesture after it.
    */
    this._unhubPointer?.();
    this._pointer?.dispose();
    this._pointer = new FlatPointer(canvas, scene as never);
    this._unhubPointer = this._hub.add(this._pointer);
    this._attachXr();
    this._attachRings();
    this._attachShortcuts();

    /*
      ONE OBSERVER FOR THE WHOLE DOCUMENT, rather than a callback per widget.
      tosijs batches on an rAF and skips writes that change nothing, so this
      fires once per frame during a drag and not at all when a widget rewrites
      the value it already had.
    */
    this._watchDocument();
    this._unobserveTime?.();
    this._unobserveTime = this._time.tosi.observe((path) =>
      this._onTimeWrite(String(path))
    );
    // A sim speed set before mount had no scene to reach (review M3).
    this._applySceneTime();

    /*
      THE INPUT LOOP IS NOT THE RENDER LOOP.

      The obvious wiring is `scene.registerBeforeRender`, and it is wrong here:
      `<tosi-b3d>` pauses rendering when the page is hidden, and an editor pauses
      the scene deliberately all the time. Both leave input dead while the UI
      still looks alive — you click, nothing happens, and nothing errors.

      An editor must stay selectable while the world is stopped, so it gets its
      own clock. (Measured, not assumed: with the render loop as the clock, a
      probe on the scene counted ZERO frames while the viewport looked normal.)
    */
    let running = true;
    const tick = () => {
      if (!running) return;
      this._syncHandleScale();
      this._syncHandlePosition();
      this._syncMarker();
      this._syncBeacons();
      this._followEffectTool();
      this._syncTime();
      this._standDownForUi();
      this._hub.update();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    this._stopFrames = () => {
      running = false;
    };
  }

  override disconnectedCallback(): void {
    this.closeEffect();
    /*
      LET GO OF EVERYTHING MODULE-LEVEL THAT HOLDS THE CHROME.

      An attached `fieldGroup` sits in tosijs-3d's module-level map of attached
      groups until detached, and it reaches every field, its SVG, our shadow
      root and so the whole editor. We detached only before re-attaching on a
      render, so an editor that LEFT the page with a group attached stayed
      alive forever: +3,300 DOM nodes per editor visit, found by a heap
      snapshot once the bound-widget leak (tosijs-3d#100) was out of the
      way. Same for the panels' bound rows.

      Safe on a MOVE too: every connect runs the deferred mount, whose
      `rebuild()` renders the chrome again — new observers, a new group.
    */
    this._disposePanels();
    this._detachFields?.();
    this._detachFields = null;
    if (this._deferredMount !== null) {
      clearTimeout(this._deferredMount);
      this._deferredMount = null;
    }
    /*
      A MOVE IS NOT A REMOVAL, AND WE STOPPED PRETENDING IT WAS.

      This used to tear down everything scene-shaped here — the build, the
      handles, the marker, `_sceneReady` — and then dispose the `<tosi-b3d>`
      itself on a deferred task if we were still gone. All of that was standing
      in for a signal we did not have.

      tosijs-3d 0.7.7 gives us the signal. A move now REUSES the engine (its
      teardown is deferred and a reconnect cancels it), so a re-parent costs
      nothing and everything we hold stays valid — tearing it down here would
      throw away a live scene and rebuild it for no reason. A genuine removal
      disposes the engine, and `whenDisposed` tells us so.

      What is left here is what is genuinely OURS and DOM-shaped: the pending
      mount, the pointer, the keyboard shortcuts, the frame loop. Scene-derived
      state is dropped in `_onSceneDisposed`, wired once in `_onSceneReady`.
    */
    this._stopFrames?.();
    this._stopFrames = null;
    // The store outlives a disconnect — it is keyed to this element, not to
    // the DOM — so the observer has to come off or a re-parented editor ends up
    // with two of them rebuilding the scene on every write.
    this._unobserve?.();
    this._unobserve = null;
    this._unobserveTime?.();
    this._unobserveTime = null;
    this._unhubPointer?.();
    this._unhubPointer = null;
    this._pointer?.dispose();
    this._pointer = null;
    this._detachXr?.();
    this._detachXr = null;
    this._detachRings?.();
    this._detachRings = null;
    this._detachShortcuts?.();
    this._detachShortcuts = null;
    super.disconnectedCallback?.();
  }

  /**
   * Fetch and open `url`. Rejects on a failed fetch, or a body that is not an
   * ensemble (non-JSON, or JSON with no `pieces` array), AND dispatches an
   * `error` event (`{ error, src }`), so a page that never awaits it still
   * hears. The open document is left alone.
   *
   * The newest REQUEST wins, not the fastest response.
   *
   * ⚠️ **A load in flight used to overwrite a document loaded after it.** The
   * mount defers, sets `_loadedSrc` and starts fetching `src` — and that guard
   * is about STARTING a load, not about it landing. So an editor on a page
   * with `src` would accept `load()` (or `Open file…`) and then silently
   * replace the result with the page's own file when the older fetch resolved.
   *
   * Measured on the standard scene through the new scene lane, which is how it
   * was found:
   *
   *     t=102ms   ensemble.name  "standard-scene"   ← the explicit load
   *     t=870ms   ensemble.name  "pirate-cove"      ← the mount's fetch, landing
   *
   * `_loadedSrc` already said `pirate-cove` throughout, so the guard was
   * satisfied and useless. This is the same DATA LOSS as 0.1.2 — where a
   * re-parent re-fetched `src` over the author's work — reached by the other
   * door: that fix stopped a second load from STARTING, and nothing stopped
   * the first from FINISHING.
   *
   * A generation counter, the pattern `b3d-library` already uses upstream for
   * the identical hazard ("stale — discard"). Checked TWICE, because
   * `mountLibraries` awaits as well: a second load can be asked for while the
   * first is still mounting kits.
   */
  async load(url: string): Promise<void> {
    const generation = ++this._loadGeneration;
    let data: Ensemble;
    try {
      data = await fetchEnsembleData(url);
    } catch (error) {
      if (generation === this._loadGeneration)
        this.dispatchEvent(
          new CustomEvent("error", { detail: { error, src: url } })
        );
      throw error;
    }
    if (generation !== this._loadGeneration) return; // superseded while fetching
    // The ensemble declares its own libraries; mount them before building so
    // pieces resolve to real meshes on the first pass rather than boxes.
    if (this._scene) {
      // Idempotent, so this is a cheap re-check rather than a second mount:
      // a load can arrive before the scene was ready enough to mount it.
      this._mountAuthoredLibrary();
      await mountLibraries(data, this._scene);
    }
    if (generation !== this._loadGeneration) return; // superseded while mounting
    this._setDocument(data, { url, json: JSON.stringify(data) });
    this._linkLoaded();
    if (this._storeId) void this._refreshStore();
    /*
      `loaded`, so a host (or a test) can wait for the document rather than
      a duration: until now only `error` said anything about a load.
    */
    this.dispatchEvent(
      new CustomEvent("loaded", {
        detail: { src: url, storeId: this._storeId },
      })
    );
    // Belt and braces: `mountLibraries` waits, but a library mounted by some
    // other path — or one that resolves after this build — still has to land.
    void this._rebuildWhenLibraryReady();
  }

  /** Bumped by every `load()`; an older one that finishes late is discarded. */
  private _loadGeneration = 0;

  /**
   * Hand the current ensemble to the host's `handleSave`. When it resolves,
   * that document is the saved one and `dirty` reads false; if it rejects,
   * the document stays dirty, which is the truth.
   */
  async save(): Promise<void> {
    if (!this.handleSave) return;
    // Serialized ONCE, before the await, as `saveToStore` does: an edit made
    // while the host is saving must stay unsaved.
    const json = JSON.stringify(this._ensemble);
    await this.handleSave(JSON.parse(json) as Ensemble);
    this._markSaved(json);
  }

  /*
    EVERY WAY OF KEEPING THE DOCUMENT CLEARS THE MARK (0.10.0 review M1).
    Since #3495 an editor with no store compares against how the document
    arrived, but only the store's Save refreshed that baseline, so on a site
    with no store (ensemble.tosijs.net) the "•" came on at the first edit
    and nothing could take it off, and a host guarding unload on `dirty`
    asked again right after a successful `handleSave`. A host save, a
    browser save and a Download each keep the document, so each is a save.
  */
  private _markSaved(json: string): void {
    this._savedJson = json;
    this._syncDirty();
  }

  /**
   * Problems with the ensemble as it currently stands.
   *
   * ⚠️ Passes the MAP and the library list, not a flattened Set. Flattening
   * threw away the per-library attribution, so a piece qualified
   * `library: 'kit-b'` was checked against the union of whatever happened to be
   * mounted — and while one of several kits was still loading, every mesh in it
   * came back `unknown-mesh` at severity ERROR with no warning. The panel filled
   * with accusations about perfectly good content; `city-block.json` is a
   * shipped four-library ensemble that does exactly this.
   */
  get problems() {
    const known = this._meshesByLibrary();
    return validate(this._ensemble, known ?? {});
  }

  /**
   * Every mesh across every mounted library, tagged with its library and family.
   *
   * A palette of 561 undifferentiated names is not a palette, it is a haystack —
   * which is what two Kenney collections turn the flat list into. The category
   * is the leading word of the name, which in these sets is a real taxonomy
   * (`commercial_*`, `car_debris-*`) rather than a hopeful guess.
   */
  /**
   * The author's kit shelf, parsed from the `libraries` attribute.
   *
   * Bad JSON returns nothing rather than throwing: an attribute is typed by
   * hand, and a malformed one should cost you the palette, not the editor.
   */
  /**
   * Mount the library named by `library` + `libraryUrl`.
   *
   * ⚠️ **This existed as two documented props and no code** (#10). `libraryUrl`
   * appeared exactly twice in this file — once in the class doc's usage example
   * and once in `initAttributes` — and nothing read it, so an editor mounted
   * exactly as the docs show came up with `tosi-b3d-library` 0 elements,
   * `getNames()` 0 and an empty insert palette, while the `.glb` served a
   * perfectly good 1.29 MB. Measured by a consumer, not by us.
   *
   * The failure was the shape this project keeps warning about: it mounted, it
   * rendered a backdrop, and it reported `no-pieces` — an accurate, unrelated,
   * REASSURING message. Nothing said "no library", so the reasonable conclusion
   * was bad content.
   *
   * EAGER, unlike the kit shelf, and that is the distinction between the two:
   * the shelf is what an author may INSERT from and costs megabytes nobody
   * asked for, so it waits for the palette. This is what the ensemble's pieces
   * RENDER from, so waiting means every piece is a placeholder box.
   *
   * Nothing else needed changing — `_rebuildWhenLibraryReady` already polls
   * `libraryNames(ensemble, this.library)`, so the wait for this library was
   * written and correct. Only the mount was missing.
   */
  /**
   * The name the authored library mounts under — ONE definition.
   *
   * The mount and the palette computed this separately and disagreed on
   * whitespace, which is the same two-expressions-of-one-rule shape that made
   * every set string field a no-op. Once is the fix for both.
   */
  private _authoredLibraryName(): string {
    const url = this.libraryUrl.trim();
    if (!url) return "";
    // A url with no `library` still names something: the basename is what an
    // author would write in a piece, and leaving it unnamed would mount a
    // catalogue nothing can address.
    return this.library.trim() || basenameOf(url);
  }

  private _mountAuthoredLibrary(): void {
    const url = this.libraryUrl.trim();
    if (!url || !this._scene) return;
    const name = this._authoredLibraryName();
    if (!name || this._authoredLibraryMounted === `${name}\u0000${url}`) return;
    this._authoredLibraryMounted = `${name}\u0000${url}`;
    void mountLibraries(
      { ...this._ensemble, libraries: [{ name, url }] },
      this._scene
    ).then(() => {
      if (this.isConnected) void this._rebuildWhenLibraryReady();
    });
  }

  private _shelf(): LibraryRef[] {
    if (!this.libraries.trim()) return [];
    try {
      const parsed = JSON.parse(this.libraries) as LibraryRef[];
      return Array.isArray(parsed)
        ? parsed.filter((l) => l && l.name && l.url)
        : [];
    } catch {
      return [];
    }
  }

  /** Every library the palette can offer: the ensemble's, plus the shelf. */
  private _availableLibraries(): string[] {
    const names = libraryNames(this._ensemble, this.library || undefined);
    // TRIMMED, like the mount. They disagreed: a url with whitespace mounted
    // under one name and was offered under another, so the palette listed a
    // library nothing could resolve against.
    const authored = this._authoredLibraryName();
    if (authored && !names.includes(authored)) names.push(authored);
    for (const ref of this._shelf())
      if (!names.includes(ref.name)) names.push(ref.name);
    return names;
  }

  meshCatalog(): CatalogEntry[] {
    if (!this._scene) return [];
    const libraries = this._availableLibraries();
    const out: CatalogEntry[] = [];
    for (const library of libraries) {
      /*
        THE LIBRARY'S OWN TAXONOMY, when it has one.

        A packed kit declares `{ category, tags }` per model, which is a real
        taxonomy — `city-kit-roads` sorts into bridge / construction / light /
        road / sign / tile, and no amount of splitting names on punctuation
        reproduces that. It also tells us which nodes are EXPORTS: `getNames()`
        lists a chest's `lid` and a ship's `sail-a` beside the chest and ship.

        Falling back to the leading word of the name keeps older un-annotated
        libraries working rather than showing them as one undifferentiated heap.
      */
      const declared = libraryCatalogue(this._scene, library);
      if (declared.length) {
        for (const item of declared) {
          out.push({
            library,
            mesh: item.name,
            category: item.category ?? item.name,
            ...(item.tags ? { tags: item.tags } : {}),
            ...(item.clips ? { clips: item.clips } : {}),
          });
        }
        continue;
      }
      const names = meshesByLibrary(this._scene, [library]).get(library);
      for (const mesh of names ?? []) {
        out.push({ library, mesh, category: mesh.split(/[_-]/)[0] || mesh });
      }
    }
    return out;
  }

  /** Every mesh name reachable, across the ensemble's libraries and any the
   *  page forced via the `library` attribute. */
  /**
   * What each declared library answered with, and which ones were asked.
   *
   * `validate` needs both: the Map to check a qualified piece against the kit
   * it names, and the list to notice that a declared kit answered with nothing
   * — which is a partial mount, and therefore "cannot check" rather than
   * "checked and these are all wrong".
   */
  private _meshesByLibrary(): {
    meshes: Map<string, Set<string>>;
    libraries: string[];
  } | null {
    if (!this._scene) return null;
    const libraries = libraryNames(this._ensemble, this.library || undefined);
    if (!libraries.length) return null;
    return { meshes: meshesByLibrary(this._scene, libraries), libraries };
  }

  /** Every mesh name the scene can currently resolve, flattened. */
  private _meshNames(): Set<string> | null {
    const known = this._meshesByLibrary();
    if (!known) return null;
    const all = new Set<string>();
    for (const names of known.meshes.values())
      for (const name of names) all.add(name);
    return all.size ? all : null;
  }

  private _mountScene(): void {
    /*
      ADOPT AN EXISTING SCENE RATHER THAN BUILDING A SECOND ONE.

      `connectedCallback` runs again whenever the element is moved or
      re-attached — which a doc-browser SPA does on every navigation. Mounting
      unconditionally left a second `<tosi-b3d>` in the shadow root while
      `_scene` still pointed at the first, so every piece was appended to an
      ORPHANED scene: 19 bodies built, 0 meshes rendered, and no error anywhere.
    */
    const existing = this._root.querySelector?.(
      "tosi-b3d"
    ) as SceneElement | null;
    if (existing) {
      this._scene = existing;
      this._attachPointers();
      this._onSceneReady(existing);
      return;
    }
    const scene = b3d({
      /*
        LOOK UP FROM UNDERNEATH. `<tosi-b3d>` defaults to 5°-70° above the
        horizon, which is right for a game — a player who orbits below the
        ground plane sees the world from inside the floor. An author is not a
        player: checking that a hull sits ON the water rather than through it,
        or that a piece's underside clears the terrain, is a view from slightly
        below, and 5° above cannot give it. Going far under is still useless,
        so this opens a lip rather than the whole hemisphere.
      */
      minElevation: -20,
      /*
        Pointers attach HERE, not in `connectedCallback`.

        `<tosi-b3d>` builds its Babylon scene asynchronously, so at connect
        time there is no scene, no engine and no canvas — an earlier version
        attached there, found nothing, returned quietly, and left the viewport
        unclickable with no error anywhere. "Created" is not "ready".
      */
      sceneCreated: () => {
        this._attachPointers();
        void this._rebuildWhenLibraryReady();
      },
    }) as unknown as SceneElement;
    this._scene = scene;
    this._root.append(scene);
    /*
      THE BACKDROP WAITS FOR A SCENE. "APPENDED" IS NOT "READY".

      This called `_syncBackdrop()` on the very next line, so the sky, ground
      and water elements were built while `<tosi-b3d>` was still constructing
      its scene asynchronously — the same "created is not ready" trap the
      `sceneCreated` note above describes, one line below the note.

      It is not harmless. `b3d-skybox` builds its `SkyMaterial` in `sceneReady`,
      and the one that comes out of this path is always the earliest material in
      the scene — `uniqueId` 11 and 26 on two measured loads, where every
      healthy material is in the hundreds. On the loads that render a dark sky
      it is that early material whose GL program has been deleted:
      `gl.isProgram(program) === false` with `glError` 1282, while every uniform
      on it is correct.

      `whenReady` is tosijs-3d's own answer — "now if it already is, else on
      scene-ready" — so the backdrop is built against a scene that exists.
    */
    this._onSceneReady(scene);
  }

  /**
   * Drop everything that points INTO the scene, because the scene is gone.
   *
   * Not a move — `whenDisposed` fires only on a genuine disposal. Anything held
   * here would otherwise point at a dead scene, and Babylon's failure mode for
   * that is a material that renders black while still reporting `isReady()`:
   * silent, not loud. That is the bug that cost this project a day.
   */
  private _onSceneDisposed(): void {
    this._sceneReady = false;
    this._built?.dispose();
    this._built = null;
    this._preview?.dispose();
    this._preview = null;
    this._beacons?.dispose();
    this._beacons = null;
    this._handles?.dispose();
    this._handles = null;
    this._marker?.dispose();
    this._marker = null;
    this._backdrop.clear();
    /*
      MOUNT RECORDS ARE SCENE STATE, so they die with the scene.

      Both of these say "a `<tosi-b3d-library>` for this already exists". After
      a disposal it does not: a re-parent hands us a brand new `<tosi-b3d>` with
      a brand new Babylon scene, and everything cached from the old one is
      rubbish — the lesson CLAUDE.md records from the DOM-move bug.

      `_shelfMounted` was already missing here, which left the Insert palette
      permanently empty after any scene disposal, with the spinner never shown
      because nothing thought there was anything to load.
    */
    this._shelfMounted = false;
    this._shelfLoading = 0;
    this._authoredLibraryMounted = "";
  }

  private _stopWatchingDisposal: (() => void) | null = null;

  /**
   * Everything that touches the scene, held until there IS one.
   *
   * `whenReady` runs its callback immediately when the scene is already up, so
   * this costs an adopted scene nothing.
   */
  private _onSceneReady(scene: SceneElement): void {
    const host = scene as unknown as { whenReady?: (cb: () => void) => void };
    const go = () => {
      if (!this.isConnected) return;
      this._sceneReady = true;
      /*
        Register ONCE, and keep the unsubscribe. `whenDisposed` is durable
        across rebuilds by design — "subscriptions are durable, scene state is
        not" — so re-registering on every ready would stack duplicates.
      */
      if (!this._stopWatchingDisposal) {
        /*
          NOT optional-called. This was written before `whenDisposed` existed,
          against tosijs-3d#22, and `?.()` meant a missing method left us
          silently never observing disposal — the failure this whole callback
          exists to prevent, arriving as nothing at all. It shipped in
          tosijs-3d@0.8.0 and our peer FLOOR is 0.8.0, so it is guaranteed;
          if it ever is not, that should be loud.
        */
        const watchable = scene as unknown as {
          whenDisposed: (cb: () => void) => () => void;
        };
        this._stopWatchingDisposal = watchable.whenDisposed(() =>
          this._onSceneDisposed()
        );
      }
      this._syncBackdrop();
      this._mountAuthoredLibrary();
      if (this._rebuildPending) {
        this._rebuildPending = false;
        this.rebuild();
      }
      void this._rebuildWhenLibraryReady();
    };
    if (typeof host.whenReady === "function") host.whenReady(go);
    else go();
  }

  /*
    THE BACKDROP FILLS IN WHAT THE ENSEMBLE LACKS.

    It is authoring context — a sky and a ground so the thing being authored has
    somewhere to be — and the moment an ensemble carries its OWN sky, the two
    are coincident and the whole view z-fights. That is what "everything is
    flickering like crazy" turned out to be: two skyboxes at the same radius,
    each winning half the pixels.

    So every backdrop part is conditional on the ensemble not providing the same
    thing. Reconciled on every rebuild, because which features an ensemble has
    changes as it is edited: delete its `skybox` piece and the backdrop's sky
    should come back rather than leaving the author under a black dome.
  */
  private _syncBackdrop(): void {
    if (!this._scene) return;
    /*
      A DISABLED PIECE PROVIDES NOTHING, so it must not suppress the backdrop
      part it would have provided. Switching the sea off left `water` in this
      set, so the ground — which yields to any surface at the same level —
      stayed suppressed too, and the grid did not come back: "when I disabled
      water I didn't see the grid". The doc above already says deleting the
      skybox piece should return the backdrop's sky; disabling it is the same
      claim withdrawn, and the set is where that has to be read.
    */
    const used = new Set(
      this._ensemble.pieces
        .filter((piece) => piece.enabled !== false)
        .flatMap((piece) => Object.keys(piece.features ?? {}))
    );
    /*
      WHAT THE ENSEMBLE PROVIDES, NOT WHAT ITS FEATURES ARE CALLED. This read
      `used.has("ground") || used.has("terrain")`, so a game's own floor
      (pod-3d's tiled one) was not a floor, and the grid lay on top of it
      (#4210). A feature says what it stands in for with `provides`.
      `used` stays for the one question that IS about a name: whether the
      real `skybox` feature will adopt the backdrop's sky element.
    */
    const provided = new Set([...used].flatMap(featureProvides));
    const aquatic = this.backdrop === "aquatic";
    const on = this.backdrop !== "none";

    this._backdropPart("light", on && !provided.has("light"), () =>
      b3dLight({ y: 1, intensity: 0.9 })
    );
    this._backdropPart(
      "skybox",
      on && !provided.has("skybox"),
      // Still, like the format default: an authoring backdrop that drifts into
      // night while you work is a light meter that will not hold still.
      () => b3dSkybox({ timeOfDay: 11, realtimeScale: 0 }),
      used.has("skybox")
    );
    this._backdropPart("water", on && aquatic && !provided.has("water"), () =>
      b3dWater({ waterSize: 4000 })
    );
    /*
      WATER COUNTS AS GROUND. The backdrop's ground is scenery of last resort,
      so it must yield to ANY surface the ensemble lays at the same level — not
      just one called `ground`. A cove that supplies its own sea got the grid
      plane as well, both at y=0, which is the coincident-surface flicker all
      over again in a costume.
    */
    /*
      WATER PUSHES THE FLOOR DOWN; IT NO LONGER REMOVES IT. Ground and terrain
      still suppress it outright — those ARE floors, and a second one under a
      terrain is invisible at best and z-fighting at worst.
    */
    const wet = provided.has("water") || (on && aquatic);
    const floor = wet ? this._waterLevel() - Math.max(this.seabed, 0.01) : 0;
    this._backdropPart(
      "ground",
      on && !provided.has("ground"),
      () =>
        b3dGround({
          width: 4000,
          height: 4000,
          y: floor,
          // A neutral grid, not a checker: a checker reads as "missing
          // texture", where a metric grid gives the eye a scale reference
          // while judging an arrangement.
          texture: GRID_TEXTURE,
          textureTiles: 4000 / GRID_METRES,
        }),
      false,
      (element) => {
        (element as unknown as { y: number }).y = floor;
      }
    );
  }

  /**
   * The height the sea sits at — the ensemble's own water piece, or zero.
   *
   * A water FEATURE has no level of its own; the piece carrying it does, and
   * an author who drops the sea to y=-3 to sink a wreck should take the seabed
   * down with it rather than have the grid surface through the water.
   */
  private _waterLevel(): number {
    const piece = this._ensemble.pieces.find(
      (p) =>
        p.enabled !== false &&
        Object.keys(p.features ?? {}).some((name) =>
          featureProvides(name).includes("water")
        )
    );
    return piece?.at?.[1] ?? 0;
  }

  /** Add or remove one backdrop element, idempotently. */
  private _backdropPart(
    name: string,
    wanted: boolean,
    make: () => unknown,
    /*
      Only pass this for a part an ensemble FEATURE adopts through
      `addSingleton` — today that is the skybox alone. Ceding a part nothing
      adopts simply leaks it: ceding `ground` left the grid plane under a cove
      that supplies its own sea, which is the coincident-surface bug the
      `wanted` test exists to prevent, reintroduced from the other side.
    */
    cededToEnsemble = false,
    /** Applied on every sync to a part that already exists. */
    update?: (element: SceneElement) => void
  ): void {
    const existing = this._backdrop.get(name);
    if (wanted && !existing) {
      const element = make() as SceneElement;
      this._scene?.appendChild(element);
      this._backdrop.set(name, element);
      return;
    }
    /*
      AN EXISTING PART STILL HAS TO TRACK ITS INPUTS. `make` runs once, so
      everything it computes freezes at first sight — the seabed depth was
      right on the rebuild that created the ground and never moved again, so
      sinking the sea left the grid surfacing through it. Reconciling means
      reconciling the values too, not just the presence.
    */
    if (wanted && existing) update?.(existing);
    if (!wanted && existing) {
      /*
        HAND IT OVER, DO NOT DESTROY IT.

        There is only one sky, and by the time this runs the ensemble's own
        `skybox` feature has already ADOPTED this very element — `addSingleton`
        discovers it with `querySelector`, so the backdrop's sky and the
        ensemble's sky are the same element by design.

        Removing it here therefore destroyed the element the build had just
        claimed, and the next rebuild made a fresh one. That is the residue that
        survived the first fix: ONE sky element but TWO SkyMaterials, the older
        orphaned, still holding the shared GL program both depended on.
        Measured across the two fixes — five materials, then two, then one.

        So when the ensemble supplies this part, the backdrop stops OWNING it
        rather than deleting it. `reapUnclaimedSingletons` removes it if the
        ensemble later drops the feature; that runs after a build rather than
        during one, so it can tell "nobody wants this" from "this is mid-rebuild".
      */
      if (!cededToEnsemble) existing.remove();
      this._backdrop.delete(name);
    }
  }

  private _backdrop = new Map<string, SceneElement>();

  /*
    NESTED ENSEMBLES IN THE EDITOR (board #3362, SPEC "Nesting is a BLACK
    BOX"). A nested piece is one piece from outside: picked, selected, moved,
    turned and scaled as a whole. To touch its insides you DRILL IN, which
    makes the child the document (its own file, history and store entry) until
    you POP OUT, when the parent is rebuilt with the child as you left it,
    saved or not, so you can check it works where it is used.
  */
  /** Nested ensembles loaded for this document and below, by `nestedUrl`. */
  private _nested = new Map<string, Ensemble>();
  /**
   * Each nested document as last LOADED or SAVED, by url (0.8.0 review M2).
   * The cache above holds the working copy, edits included; this is what
   * "unsaved" is measured against when you open it again.
   */
  private _nestedSaved = new Map<string, string>();
  /** The refs a load was last attempted for, so a failing one is not refetched on every edit. */
  private _nestedTried = "";
  /** Stand-in bodies for nested pieces (see `_anchorNests`). */
  private _nestAnchors: TransformNode[] = [];
  /** The documents drilled out of, innermost last. */
  private _contexts: Array<{
    ensemble: Ensemble;
    history: ReturnType<typeof createHistory<Ensemble>>;
    storeId: string | null;
    savedJson: string | null;
    loaded: { url: string; json: string } | null;
    selected: string | null;
    /** The nested piece drilled into, and the child's url. */
    via: string;
    url: string;
  }> = [];

  /** The top-level piece a built (possibly nested) piece belongs to. */
  private _topLevelId(id: string): string {
    if (!id.includes("/")) return id;
    for (const piece of this._ensemble.pieces)
      if (piece.ensemble && id.startsWith(`${piece.id}/`)) return piece.id;
    return id;
  }

  /**
   * A body for each nested piece. It has none of its own (its children are
   * the pieces), and the handles, the drag maths and the selection box all
   * work on a body: an invisible node at the piece's transform stands in.
   * Edits to a nested piece rebuild (`_applyFeatureUpdates`), which moves
   * the children with it.
   */
  private _anchorNests(): void {
    for (const anchor of this._nestAnchors) anchor.dispose();
    this._nestAnchors = [];
    const scene = (this._scene as unknown as { scene?: unknown } | null)?.scene;
    const built = this._built;
    if (!scene || !built) return;
    const ensembleScale = this._ensemble.scale ?? 1;
    for (const piece of this._ensemble.pieces) {
      if (!piece.ensemble || piece.enabled === false) continue;
      const node = new TransformNode(`nest:${piece.id}`, scene as never);
      const at = piece.at.map((v) => v * ensembleScale) as Vec3;
      writeTransform(
        { element: null, node },
        { at, rot: piece.rot ?? [0, 0, 0], scale: piece.scale ?? 1 }
      );
      this._nestAnchors.push(node);
      const scale3 = scaleVector(piece.scale).map(
        (v) => v * ensembleScale
      ) as Vec3;
      built.pieces.set(piece.id, {
        piece,
        at,
        scale: Math.max(...scale3),
        scale3,
        element: null,
        node,
        handles: new Map(),
      });
    }
  }

  /**
   * Re-place a nested piece's children where its new transform puts them,
   * without a rebuild. False when that cannot be done honestly (a child with
   * a feature placed itself at bind, or a body is missing): rebuild instead.
   */
  private _moveNestInPlace(piece: Piece): boolean {
    const built = this._built;
    const anchor = built?.pieces.get(piece.id);
    if (!built || !anchor?.node) return false;
    const flat = flattenEnsemble(this._ensemble, this._nested, {
      base: this._loaded?.url,
    }).ensemble;
    const prefix = `${piece.id}/`;
    const children = flat.pieces.filter((p) => p.id.startsWith(prefix));
    this._nestBoundsCache.clear(); // the children move: measure them again
    if (children.some((c) => hasFeatures(c) || c.role)) return false;
    const bodies = children.map((c) => built.pieces.get(c.id));
    if (bodies.some((b) => !b || (!b.element && !b.node))) return false;
    const k = this._ensemble.scale ?? 1;
    children.forEach((c, i) => {
      const body = bodies[i]!;
      writeTransform(
        { element: body.element as never, node: body.node },
        {
          at: c.at.map((v) => v * k) as Vec3,
          rot: c.rot ?? [0, 0, 0],
          scale: c.scale ?? 1,
        }
      );
    });
    writeTransform(
      { element: null, node: anchor.node },
      {
        at: piece.at.map((v) => v * k) as Vec3,
        rot: piece.rot ?? [0, 0, 0],
        scale: piece.scale ?? 1,
      }
    );
    return true;
  }

  /** A nested piece's box: see `nest-bounds.ts` (#3423, #3440). */
  private _nestBoundsCache = new NestBounds();

  private _nestBounds(
    built: { piece: Piece },
    root: { getAbsolutePosition?: () => XYZ } | null
  ): { min: XYZ; max: XYZ } | undefined {
    const now = root?.getAbsolutePosition?.();
    if (!now) return undefined;
    const id = built.piece.id;
    const children = () => {
      const out = [];
      for (const [key, child] of this._built?.pieces ?? [])
        if (key.startsWith(`${id}/`)) out.push(child);
      return out;
    };
    return this._nestBoundsCache.measure(built, id, children, now);
  }

  /**
   * Fetch the nested ensembles the document names and has not loaded, then
   * rebuild. Only when the set of refs changed since the last attempt, so a
   * ref that cannot load is not refetched on every edit.
   */
  private _loadMissingNests(): void {
    const built = this._built;
    if (!built?.problems.some((p) => p.code === "nested-missing")) return;
    const base = this._loaded?.url;
    const doc = this._ensemble;
    const tried = JSON.stringify([base, nestedRefs(doc).sort()]);
    if (tried === this._nestedTried) return;
    this._nestedTried = tried;
    const before = this._nested.size;
    void (async () => {
      const had = new Set(this._nested.keys());
      await collectNested(doc, { base, into: this._nested });
      for (const [url, child] of this._nested)
        if (!had.has(url)) this._nestedSaved.set(url, JSON.stringify(child));
      if (this._scene)
        await mountLibraries(
          flattenEnsemble(doc, this._nested, { base }).ensemble,
          this._scene
        );
      if (this._nested.size > before && this.isConnected) this.rebuild();
    })();
  }

  /** Where the editor is: the outermost document's name, then each piece drilled into. */
  get nestPath(): string[] {
    const outermost = this._contexts[0]?.ensemble ?? this._ensemble;
    return [outermost.name ?? "untitled", ...this._contexts.map((c) => c.via)];
  }

  /**
   * Edit the ensemble a nested piece places: it becomes the document, with
   * its own history, its own store entry (when the store knows its url) and
   * Save writing its own file. `popOut()` comes back.
   */
  drillIn(id: string): boolean {
    this.closeEffect({ rebuild: false });
    const piece = this._ensemble.pieces.find((p) => p.id === id);
    if (!piece?.ensemble) return false;
    const url = nestedUrl(piece.ensemble, this._loaded?.url);
    const child = this._nested.get(url);
    if (!child) return false;
    this._contexts.push({
      ensemble: this._ensemble,
      history: this._history,
      storeId: this._storeId,
      savedJson: this._savedJson,
      loaded: this._loaded,
      selected: this._selected,
      via: id,
      url,
    });
    /*
      What the setter does, in the order this needs: the child's URL is set
      BEFORE the build, so the child's own relative refs resolve against it
      (through the setter, the build ran with no url and resolved them
      against the page).
    */
    this._history = createHistory<Ensemble>(
      (e) => structuredClone(e),
      HISTORY_LIMIT
    );
    this._loadGeneration++;
    this._ensemble = structuredClone(child);
    this._storeId = null;
    this._loaded = {
      url,
      json: this._nestedSaved.get(url) ?? JSON.stringify(child),
    };
    this._savedJson = this._loaded.json; // the baseline (#3495)
    this._selected = this._ensemble.pieces[0]?.id ?? null;
    this._needsFraming = true;
    this._linkLoaded();
    this.rebuild();
    this._syncDirty();
    return true;
  }

  /**
   * Back to the document drilled out of. The child as you left it (saved or
   * not) is what the parent now builds, so you can check it where it is used.
   */
  popOut(): boolean {
    this.closeEffect({ rebuild: false });
    const outer = this._contexts.pop();
    if (!outer) return false;
    this._nested.set(outer.url, structuredClone(this._ensemble));
    this._ensemble = outer.ensemble;
    this._history = outer.history;
    this._storeId = outer.storeId;
    this._savedJson = outer.savedJson;
    this._loaded = outer.loaded;
    this._selected = outer.via;
    this._loadGeneration++;
    this._needsFraming = true;
    this.rebuild();
    this._syncDirty();
    return true;
  }

  /*
    EDITING AN EFFECT IN PLACE (tosijs-3d#122, ours). tosijs-3d's effect
    tool is mounted in THIS scene, on the piece, with this editor's camera
    and no stage or files of its own: you tune an effect where it stands, in
    the scene's light. Its `commit` (one per finished gesture) writes the
    recipe into the document as one undo step; its own `change` per frame
    writes nothing. While it is open the piece's own effect is set aside, so
    one effect plays, not two.
  */
  private _effectTool: {
    id: string;
    handle: EffectToolHandle;
    node: TransformNode;
    /** What the DOCUMENT last said the effect is (the tool echoes a normalised copy). */
    synced: string;
    /** The document's `activity` last handed to the player. */
    activity?: number;
  } | null = null;

  /** The effect piece being edited, or null. */
  get editingEffect(): string | null {
    return this._effectTool?.id ?? null;
  }

  /** Open the effect tool on a piece with an `effect` feature. */
  editEffect(id: string): boolean {
    this.closeEffect();
    const piece = this._ensemble.pieces.find((p) => p.id === id);
    const cfg = piece?.features?.effect as
      { preset?: string; recipe?: unknown } | undefined;
    const scene = (this._scene as unknown as { scene?: unknown } | null)
      ?.scene as { activeCamera?: unknown } | undefined;
    if (!piece || !cfg || !scene || !this._scene) return false;
    const recipe =
      (cfg.recipe as EffectRecipe | undefined) ??
      (cfg.preset ? effectPreset(cfg.preset) : undefined);
    const node = new TransformNode(`effect-edit:${id}`, scene as never);
    const built = this._built?.pieces.get(id);
    const at = built
      ? this._liveOrigin(built)
      : (piece.at.map((v) => v * (this._ensemble.scale ?? 1)) as Vec3);
    node.position.set(at[0], at[1], at[2]);
    const camera = scene.activeCamera as { getClassName?: () => string };
    const handle = mountEffectTool(this._scene, {
      ...(recipe ? { recipe: structuredClone(recipe) } : {}),
      target: node,
      files: false,
      stage: false,
      hosted: true,
      ...(camera?.getClassName?.() === "ArcRotateCamera"
        ? { camera: camera as never }
        : {}),
    });
    handle.addEventListener("commit", (event) => {
      const next = (event as CustomEvent<{ recipe: EffectRecipe }>).detail
        ?.recipe;
      if (!next) return;
      if (this._effectTool) this._effectTool.synced = JSON.stringify(next);
      this._commitEffect(id, next);
    });
    this._effectTool = {
      id,
      handle,
      node,
      synced: JSON.stringify(recipe ?? null),
    };
    this._setAsideEditedEffect();
    this._renderChrome();
    return true;
  }

  /**
   * Close the effect tool, if open; the piece's own effect plays again.
   * `rebuild: false` from a caller that is about to rebuild anyway (a new
   * document, a drill, a rebuild already running): it rebuilt twice (#3438).
   */
  closeEffect({ rebuild = true }: { rebuild?: boolean } = {}): void {
    const tool = this._effectTool;
    if (!tool) return;
    this._effectTool = null;
    tool.handle.unmount();
    tool.node.dispose();
    if (rebuild && this.isConnected) this.rebuild();
  }

  private _commitEffect(id: string, recipe: EffectRecipe): void {
    this.edit("edit effect", (ensemble) => {
      const piece = ensemble.pieces.find((p) => p.id === id);
      const cfg = piece?.features?.effect as
        Record<string, unknown> | undefined;
      if (cfg) cfg.recipe = structuredClone(recipe);
    });
  }

  /**
   * After a build: set the edited piece's own effect aside, close the tool
   * if its piece has gone, and hand it the document's recipe when that
   * changed under it (an undo).
   */
  private _syncEffectTool(): void {
    const tool = this._effectTool;
    if (!tool) return;
    const piece = this._ensemble.pieces.find((p) => p.id === tool.id);
    const cfg = piece?.features?.effect as
      { recipe?: unknown; preset?: string } | undefined;
    if (!cfg) {
      this.closeEffect({ rebuild: false }); // called from inside a rebuild
      return;
    }
    this._setAsideEditedEffect();
    /*
      THE TOOL PLAYS WHAT THE DOCUMENT SAYS: its recipe, or else its
      preset's (as `editEffect` starts it). Only the recipe was pushed, so
      undoing the first commit (back to a preset) left the tool on the undone
      recipe, and its next commit wrote it back; a preset changed with the
      tool open was ignored (0.8.1 review).
    */
    const wanted =
      (cfg.recipe as EffectRecipe | undefined) ??
      (cfg.preset ? effectPreset(cfg.preset) : undefined);
    const now = JSON.stringify(wanted ?? null);
    if (wanted && now !== tool.synced) {
      tool.synced = now;
      tool.handle.api.recipe = structuredClone(wanted);
      tool.activity = undefined; // a new recipe resets the player's (0.9.0 review)
    }
    /*
      The activity dial reaches the tool's player (#3437), when the DOCUMENT's
      value changes, so the tool's own dial is not overridden on every sync.
      As the element reads it: 0 to 1, or -1 for the recipe's own.
    */
    const activity = effectiveConfig(
      featureRegistration("effect"),
      cfg
    ).activity;
    const player = tool.handle.api.player as { activity: number } | null;
    if (player && typeof activity === "number" && activity !== tool.activity) {
      tool.activity = activity;
      player.activity =
        activity >= 0
          ? Math.min(1, activity)
          : ((tool.handle.api.recipe as { activity?: number }).activity ?? 1);
    }
    this._followEffectTool();
  }

  /*
    THE TOOL STAYS WITH ITS PIECE (#3437, 0.8.1 review). Its node was placed
    once, at open, so a piece moved with the tool open left the effect
    playing where it used to be. Per frame, from the piece's live origin, as
    the selection marker does: a drag moves the body before any edit lands.
  */
  private _followEffectTool(): void {
    const tool = this._effectTool;
    const built = tool && this._built?.pieces.get(tool.id);
    if (!tool || !built) return;
    const [x, y, z] = this._liveOrigin(built);
    const p = tool.node.position;
    if (p.x !== x || p.y !== y || p.z !== z) p.set(x, y, z);
  }

  /**
   * The schema a piece's feature panel is drawn from. While the effect tool
   * is open on it, the effect's own `scale`, `ground` and `autoplay` would
   * reach only the set-aside element, so they show as values, read-only;
   * `activity` is forwarded to the tool's player, and `preset` reloads it
   * (#3437).
   */
  private _panelSchema(
    feature: string,
    id: string,
    schema: FeatureSchema | undefined
  ): FeatureSchema | undefined {
    if (feature !== "effect" || this.editingEffect !== id || !schema)
      return schema;
    const properties = { ...(schema.properties ?? {}) } as Record<
      string,
      Record<string, unknown>
    >;
    for (const key of ["scale", "ground", "autoplay"])
      if (properties[key])
        properties[key] = { ...properties[key], readOnly: true };
    return { ...schema, properties } as FeatureSchema;
  }

  private _setAsideEditedEffect(): void {
    const id = this._effectTool?.id;
    if (!id) return;
    const element = this._built?.pieces.get(id)?.handles.get("effect") as
      HTMLElement | undefined;
    element?.remove();
  }

  /**
   * Rebuild the scene from the ensemble.
   *
   * Dispose-then-build, every time, deliberately: the runtime path an author
   * exercises here is the SAME one a game runs at load, so a leak or an
   * ordering bug shows up in the tool before it ships in a level.
   */
  rebuild(options?: { chrome?: boolean }): void {
    if (!this._scene) return;
    if (!this._sceneReady) {
      // Not dropped — deferred. `_onSceneReady` replays it.
      this._rebuildPending = true;
      return;
    }
    // Read the pose BEFORE anything is disposed: comparing it with the pose
    // afterwards is how the rebuild finds out whether the ensemble moved the
    // camera itself.
    const before = this._cameraPose();
    this._built?.dispose();
    this._built = buildEnsemble(this._ensemble, {
      scene: this._scene,
      library: this.library,
      placePiece: placeMesh,
      nested: this._nested,
      base: this._loaded?.url,
      ...(this._meshNames() ? { meshes: this._meshNames()! } : {}),
    });
    this._anchorNests();
    this._loadMissingNests();
    this._syncEffectTool();
    this._buildPreview();
    /*
      Reap AFTER the build, never between dispose and build.

      Dispose releases every singleton's claim; the build immediately re-claims
      what the ensemble still wants. Reaping here removes only what nothing
      asked for — so deleting the `sky` piece removes the sky, while an ordinary
      edit leaves the same sky element standing and simply updates it. Reaping
      before the build would destroy and recreate it, which is the churn that
      deleted the skybox's shader program in the first place.
    */
    reapUnclaimedSingletons(this._scene);
    this._syncBackdrop();
    this._syncSelection();
    this._syncHandles();
    /*
      A TYPED FIELD MUST NOT REDRAW THE PANEL IT IS BEING TYPED INTO.

      `_renderChrome` rebuilds the panels, which destroys the focused input and
      hands focus back to nobody. Through `update` that happens on every
      keystroke: "typing into a field works BUT the field instantly loses
      focus". The panel is already showing the typed value — it is where the
      value came from — so redrawing it is destructive and pointless at once.
    */
    if (options?.chrome !== false) this._renderChrome();

    /*
      THE AUTHOR'S VIEWPOINT SURVIVES AN EDIT. THE FILE'S WINS ON LOAD.

      Every edit rebuilds — that is the design — and a rebuild re-runs every
      feature, including a `camera` one. So an ensemble that declares a view
      snapped the camera back to it at the end of EVERY drag, every typed
      coordinate, every insert. Reported as "still having the zoom jump after I
      finish a touch transform", and it is a different bug from the orbit swing
      fixed before it: that was the camera's stale press point, this is the
      ensemble's own data reasserting itself at the worst possible moment.

      Three cases, and the pose before the build tells them apart:

      - a NEW ensemble that declares a camera → let it win, it is the shot the
        author of that file chose
      - a NEW ensemble that declares none → fit one, or you start off in space
      - an EDIT → put the view back. An author frames the shot they want to work
        in, and the file has no business overruling that while they work.
    */
    if (this._needsFraming) {
      this._needsFraming = false;
      /*
        Ask the DATA, not the camera, whether a view was declared.

        Comparing the pose before and after the build looked like the neat way
        to detect it, and it is wrong: a rebuild can hand back a different
        camera object at its defaults, which reads as a moved camera and
        suppressed the framing. Measured — loading an ensemble with its camera
        piece removed left the view at Babylon's default radius 8 inside a 24 m
        arrangement, which is the "you start off in space" case this branch is
        here to prevent. The feature list cannot be fooled that way.
      */
      if (!this._declares("camera")) this.frame();
    } else if (before && !samePose(before, this._cameraPose())) {
      this._setCameraPose(before);
    }
  }

  /** Whether any piece carries this feature. Same test the backdrop uses. */
  private _declares(feature: string): boolean {
    return this._ensemble.pieces.some(
      (piece) => feature in (piece.features ?? {})
    );
  }

  /*
    "APPENDED" IS NOT "READY", AND BUILDING EARLY LEAVES A DEAD SKY.

    `<tosi-b3d>` constructs its Babylon scene asynchronously. Building into it
    before then does not fail loudly — it produces a scene whose earliest
    objects are subtly wrong. The measurable one: `b3d-skybox` makes its
    `SkyMaterial` in `sceneReady`, and the sky built by an early rebuild is
    always the first material in the scene (`uniqueId` 11 and 26 across loads,
    where healthy materials are in the hundreds). On a dark-sky load it is that
    material whose GL program has been DELETED — `gl.isProgram(program)` false,
    `glError` 1282 — while every uniform on it reads correctly.

    So `rebuild` refuses to run until the scene says it is ready, and remembers
    that it was asked. tosijs-3d's `whenReady` is the signal, and it fires
    immediately if the scene is already up, so an adopted scene is not delayed.
  */
  private _sceneReady = false;
  private _rebuildPending = false;
  /** Pending mount, so a disconnect before it fires does not build into nothing. */
  private _deferredMount: ReturnType<typeof setTimeout> | null = null;

  /** Set when a whole ensemble arrives, cleared by the rebuild that resolves it. */
  private _needsFraming = true;

  private _camera(): ArcCamera | undefined {
    return (this._scene as unknown as { scene?: { activeCamera?: ArcCamera } })
      .scene?.activeCamera;
  }

  private _cameraPose(): CameraPose | null {
    const c = this._camera();
    if (!c || typeof c.alpha !== "number" || !c.target) return null;
    return {
      alpha: c.alpha,
      beta: c.beta,
      radius: c.radius,
      target: [c.target.x, c.target.y, c.target.z],
    };
  }

  private _setCameraPose(pose: CameraPose): void {
    const c = this._camera();
    if (!c?.target) return;
    c.alpha = pose.alpha;
    c.beta = pose.beta;
    c.radius = pose.radius;
    c.target.x = pose.target[0];
    c.target.y = pose.target[1];
    c.target.z = pose.target[2];
  }

  /**
   * Point the camera at the ensemble.
   *
   * Framed on the pieces that PLACED something, not on every piece: an
   * environment primitive has no extent to frame — a seabed authored at
   * y = -140 would drag the camera underground, which is precisely how the
   * first version of this page came up as a uniform grey rectangle with the
   * scene working perfectly behind it.
   *
   * This is a first cut of milestone 2's fit-to-bounds. It frames the AUTHORED
   * positions; it does not yet re-fit as async models load and change the real
   * bounds.
   */
  frame(): void {
    const camera = this._scene?.camera as
      | {
          target?: { x: number; y: number; z: number };
          radius?: number;
          beta?: number;
        }
      | undefined;
    if (!camera?.target || !this._built) return;

    const placed = [...this._built.pieces.values()].filter(
      (p) => p.element || p.node
    );
    if (!placed.length) return;

    const axes = [0, 1, 2].map((i) => {
      const values = placed.map((p) => p.at[i] as number);
      return { min: Math.min(...values), max: Math.max(...values) };
    });
    const span = Math.max(...axes.map((a) => a.max - a.min), 1);

    camera.target.x = (axes[0]!.min + axes[0]!.max) / 2;
    camera.target.y = (axes[1]!.min + axes[1]!.max) / 2;
    camera.target.z = (axes[2]!.min + axes[2]!.max) / 2;
    camera.radius = Math.max(span * 2.2, 24);

    /*
      TERRAIN HAS NO POSITION AND ENORMOUS EXTENT, so framing on authored
      positions alone puts the camera INSIDE the ground.

      A terrain piece sits at `[0,0,0]` and contributes nothing to the span, so
      an ensemble that is a landscape plus two props frames as if it were two
      props: radius 24, target at y=0, and the surface — 40m of relief over a
      400m wavelength — closes over the camera. It rendered perfectly and looked
      like a grey void. Owner, on seeing it: "terrains tend to be large by
      default".

      Read from the ENSEMBLE rather than sampled from the mesh: the numbers that
      say how big it is are in the document, the terrain streams tiles around
      the camera so it has no bounds to measure anyway, and a height sample
      would need the element ready — which framing does not wait for.
    */
    const terrain = this._ensemble.pieces.find(
      (piece) => piece.enabled !== false && piece.features?.terrain
    );
    if (terrain) {
      const cfg = terrain.features!.terrain as Record<string, number>;
      /*
        EXTENT IS DECLARED, not guessed from the relief.

        The first version framed off `grossAmplitude` and `grossScale`, which
        describe the SHAPE of the noise, not the size of the world — a gentle
        landscape and a dramatic one of identical extent framed differently, and
        neither on purpose.

        A terrain is a grid: `tileSize` is the finest, `lodLevels` doubles it,
        so the coarsest tile is `tileSize × 2^lodLevels`. `reach` is the radius
        and 0 means "auto from the coarsest tile" — which is upstream's own
        concept, so this reads the number rather than inventing a parallel one.
      */
      const tileSize = Number(cfg.tileSize ?? 10);
      const lodLevels = Number(cfg.lodLevels ?? 5);
      const coarsest = tileSize * 2 ** lodLevels;
      const radius = Number(cfg.reach) || coarsest;
      // Above the ridges, not level with them: `at[1]` is the base height and
      // the relief goes UP from it.
      camera.target.y =
        (terrain.at?.[1] ?? 0) + Number(cfg.grossAmplitude ?? 0);
      // 1.6× the radius puts the whole disc inside a 60° field of view with a
      // margin, rather than cropping its edges.
      camera.radius = Math.max(camera.radius, radius * 1.6);
    }

    camera.beta = 1.15;
  }

  /** The selected piece, if any. */
  get selection(): Piece | null {
    return this._ensemble.pieces.find((p) => p.id === this._selected) ?? null;
  }

  /**
   * Select a piece, or `null` to select nothing.
   *
   * ONE path, including the null case. There used to be a separate
   * `_clearSelection` that set the id and re-rendered the chrome without
   * syncing anything, so clicking empty space left the widget standing: the
   * marker vanished (the per-frame sync hides it), the handles did not, and
   * because the editor still owned them they were visible and inert. Selecting
   * nothing IS selecting; it does not get its own half-implemented path.
   */
  select(id: string | null): void {
    // The effect tool edits one piece: choosing another closes it.
    if (this._effectTool && this._effectTool.id !== id) this.closeEffect();
    this._selected = id;
    this._syncSelection();
    this._syncHandles();
    this._renderChrome();
  }

  /*
    SELECTION HAS TO BE VISIBLE IN THE VIEWPORT, not only in a panel.

    The manipulator's handles appear only under the Move tool, so with Select
    active there was NO indication in the scene at all — you clicked a building
    and the only thing that changed was a title in a side panel you were not
    looking at.

    An outline rather than a bounding box: a box around a tree is mostly empty
    air and reads as "this region", where an outline reads as "this thing".
  */
  /*
    ONE SELECTION SIGNAL, NOT TWO.

    There was a `HighlightLayer` here as well, glowing the selected meshes. It
    is gone, for two reasons that point the same way. It never worked — it was
    handed a `TransformNode`, which the layer rejects, inside a `catch` — and
    when it was finally fixed the glow turned out to be actively unhelpful:
    "kind of off putting and makes it hard to see what's going on". A glow
    recolours the thing you are judging, which is the one thing an arrangement
    editor must not do.

    The box and axes say more (where the origin is, how big the piece is) and
    say it without touching a single pixel of the model.
  */
  private _syncSelection(): void {
    const scene = (this._scene as unknown as { scene?: unknown }).scene;
    if (!scene) return;
    /*
      RECREATE WHEN DEAD, not only when absent.

      A view holds Babylon meshes, and a scene can be torn down and rebuilt
      under it — a library reload, an element reconnecting. The object survives
      and goes on writing to disposed meshes, so selection feedback disappears
      for the rest of the session with nothing in the console. Measured exactly
      that way: marker present, zero of its meshes in the scene.
    */
    if (this._marker && !this._marker.alive()) {
      this._marker.dispose();
      this._marker = null;
    }
    if (!this._marker) this._marker = createSelectionView(scene);
    this._syncMarker();
  }

  /**
   * Put the box and axes on the selection's real bounds.
   *
   * Per frame as well as per rebuild, because a drag moves the BODY without
   * rebuilding — a marker that only followed rebuilds would sit where the piece
   * used to be for the whole gesture, which is worse than not drawing it.
   */
  private _syncMarker(): void {
    const built = this.selection
      ? this._built?.pieces.get(this.selection.id)
      : null;
    if (!this._marker) return;
    if (!built) {
      this._marker.hide();
      return;
    }
    const root = ((built.element as { mesh?: unknown } | null)?.mesh ??
      built.node) as {
      getHierarchyBoundingVectors?: () => { min: XYZ; max: XYZ };
      getAbsolutePosition?: () => XYZ;
      computeWorldMatrix?: (force: boolean) => void;
    } | null;
    root?.computeWorldMatrix?.(true);
    // A NESTED piece's box encloses its children (its body is an empty anchor).
    const bounds = built.piece.ensemble
      ? this._nestBounds(built, root)
      : root?.getHierarchyBoundingVectors?.();
    const here = this._liveOrigin(built);
    if (!bounds) {
      /*
        No mesh yet — an environment primitive, or a library still loading.
        Mark the authored POINT rather than nothing: an author who selected a
        sun or a fog layer should still see where it claims to be.
      */
      this._marker.show({ centre: here, extents: [0.4, 0.4, 0.4] });
      return;
    }
    const { min, max } = bounds;
    /*
      SIZE from the mesh, POSITION from the live body.

      The bounds are in world space and therefore a frame behind during a drag:
      an element writes `mesh.position` from its own `x`/`y`/`z` on its update
      pass, so the node trails the value a tool has already written. Taking the
      centre straight from the bounds made the box lag the piece it marks.

      So the model's offset from its own origin is measured (a tower's bounds
      are centred above its base, not on it) and re-applied at where the body
      says it is NOW.
    */
    const node = root?.getAbsolutePosition?.();
    const offset: Vec3 = node
      ? [
          (min.x + max.x) / 2 - node.x,
          (min.y + max.y) / 2 - node.y,
          (min.z + max.z) / 2 - node.z,
        ]
      : [0, 0, 0];
    this._marker.show({
      centre: [here[0] + offset[0], here[1] + offset[1], here[2] + offset[2]],
      extents: [(max.x - min.x) / 2, (max.y - min.y) / 2, (max.z - min.z) / 2],
    });
  }

  private _marker: SelectionView | null = null;

  /**
   * Put the handles on the selection, or take them away.
   *
   * Handles exist only while a piece is selected AND the select tool is
   * current — a manipulator floating over nothing is a control that does
   * nothing, which invites trust in a reading it never produced.
   */
  /**
   * Keep the handles a constant size on screen.
   *
   * `0.105` of the camera distance puts the widget at roughly a fifth of the
   * viewport height at Babylon's default field of view, which makes the fat
   * pick target about 60 px across on a laptop and 40 on a phone. World-sized
   * handles measured ELEVEN px on the sample ensemble — the difference between
   * a tool that works and one the owner described as "very hit and mostly
   * miss".
   *
   * Per frame, not per selection: the size is wrong the instant the camera
   * moves, and the camera moves constantly.
   */
  private _syncHandleScale(): void {
    if (!this._handles) return;
    const camera = (this._scene as unknown as { scene?: SceneWithCamera }).scene
      ?.activeCamera as
      { position?: { x: number; y: number; z: number } } | undefined;
    const eye = camera?.position;
    const built = this.selection
      ? this._built?.pieces.get(this.selection.id)
      : null;
    if (!eye || !built) return;
    const here = this._liveOrigin(built);
    const distance = Math.hypot(
      eye.x - here[0],
      eye.y - here[1],
      eye.z - here[2]
    );
    // 0.105, down from 0.12: the widget reaches further along each axis now
    // that the rings sit outside the arrows, and this keeps its screen size the
    // same rather than letting the layout change quietly enlarge it.
    this._handles.setScale(Math.max(distance * 0.105, 0.05));
  }

  /**
   * Where the selected piece's body actually IS, right now.
   *
   * `built.at` is where the last BUILD put it, which is a frame behind during a
   * drag — the body is written live and the JSON only catches up on release. A
   * widget reading `built.at` therefore sits still while the piece slides out
   * from under it, reported as "the widget doesn't move with the object".
   */
  private _liveOrigin(built: {
    element?: unknown;
    node?: unknown;
    at: Vec3;
  }): Vec3 {
    const element = built.element as {
      x?: number;
      y?: number;
      z?: number;
    } | null;
    if (
      element &&
      typeof element.x === "number" &&
      typeof element.y === "number" &&
      typeof element.z === "number"
    ) {
      return [element.x, element.y, element.z];
    }
    const node = built.node as { position?: XYZ } | null;
    const at = node?.position;
    return at ? [at.x, at.y, at.z] : built.at;
  }

  /** Keep the widget on the piece while it is being dragged. */
  private _syncHandlePosition(): void {
    if (!this._handles) return;
    const built = this.selection
      ? this._built?.pieces.get(this.selection.id)
      : null;
    if (!built) return;
    this._handles.moveTo(this._liveOrigin(built));
    this._handles.setOrientation(this.selection?.rot ?? null);
  }

  /**
   * The world directions of the selected piece's own axes.
   *
   * Read off the node's world matrix rather than derived from `piece.rot`,
   * because that is the frame `node.scaling` actually acts in — deriving it
   * would mean re-implementing Babylon's euler order and being subtly wrong
   * about it. Null when the piece has no node, in which case world axes are
   * correct anyway.
   */
  private _pieceAxes(): { x: Vec3; y: Vec3; z: Vec3 } | null {
    const built = this.selection
      ? this._built?.pieces.get(this.selection.id)
      : null;
    const node = ((built?.element as { mesh?: unknown } | null)?.mesh ??
      built?.node) as {
      computeWorldMatrix?: (force: boolean) => void;
      getDirection?: (local: Vector3) => { x: number; y: number; z: number };
    } | null;
    if (!node?.getDirection) return null;
    node.computeWorldMatrix?.(true);
    const of = (v: Vector3): Vec3 => {
      const d = node.getDirection!(v);
      const length = Math.hypot(d.x, d.y, d.z) || 1;
      return [d.x / length, d.y / length, d.z / length];
    };
    return {
      x: of(new Vector3(1, 0, 0)),
      y: of(new Vector3(0, 1, 0)),
      z: of(new Vector3(0, 0, 1)),
    };
  }

  private _syncHandles(): void {
    const scene = (this._scene as unknown as { scene?: unknown }).scene;
    if (!scene) return;
    const built = this.selection
      ? this._built?.pieces.get(this.selection.id)
      : null;
    /*
      The widget appears when a piece is selected AND the tool offers at least
      one transform. With all three off — the default — the fused tool is a
      pure selection tool and nothing is drawn over the thing you are pointing
      at, which is the point of defaulting them off.
    */
    const transforms = transformsOf(this._toolOptions);
    const wanted =
      this._tool === "select" && built && !noTransforms(transforms);
    if (!wanted) {
      this._handles?.dispose();
      this._handles = null;
      return;
    }
    // Same guard as the marker: a handle set outlives the scene it was built in.
    if (this._handles && !this._handles.alive()) {
      this._handles.dispose();
      this._handles = null;
    }
    if (!this._handles) this._handles = createHandles(scene);
    this._handles.setTransforms(transforms);
    // Live, for the same reason as `worldOrigin` — a no-rebuild commit
    // leaves `built.at` a move behind.
    this._handles.moveTo(this._liveOrigin(built));
  }

  /**
   * Write a value into the selected piece and rebuild.
   *
   * Every edit goes through here so that "the JSON is the truth" stays true —
   * a control that mutates a live element instead would be writing to something
   * the next rebuild throws away, which is the same trap as a gizmo that moves
   * the mesh rather than the element.
   */
  update(id: string, patch: Partial<Piece>): void {
    /*
      THROUGH `edit`, not around it.

      This mutated the piece directly and called `rebuild` itself, which was
      invisible until undo existed: typing a coordinate changed the ensemble
      without recording a step, so the property panel was the one edit an author
      could not take back. "Every edit goes through one path" is only true if
      the paths that predate the rule are moved onto it.
    */
    this.edit(
      `update ${id}`,
      (ensemble) => {
        const piece = ensemble.pieces.find((p) => p.id === id);
        if (!piece) return;
        /*
          ROUNDED ON THE WAY IN. A drag with `gridSnap: 0` — a legal setting —
          writes exactly what the ray hit, and the document is the product
          here: something an author reads, a generator emits and a diff shows.
        */
        Object.assign(piece, roundDeep(patch));
      },
      /*
        The scene DOES need rebuilding — a typed coordinate moves the piece —
        but the panel does not, and redrawing it is what steals the focus.
        EXCEPT for `enabled`, which BOTH panels show: the property toggle and
        the list's circle disagreed until something else redrew them (owner:
        "If I toggle enabled off in the ambient panel it doesn't update the
        scene content panel and vice versa"). A toggle holds no focus.
      */
      { chrome: "enabled" in patch }
    );
  }

  /** Saved slot names, for the Load picker. */
  /**
   * Rename a piece, re-pointing everything that referred to it.
   *
   * An id is not a label — it is the only thing anything else can hold onto,
   * so renaming is a graph edit and a rename that only touched the piece would
   * leave dangling references behind that `validate` reports and the author
   * did not ask for.
   *
   * Two reference sites, and BOTH are declared rather than guessed:
   *
   * - `links[].from` / `links[].to`, which the format defines outright
   * - any feature field `pieceRefKeys` names (`"x-piece-ref": true` or
   *   `"x-widget": "ref"`), which is how `protector.source` says "this
   *   string is a piece id". A consumer's
   *   feature gets this for free by marking its own field, which is the same
   *   registry property that gives it an icon and a panel.
   *
   * Deliberately NOT touched: a string that merely happens to equal the old id.
   * Re-pointing by value would rewrite a mesh name or a caption that coincided,
   * and silently — the format says which strings are references and this
   * follows it rather than pattern-matching.
   *
   * Refuses a duplicate rather than merging two pieces into one, and refuses
   * an empty id: `id` is mandatory and every reference in the file depends on
   * it being unique.
   */
  renamePiece(id: string, next: string): boolean {
    const name = next.trim();
    if (!name || name === id) return false;
    const target = this._ensemble.pieces.find((p) => p.id === id);
    // One-per-scene features keep their ids (owner, 2026-10-17).
    if (target && isSingle(target)) return false;
    if (this._ensemble.pieces.some((p) => p.id === name)) return false;

    const refFields = (piece: Piece): Array<[string, string]> => {
      const out: Array<[string, string]> = [];
      for (const feature of Object.keys(piece.features ?? {}))
        for (const key of pieceRefKeys(feature)) out.push([feature, key]);
      return out;
    };

    /*
      MOVE THE SELECTION FIRST. `edit` re-renders the chrome, and it does that
      while the selection still holds the OLD id — which now matches no piece,
      so the property panel disappears at the exact moment you finish typing
      into it. The selection follows the piece, not the string it was called.
    */
    this._selected = name;
    this.edit(`rename ${id} to ${name}`, (ensemble) => {
      const piece = ensemble.pieces.find((p) => p.id === id);
      if (piece) piece.id = name;
      for (const link of ensemble.links ?? []) {
        if (link.from === id) link.from = name;
        if (link.to === id) link.to = name;
      }
      for (const other of ensemble.pieces) {
        for (const [feature, key] of refFields(other)) {
          const cfg = other.features?.[feature] as Record<string, unknown>;
          if (cfg?.[key] === id) cfg[key] = name;
        }
      }
    });
    this._syncSelection();
    return true;
  }

  /**
   * What a NEW ensemble starts with — the things that shape the world.
   *
   * Not an empty document. An empty one has no sky to change the light with, no
   * sun to move, and no terrain to stand on, so the first thing an author must
   * do is add four pieces before they can look at anything. Owner: *"a minimal
   * new scene should have the stuff that can shape ambient stuff (including
   * terrain) in it. That can always be disabled or deleted"*.
   *
   * ⚠️ Terrain and water arrive DISABLED, and that distinction is the point.
   * Light and sky are how you see; a landscape and a sea are decisions. A new
   * document that imposed a terrain would be a template pretending to be a
   * blank page — and `enabled: false` means the settings are there to turn on
   * with one toggle, having cost nothing in the meantime.
   *
   * It also matters on ADOPTION: a piece carrying `skybox` settings imposes
   * them on whatever scene loads the ensemble, so "present but off" is exactly
   * how you ship an arrangement that has an opinion about the sky without
   * forcing it.
   *
   * Empty configs throughout: every default lives in each feature's schema, and
   * writing them here would put them in the document as though the author had
   * chosen them.
   */
  private static starterPieces(): Piece[] {
    /*
      IDS MATCH THEIR FEATURE NAMES, and that is not cosmetic. The starter used
      to call them `land` and `sea` while Insert names a piece after its feature
      — so a scene could hold `land` (disabled) and `terrain` (just inserted)
      and nothing said they were the same kind of thing. Owner, reasonably:
      "what's the difference between land and terrain?" None: one was a piece
      id I invented, the other is the feature. Now there is one word for it.
    */
    return [
      { id: "sun", at: [-0.5, 1, 0.4], features: { sun: {} } },
      { id: "light", at: [0, 1, 0], features: { light: {} } },
      { id: "skybox", at: [0, 0, 0], features: { skybox: {} } },
      {
        id: "terrain",
        at: [0, 0, 0],
        enabled: false,
        features: { terrain: {} },
      },
      { id: "water", at: [0, 0, 0], enabled: false, features: { water: {} } },
    ];
  }

  /**
   * Start a new ensemble, keeping the libraries.
   *
   * ⚠️ An EDIT, not a document swap. Assigning `ensemble` clears the history —
   * deliberately, since an undo that reached back into a previous document
   * would restore pieces this one never had — so a "New" built that way would
   * throw an afternoon away with no way back. Routed through `edit` it is one
   * undo step like anything else.
   *
   * Libraries survive on purpose: clearing the scene means "start again with
   * this kit", and dropping them would make placing a single box a matter of
   * re-adding a library first. `name` resets, because Download names the file.
   */
  newEnsemble(): void {
    this._loadGeneration++; // a pending load must not land over the new one
    this._contexts = []; // a new document is not inside anything (M3)
    this.edit("new ensemble", (ensemble) => {
      ensemble.name = "untitled";
      ensemble.pieces.length = 0;
      ensemble.pieces.push(...EnsembleEditor.starterPieces());
      delete ensemble.links;
      delete ensemble.points;
      delete ensemble.zones;
      delete ensemble.preview;
    });
    this._selected = null;
    // A new document, made by an edit rather than the setter: it is not the
    // store document that was open (0.7.0 review M2).
    this._storeId = null;
    this._loaded = null;
    // Clean until edited: a fresh document has nothing to lose (#3495).
    this._savedJson = JSON.stringify(this._ensemble);
    this._syncSelection();
    this._syncDirty();
  }

  savedEnsembles(): string[] {
    return typeof localStorage === "undefined" ? [] : savedNames(localStorage);
  }

  /**
   * Rename the ensemble — which is also renaming its save slot and its file.
   *
   * Through `edit` so it is one undo step like everything else, and with
   * `chrome: false` because the field being typed into is IN the chrome:
   * redrawing it would take the focus away mid-word.
   */
  rename(name: string): void {
    if (name === (this._ensemble.name ?? "")) return;
    this.edit(
      `rename ${name}`,
      (ensemble) => {
        ensemble.name = name;
      },
      { rebuild: false, chrome: false }
    );
  }

  /** The name a save uses, for both destinations. */
  private _saveName(): string {
    return this._ensemble.name?.trim() || "untitled";
  }

  /** Keep it in this browser: survives a reload, and nothing else. */
  saveLocal(): void {
    if (typeof localStorage === "undefined") return;
    const json = JSON.stringify(this._ensemble);
    writeSaved(localStorage, this._saveName(), JSON.parse(json) as Ensemble);
    this._markSaved(json);
    // The Load picker only exists once there is something to load.
    this._renderChrome();
  }

  /** Keep it properly: `[name].ensemble.json`, which outlives the browser. */
  saveFile(): void {
    const json = JSON.stringify(this._ensemble);
    download(fileNameFor(this._saveName()), serialise(this._ensemble));
    this._markSaved(json);
  }

  /** Replace the ensemble from a file the author picks. */
  openFile(): void {
    pickFile((text) => {
      const parsed = parseEnsemble(text);
      if (parsed) this.ensemble = parsed;
    });
  }

  /** Replace the ensemble from a saved browser slot. */
  openSaved(name: string): void {
    if (typeof localStorage === "undefined") return;
    const saved = readSaved(localStorage, name);
    if (saved) this.ensemble = saved;
  }

  /**
   * Write one key of one feature's config, as a single undo step.
   *
   * `describe` comes from the widget when it has one — tosijs-3d passes
   * "move attack split" and the like — and we attach the piece id, which it
   * cannot know and we always can. That is the shape of every other entry in
   * this history: verb, then subject.
   */
  /**
   * Does changing this field change the SHAPE of the panel, not just a value?
   *
   * True only when some other property is gated on it by `x-requires` — the
   * `biome` toggle revealing `biomeSeaLevel` and `biomeLapseRate` is the case
   * that exists. Everything else is a value landing in a widget that is already
   * displaying it.
   */
  private _changesPanelShape(feature: string, key: string): boolean {
    const properties = (
      featureRegistration(feature)?.schema as
        | {
            properties?: Record<
              string,
              { "x-requires"?: Record<string, unknown> }
            >;
          }
        | undefined
    )?.properties;
    return Object.values(properties ?? {}).some(
      (spec) => spec?.["x-requires"] && key in spec["x-requires"]
    );
  }

  updateFeature(
    id: string,
    feature: string,
    key: string,
    value: unknown,
    describe?: string,
    coalesce = false
  ): void {
    /*
      DO NOT RE-RENDER THE PANEL YOU ARE BEING DRAGGED IN.

      Every feature edit used to re-render the whole chrome, which destroys and
      rebuilds the very `slider3d` the pointer is holding — so the drag lost its
      widget on the first pointer-move and "sliders don't work as sliders".

      The deeper point, and the one worth keeping: **re-rendering is not the
      tosijs way.** The model is observant, not reactive — the DOM is terrain
      you lay down once and bind, and a value change touches the bound node
      rather than re-describing the UI. Reaching for a re-render to reflect a
      value is the imported React habit that `practices/observant-model.md`
      names as the single most common mistake in this ecosystem, and it is
      exactly what this was.

      ⚠️ We cannot yet do the RIGHT thing here, only stop doing the wrong one.
      A bound panel needs a way to push a value INTO a live widget, and
      `Widget3d` has none — `slider3d` takes `value` at construction and reports
      out through `handleChange`, and only composites like `LightEditorField` expose
      `setValue`. So the panel cannot be bound; it can only be rebuilt. Filed
      upstream. Until then the honest position is: never rebuild it for a value,
      because the widget that raised the change is already showing that value —
      it IS the source during the gesture.

      Structure is the one exception, and `render()` doing structural touch-ups
      is what the practice doc permits. A field revealed by `x-requires` has to
      appear from somewhere, so that ONE case re-renders and continuous drags
      never do.
    */
    /*
      THROUGH THE BOX WHEN THERE IS ONE, so a composite widget gets everything a
      bound one gets: rounding, undo coalesced on the path, and a feature
      `update` instead of a rebuild.

      The lamp is why. Its whole config is one `settings` field edited by
      `lightEditor3d`, which commits on every pointer-move rather than once per
      gesture — so dragging intensity ran a full rebuild per frame, and "the
      rotations of things reset while the drag is active". The composite cannot
      bind (it does not use `boundValue`), but its VALUE still has an address,
      and writing that address puts it on the same path as everything else.
    */
    /*
      ⚠️ NOT for a field the panel's SHAPE depends on.

      The box path is deliberately chrome-free — that is what stops a slider
      being destroyed under the pointer. But `terrain.biome` gates
      `biomeSeaLevel` and `biomeLapseRate` behind `x-requires`, and those have
      to APPEAR, which is a re-render. Taking the shortcut here meant flipping
      the toggle wrote the value, regenerated the terrain, and changed nothing
      an author could see: "clicking biome doesn't seem to do anything."

      So a gating field falls through to `edit`, which re-renders. It is one
      toggle, not a drag, so there is no widget to destroy.
    */
    const box = this._changesPanelShape(feature, key)
      ? undefined
      : (this._box(id, feature, key) as { value: unknown } | undefined);
    if (box) {
      box.value = value;
      return;
    }

    this.edit(
      `${describe ?? `edit ${feature}.${key}`} ${id}`,
      (ensemble) => {
        const piece = ensemble.pieces.find((p) => p.id === id);
        if (!piece?.features) return;
        const config = (piece.features[feature] ?? {}) as Record<
          string,
          unknown
        >;
        /*
          DEEP, because a composite widget hands back a whole object: a light's
          settings carry an intensity, a hue and a four-curve program, and
          every number in there came from a drag too.
        */
        piece.features[feature] = {
          ...config,
          [key]: roundDeep(value, this._precisionFor(feature, key)),
        };
      },
      { coalesce, chrome: this._changesPanelShape(feature, key) }
    );
  }

  /**
   * Decimal places for one field — `x-precision`, or three.
   *
   * Per FIELD rather than per feature, because the fields differ: a time of day
   * wants millimetre-equivalent precision and a lapse rate spanning `0..0.05`
   * would be destroyed by it. `roundNumber` protects the small case on its own,
   * but a field that genuinely needs five decimals should be able to say so
   * rather than rely on the fallback.
   */
  /**
   * Is this field MULTIPLICATIVE? Then decimals are the wrong instrument.
   *
   * `x-scale: 'log'` already says the useful values span decades, so it also
   * answers how to round them. Three decimals turned an authored fog density
   * of `0.0015` into `0.002` — on OPEN, before any edit — and the renderer got
   * the rounded value, so the file, the document and the picture disagreed with
   * nothing to say so. Found by the scene lane on `standard-scene.json`.
   */
  private _isLogScaled(feature: string, key: string): boolean {
    const spec = (
      featureRegistration(feature)?.schema as
        { properties?: Record<string, { "x-scale"?: string }> } | undefined
    )?.properties?.[key];
    return spec?.["x-scale"] === "log" || spec?.["x-scale"] === "log2";
  }

  private _precisionFor(feature: string, key: string): number {
    const spec = (
      featureRegistration(feature)?.schema as
        { properties?: Record<string, { "x-precision"?: number }> } | undefined
    )?.properties?.[key];
    return typeof spec?.["x-precision"] === "number"
      ? spec["x-precision"]
      : DEFAULT_PRECISION;
  }

  /*
    TWO panels, not one.

    The first version stacked the piece list and the property fields in a single
    `panel3d`, which clips its content at its height — so selecting a piece
    appeared to do nothing, because its fields were rendered below the fold of a
    panel with no visible scroll affordance. A control that does nothing is
    worse than no control: it invites trust in a reading it never produced.
  */
  /*
    PANELS IN TWO COLUMNS, which is how graphics apps have settled, and the
    tools on the system bar above them (`_syncBarTools`):

      left   Ensemble              right  tool options, Time
             piece list / library         piece properties

    In a headset tosijs-3d lays the same pins out in one rectangle ahead,
    under the bar (0.14.0, our board #4713), so the columns keep their
    arrangement. Same content, two presentations — the SVG UI's whole
    argument.

    Each is its own `panel3d` because a panel clips at its height: stacking
    everything into one made selecting a piece appear to do nothing, since its
    fields rendered below the fold with no visible scroll affordance.
  */
  private _renderChrome(): void {
    this._applyAoPreview();
    this._disposePanels();
    this._stackTop = { left: 8, right: 8 };
    /*
      ONE GROUP OWNS THE KEYBOARD, so it has to own EVERY field on screen.

      A field outside the attached group does not merely fail to focus — the
      group's window listener returns early for everyone and routes the key to
      the group's own active field instead. So the tool-options panel collects
      its text fields here and the properties panel, which renders last and is
      where the group is built, folds them in.

      When nothing is selected no group is attached at all, and an ungrouped
      field receives keys normally. That is why this only has to hold for the
      pass that builds one.
    */
    this._pendingFields = [];
    if (this.hideChrome) {
      // System panels live in the scene, not in an overlay we can skip
      // drawing: take them (and their bar buttons) away.
      for (const el of this._systemPanels.values()) el.remove();
      this._systemPanels.clear();
      for (const el of this._barMenus.values()) el.remove();
      this._barMenus.clear();
      this._removeBarTools();
      return;
    }

    this._syncBarTools();
    this._renderToolOptions();
    this._renderTimePanel();
    /*
      THE SCENE GRAPH AND THE LIBRARY ARE THE SAME SLOT.

      Both are long scrolling lists on the left, and only one of them is ever
      the thing you are reaching for: selecting works on what is in the scene,
      inserting works on what is not. Showing both halved each one's height and
      made the panel a scroll hunt.

      So the tool decides. Insert shows the library; everything else shows the
      scene graph.
    */
    this._renderFilePanel();
    if (this._tool === "insert") this._renderLibraryPalette();
    else {
      this._renderPieceList();
      requestAnimationFrame(() => this._revealSelectedRow());
    }
    this._renderProperties();
  }

  /*
    KEEP THE SELECTED ROW IN VIEW across a rebuild of the list.

    A chrome render builds the piece-list panel afresh, scrolled to the top,
    so adding a terrain from its heading selected it and then scrolled it out
    of sight (owner, 2026-10-17). The panel reveals the row's band within its
    table (tosijs-3d 0.10.11, our #110): no DOM measurement, so it works in
    a headset too, where the old workaround could not.
  */
  private _revealSelectedRow(): void {
    const id = this.selection?.id;
    const panel = this._pieceListPanel;
    if (!id || !panel) return;
    for (const table of this._pieceTables) {
      const box = table.rowBox(id);
      if (box) {
        panel.reveal(table as never, box);
        return;
      }
    }
  }

  /** The piece-list panel, held so a rebuild can reveal the selection in it. */
  private _pieceListPanel: Panel3d | null = null;

  /*
    THE TOOLS ARE BUTTONS ON THE SYSTEM BAR, the current one lit (owner,
    2026-12-03: tools "persistent" on the bar; tosijs-3d 0.14.0's
    `barTools`, our board #4673). A tool is MODAL: one press makes it the
    tool and it stays lit while it is, flat and in a headset, and in the
    system ring (both grips) it is a slice, ticked while current. They
    were an icon grid in a Tools panel, which cost a panel's room for one
    row of icons and had to be found before it could be used.

    Undo and Redo are bar ACTIONS: a press does it and nothing stays lit.
    Duplicate and Delete were the Tools panel's other two commands; they
    act on a piece, so they live where the piece is, on its ring (a press
    and hold) and on its row in the piece list, both greyed where they
    cannot run. ⚠️ A bar action cannot be greyed (tosijs-3d has no
    `disabled` for one), so Undo with nothing to undo is a press that
    does nothing; ⌘Z and ⇧⌘Z do the same flat.

    In the scene before every panel, because the bar shows its buttons in
    scene order and tosijs-3d's guideline puts a tool group first. Made
    once, and again only when the registered tools change (a consumer's
    `registerTool` after the editor mounted); a render only says which is
    current, which `value` does without calling `handleChange`.
  */
  private _syncBarTools(): void {
    const scene = this._scene as unknown as HTMLElement | null;
    if (!scene) return;
    const tools = registeredTools();
    const commands = barCommands();
    // A tool OR a command registered after the editor mounted makes the
    // bar again at the next render.
    const names = [
      ...tools.map((tool) => tool.name),
      "|",
      ...commands.map((command) => command.name),
    ].join("\n");
    if (this._barTools && this._barToolNames !== names) this._removeBarTools();
    if (!this._barTools) {
      this._barToolNames = names;
      this._barTools = barTools({
        tools: tools.map((tool) => ({
          value: tool.name,
          icon: tool.icon ?? "square",
          title: tool.label,
        })),
        value: this._tool,
        handleChange: (name) => this.setTool(name),
      });
      /*
        The commands' own icons and names. A bar action can't be greyed
        yet (tosijs-3d board #4970, our #5755), so `enabled` is asked when
        it is pressed, and a command that can't run does nothing.
      */
      this._barActions = commands.map((command) =>
        barAction({
          icon: command.icon ?? "square",
          title: command.label,
          handleClick: () => {
            const ctx = this._toolContext();
            if (command.enabled?.(ctx) !== false) command.run(ctx);
          },
        })
      );
      const first = Array.from(scene.children).find(
        (child) => child.tagName === "TOSI-B3D-PANEL"
      );
      for (const el of [...this._barTools.buttons, ...this._barActions])
        scene.insertBefore(el, first ?? null);
    }
    if (this._barTools.value !== this._tool) this._barTools.value = this._tool;
  }

  /** Takes the tool buttons and the actions off the bar (`_syncBarTools`). */
  private _removeBarTools(): void {
    for (const el of this._barTools?.buttons ?? []) el.remove();
    for (const el of this._barActions) el.remove();
    this._barTools = null;
    this._barActions = [];
    this._barToolNames = "";
  }

  /** The tool buttons on the system bar (`_syncBarTools`). */
  private _barTools: BarTools | null = null;
  /** The commands' buttons on the system bar (`barCommands`). */
  private _barActions: B3dPanel[] = [];
  /** Which tools the buttons were made for, to make them again on a change. */
  private _barToolNames = "";

  private _renderToolOptions(): void {
    const tool = getTool(this._tool);
    if (!tool?.optionsSchema) return;
    const widgets = schemaWidgets({
      schema: tool.optionsSchema,
      values: this._optionValues(),
      // Collected for the keyboard group the properties panel builds below.
      fields: this._pendingFields,
      handleChange: (key, value) => this.setToolOption(key, value),
      /*
        A tool option is not a document edit, so there is nothing to record —
        but the split still matters: a widget with a drag reports live AND on
        release, and without a `handleCommit` here it would write the option fifty
        times per gesture, re-rendering the chrome each time.
      */
      handleCommit: (key, value) => this.setToolOption(key, value),
    });
    this._addPanel(
      "right",
      /*
        "Select options", not "Select": the tool itself is a button on the
        bar named "Select", and two bar buttons (and two system-ring slices)
        with one name are two guesses.
      */
      {
        key: "options",
        icon: PANEL_ICONS.options,
        title: `${tool.label} options`,
      },
      panel3d(
        { width: PANEL_WIDTH, padding: 10, gap: 6 },
        ...(widgets as never[])
      )
    );
  }

  /**
   * The library palette.
   *
   * Picking a mesh switches to the insert tool AND sets its `mesh` option, so
   * the next press in the world places that model. A palette that only selected
   * a mesh, leaving the author to also find the tool, would be two steps for
   * what reads as one.
   */
  /**
   * The library palette, in two levels: family, then mesh.
   *
   * A flat list stopped being a palette the moment two Kenney collections
   * arrived — 561 entries is a haystack you scroll rather than a set you choose
   * from. The families come from the names themselves (`commercial_*`,
   * `car_debris-*`), so this is the content's own taxonomy rather than one we
   * imposed on it.
   *
   * Picking a mesh records its LIBRARY along with its name. Two libraries can
   * export the same name, and a piece that cannot say which one it meant
   * resolves to whichever loaded first — a bug that reproduces on one machine
   * and not another.
   */
  /**
   * Load the author's shelf, once, the first time it is actually wanted.
   *
   * It used to mount at scene-ready, alongside the ensemble's own build — which
   * is megabytes of kits nobody asked for on a page someone may only be
   * looking at, AND new contention in exactly the window that produces a night
   * sky or blank materials. The shelf is only reachable through the Insert
   * palette, so that is when it loads.
   */
  private _mountShelf(): void {
    if (this._shelfMounted || !this._scene) return;
    const shelf = this._shelf();
    if (!shelf.length) return;
    this._shelfMounted = true;
    /*
      SAY THAT IT IS HAPPENING. The palette opens listing whatever is already
      mounted — usually the ensemble's own one library — and a few seconds
      later silently becomes four. Nothing marked the gap, so the honest
      reading of the first frame was "this kit is all there is", and an author
      who looked away came back to a different list with no idea why.

      `spinner3d` rather than `progress3d`: `mountLibraries` resolves once, for
      the whole shelf, so there is no fraction to report and faking one is
      worse than admitting it is indeterminate (tosijs-3d#60, ours).
    */
    this._shelfLoading = shelf.length;
    void mountLibraries({ ...this._ensemble, libraries: shelf }, this._scene)
      .then(() => {
        this._shelfLoading = 0;
        if (this.isConnected) this._renderChrome();
      })
      .catch(() => {
        // A kit that will not load must not leave the spinner running for the
        // rest of the session: a spinner that never stops is a lie about work
        // still being done.
        this._shelfLoading = 0;
        if (this.isConnected) this._renderChrome();
      });
    /*
      ⚠️ NOT A DIRECT CALL — this runs INSIDE `_renderChrome`.

      The only caller of `_mountShelf` is `_renderLibraryPalette`, which
      `_renderChrome` calls; so re-rendering here re-entered the pass that was
      already running. The inner render removed every panel, reset the stack
      and rebuilt all five; control then returned to the OUTER
      `_renderLibraryPalette`, which added its palette on top, and
      `_renderProperties` added a second properties panel — seven panels, two
      of them duplicates, for the whole shelf load. Worse, `_renderProperties`
      does `this._detachFields?.()` before re-attaching, so the outer pass
      detached the inner panel's field group: a visible property panel whose
      inputs were wired to no keyboard, which is this project's own named
      cardinal sin, in exactly the window the spinner exists to be honest
      about. Deterministic, not racy, and live on the documented four-kit demo
      the first time anyone opens Insert.

      A microtask puts the redraw after the current pass completes. `isConnected`
      is re-checked at that point rather than now, because the editor may be
      gone by then.

      The comment this replaces said the mount "may resolve synchronously from
      cache" — `mountLibraries` is an `async function`, so its `.then` cannot
      run before the next statement here. The guard was never about caching.
    */
    if (this._shelfLoading)
      queueMicrotask(() => {
        if (this.isConnected) this._renderChrome();
      });
  }

  /**
   * The `name\u0000url` already mounted from `library` + `libraryUrl`.
   *
   * Makes `_mountAuthoredLibrary` idempotent so it can be called from more
   * than one path without stacking library elements. Cleared on scene
   * disposal, because the element it remembers goes with the scene.
   *
   * ⚠️ Read at MOUNT and on load, not on attribute change: setting
   * `libraryUrl` on a live element does not mount anything today. The
   * ensemble's own `libraries` are the live path; this prop is for a host
   * configuring the editor up front, which is how the doc example uses it.
   */
  /** Text fields rendered before the keyboard group is built. See `_renderChrome`. */
  private _pendingFields: unknown[] = [];

  /**
   * Remember a text field so the keyboard group gets it, and hand it back.
   *
   * ⚠️ EVERY `ui.inputField` IN THIS FILE MUST GO THROUGH HERE. A field
   * outside the attached group is not merely unfocusable — `attach()` makes
   * tosijs-3d's window key listener return early for everyone and routes the
   * key to the GROUP's active field. So an ungrouped field is worse than
   * disabled: it silently types into whatever else is focused, which on this
   * page is usually the selected piece's position.
   *
   * Four fields have been found this way, one at a time, each by somebody
   * trying to use it: the schema panel's strings, the tool options, the piece
   * filter, and both rename fields. Wrapping the constructor is the only
   * version of this rule that does not depend on remembering it.
   */
  private _collectField<T>(field: T): T {
    this._pendingFields.push(field);
    return field;
  }

  private _authoredLibraryMounted = "";

  private _shelfMounted = false;
  /** How many shelf kits are still arriving; `0` when none are. */
  private _shelfLoading = 0;

  /** The name of the pseudo-library holding environment primitives. */
  private static readonly UTILITIES = "utilities";

  /**
   * The features an author can INSERT — sun, sky, terrain, water, a lamp.
   *
   * Read off the registry (`primitive: true`), so a consumer's own standalone
   * feature appears here without the editor knowing it exists. That is the same
   * property that gives it an icon and a panel, and it is the whole reason the
   * palette does not hold a list of names.
   */
  private _utilities(): Array<{ name: string; icon: string }> {
    return (
      registeredFeatures()
        // NOT a one-per-scene feature: the environment list turns those on
        // and off, and the shelf inserting a second sun or fog made a piece
        // nothing could delete (0.7.0 review).
        .filter((feature) => feature.primitive && !feature.single)
        .map((feature) => ({ name: feature.name, icon: feature.icon ?? "▪️" }))
        .sort((a, b) => a.name.localeCompare(b.name))
    );
  }

  /**
   * "still loading kits", or nothing at all.
   *
   * Spread into a panel rather than returned as a widget, so that when there is
   * nothing to say the panel has one fewer child instead of an empty row —
   * `panel3d` sizes to its content, and a blank child is a blank gap.
   */
  private _shelfSpinner(): ReturnType<typeof spinner3d>[] {
    if (!this._shelfLoading) return [];
    const kits = this._shelfLoading;
    return [
      spinner3d({ label: `loading ${kits} kit${kits === 1 ? "" : "s"}…` }),
    ];
  }

  private _renderLibraryPalette(): void {
    this._mountShelf();
    const catalog = this.meshCatalog();
    const utilities = this._utilities();
    // The utilities are always there, so the palette is worth drawing even
    // before a single kit has loaded — which is also the state a NEW ensemble
    // starts in, and the state in which "add a terrain" was impossible.
    if (!catalog.length && !utilities.length) return;

    /*
      TWO PICKERS, NOT ONE COMPOUND ONE.

      The family list used to read `library · category`, which meant choosing a
      library and choosing a category were the same control — so a shelf of
      several kits turned into one long list where the kit was a prefix you had
      to read. Library first, then family within it, is how a kit is actually
      navigated.
    */
    const libraries = [
      ...new Set(catalog.map((entry) => entry.library)),
    ].sort();
    /*
      UTILITIES FIRST, and as a library rather than a fourth panel. An author
      choosing what to place is doing one thing, and splitting it by whether the
      thing happens to have a mesh is our implementation showing through.
    */
    if (utilities.length) libraries.unshift(EnsembleEditor.UTILITIES);
    /*
      DEFAULT TO THE ENSEMBLE'S OWN KIT, not to whichever sorts first.

      With a shelf mounted, `libraries[0]` was "commercial" — alphabetical, and
      nothing to do with the file being edited. The kit an ensemble DECLARES is
      where its pieces come from and the one an author reaches for first.
    */
    const own = (this._ensemble.libraries ?? [])[0]?.name;
    /*
      THE KIT ON SHOW IS `browse`, NOT `library` (board #4662).

      `library` is the ARMED mesh's kit, the one a click writes beside
      `mesh`. When the picker wrote it too, browsing another kit changed the
      armed mesh's kit under it, and the next click placed a kit-A mesh
      naming kit B, where that name may be another model or none.
    */
    const currentLibrary =
      (this._toolOptions.browse as string) ??
      (this._toolOptions.library as string) ??
      (own && libraries.includes(own) ? own : libraries[0]!);
    if (currentLibrary === EnsembleEditor.UTILITIES) {
      this._addPanel(
        "left",
        {
          key: "pieces",
          icon: PANEL_ICONS.library,
          title: `Library (${utilities.length})`,
        },
        panel3d(
          { width: PANEL_WIDTH, maxHeight: 320, padding: 8, gap: 4 },
          ...this._shelfSpinner(),
          label3d({ text: "library", muted: true, compact: true }),
          select3d({
            label: "",
            value: currentLibrary,
            options: libraries,
            handleChange: (value: string | number) =>
              this._browseKit(String(value)),
          }),
          list3d<{ label: string; name: string }>({
            items: utilities.map((utility) => ({
              label: `${utility.icon} ${utility.name}`,
              name: utility.name,
            })),
            handleSelect: (item) => this._armUtility(item.name),
          })
        )
      );
      return;
    }

    const inLibrary = catalog.filter(
      (entry) => entry.library === currentLibrary
    );
    const families = [
      ...new Set(inLibrary.map((entry) => entry.category)),
    ].sort();
    const current = (this._toolOptions.family as string) ?? families[0]!;
    const items = inLibrary.filter((entry) => entry.category === current);
    const chosen =
      this._tool === "insert" ? (this._toolOptions.mesh as string) : null;
    // The armed one is marked in ITS kit only, not in another with that name.
    const armedKit = this._toolOptions.library as string | undefined;

    this._addPanel(
      "left",
      {
        key: "pieces",
        icon: PANEL_ICONS.library,
        title: `Library (${inLibrary.length})`,
      },
      panel3d(
        // A LIST is the one case for a bound: it is arbitrarily long, and
        // `maxHeight` scrolls past it instead of growing off the screen.
        { width: PANEL_WIDTH, maxHeight: 320, padding: 8, gap: 4 },
        // Only when there IS a choice: one library and this is a control that
        // can only tell you what you already know.
        ...(libraries.length > 1
          ? [
              /*
                CAPTIONED, because two bare steppers stacked do not say which is
                which. The owner had this picker on screen and asked for the
                ability to pick a library — which is what an unlabelled control
                costs you: it may as well not be there.
              */
              label3d({ text: "library", muted: true, compact: true }),
              select3d({
                label: "",
                value: currentLibrary,
                options: libraries,
                handleChange: (value: string | number) =>
                  this._browseKit(String(value)),
              }),
            ]
          : []),
        label3d({ text: "family", muted: true, compact: true }),
        select3d({
          label: "",
          value: current,
          options: families,
          handleChange: (value: string | number) => {
            this.setToolOption("family", String(value));
          },
        }),
        label3d({
          text: `${items.length} in family`,
          muted: true,
          compact: true,
        }),
        list3d<{ label: string; entry: CatalogEntry }>({
          items: items.map((entry) => ({
            // Without the family prefix (`shortMeshName`); the armed one
            // marked.
            label:
              entry.mesh === chosen &&
              (armedKit === undefined || entry.library === armedKit)
                ? `▸ ${shortMeshName(entry)}`
                : shortMeshName(entry),
            entry,
          })),
          handleSelect: (item) => this._armMesh(item.entry),
        })
      )
    );
  }

  /** The palette's kit picker: show another kit, arming nothing. */
  private _browseKit(kit: string): void {
    this.setToolOption("browse", kit);
    // The old family belongs to the old kit.
    this.setToolOption("family", undefined);
  }

  /** The palette's list: arm a mesh, with the kit it came from. */
  private _armMesh(entry: CatalogEntry): void {
    if (this._tool !== "insert") this.setTool("insert");
    this.setToolOption("feature", undefined);
    this.setToolOption("mesh", entry.mesh);
    this.setToolOption("library", entry.library);
  }

  /** The palette's utilities: arm a feature (sun, terrain, …). */
  private _armUtility(name: string): void {
    if (this._tool !== "insert") this.setTool("insert");
    /*
      Whichever of the two is set is what gets placed, so choosing a
      utility must CLEAR the mesh — otherwise the last mesh you looked
      at is still armed and the click places that instead.
    */
    this.setToolOption("mesh", undefined);
    this.setToolOption("feature", name);
  }

  /*
    THE FILE PANEL IS SEPARATE FROM THE SCENE GRAPH.

    These lived in the piece-list panel and ate it: the list is bounded by
    `maxHeight`, so four controls above it left one row of pieces visible on a
    24-piece ensemble. They are also a different KIND of thing — the ensemble as
    a document, rather than what is in it — and the name belongs with them
    because it is the save slot and the filename, not a caption for the list.
  */
  private _renderFilePanel(): void {
    this._addPanel(
      "left",
      {
        key: "file",
        icon: PANEL_ICONS.file,
        title: this._fileTitle(),
        menu: () => this._fileMenu(),
      },
      panel3d(
        { width: PANEL_WIDTH, padding: 8, gap: 4 },
        // Into the keyboard group — see `_renderChrome`. Ungrouped, this was
        // untypable whenever a piece was selected.
        this._collectField(
          ui.inputField({
            value: this._ensemble.name ?? "",
            placeholder: "untitled",
            handleChange: (value: string) => this.rename(value),
          })
        ) as never,
        /*
          FILES: New, Download and Open file… always; with a host STORE
          (`editor.store`, board #3363) also Open from it, Save back to the
          document it came from, Save as, and History when it keeps versions.
          The lists are tosijs-3d's `picker3d`, a popup list with a filter.
          (This comment used to say the only list control was a stepper; that
          had stopped being true some time before.)
        */
        // Drilled into a nested ensemble: where, and the way back out.
        ...(this._contexts.length
          ? [
              label3d({
                text: this.nestPath.join(" › "),
                muted: true,
                compact: true,
              }),
              button3d({
                label: `⤴ Back to ${
                  this._contexts[this._contexts.length - 1]!.ensemble.name ??
                  "the parent"
                }`,
                handleClick: () => {
                  this.popOut();
                },
              }),
            ]
          : []),
        button3d({ label: "New", handleClick: () => this.newEnsemble() }),
        button3d({ label: "Download", handleClick: () => this.saveFile() }),
        button3d({ label: "Open file…", handleClick: () => this.openFile() }),
        ...(this._storeRows() as never[]),
        ...this._hostActions.map((action) =>
          button3d({
            label: action.label,
            handleClick: () =>
              action.handleAction(structuredClone(this._ensemble)),
          })
        ),
        /*
          AMBIENT OCCLUSION, PREVIEW ONLY.

          Whether AO runs is the VIEWER's choice (owner: "AO is a consumer
          choice"), so this is a view setting: remembered per browser, never
          written to the document. What the document CAN say is how AO should
          look here — `recommends.ssaoStrength` / `ssaoRadius` — and the
          preview uses that, so an author sees what a viewer who opts in gets.
        */
        toggle3d({
          label: "Ambient occlusion",
          value: this._aoPreview,
          handleChange: (on: boolean) => this.setAoPreview(on),
        }),
        /*
          THE RECOMMENDED LOOK, edited where it is previewed. These write the
          DOCUMENT (`recommends`), unlike the toggle above, so they are only
          offered while you can see what they do. Ranges are tosijs-3d's own
          `b3dSchema()` (0.8.13, our #101): never typed here.
        */
        ...(this._aoPreview
          ? [
              /*
                WHICH METHOD, a view setting too (the viewer's device picks
                it): the two look different, and `screen` never runs in a
                headset. First offered because `projected` showed nothing on
                library pieces (tosijs-3d#107, fixed in 0.10.10).
              */
              ...(schemaWidgets({
                schema: { properties: { ssaoMethod: AO_METHOD_SPEC() } },
                values: { ssaoMethod: this._aoMethod },
                fields: this._pendingFields,
                handleChange: (_key, value) => this.setAoMethod(String(value)),
              }) as never[]),
              label3d({
                text: "Recommended for this scene",
                muted: true,
                compact: true,
              }),
              ...(schemaWidgets({
                schema: { properties: AO_RECOMMENDATION_SPECS() },
                values: (this._ensemble.recommends ?? {}) as Record<
                  string,
                  unknown
                >,
                fields: this._pendingFields,
                handleChange: (key, value) =>
                  this._setRecommendation(key, value as number),
              }) as never[]),
            ]
          : [])
      )
    );
  }

  /*
    TIME (#3355): how fast the world runs, and the animation transport, for
    watching a scenario slowly and judging the moving parts a rig exists to
    show. Both are VIEW settings: nothing here is written to the document.

    The widgets are bound to a small tosijs store of their own, and one
    observer applies what they write, so a scrub can turn Play off without
    re-rendering the panel under the slider being dragged.
  */
  private _timeKey = `${this._storeKey}-time`;

  private _times = tosi({
    [this._timeKey]: { timeScale: 1, playing: true, speed: 1, scrub: 0 },
  }) as unknown as Record<string, TosiStore>;

  private get _time(): TosiStore {
    return this._times[this._timeKey]!;
  }

  private _unobserveTime: (() => void) | null = null;

  private _transport = new AnimationTransport();

  /** The scene's `timeScale` as the last frame saw it. */
  private _sceneTimeScale = 1;

  /** How many animation groups the chrome was last drawn for. */
  private _animationCount = 0;

  /** Pieces stopped on their own (the piece ring): a view setting, by id. */
  private _stillPieces = new Set<string>();

  /**
   * The animation groups the editor plays, by piece (each instance carries
   * its own), leaving out a piece whose feature drives its own clips
   * (`ownsAnimations`, 0.10.0 review M4) and a piece with none.
   */
  private _animatedPieces(): Map<string, TransportGroup[]> {
    const out = new Map<string, TransportGroup[]>();
    for (const [id, piece] of this._built?.pieces ?? []) {
      if (
        [...piece.handles.keys()].some(
          (name) => featureRegistration(name)?.ownsAnimations
        )
      )
        continue;
      const groups = groupsOf([
        (piece.element as { mesh?: unknown } | undefined)?.mesh ?? piece.node,
      ]);
      if (groups.length) out.set(id, groups);
    }
    return out;
  }

  /** Every group the editor plays, deduplicated. */
  private _animationGroups(): TransportGroup[] {
    return [...new Set([...this._animatedPieces().values()].flat())];
  }

  /**
   * The groups the editor plays on one piece: none for most. A nested
   * ensemble is one piece to its ring (a black box: see `_topLevelId`), so
   * its own pieces' clips (`rig-a/pump`) are its.
   */
  private _clipsOf(id: string): TransportGroup[] {
    const out: TransportGroup[] = [];
    for (const [key, groups] of this._animatedPieces())
      if (key === id || key.startsWith(`${id}/`)) out.push(...groups);
    return out;
  }

  /** Is this built piece stopped, on its own or as part of a nested one? */
  private _isStill(id: string): boolean {
    if (this._stillPieces.has(id)) return true;
    for (let at = id.lastIndexOf("/"); at > 0; at = id.lastIndexOf("/", at - 1))
      if (this._stillPieces.has(id.slice(0, at))) return true;
    return false;
  }

  /**
   * The pieces stopped on their own that the document still has. A deleted
   * one is not counted, and comes back stopped if an undo restores it.
   */
  private _stoppedIds(): string[] {
    return this._ensemble.pieces
      .map((p) => p.id)
      .filter((id) => this._stillPieces.has(id));
  }

  /*
    A SETTER APPLIES ITS VALUE ITSELF (0.10.0 review M3). They used to write
    only the panel's box and leave the rest to its observer, and tosijs
    raises no change for a write that leaves a value as it was, nor for one
    made before mount (the observer is not there yet). So `scrubAnimations(0)`
    on a fresh editor, a second `scrubAnimations(0.5)` after Play, and any
    setter called before mount were dropped while `editor.time` reported
    them applied. The box write stays, for the panel.
  */

  /** Sim speed: `<tosi-b3d>`'s `timeScale` (1 real time, 0 stopped). A view setting. */
  setTimeScale(scale: number): void {
    const value = Math.max(0, scale);
    this._timeBox("timeScale").value = value;
    this._applySceneTime();
  }

  /** Play or pause the pieces' animations. A view setting. */
  playAnimations(on = true): void {
    this._timeBox("playing").value = on;
    this._transport.setPlaying(on);
  }

  /** Animation playback speed, before the sim speed. A view setting. */
  setAnimationSpeed(speed: number): void {
    const value = Math.max(0, speed);
    this._timeBox("speed").value = value;
    this._transport.speed = value;
  }

  /** Pause every animation `t` (0 to 1) of the way through its clip. */
  scrubAnimations(t: number): void {
    const value = Math.min(1, Math.max(0, t));
    this._timeBox("scrub").value = value;
    this._timeBox("playing").value = false;
    this._transport.scrub(value);
  }

  /**
   * Stop one piece's animations at their first frame (`on` false), or set it
   * going with the rest again. A view setting, like the rest of Time: the
   * document is not touched, and a new document starts with every piece on.
   */
  animatePiece(id: string, on = true): void {
    if (on === !this._stillPieces.has(id)) return;
    if (on) this._stillPieces.delete(id);
    else this._stillPieces.add(id);
    this._renderChrome();
  }

  /** Set every piece stopped on its own going again. */
  animateAllPieces(): void {
    if (!this._stillPieces.size) return;
    this._stillPieces.clear();
    this._renderChrome();
  }

  /**
   * Put the panel's sim speed on the scene. Called by `setTimeScale` and at
   * mount, so a value set before the scene existed reaches it.
   */
  private _applySceneTime(): void {
    const scene = this._scene as unknown as { timeScale?: number } | null;
    const value = Number(
      (this._time.tosi.value as unknown as { timeScale: number }).timeScale
    );
    if (scene && scene.timeScale !== value) scene.timeScale = value;
  }

  /**
   * What the Time panel shows: sim speed and the transport, how many
   * animation groups there are, and the pieces stopped on their own.
   */
  get time(): {
    timeScale: number;
    playing: boolean;
    speed: number;
    scrub: number;
    animations: number;
    stopped: string[];
  } {
    const t = this._time.tosi.value as unknown as {
      timeScale: number;
      playing: boolean;
      speed: number;
      scrub: number;
    };
    return {
      ...t,
      animations: this._animationGroups().length,
      stopped: this._stoppedIds(),
    };
  }

  /*
    THE SCENE'S RING, for a press and hold on the scene itself (see
    `_attachRings`): Insert, at the point the press landed, then the Time
    panel's choices (`_timeItems`). The presets stay inside the specs'
    ranges (speed 0 to 4, sim 0 to 8); the panel's sliders are still there
    for anything between.
  */
  private _sceneRing(drop: Vec3 | null = null): RadialItem[] {
    return [
      // Greyed on the sky: there is nowhere there to put a piece.
      {
        label: "Insert",
        icon: SCENE_RING_ICONS.insert,
        disabled: drop === null,
        items: () => (drop ? this._insertRing(drop) : []),
      },
      ...this._timeItems(),
    ];
  }

  /**
   * The Time bar menu: play or pause, the Time panel, then the presets, the
   * scene ring's choices (`_timeItems`) as a list.
   */
  private _timeMenu(): BarMenuOption[] {
    const [play, speed, at, sim, all] = barOptions(this._timeItems());
    return [
      play!,
      { separator: true },
      speed!,
      at!,
      sim!,
      { separator: true },
      all!,
    ];
  }

  /**
   * The Ensemble bar menu: the file panel's commands, those a menu can hold
   * (Save as needs its name typed, so it stays in the panel). Store items
   * only with a store; Save greyed until there is a stored document.
   */
  private _fileMenu(): BarMenuOption[] {
    const store: BarMenuOption[] = this._store_
      ? [
          { separator: true },
          {
            label: "Open",
            icon: MENU_ICONS.openStored,
            disabled: this._storeEntries.length === 0,
            items: () =>
              this._storeEntries.map((e) => ({
                label: e.name ?? e.id,
                checked: e.id === this._storeId,
                handleSelect: () =>
                  void this.openFromStore(e.id).catch(() => {}),
              })),
          },
          {
            label: "Save",
            icon: MENU_ICONS.save,
            disabled: !this._storeId,
            handleSelect: () => void this.saveToStore().catch(() => {}),
          },
          {
            label: "History",
            disabled: this._storeHistory.length === 0,
            items: () =>
              this._storeHistory.map((h) => ({
                label: `${h.at ?? ""} ${
                  h.message ?? h.revision.slice(0, 7)
                }`.trim(),
                handleSelect: () =>
                  void this.openRevision(h.revision).catch(() => {}),
              })),
          },
        ]
      : [];
    return [
      {
        label: "New",
        icon: MENU_ICONS.new,
        handleSelect: () => this.newEnsemble(),
      },
      {
        label: "Open file…",
        icon: MENU_ICONS.openFile,
        handleSelect: () => this.openFile(),
      },
      {
        label: "Download",
        icon: MENU_ICONS.download,
        handleSelect: () => this.saveFile(),
      },
      ...store,
      { separator: true },
      {
        label: "Ambient occlusion",
        checked: this._aoPreview,
        handleSelect: () => this.setAoPreview(!this._aoPreview),
      },
    ];
  }

  /*
    THE TIME PANEL'S CHOICES, as slices: the scene ring's (after Insert) and
    the Time bar menu's. Each says what picking it does; a sub-ring marks
    the value in force.
  */
  private _timeItems(): RadialItem[] {
    const t = this.time;
    const none = t.animations === 0;
    const scrubbed = !t.playing && this._transport.position !== null;
    const items: RadialItem[] = [
      t.playing
        ? {
            label: "Pause animations",
            icon: SCENE_RING_ICONS.pause,
            disabled: none,
            handleSelect: () => this.playAnimations(false),
          }
        : {
            label: "Animate",
            icon: SCENE_RING_ICONS.play,
            disabled: none,
            handleSelect: () => this.playAnimations(true),
          },
      {
        label: "Speed",
        icon: SCENE_RING_ICONS.speed,
        disabled: none,
        items: () =>
          ANIMATION_SPEEDS.map(([label, speed]) => ({
            label,
            checked: t.speed === speed,
            handleSelect: () => this.setAnimationSpeed(speed),
          })),
      },
      {
        label: "Pause at",
        icon: SCENE_RING_ICONS.pauseAt,
        disabled: none,
        items: () =>
          SCRUB_POINTS.map(([label, at]) => ({
            label,
            checked: scrubbed && t.scrub === at,
            handleSelect: () => this.scrubAnimations(at),
          })),
      },
      {
        label: "Sim speed",
        icon: SCENE_RING_ICONS.sim,
        items: () =>
          SIM_SPEEDS.map(([label, scale]) => ({
            label,
            checked: t.timeScale === scale,
            handleSelect: () => this.setTimeScale(scale),
          })),
      },
    ];
    // Always there, greyed while no piece is stopped: a slot that came and
    // went moved nothing else, but the hand learns where things are.
    items.push({
      label: t.stopped.length
        ? `Animate all (${t.stopped.length} stopped)`
        : "Animate all",
      icon: SCENE_RING_ICONS.all,
      disabled: t.stopped.length === 0,
      handleSelect: () => this.animateAllPieces(),
    });
    return items;
  }

  /*
    THE LIBRARY PALETTE AS A RING, for Insert on the scene ring: a press and
    hold on the ground, a flick to Insert, a family, a mesh, and it stands
    where the press landed, without leaving the select tool or opening a
    panel. The levels are the palette's (kit, family, mesh; the utilities
    as a kit of their own), each paged to fit a ring.

    First, what the insert tool has armed (the palette's last pick, or the
    ring's), so placing another of the same is one slice. A pick from the
    ring arms the insert tool in turn, as the palette's list does: the two
    agree on what was chosen last.

    Opening it loads the author's kit shelf, as opening the palette does;
    kits still arriving are named in a slice of their own.
  */
  private _insertRing(drop: Vec3): RadialItem[] {
    this._mountShelf();
    const catalog = this.meshCatalog();
    const place = (what: InsertWhat, family?: string) => () =>
      this._insertFromRing(drop, what, family);
    const meshItem = (entry: CatalogEntry): RadialItem => ({
      label: ringLabel(shortMeshName(entry)),
      handleSelect: place(
        { mesh: entry.mesh, library: entry.library },
        entry.category
      ),
    });
    // A kit's level, unpaged (the level it joins pages once).
    const familyItems = (entries: CatalogEntry[]): RadialItem[] => {
      const families = [...new Set(entries.map((e) => e.category))].sort(
        byName
      );
      // One family is no choice: its meshes are the level.
      if (families.length === 1) return entries.map(meshItem);
      return families.map((family) => {
        const members = entries.filter((e) => e.category === family);
        // Nor is a family of one: its mesh, by its whole name.
        return members.length === 1
          ? { ...meshItem(members[0]!), label: ringLabel(members[0]!.mesh) }
          : {
              label: ringLabel(family),
              items: () => pagedRing(members.map(meshItem)),
            };
      });
    };

    const items: RadialItem[] = [];
    const armed = this._toolSettings.get("insert") ?? {};
    const armedFeature = armed.feature as string | undefined;
    const armedMesh = armed.mesh as string | undefined;
    // `library` is the armed mesh's own kit (board #4662); the bare name
    // covers insert settings saved before it was.
    const armedEntry = armedMesh
      ? (catalog.find(
          (e) => e.mesh === armedMesh && e.library === armed.library
        ) ?? catalog.find((e) => e.mesh === armedMesh))
      : undefined;
    if (armedFeature)
      items.push({
        label: ringLabel(armedFeature),
        checked: true,
        handleSelect: place({ feature: armedFeature }),
      });
    else if (armedEntry) items.push({ ...meshItem(armedEntry), checked: true });
    // The first slot is the armed one's, greyed until something is armed.
    else items.push({ label: "nothing placed yet", disabled: true });

    const utilities = this._utilities();
    if (utilities.length)
      items.push({
        label: "Utilities",
        icon: SCENE_RING_ICONS.utilities,
        items: () =>
          pagedRing(
            utilities.map((u) => ({
              label: `${u.icon} ${u.name}`,
              handleSelect: place({ feature: u.name }),
            }))
          ),
      });

    // The ensemble's own kit first: where its pieces come from.
    const own = this._ensemble.libraries?.[0]?.name;
    const kits = [...new Set(catalog.map((e) => e.library))].sort(
      (a, b) => Number(b === own) - Number(a === own) || byName(a, b)
    );
    if (kits.length === 1)
      items.push(...familyItems(catalog.filter((e) => e.library === kits[0])));
    else
      for (const kit of kits)
        items.push({
          label: ringLabel(kit),
          items: () =>
            pagedRing(familyItems(catalog.filter((e) => e.library === kit))),
        });
    if (this._shelfLoading)
      items.push({
        label: `loading ${this._shelfLoading} kit${
          this._shelfLoading === 1 ? "" : "s"
        }…`,
        disabled: true,
      });
    return pagedRing(items);
  }

  /** Place what the ring picked, and arm the insert tool with it. */
  private _insertFromRing(
    drop: Vec3,
    what: InsertWhat,
    family?: string
  ): string | null {
    const insert =
      this._toolSettings.get("insert") ??
      defaultOptions(getTool("insert")?.optionsSchema);
    this._toolSettings.set("insert", {
      ...insert,
      mesh: what.mesh,
      feature: what.feature,
      // The armed mesh's kit, and the palette follows the ring to its kit.
      library: what.library,
      browse: what.feature ? EnsembleEditor.UTILITIES : what.library,
      family: what.feature ? undefined : family,
    });
    return insertAt(this._toolContext(), drop, what);
  }

  private _timeBox(key: string): { value: unknown } {
    return (this._time as unknown as Record<string, { value: unknown }>)[key]!;
  }

  /** Apply a write to the Time panel's state. */
  private _onTimeWrite(path: string): void {
    const t = this._time.tosi.value as unknown as {
      timeScale: number;
      playing: boolean;
      speed: number;
      scrub: number;
    };
    const key = path.slice(path.lastIndexOf(".") + 1);
    const scene = this._scene as unknown as { timeScale?: number } | null;
    if (key === "timeScale" && scene && scene.timeScale !== t.timeScale) {
      scene.timeScale = t.timeScale;
    } else if (key === "speed") {
      this._transport.speed = t.speed;
    } else if (key === "scrub") {
      this._transport.scrub(t.scrub);
      this._timeBox("playing").value = false;
    } else if (key === "playing" && t.playing !== this._transport.playing) {
      this._transport.setPlaying(t.playing);
    }
  }

  /**
   * Per frame: keep the animation groups in line with the transport, and
   * the panel with the scene (a host's code may set `timeScale` too). A change in how many groups there are redraws the chrome, so the
   * transport is offered exactly when there is something to play.
   */
  private _syncTime(): void {
    const scene = this._scene as unknown as { timeScale?: number } | null;
    if (!scene) return;
    const timeScale = Number(scene.timeScale ?? 1);
    /*
      Copied to the panel only when the SCENE's value moved. Comparing with
      the panel's instead undid every slider move: the write is applied by an
      observer on the next batch, and this ran first and wrote the old value
      back.
    */
    if (timeScale !== this._sceneTimeScale) {
      this._sceneTimeScale = timeScale;
      this._timeBox("timeScale").value = timeScale;
    }
    const moving = new Set<TransportGroup>();
    const still = new Set<TransportGroup>();
    for (const [id, groups] of this._animatedPieces())
      for (const g of groups) (this._isStill(id) ? still : moving).add(g);
    // A group two pieces share is stopped if either is: never both at once.
    for (const g of still) moving.delete(g);
    this._transport.sync(moving, still);
    const count = moving.size + still.size;
    if (count !== this._animationCount) {
      this._animationCount = count;
      this._renderChrome();
    }
  }

  private _renderTimePanel(): void {
    const box = (key: string) =>
      (this._time as unknown as Record<string, BoxLike>)[key];
    const count = this._animationCount;
    const stopped = this._stoppedIds().length;
    this._addPanel(
      "right",
      {
        key: "time",
        icon: PANEL_ICONS.time,
        title: "Time",
        closed: true,
        menu: () => this._timeMenu(),
      },
      panel3d(
        { width: PANEL_WIDTH, padding: 8, gap: 4 },
        ...(schemaWidgets({
          // Titled here: upstream's spec has none, and "timeScale" is a
          // property name, not a label.
          schema: {
            properties: {
              timeScale: { ...TIME_SCALE_SPEC(), title: "Sim speed" },
            },
          },
          values: { timeScale: box("timeScale")!.value },
          box,
          fields: this._pendingFields,
          handleChange: () => {}, // bound: the observer applies it
        }) as never[]),
        ...(count
          ? [
              label3d({
                text: stopped
                  ? `Animations (${count}, ${stopped} piece${
                      stopped === 1 ? "" : "s"
                    } stopped)`
                  : `Animations (${count})`,
                muted: true,
                compact: true,
              }),
              // A piece is stopped from its own ring; this sets them all going.
              ...(stopped
                ? [
                    button3d({
                      label: "Animate all",
                      handleClick: () => this.animateAllPieces(),
                    }),
                  ]
                : []),
              // Not "Play": a host action is often called that (#3355).
              toggle3d({ label: "Animate", value: box("playing") as never }),
              ...(schemaWidgets({
                schema: { properties: TRANSPORT_SPECS as never },
                values: {
                  speed: box("speed")!.value,
                  scrub: box("scrub")!.value,
                },
                box,
                fields: this._pendingFields,
                handleChange: () => {}, // bound: the observer applies it
              }) as never[]),
            ]
          : [
              label3d({
                text: "No animations in this scene",
                muted: true,
                compact: true,
              }),
            ])
      )
    );
  }

  /** AO preview: the viewer's switch, remembered in this browser only. */
  private _aoPreview = (() => {
    try {
      return localStorage.getItem(AO_PREVIEW_KEY) === "on";
    } catch {
      return false;
    }
  })();

  /** AO preview method (`projected` | `screen`), remembered in this browser only. */
  private _aoMethod = (() => {
    try {
      return (
        localStorage.getItem(AO_METHOD_KEY) ?? String(AO_METHOD_SPEC().default)
      );
    } catch {
      return String(AO_METHOD_SPEC().default);
    }
  })();

  /** Preview AO by a method. Never touches the document. */
  setAoMethod(method: string): void {
    this._aoMethod = method;
    try {
      localStorage.setItem(AO_METHOD_KEY, method);
    } catch {
      /* no storage: it still applies for this visit */
    }
    this._renderChrome();
  }

  /** The scene's own `ssaoStrength`/`ssaoRadius`, captured before any document's. */
  private _aoDefaults: Record<string, unknown> | null = null;

  /** Turn the AO preview on or off. Never touches the document. */
  setAoPreview(on: boolean): void {
    this._aoPreview = on;
    try {
      localStorage.setItem(AO_PREVIEW_KEY, on ? "on" : "off");
    } catch {
      /* no storage: it still applies for this visit */
    }
    this._renderChrome();
  }

  /*
    Apply the preview to the scene: on with the DOCUMENT's recommendations, or
    the scene's own defaults where it recommends nothing — never the previous
    document's, which is what a plain `applyRecommendations` would leave behind.
  */
  private _applyAoPreview(): void {
    const scene = this._scene as Record<string, unknown> | null;
    if (!scene) return;
    this._aoDefaults ??= Object.fromEntries(
      RECOMMENDED_KEYS.map((k) => [k, scene[k]])
    );
    scene.ssao = this._aoPreview ? "on" : "off";
    scene.ssaoMethod = this._aoMethod;
    Object.assign(scene, this._aoDefaults);
    applyRecommendations(this._ensemble, scene);
  }

  /*
    Write one recommendation: a document edit (undoable, and a drag coalesces
    into one step), with NO rebuild and NO chrome render, because re-rendering
    the panel would destroy the slider being dragged. The preview is updated
    directly instead.
  */
  private _setRecommendation(key: string, value: number): void {
    this.edit(
      `recommend ${key}`,
      (e) => {
        e.recommends = { ...(e.recommends ?? {}), [key]: value };
      },
      { rebuild: false, chrome: false, coalesce: true }
    );
    this._applyAoPreview();
  }

  private _renderPieceList(): void {
    const problems = this.problems;
    const errors = problems.filter((p) => p.severity === "error").length;
    /*
      THE FILTER IS PINNED above the scrolling list. Keeping the selected row
      in view scrolls the panel, and the filter, being its first row,
      scrolled away with it: select a piece far down and there was nothing
      to type into.
    */
    const [filter, ...groups] = this._pieceGroups();
    this._pieceListPanel = panel3d(
      {
        width: PANEL_WIDTH,
        maxHeight: this._spaceBelow("left"),
        padding: 8,
        gap: 4,
        header: [filter as never],
      },
      /*
          ENVIRONMENT AND CONTENT ARE DIFFERENT KINDS OF THING.

          The format already draws this line — a piece with no `mesh` is an
          "environment primitive", one whose FEATURES are its body: the sky, the
          sea, the sun, the view. They configure the world rather than adding to
          it, and several of them exist mainly so the thing being authored has
          somewhere to be.

          Mixed into one list they read as peers of a barrel, so `sea` and
          `flagship` looked like the same sort of entry. Two groups, and each
          says which it is.

          A disabled piece is struck through rather than hidden: it is still in
          the document and still selectable, which is the whole point of
          disabling instead of deleting.
        */
      ...(groups as never[])
    );
    this._addPanel(
      "left",
      { key: "pieces", icon: PANEL_ICONS.pieces, title: "Scene" },
      this._pieceListPanel
    );
  }

  /**
   * Build the author's scenery — `ensemble.preview` — faded and unpickable.
   *
   * A SECOND `buildEnsemble` over a different piece list, not a flag threaded
   * through the first, which is what keeps the safety property: the runtime
   * call only ever sees `pieces`, so nothing here can reach a consumer.
   */
  private _buildPreview(): void {
    this._preview?.dispose();
    this._preview = null;
    const pieces = this._ensemble.preview?.pieces ?? [];
    if (!pieces.length || !this._scene) return;
    this._preview = buildEnsemble(
      { ...this._ensemble, pieces, preview: undefined },
      {
        scene: this._scene,
        library: this.library,
        placePiece: placeMesh,
        ...(this._meshNames() ? { meshes: this._meshNames()! } : {}),
      }
    );
    this._fadePreview();
  }

  /**
   * Make the scenery read as scenery: faded, and never in the way.
   *
   * ⚠️ `mesh.visibility`, NOT `material.alpha`. Library materials are SHARED
   * between instances, so tinting one would fade the real pieces that happen to
   * use the same mesh — the context terrain and the terrain you are authoring
   * would dim together, which is the opposite of the point.
   *
   * Unpickable too: scenery you can click is scenery you select by accident
   * while reaching for the thing behind it. It stays reachable from the piece
   * list, which is where you go when you mean it.
   *
   * Deferred, because a library instance does not exist when its element is
   * appended — the same reason `place-mesh` waits before writing a transform.
   */
  private _fadePreview(): void {
    const apply = () => {
      for (const built of this._preview?.pieces.values() ?? []) {
        const root = ((built.element as { mesh?: unknown } | null)?.mesh ??
          built.node) as {
          getChildMeshes?: (d?: boolean) => Array<Record<string, unknown>>;
        } | null;
        if (!root?.getChildMeshes) continue;
        for (const mesh of [
          root as unknown as Record<string, unknown>,
          ...root.getChildMeshes(false),
        ]) {
          if (typeof mesh.visibility === "number") mesh.visibility = 0.3;
          mesh.isPickable = false;
        }
      }
    };
    apply();
    // Instances arrive late; a single pass would fade only what was ready.
    for (const delay of [120, 400, 1200]) setTimeout(apply, delay);
  }

  private _preview: BuiltEnsemble | null = null;

  private _beacons: BeaconView | null = null;

  /**
   * A collision cube for every piece whose body cannot be clicked.
   *
   * Which pieces those are is DECLARED — `marker: true` on the feature
   * registration — not inferred from "this piece has no geometry". See
   * `FeatureRegistration.marker`: inferring it puts a dot at the sun's
   * direction vector and two more at the origin.
   *
   * Positions come from `_liveOrigin`, so a beacon tracks a drag rather than
   * waiting for the rebuild that a transform deliberately skips.
   */
  private _syncBeacons(): void {
    const scene = (this._scene as unknown as { scene?: unknown })?.scene;
    if (!scene) return;
    const wanted: Beacon[] = [];
    // What was BUILT, so a lamp inside a nested ensemble has its marker too;
    // picking it selects the nesting piece (see the black box in `_pick`).
    for (const piece of this._built?.ensemble.pieces ?? this._ensemble.pieces) {
      if (piece.enabled === false) continue;
      const marked = Object.keys(piece.features ?? {}).some(
        (name) => featureRegistration(name)?.marker
      );
      if (!marked) continue;
      const built = this._built?.pieces.get(piece.id);
      wanted.push({
        id: piece.id,
        at: built ? this._liveOrigin(built) : (piece.at ?? [0, 0, 0]),
      });
    }
    if (!wanted.length && !this._beacons) return;
    // A scene can be disposed out from under a view; rebuild rather than write
    // to dead meshes forever after. Same hazard as `SelectionView.alive`.
    if (this._beacons && !this._beacons.alive()) {
      this._beacons.dispose();
      this._beacons = null;
    }
    this._beacons ??= createBeaconView(scene);
    this._beacons.sync(wanted);
  }

  /** The piece list, split into environment primitives and placed content. */
  /**
   * The glyph for a row: what KIND of thing this piece is.
   *
   * Read off the feature REGISTRATION, never a switch here — the property that
   * makes features a registry is that a consumer's feature is indistinguishable
   * from a built-in, and a switch in the editor breaks it exactly where a
   * consumer would notice. It also keeps the combat preset's icons out of a
   * scene-only bundle for free: this reads a map, it does not import anything.
   *
   * A mesh wins over any feature, because a piece with a mesh IS that mesh and
   * its features decorate it. Otherwise the first feature with an icon, with
   * `body` features asked first — a lamp that is also destroyable is a lamp,
   * not an explosion.
   */
  private _kindIcon(piece: Piece): string {
    // A nested ensemble: a box of boxes, distinct from one mesh's 📦.
    if (piece.ensemble) return "🗃️";
    if (piece.mesh) return "📦";
    const names = Object.keys(piece.features ?? {});
    const registrations = names
      .map((name) => featureRegistration(name))
      .filter((r): r is NonNullable<typeof r> => !!r);
    const chosen =
      registrations.find((r) => r.body && r.icon) ??
      registrations.find((r) => r.icon);
    // A piece whose features are all unregistered still gets a row, and a
    // row with no glyph would sit half a character left of every other one.
    return chosen?.icon ?? "▪️";
  }

  /**
   * The piece list: a filtered `table` per group, not a `list3d` of strings.
   *
   * Three things arrived in tosijs-3d 0.8.0 that this had been faking:
   *
   * - **`filter` / `setFilter`** (#67, ours). A scene list is hundreds of rows.
   *   Filtering our own `rows` array would throw away the scroll position, the
   *   selection and the focus index the table owns — so the filter has to live
   *   INSIDE it, and it does: hiding is a view state, and a row you selected
   *   and then filtered out is still selected when it comes back.
   * - **A button column with `menu(row)`** (#64). Per-row actions, anchored to
   *   the row they act on. The button takes the press instead of the row, so a
   *   row's ⋯ does not also select it.
   * - **Real columns.** Kind and state used to be concatenated into one label
   *   string (`📦 flagship · off`), which is a table drawn with spaces.
   *
   * ⚠️ NOT `kind: 'icon'` for the kind column, though that is what #64 asked
   * for. An icon column reads its value as an `iconGlyph` NAME, and our icons
   * are EMOJI — `registerFeature({ icon: '☀️' })` is the registry's contract,
   * and it is what lets a consumer's own feature appear in this list with a
   * glyph the editor never knew about. Switching to names would make every
   * consumer register an SVG icon too, to gain nothing an author can see. The
   * kind stays a narrow text column.
   */
  private _pieceGroups(): unknown[] {
    const out: unknown[] = [];
    this._pieceTables = [];

    /*
      THE FILTER FIELD IS UNBOUND AND OUTSIDE THE RENDER, deliberately.

      Re-rendering the chrome on every keystroke would rebuild the tables, and
      rebuilding them discards exactly what the upstream filter exists to
      preserve — plus the field itself, mid-word. So the text lives here, the
      field holds its own, and `setFilter` is called on the LIVE tables.
    */
    /*
      ⚠️ INTO THE KEYBOARD GROUP — the third field in this file to need it.

      An `inputField` outside the panel's `ui.fieldGroup` does not merely fail
      to focus: `attach()` makes tosijs-3d's window key listener return early
      for EVERYONE and routes the key to the group's own active field. With a
      piece selected — which on this page is the resting state — clicking the
      filter and typing sent the characters to the selected piece's position
      vector, and the filter never narrowed anything.

      Measured: click the field, type "palm", and its placeholder is still
      "filter…" while the list shows all sixteen rows. Found by writing the
      test for the behaviour the changelog claimed.
    */
    const filterField = ui.inputField({
      value: this._pieceFilter,
      placeholder: "filter…",
      handleChange: (text: string) => this._setPieceFilter(text),
    });
    out.push(this._collectField(filterField) as never);

    /*
      THREE CATEGORIES, EACH FOLDING (owner, 2026-10-16): environment, lights
      and objects.

      EVERY ENVIRONMENT FEATURE IS LISTED, whether or not the document has it:
      "every environment component could just be in the list by default rather
      than needing to be inserted". A one-per-scene feature (`single` in its
      registration: a sky, fog, a wind) is a fixed row whose circle says its
      state, not included / disabled / enabled, and opens a menu to change
      it. A repeatable one (a terrain, a weather cell, a sound) is a subgroup
      of its pieces with an inline "add" ("I'd have the more than one options
      as subgroups with an inline add widget"). Which is which, and which
      category, is the registration's, so a consumer's own primitive lands in
      the right place with no list of names here.

      Before this, a terrain was reachable only through Insert → the library
      picker → "utilities" → a click on something pickable, and the owner,
      on the default scene: "I don't seem to be able to toggle on terrain".
    */
    const rows: unknown[] = [];
    const primitives = registeredFeatures()
      .filter((f) => f.primitive)
      .sort((x, y) => x.name.localeCompare(y.name));
    const featureOf = (piece: Piece) => {
      const names = Object.keys(piece.features ?? {});
      return names.find((n) => featureRegistration(n)?.primitive) ?? names[0];
    };
    const bare = this._ensemble.pieces.filter((p) => !p.mesh);
    const claimed = new Set<string>();
    const pieceRow = (piece: Piece, icon?: string): TableRow => {
      const shown = singleName(piece) ?? piece.id;
      return {
        id: piece.id,
        state:
          piece.enabled === false
            ? PIECE_ROW_ICONS.stateOff
            : PIECE_ROW_ICONS.stateOn,
        kind: icon ?? this._kindIcon(piece),
        name: shown,
        actions: PIECE_ROW_ICONS.menu,
      };
    };
    for (const [category, title] of [
      ["environment", "environment"],
      ["lights", "lights"],
    ] as const) {
      const here = primitives.filter((f) => listedGroup(f) === category);
      if (!here.length) continue;
      rows.push(label3d({ text: title, collapsible: true, open: true }));
      // One per scene: a fixed row each, there whether included or not.
      const singles: TableRow[] = here
        .filter((f) => f.single)
        .map((f) => {
          const piece = bare.find((p) => featureOf(p) === f.name);
          if (piece) {
            claimed.add(piece.id);
            return pieceRow(piece, f.icon);
          }
          // Absent and disabled look alike: a one-per-scene feature is ON or
          // OFF (owner, 2026-10-17). Turning it on adds it if it is not there.
          return {
            id: `${ABSENT}${f.name}`,
            state: PIECE_ROW_ICONS.stateOff,
            kind: f.icon ?? "▪️",
            name: f.name,
            actions: PIECE_ROW_ICONS.menu,
          };
        });
      // No ⋮: on/off is the whole of a singleton's menu, and the circle is it.
      if (singles.length)
        rows.push(this._pieceTable(singles, { actions: false }));
      // Repeatable: a subgroup of its pieces, ending in an inline add.
      for (const f of here.filter((f) => !f.single)) {
        const pieces = bare.filter((p) => featureOf(p) === f.name);
        for (const p of pieces) claimed.add(p.id);
        // The heading carries the add: no line of its own (owner: "can't
        // we put a (+) button on the heading line?").
        rows.push(
          row3d(
            { weights: [6, 1], gap: 4 },
            label3d({
              text: `${f.icon ?? ""} ${f.name}`,
              muted: true,
              compact: true,
            }),
            // An icon, not a button: the heading's add should not outweigh
            // the heading (owner: "can the + button be a bit smaller?").
            iconBar3d({
              items: [
                {
                  icon: "plusCircle",
                  title: `add ${f.name}`,
                  handleClick: () => this.includeFeature(f.name),
                },
              ],
            })
          )
        );
        if (pieces.length)
          rows.push(this._pieceTable(pieces.map((p) => pieceRow(p, f.icon))));
      }
    }
    // Anything bare that no offered primitive claims (a consumer's own body
    // feature, a legacy `clouds`) is still listed: nothing in the document
    // may be invisible here.
    const other = bare.filter((p) => !claimed.has(p.id));
    if (other.length) {
      rows.push(label3d({ text: "other", collapsible: true, open: true }));
      rows.push(this._pieceTable(other.map((p) => pieceRow(p))));
    }
    const objects = this._ensemble.pieces.filter((p) => p.mesh);
    if (objects.length) {
      rows.push(label3d({ text: "objects", collapsible: true, open: true }));
      rows.push(this._pieceTable(objects.map((p) => pieceRow(p))));
    }
    out.push(
      ...(foldDisposing(rows as never[], {
        key: "tosi-ensemble-editor:pieces",
        // Several open at once: tosijs-3d 0.11.5 made one-at-a-time the
        // default, which hid every other category's pieces from a list
        // whose job is to show the whole document.
        mode: "folds",
        repaint: () => this._renderChrome(),
      }) as unknown[])
    );
    return out;
  }

  /**
   * One table of the piece list: a state circle, the kind, the name and the
   * row's own ⋯. A row whose id starts with `ABSENT` stands for a feature the
   * document does not have (a fixed environment row, or an inline add).
   */
  private _pieceTable(
    rows: TableRow[],
    { actions = true }: { actions?: boolean } = {}
  ): Table {
    const built = ui.table({
      rows,
      columns: [
        {
          key: "state",
          kind: "button",
          width: 24,
          label: "",
          /*
            A TOGGLE, not a menu: the row's ⋮ already holds every choice
            (owner: "I don't think we need the toggle to spawn a menu if more
            vertical also does"). Absent → included; enabled ⇄ disabled.
          */
          handlePress: (row: Record<string, unknown>) =>
            this._toggleState(String(row.id)),
        },
        { key: "kind", width: 22, align: "center", label: "" },
        { key: "name", flex: 1, minWidth: 80, label: "" },
        ...(actions
          ? [
              {
                key: "actions",
                kind: "button" as const,
                width: 26,
                label: "",
                menu: (row: Record<string, unknown>) =>
                  this._pieceMenu(String(row.id)),
              },
            ]
          : []),
      ],
      // No captions: the columns tell an author nothing they cannot see.
      headerHeight: 0,
      rowHeight: 26,
      // Every row: the PANEL scrolls, and categories fold. A table capped at
      // seven rows scrolled inside a scrolling panel, hiding rows two deep.
      height: rows.length * 26,
      /*
        SELECTED BY ROW COLOUR, not a radio (tosijs-3d 0.10.11, our #109). A
        selectable table used to draw a radio circle on every row, which the
        owner read as a broken on/off toggle; then a "▸ name" prefix,
        "clumsy (took me a while to figure out what it meant)". The editor's
        selection is passed in, since the list is rebuilt around it.
      */
      selection: "single",
      selectionMarker: "row",
      selected: this.selection ? [this.selection.id] : [],
      // `null` is what `setFilter` takes for "everything"; the OPTION wants
      // it absent. Same idea, two spellings, one `??`.
      filter: this._pieceFilterPredicate() ?? undefined,
      handleSelect: ([id]: string[]) => {
        if (!id) return;
        // Choosing an absent feature's row includes it, enabled.
        if (id.startsWith(ABSENT)) this.includeFeature(id.slice(ABSENT.length));
        else this.select(id);
      },
    });
    this._pieceTables.push(built);
    return built;
  }

  /**
   * The state circle, pressed: include an absent feature (enabled), or flip
   * an included piece between enabled and disabled. Removing it is the ⋮
   * menu's Delete, so a mis-tap on the circle never deletes anything.
   */
  private _toggleState(id: string): void {
    if (id.startsWith(ABSENT)) {
      this.includeFeature(id.slice(ABSENT.length));
      return;
    }
    const piece = this._ensemble.pieces.find((p) => p.id === id);
    if (!piece) return;
    this.update(id, {
      enabled: piece.enabled === false ? undefined : false,
    });
  }

  /**
   * Add an environment feature to the document, as Insert would: its own
   * piece, empty config (every schema default applies), placed by the
   * feature's `insertAt` rule with no click to take a point from, so at the
   * origin. Selected, so its panel is the next thing you see.
   */
  includeFeature(feature: string, enabled = true): void {
    const at = insertPosition(feature, null);
    const id = uniqueId(
      slugify(feature),
      this._ensemble.pieces.map((p) => p.id)
    );
    this.edit(`include ${feature}`, (ensemble) => {
      ensemble.pieces.push({
        id,
        at,
        features: {
          [feature]: structuredClone(
            featureRegistration(feature)?.insertConfig ?? {}
          ),
        },
        ...(enabled ? {} : { enabled: false }),
      });
    });
    this.select(id);
  }

  /** Live tables, held so the filter can reach them without a re-render. */
  private _pieceTables: Table[] = [];
  private _pieceFilter = "";

  private _setPieceFilter(text: string): void {
    this._pieceFilter = text;
    const predicate = this._pieceFilterPredicate();
    for (const built of this._pieceTables) built.setFilter(predicate);
  }

  /** `null` for "show everything", which is what the table wants for no filter. */
  private _pieceFilterPredicate(): ((row: TableRow) => boolean) | null {
    const query = this._pieceFilter.trim().toLowerCase();
    if (!query) return null;
    return (row) =>
      String(row.name ?? "")
        .toLowerCase()
        .includes(query);
  }

  /**
   * A row's own actions.
   *
   * `Delete` and `Duplicate` are the REGISTERED commands, run against the row
   * rather than reimplemented — so a consumer that replaces `delete` replaces
   * it here too, and the undo entry reads the same however it was invoked.
   * Selecting first is not a side effect to apologise for: acting on a row you
   * did not select, while a different piece stays selected in the scene, is
   * the surprise.
   */
  private _pieceMenu(id: string): MenuAction[] {
    return this._pieceActions(id)
      .filter((action) => !action.inapplicable)
      .map(({ label, icon, run }) => ({ label, icon, handleSelect: run }));
  }

  /**
   * A piece's own actions, for its row's menu and for the ring a press and
   * hold on it opens. `command` names the registered command an action runs,
   * so the ring can grey one that would refuse.
   */
  private _pieceActions(id: string): {
    label: string;
    icon: string;
    run: () => void;
    command?: string;
    /** Not this piece's to do: greyed in a ring, left out of a list. */
    inapplicable?: boolean;
  }[] {
    const piece = this._ensemble.pieces.find((p) => p.id === id);
    const off = piece?.enabled === false;
    return [
      {
        label: off ? "Enable" : "Disable",
        icon: off ? PIECE_ROW_ICONS.enable : PIECE_ROW_ICONS.disable,
        run: () => this.update(id, { enabled: off ? undefined : false }),
      },
      {
        label: "Duplicate",
        icon: PIECE_ROW_ICONS.duplicate,
        command: "duplicate",
        run: () => this._runCommandOn(id, "duplicate"),
      },
      /*
        Only a piece with clips the editor plays: a feature that drives its
        own (`ownsAnimations`) plays them as the game will. Kept as a slot
        for every other piece too, greyed, so a ring is laid out the same
        on every piece: a ring is learned by the hand (tosijs-3d's
        guidelines, pass 9).
      */
      this._stillPieces.has(id)
        ? {
            label: "Animate",
            icon: PIECE_ROW_ICONS.animate,
            run: () => this.animatePiece(id, true),
          }
        : {
            label: "Stop animating",
            icon: PIECE_ROW_ICONS.still,
            run: () => this.animatePiece(id, false),
            ...(this._clipsOf(id).length ? {} : { inapplicable: true }),
          },
      {
        label: "Delete",
        icon: PIECE_ROW_ICONS.delete,
        command: "delete",
        run: () => this._runCommandOn(id, "delete"),
      },
    ];
  }

  private _runCommandOn(id: string, name: string): void {
    this.select(id);
    const command = registeredCommands().find((c) => c.name === name);
    const ctx = this._toolContext();
    // Greyed in the tool bar, refused here — the same rule, asked the same way.
    if (!command || command.enabled?.(ctx) === false) return;
    command.run(ctx);
  }

  private _renderProperties(): void {
    const selected = this.selection;
    /*
      NOTHING SELECTED IS STILL A PANEL. Drawing no Properties panel left its
      system panel holding the last piece's content, closed or not by
      timing: the re-parent lane counted 79 meshes on some trips and 80 on
      others. A panel that is always there also keeps the column still.
    */
    if (!selected) {
      this._addPanel(
        "right",
        {
          key: "properties",
          icon: PANEL_ICONS.properties,
          title: "Properties",
        },
        panel3d(
          { width: PANEL_WIDTH, padding: 10, gap: 6 },
          label3d({ text: "Nothing selected", muted: true })
        )
      );
      return;
    }
    /*
      ONE ROW PER VECTOR, not three stacked fields.

      This was a hand-rolled `numberField` stacked three deep with a label above
      each, because the SVG UI had no vector control and no numeric field you
      could type into. It worked and it was three times taller than it needed to
      be, which is most of why a property panel ran out of room.

      `vector3d`/`euler3d` shipped in tosijs-3d 0.7.4 and replace the lot:
      drag to scrub, click to type, three tab stops on one row. `euler3d` is not
      a styling variant — it WRAPS where `vector3d` clamps, which is right for
      an angle and wrong for a coordinate, and getting that from the widget
      rather than from our own arithmetic is the point of adopting it.

      Rotation is still normalised to 0..360 on write; the widget's own
      (-180, 180] is its scrubbing range, not what lands in the file.
    */
    /*
      ⚠️ SEEDED BY REFERENCE, AND NOT WITH A GUARD.

      This used to be `this._pendingFields.length ? [{fields: …}] : []` — so
      on any render where nothing had been collected YET, the array reference
      was never captured and every field collected later in this same pass was
      dropped. The piece's own id field is created below, so it was lost
      exactly when the list was empty, and renaming a piece did nothing.

      One rule expressed twice again: whether a field reaches the keyboard
      depends on WHEN it was collected. Seeding unconditionally makes the
      order irrelevant, which is the only version that survives somebody
      adding a field.
    */
    const inputs: Array<{ fields: unknown[] }> = [
      { fields: this._pendingFields },
    ];
    const position = vector3d({
      value: {
        x: selected.at[0] ?? 0,
        y: selected.at[1] ?? 0,
        z: selected.at[2] ?? 0,
      },
      step: 0.25,
      scrub: 0.02,
      handleChange: (v) => this.update(selected.id, { at: [v.x, v.y, v.z] }),
    });
    inputs.push(position as unknown as { fields: unknown[] });
    const fields: unknown[] = [
      /*
        Off, not gone. Deleting says "this was a mistake"; disabling says "not
        right now" — drop the sea to look at the seabed, mute a lamp to judge
        the sky. It is authored state and lives in the file, because that
        survives a reload and belongs to the document.
      */
      toggle3d({
        label: "enabled",
        value: selected.enabled !== false,
        handleChange: (on: boolean) =>
          this.update(selected.id, { enabled: on ? undefined : false }),
      }) as never,
      label3d({ text: "position", muted: true, compact: true }),
      position,
    ];
    // A nested ensemble turns and scales as one piece, like a mesh.
    if (selected.mesh || selected.ensemble) {
      const rot = selected.rot ?? [0, 0, 0];
      const rotation = euler3d({
        value: { x: rot[0], y: rot[1], z: rot[2] },
        step: 5,
        scrub: 0.5,
        handleChange: (v) =>
          this.update(selected.id, {
            rot: [v.x, v.y, v.z].map(normaliseDegrees) as Euler,
          }),
      });
      inputs.push(rotation as unknown as { fields: unknown[] });
      fields.push(
        label3d({ text: "rotation", muted: true, compact: true }),
        rotation
      );

      /*
        SCALE, SHOWN AS THREE, WRITTEN AS WHAT THE AUTHOR MEANT.

        `scale` is `number | Vec3` and BOTH spellings are canonical — a number
        is not sugar the loader rewrites, it is what a file says when the scale
        genuinely IS uniform. So the panel reads through `scaleVector` (three
        numbers, whichever way it was written) and writes through
        `narrowScale`, which puts a uniform scale back as the single number the
        author typed rather than silently converting their file to `[2, 2, 2]`.

        A `vector3d` rather than one field, because non-uniform scale is a
        thing you can author here; the narrowing is what keeps the common case
        from looking like a triple.
      */
      const s3 = scaleVector(selected.scale);
      const scale = vector3d({
        value: { x: s3[0], y: s3[1], z: s3[2] },
        step: 0.25,
        scrub: 0.01,
        // A scale of zero collapses the mesh and cannot be scrubbed back out
        // of, since every later factor multiplies it.
        min: 0.01,
        handleChange: (v) =>
          this.update(selected.id, {
            scale: narrowScale([v.x, v.y, v.z]),
          }),
      });
      inputs.push(scale as unknown as { fields: unknown[] });
      fields.push(
        label3d({ text: "scale", muted: true, compact: true }),
        scale
      );
    }
    // An EFFECT is tuned where it stands, with tosijs-3d's effect tool.
    if (selected.features?.effect) {
      const open = this._effectTool?.id === selected.id;
      fields.push(
        button3d({
          label: open ? "Done editing effect" : "Edit effect ✨",
          handleClick: () => {
            if (open) this.closeEffect();
            else this.editEffect(selected.id);
          },
        })
      );
    }
    /*
      A NESTED ENSEMBLE says which, and opens: its insides are edited inside
      it (SPEC: "switch context (drill into it) and then pop back out").
    */
    if (selected.ensemble) {
      const loaded = this._nested.has(
        nestedUrl(selected.ensemble, this._loaded?.url)
      );
      fields.push(
        label3d({ text: "ensemble", muted: true, compact: true }),
        label3d({ text: selected.ensemble, compact: true }),
        button3d({
          label: loaded ? "Open inside ⤵" : "Loading…",
          handleClick: () => {
            this.drillIn(selected.id);
          },
        })
      );
    }
    /*
      A PANEL PER FEATURE, which the editor has never had.

      A piece's features were editable only by hand in the JSON: the property
      panel showed position, rotation and scale and nothing else, so a `turret`
      or a `lamp` was invisible in the tool that exists to author them.

      Each feature already declares a JSON Schema — that is what `registerFeature`
      takes — so the generated panel needs no per-feature code. It is also what
      makes tosijs-3d's lamp editor arrive for free: `lightSettingsSchema()`
      marks one field, and `schemaWidgets` hands the whole lamp to it.

      Commits, not live changes: a feature edit rebuilds the scene, so writing on
      every pointer-move of a curve would rebuild it fifty times per drag.
    */
    for (const [name, config] of Object.entries(selected.features ?? {})) {
      const registration = featureRegistration(name);
      if (!registration?.schema) continue;
      const values = (config ?? {}) as Record<string, unknown>;
      /*
        ONE RULE, ONE FUNCTION — asked by the widget and by the write path.

        ⚠️ These were two expressions that agreed by inspection, and then they
        stopped. `box` gained "…and only if the document HAS this key" (so an
        unset field shows its default instead of the bottom of its range) while
        the write path went on asking `this._box(...)` directly — which answers
        for any addressable key, set or not. So every unset field read
        correctly and silently refused to be edited: the slider moved, nothing
        was written, and nothing said so.

        Caught in a browser, by dragging a field the document did not set. No
        test here would have: both halves are individually right.
      */
      const boxFor = (key: string): BoxLike | undefined =>
        /*
          A field OTHER FIELDS ARE GATED ON stays unbound on purpose.

          Flipping `terrain.biome` has to make `biomeSeaLevel` and
          `biomeLapseRate` appear, and appearing is a structural change — the
          one thing the practice doc says a render pass is for. Leaving that
          one field on the explicit `updateFeature` path keeps the re-render
          where it belongs and keeps it out of the observer, which must never
          touch the panel because a bound widget may be mid-drag.

          Everything else the document HAS binds, which is everything you can
          drag on a field that has been set.
        */
        this._changesPanelShape(name, key)
          ? undefined
          : boundIfSet(values, key, (k) => this._box(selected.id, name, k));
      /*
        WHAT WAS ACTUALLY BOUND, not what COULD have been.

        `boxFor` answers "is there a box for this key"; the guard below needs
        "did the widget use one". Those were the same rule expressed twice, and
        they disagreed the moment a branch received a box it could not use:
        `ui.inputField` types `value` as `string`, so every already-set string
        and colour field wrote nothing at all — the guard declined, the widget
        never wrote through the box, and there was no error. Ten fields across
        the scene schemas; `standard-scene.json` and `pirate-cove.json` both
        hit it on open.

        `schemaWidgets` fills this synchronously, so it is complete before any
        callback below can fire.
      */
      const boundKeys = new Set<string>();
      /*
        AND THE FIELDS, for the same reason and with the same shape.

        The panel's only `ui.fieldGroup` was built from the piece's position,
        rotation and scale vectors alone, so every schema `inputField` sat
        OUTSIDE it — and an ungrouped field does not just fail to focus: the
        group's window listener swallows the key and routes it to the group's
        own active field. Typing `123` into a colour field committed `x: 1123`
        on the piece's position. The tap/on-screen route worked, which is how
        it read as fine.
      */
      const panelFields: unknown[] = [];
      const widgets = schemaWidgets({
        schema: this._panelSchema(name, selected.id, registration.schema),
        values,
        // Section captions carry the feature's name, so two features'
        // "Air" sections are folded and remembered separately.
        sectionPrefix: name,
        boundKeys,
        fields: panelFields,
        /*
          BOUND, so the widget reads and writes the document itself and tosijs
          keeps it current. Nothing here re-renders to show a number.
        */
        box: boxFor,
        /*
          BOTH channels write, and they differ only in undo granularity.

          An ordinary control — a slider, a toggle — has no gesture end to wait
          for: `slider3d` exposes `handleChange` alone. Leaving this a no-op is why
          the skybox panel appeared and did nothing. So it writes, and coalesces
          into one undo step for as long as the same field keeps reporting.

          A composite widget DOES know when its gesture ended and says so
          through `handleCommit`, which takes its own step.
        */
        /*
          ONLY FOR WHAT IS NOT BOUND. A bound widget has ALREADY written the
          value through its box by the time this fires — writing it again would
          be a second, redundant trip through `edit`, recording a history step
          for a change the observer is about to record properly.

          What is left: the icon-grid cell selector, which has no single field
          to address, and anything a schema describes that the bound branches do
          not cover.
        */
        handleChange: (key, value) => {
          if (boundKeys.has(key)) return;
          this.updateFeature(selected.id, name, key, value, undefined, true);
        },
        /*
          Composite widgets — the light editor, a curve — hand back a WHOLE
          object at the end of a gesture and do not use `boundValue`, so they
          still commit through here.
        */
        handleCommit: (key, value, describe) =>
          this.updateFeature(selected.id, name, key, value, describe),
      });
      if (!widgets.length) continue;
      // Into the keyboard group, not just onto the panel. A field the group
      // does not know about has its keystrokes routed to one it does.
      if (panelFields.length)
        inputs.push({ fields: panelFields } as { fields: unknown[] });
      /*
        EVERY FEATURE HEADING IS A SECTION HEADER, open by default.

        Sections are flat: a header owns every row up to the NEXT header. So
        once the sky has sections of its own, a plain heading for the feature
        after it would be folded away inside the sky's last section. Making
        each heading a header ends the previous feature's sections, and lets a
        long feature be folded away whole.

        A feature with sections folds per section; folding its own heading
        hides only the rows before its first section.
      */
      // A one-per-scene piece's title already IS this name: no second one.
      const titled = isSingle(selected) && singleName(selected) === name;
      fields.push(
        ...(titled
          ? []
          : [label3d({ text: name, collapsible: true, open: true })]),
        ...(widgets as never[])
      );
    }

    /*
      ONE GROUP OWNS THE KEYBOARD.

      `fieldGroup` does the three chores that always travel together and that
      this file used to do by hand: exclusivity (two lit fields both claiming
      the keyboard is worse than none), commit-on-leave (so a half-typed `1.`
      never survives as a value), and routing real key events. `attach()` is
      opt-in and returns its own detacher, which is why the old panel-level
      `keydown` listener and `_activeField` tracking are gone.
    */
    /*
      ⚠️ THE GROUP IS BUILT AFTER THE PANEL, and that ordering is the whole
      bug behind the rename field.

      `fieldGroup` iterates `config.fields` ONCE, at construction, to wrap each
      field's focus callback — that wrapper is how a TAP tells the group which
      field to make active. A field created after the call is never wrapped,
      so tapping it reports to nobody, the group's `active` never changes, and
      its window listener (which returns early for every field outside the
      group) swallows the key. Not routed somewhere wrong: gone.

      This used to construct the group here and then build the panel below,
      which creates the piece's id field. Traced:

          COLLECT 0                    the ensemble name field
          COLLECT 1                    the piece-list filter
          GROUPBUILD 11 pending 2      <- group closed here
          COLLECT 2                    the id field, too late

      So the rename field was outside the group it was collected into, and
      every earlier fix — the collector, the unconditional seeding — was
      correct and could not have helped.

      Anything that collects a field must therefore run BEFORE this line.
    */
    /*
      RENAME AFTER THE KEYSTROKE, NOT DURING IT.

      A rename changes the selected piece's id, which re-renders this panel —
      detaching this group and attaching a new one — and it used to do that
      synchronously, inside the keydown that typed the character. On
      tosijs-3d 0.8.3 that was harmless. 0.8.4's #82 fix stands the window
      listener down only for fields an attached group OWNS, and mid-event the
      still-focused field belongs to a group that was just detached — so the
      same key reached it twice: `X` into `flagship` gave `flagXXship`, every
      time, in this field only. (The filter and property fields never
      re-render the panel mid-key, which is why they were fine.) Measured:
      deferring past the event takes it from doubled to single, 3/3.

      `current` rather than `selected.id` is DEFENSIVE, not measured: if two
      keys ever queue before the first rename runs, the second must rename
      the id the first produced. At Playwright's typing speed the captured-id
      version also passed (`XY` → `flagXYship`), so this guards a case no test
      has reproduced. Filed as tosijs-3d#94 — a key event should be
      delivered at most once, whatever a handler does to the groups.
    */
    let current = selected.id;
    const renameLater = (value: string) =>
      setTimeout(() => {
        if (this.renamePiece(current, value)) current = value;
      }, 0);
    this._addPanel(
      "right",
      { key: "properties", icon: PANEL_ICONS.properties, title: "Properties" },
      panel3d(
        /*
          Height is sized by its content UP TO the room left below the panels
          above it. The arithmetic that used to live here — 24 per caption, 54
          per vector row — was measured in a browser and was still wrong the
          moment a row was added, so the panel measures itself; the cap only
          stops it running off the screen. Width is shared with every other
          panel, which is a layout decision rather than a fit.
        */
        {
          width: PANEL_WIDTH,
          maxHeight: this._spaceBelow("right"),
          padding: 10,
          gap: 4,
        },
        /*
          ONE HEADING ROW: what KIND of thing this is, and its NAME, editable.

          It was two lines and they said the same thing twice — `lantern`, then
          `lamp`, then `lamp` again as the feature group's own heading right
          below. For an environment primitive with a single feature the middle
          line is pure repetition, and for anything else the kind is better
          said by a glyph than by a word.

          The name is a FIELD now rather than a label, so a piece can be
          renamed where you read it. `renamePiece` re-points the references.
        */
        row3d(
          { gap: 6, weights: [1, 8], align: "middle" },
          label3d({ text: this._kindIcon(selected) }),
          /*
            A one-per-scene feature's id is not the author's to change (owner,
            2026-10-17): there is only one sky, and its row is found by its
            feature, not its name. Shown, not edited.
          */
          isSingle(selected)
            ? label3d({ text: singleName(selected) ?? selected.id, bold: true })
            : // Same group. A rename field you cannot type into renames nothing.
              (this._collectField(
                ui.inputField({
                  value: selected.id,
                  placeholder: "id",
                  handleChange: (value: string) => renameLater(value),
                })
              ) as never)
        ),
        /*
          The mesh, when there is one, is information rather than a repeat: a
          piece called `flagship` does not otherwise say it is a `ship-large`.
          A bodiless piece's features are already the group headings below.
        */
        ...(selected.mesh
          ? [
              label3d({
                text: selected.library
                  ? `${selected.library} · ${selected.mesh}`
                  : selected.mesh,
                muted: true,
                compact: true,
              }),
            ]
          : []),
        /*
          FOLDED BY tosijs-3d's `foldSections` (0.8.8, our #99): the rows to
          show, with folded sections left out. A panel is laid out once, so a
          header's tap repaints the chrome, which builds this again. The open
          set is remembered per page under one key for the whole panel.
        */
        ...(foldDisposing(fields as never[], {
          key: "tosi-ensemble-editor:properties",
          repaint: () => this._renderChrome(),
        }) as never[])
      )
    );

    /*
      NOW the group, with every field this pass created — including the id
      field above, which the previous ordering closed the group before
      reaching. `attach()` is opt-in and returns its own detacher, which is
      why the old panel-level `keydown` listener and `_activeField` tracking
      are gone.

      `fieldGroup` does the three chores that always travel together:
      exclusivity (two lit fields both claiming the keyboard is worse than
      none), commit-on-leave (so a half-typed `1.` never survives as a value),
      and routing real key events.
    */
    this._detachFields?.();
    // `ui.fieldGroup`, not a bare export — the keyboard helpers live on the
    // `ui` namespace rather than the package root.
    const group = ui.fieldGroup({
      fields: inputs.flatMap((i) => i.fields) as never[],
    });
    this._detachFields = group.attach();
  }

  /** Detaches the property panel's key routing. Re-made on every render. */
  private _detachFields: (() => void) | null = null;

  /**
   * Undo and redo on the keyboard, because a button alone is not undo.
   *
   * On the WINDOW, not a panel: undo has to work while you are looking at the
   * viewport, which is where an author spends the whole session and where none
   * of the SVG panels has focus. It steps aside for a text field, so typing a
   * coordinate that contains a `z` is not an undo.
   */
  private _attachShortcuts(): void {
    this._detachShortcuts?.();
    const onKey = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "z")
        return;
      /*
        THE FIELD BEING TYPED IN OWNS ⌘Z, wherever it is drawn. This asked
        only whether the target was a DOM input or contentEditable, and a
        property field drawn in the scene is neither, so ⌘Z typed while
        editing one undid the scene under the author (board #4411).
        tosijs-3d 0.13.3's `isTyping` asks both.
      */
      if (isTyping(event)) return;
      // ⇧⌘Z redoes, the convention everywhere except an editor nobody enjoys.
      if (event.shiftKey) this.redo();
      else this.undo();
      event.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    this._detachShortcuts = () => window.removeEventListener("keydown", onKey);
  }

  private _detachShortcuts: (() => void) | null = null;

  /*
    A CHROME PANEL IS A tosijs-3d SYSTEM PANEL (#106, #111): a
    `<tosi-b3d-panel>` with a button on the scene's system bar, a title bar
    with move and ×, drawn IN THE SCENE flat as in a headset (owner, flat-ui
    "scene"). One element per slot, made once and kept: a re-render assigns
    its new content (`el.svg = panel`), which keeps its button, its dragged
    spot and its open state. `exclusive: "off"` keeps the panels open
    together; `screenAnchor` is where each FIRST opens, stacked in its column
    under the bar, as the hand-placed overlay was.
  */
  private _addPanel(
    side: "left" | "right",
    slot: PanelSlot,
    panel: SVGSVGElement
  ): void {
    const top = UNDER_BAR + this._stackTop[side] - 8;
    let el = this._systemPanels.get(slot.key);
    if (!el && this._scene) {
      el = b3dPanel({
        /*
          An `id` is what makes tosijs-3d remember where a person moved the
          panel, across reloads, flat and in a headset (0.14.0, our board
          #4672); holding its button brings it home. Per page, so two
          editors on one page share their spots.
        */
        id: `ensemble-${slot.key}`,
        icon: slot.icon,
        title: slot.title,
        exclusive: "off",
        open: !slot.closed,
        // A panel with a menu is shown from its menu, which has its button.
        ...(slot.menu ? { barButton: "off" } : {}),
      }) as B3dPanel;
      /*
        Opened or closed (by its button, or by a host's code): stack again,
        so a closed panel leaves no gap and an opened one does not cover the
        panel below it.
      */
      el.addEventListener("paneltoggle", () => this._renderChrome());
      this._systemPanels.set(slot.key, el);
      (this._scene as unknown as HTMLElement).append(el);
    }
    /*
      RE-STACKED EVERY RENDER, top-down from the content heights. A panel's
      spot is its current `screenAnchor` until someone drags it (tosijs-3d
      0.10.13), so a panel that grew pushes the ones below it down instead of
      covering them. Covering was not just untidy: the panel drawn on top
      takes the clicks, so turning the AO preview on left its new sliders
      under the Scene panel and dead (tosijs-3d#115's investigation).
    */
    if (el) el.screenAnchor = { [side]: 8, top } as never;
    if (el) {
      if (el.title !== slot.title) el.title = slot.title;
      if (el.icon !== slot.icon) el.icon = slot.icon;
      el.svg = panel;
      if (slot.menu) this._barMenuFor(slot, el, slot.menu);
    }
    /*
      Read the height the panel SETTLED on, not one we told it: with
      `height: 'fit'` it is written during layout.
    */
    const height =
      Number(panel.getAttribute("height") ?? 0) ||
      panel.viewBox?.baseVal?.height ||
      0;
    // A closed panel takes no room (its button is on the bar).
    if (!el || el.isOpen) this._stackTop[side] += height + 10 + TITLE_BAR;
    this._panels.push(panel);
  }

  /** The system panel of each chrome slot, made once (see `_addPanel`). */
  private _systemPanels = new Map<string, B3dPanel>();

  /** The bar menus standing in for a panel's button, by slot (`_barMenuFor`). */
  private _barMenus = new Map<string, BarMenu>();

  /*
    A PANEL'S BUTTON CAN BE A MENU (the owner: like the character builder's
    Animation menu, "the system bar button launches a menu that lets you
    toggle the view but also gets you to related commands quickly"). First
    the panel's own toggle, ticked while it shows, then the commands the
    panel is reached for. Flat it is a list under the bar; in a headset a
    squeeze opens the system ring and the menu is a sub-ring there, so the
    commands are reached without finding the panel.

    Only where a panel is mostly reached for its commands (Time, Ensemble):
    the cost is a click to show the panel flat, so a panel you mostly look
    at keeps a plain toggle. Made once, in the panel's place on the bar
    (just before it), with the panel's title, so a dirty mark shows on it.
  */
  private _barMenuFor(
    slot: PanelSlot,
    panel: B3dPanel,
    commands: () => BarMenuOption[]
  ): void {
    let menu = this._barMenus.get(slot.key);
    if (!menu) {
      menu = barMenu({
        icon: slot.icon,
        title: slot.title,
        layout: "list",
        // Holding the menu's button brings this panel home (0.14.0, #4689).
        panel,
        options: () => [
          {
            label: `${slot.title.replace(/ •$/, "")} panel`,
            icon: MENU_ICONS.panel,
            checked: panel.isOpen,
            handleSelect: () => panel.toggle(),
          },
          { separator: true },
          ...commands(),
        ],
      });
      panel.before(menu);
      this._barMenus.set(slot.key, menu);
    }
    if (menu.title !== slot.title) menu.title = slot.title;
  }

  private _stackTop: { left: number; right: number } = { left: 8, right: 8 };

  /**
   * How much room is left on this side, below whatever is already stacked.
   *
   * A property panel is as tall as the feature it shows, and one feature makes
   * that unbounded: the lamp's light settings carry a power section, a type
   * picker, hue and intensity, and a four-curve program with shared
   * attack/sustain splits. Unconstrained it ran off the bottom of the window
   * with no way to reach the end — "the object panel is unconstrained in size
   * so the lamp is a disaster".
   *
   * Measured rather than guessed at, and it can be: `_stackTop` already holds
   * the bottom edge of every panel added to this side before this one, because
   * the stack is built in order. A constant would be wrong on the next window
   * size, and wrong again the moment the tool options panel grows a row.
   */
  private _spaceBelow(side: "left" | "right"): number {
    const total = this.getBoundingClientRect().height;
    // A floor, so a panel is never so short it cannot be scrolled meaningfully
    // — and so a zero height during layout does not collapse it to nothing.
    /*
      Counted the way `_addPanel` places a system panel: under the bar, with
      its own title bar on top. Measured without this: a list taller than the
      room was SCALED DOWN by the panel host to fit, rather than scrolled.
    */
    const top = UNDER_BAR - 8 + this._stackTop[side] + TITLE_BAR;
    return Math.max(220, total - top - 16);
  }
}

export const ensembleEditor = EnsembleEditor.elementCreator() as (
  ...args: unknown[]
) => EnsembleEditor;

/** An ArcRotateCamera, as much of one as the editor needs to read and restore. */
interface ArcCamera {
  alpha: number;
  beta: number;
  radius: number;
  target?: { x: number; y: number; z: number };
}

/** Where the camera is looking, as plain numbers. */
interface CameraPose {
  alpha: number;
  beta: number;
  radius: number;
  target: Vec3;
}

/**
 * Whether two poses are the same view.
 *
 * The tolerance is what makes this usable as a signal: a rebuild that does not
 * touch the camera still leaves floating-point noise in `radius` from the
 * camera's own inertia, and an exact compare would read that as "the ensemble
 * claimed the view" on every single edit.
 */
function samePose(a: CameraPose | null, b: CameraPose | null): boolean {
  if (!a || !b) return a === b;
  const near = (x: number, y: number) => Math.abs(x - y) < 1e-4;
  return (
    near(a.alpha, b.alpha) &&
    near(a.beta, b.beta) &&
    near(a.radius, b.radius) &&
    a.target.every((v, i) => near(v, b.target[i]!))
  );
}

/** A Babylon vector, as much of one as reading bounds needs. */
interface XYZ {
  x: number;
  y: number;
  z: number;
}

const DEG = Math.PI / 180;

const WORLD_AXIS: Record<"x" | "y" | "z", Vector3> = {
  x: new Vector3(1, 0, 0),
  y: new Vector3(0, 1, 0),
  z: new Vector3(0, 0, 1),
};

/**
 * Turn a rotation by `degrees` about one of the piece's OWN axes.
 *
 * Babylon does the arithmetic on purpose. Composing quaternions is easy;
 * getting back to the euler triple the format stores means matching Babylon's
 * own order exactly, and a hand-rolled conversion that is subtly wrong produces
 * a rotation that looks plausible and is not — the failure mode this project
 * has already paid for three times. `RotationYawPitchRoll` and `toEulerAngles`
 * are inverses of each other, so the round trip is theirs.
 *
 * The multiply ORDER is what makes it local rather than global, and it is not
 * guessable from the docs. Verified by output: under a turn about the piece's
 * own Y, that axis must come out pointing exactly where it did, while the other
 * two sweep. The opposite order leaves WORLD y fixed instead, which is the
 * global rotation we are not doing.
 */
function composeLocalRotation(
  start: Euler,
  axis: "x" | "y" | "z",
  degrees: number
): Euler {
  const current = Quaternion.RotationYawPitchRoll(
    start[1] * DEG,
    start[0] * DEG,
    start[2] * DEG
  );
  const spin = Quaternion.RotationAxis(WORLD_AXIS[axis], degrees * DEG);
  const turned = current.multiply(spin);
  const e = turned.toEulerAngles();
  return [e.x / DEG, e.y / DEG, e.z / DEG];
}
