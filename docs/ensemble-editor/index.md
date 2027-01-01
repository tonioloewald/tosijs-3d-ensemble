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
