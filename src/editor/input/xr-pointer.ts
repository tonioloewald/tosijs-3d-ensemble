/*#
# The XR pointer

A WebXR controller adapted to [[pointer|Editor pointers]]. Like the flat pointer this is
an **adapter**: it knows about controllers so that no tool has to.

Written before any tool, and not stubbed. A stub would compile and let a tool
quietly assume a mouse — which is exactly the "we'll add VR after" failure this
project decided to avoid.

⚠️ **Written is not wired.** Through 0.10.0 nothing called `xrPointers`, while
this page said it was "wired but unverified in a headset": in a session the
panels answered (they are tosijs-3d's) and the trigger did nothing to a
piece. Found by pointing an emulated Quest's controller at a piece and pulling
the trigger (board #4411). The editor now adds a pointer per controller on
`<tosi-b3d>`'s `xrenter` and drops them on `xrexit`. Checked in an emulated
headset (`tests/xr-headset.pw.ts`, in the scene lane: tosijs-3d's
`tosijs-3d/xr-emulate`, Meta's `iwer`); **not in a real one**.

## Where each part comes from

| | |
|---|---|
| ray | the controller's `pointer` node — its aim, not its grip |
| grip | the controller's `grip` node, which is where the HAND is |
| trigger | `xr-standard-trigger` on the motion controller |
| squeeze | `xr-standard-squeeze` — the modifier |

The ray comes from `pointer` and the near-grab position from `grip` because they
are genuinely different poses: aim runs from the knuckles forward, while the
hand is a few centimetres back and lower. Using one for both is why some apps
feel like you are grabbing with a stick.

## A press on a panel is the panel's

The flat pointer asks `pointerClaimedByPanel` of each DOM event. A controller
has no event to ask about, so the question is put to tosijs-3d per press:
`<tosi-b3d>` decides, each XR frame, whether a hand's trigger is on a panel or
an open ring, and if it is it withholds that trigger from the game:
`b3d.uiHolds(hand)` (tosijs-3d 0.13.4; before it the same answer was an
undocumented Set, `padMenuOwns`). Without the check a press on a button would
also select whatever was behind the panel.

**The UI is given a frame to claim the press.** A press becomes the editor's
only after it has been down for one poll with nothing claiming it. Which of
the two runs first in a frame depends on the order their callbacks were
registered in. In a headset, `<tosi-b3d>`'s check runs first. In the
emulator, the editor's runs first. The one-frame wait makes the answer the
same either way. Once a press is the editor's, this pointer keeps it until
the trigger is let go: a drag that crosses a panel is not handed to it.

**A hold that opens a ring is the one claim made halfway through.** A press
and hold on a piece opens its ring (`meshMenu`) after the press is already a
gesture, and from then `uiHolds` is true for that hand. The pointer stays
active, since it is still pressed; the editor sees the claim each frame and
CANCELS the gesture (the hub's `cancelGesture`), so the tool commits nothing
and the release is the ring's.
*/
/*{"parent":"Internals","order":3}*/
import type { EditorPointer, EditorRay, PointerId } from "./pointer.js";
import type { Vec3 } from "../../format/types.js";

/** The shape we need from a `WebXRInputSource`, structurally typed. */
export interface XrControllerLike {
  inputSource?: { handedness?: string };
  pointer?: TransformLike;
  grip?: TransformLike;
  motionController?: {
    getComponent?: (
      id: string
    ) => { value?: number; pressed?: boolean } | undefined;
  };
}

interface TransformLike {
  getWorldMatrix?: () => {
    getTranslation?: () => { x: number; y: number; z: number };
  };
  absolutePosition?: { x: number; y: number; z: number };
  forward?: { x: number; y: number; z: number };
}

const TRIGGER = "xr-standard-trigger";
const SQUEEZE = "xr-standard-squeeze";
/** Below this a trigger is noise, not an intention. */
const PRESS_THRESHOLD = 0.5;

const positionOf = (node: TransformLike | undefined): Vec3 | null => {
  const p = node?.absolutePosition;
  return p ? [p.x, p.y, p.z] : null;
};

/**
 * Whose the trigger's press is. `pending`: down for one poll, unclaimed so
 * far. `null`: the trigger is up.
 */
type Press = "pending" | "ours" | "ui" | null;

export class XrPointer implements EditorPointer {
  readonly kind = "xr" as const;
  private press: Press = null;

  /**
   * @param claimedByUi whether the UI holds this hand's trigger now (a press
   *   on a panel, or an open ring). Omitted, nothing ever claims it.
   */
  constructor(
    readonly id: Exclude<PointerId, "primary">,
    private readonly controller: XrControllerLike,
    private readonly claimedByUi: () => boolean = () => false
  ) {}

  private component(id: string): number {
    const c = this.controller.motionController?.getComponent?.(id);
    if (!c) return 0;
    return c.pressed ? 1 : (c.value ?? 0);
  }

  get active(): boolean {
    return this.press === "ours";
  }

  /** The hub calls this after every poll: the press advances a step. */
  endPoll(): void {
    if (this.component(TRIGGER) < PRESS_THRESHOLD) {
      this.press = null;
      return;
    }
    if (this.press === "ours" || this.press === "ui") return;
    if (this.claimedByUi()) this.press = "ui";
    else this.press = this.press === "pending" ? "ours" : "pending";
  }

  get secondary(): boolean {
    return this.component(SQUEEZE) >= PRESS_THRESHOLD;
  }

  ray(): EditorRay | null {
    const node = this.controller.pointer;
    const origin = positionOf(node);
    const forward = node?.forward;
    if (!origin || !forward) return null;
    return { origin, direction: [forward.x, forward.y, forward.z] };
  }

  /** Where the hand is — the near-grab test position. */
  grip(): Vec3 | null {
    return positionOf(this.controller.grip ?? this.controller.pointer);
  }
}

/**
 * Build pointers for whatever controllers a session has.
 *
 * Returns an empty array outside XR, which is the honest answer: there are no
 * hands. The editor adds these to its `PointerHub` when a session starts and
 * drops them when it ends, so tools see hands appear and disappear rather than
 * needing to ask whether XR is running.
 *
 * A controller with no hand (a gaze or screen input source) is left out.
 */
export function xrPointers(
  controllers: XrControllerLike[],
  claimedByUi: (hand: "left" | "right") => boolean = () => false
): XrPointer[] {
  return controllers
    .map((controller) => {
      const hand = controller.inputSource?.handedness;
      if (hand !== "left" && hand !== "right") return null;
      return new XrPointer(hand, controller, () => claimedByUi(hand));
    })
    .filter((p): p is XrPointer => p !== null);
}
