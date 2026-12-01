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
headset (tosijs-3d's `bin/xr-emulate.ts`, Meta's `iwer`); **not in a real
one**.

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
an open ring, and if it is it withholds that trigger from the game
(`padMenuOwns`, from `tosijs-3d/hardware-gamepad`). Without the check a press
on a button would also select whatever was behind the panel.

**The UI is given a frame to claim the press.** A press becomes the editor's
only after it has been down for one poll with nothing claiming it. Which of
the two runs first in a frame depends on the order their callbacks were
registered in. In a headset, `<tosi-b3d>`'s check runs first. In the
emulator, the editor's runs first. The one-frame wait makes the answer the
same either way. Once a press is the editor's, it stays the editor's until the
trigger is let go, so a drag is never handed to a panel halfway through.
