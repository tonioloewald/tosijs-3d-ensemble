import { describe, expect, it } from "bun:test";
import { PointerHub } from "./pointer.js";
import { XrPointer, xrPointers } from "./xr-pointer.js";
import type { XrControllerLike } from "./xr-pointer.js";

/*
  WHOSE A TRIGGER PRESS IS (board #4411).

  A headset's trigger pulled on a panel or an open ring is the UI's:
  tosijs-3d withholds it from the game, and the editor must not also select
  whatever is behind the panel. `<tosi-b3d>` decides per hand and per press;
  the pointer reads that through `claimedByUi`.

  The fake keeps Babylon's shape: a controller's `motionController` arrives
  AFTER the controller does (it loads its profile asynchronously), and a
  component has `value` and `pressed`.
*/

function controller(hand: "left" | "right" | "none" = "right") {
  const trigger = { value: 0, pressed: false };
  const c: XrControllerLike & { pull(v: number): void; loadProfile(): void } = {
    inputSource: { handedness: hand },
    pointer: {
      absolutePosition: { x: 0, y: 1, z: 0 },
      forward: { x: 0, y: 0, z: 1 },
    },
    motionController: undefined,
    pull(v: number) {
      trigger.value = v;
      trigger.pressed = v >= 1;
    },
    loadProfile() {
      c.motionController = {
        getComponent: (id: string) =>
          id === "xr-standard-trigger" ? trigger : undefined,
      };
    },
  };
  c.loadProfile();
  return c;
}

/** One frame: the hub reads the pointers, then each takes its step. */
function poll(p: XrPointer, frames = 1) {
  for (let i = 0; i < frames; i++) p.endPoll();
}

describe("a trigger press becomes the editor's only if the UI does not take it", () => {
  it("unclaimed, it is the editor's from the second poll until let go", () => {
    const c = controller();
    const p = new XrPointer("right", c);
    c.pull(1);
    expect(p.active).toBe(false);
    poll(p);
    // One poll down: the UI has had its frame to claim it.
    expect(p.active).toBe(false);
    poll(p);
    expect(p.active).toBe(true);
    poll(p, 5);
    expect(p.active).toBe(true);
    c.pull(0);
    poll(p);
    expect(p.active).toBe(false);
  });

  it("claimed when it starts, it stays the UI's after the claim lifts", () => {
    const c = controller();
    let claimed = true;
    const p = new XrPointer("right", c, () => claimed);
    c.pull(1);
    poll(p, 3);
    expect(p.active).toBe(false);
    // The ring closed under a held trigger: this press is still not ours.
    claimed = false;
    poll(p, 3);
    expect(p.active).toBe(false);
    // A new press is.
    c.pull(0);
    poll(p);
    c.pull(1);
    poll(p, 2);
    expect(p.active).toBe(true);
  });

  it("claimed one poll late (the emulator's order) is still the UI's", () => {
    const c = controller();
    let claimed = false;
    const p = new XrPointer("right", c, () => claimed);
    c.pull(1);
    poll(p);
    claimed = true;
    poll(p, 3);
    expect(p.active).toBe(false);
  });

  it("once it is the editor's, a claim mid-drag does not take it away", () => {
    const c = controller();
    let claimed = false;
    const p = new XrPointer("right", c, () => claimed);
    c.pull(1);
    poll(p, 2);
    expect(p.active).toBe(true);
    claimed = true;
    poll(p, 3);
    expect(p.active).toBe(true);
  });

  it("a trigger resting below the threshold is not a press", () => {
    const c = controller();
    const p = new XrPointer("right", c);
    c.pull(0.3);
    poll(p, 4);
    expect(p.active).toBe(false);
  });

  it("before its profile loads, a controller reads as no press, without throwing", () => {
    const c = controller();
    c.motionController = undefined;
    const p = new XrPointer("right", c);
    poll(p, 3);
    expect(p.active).toBe(false);
    c.loadProfile();
    c.pull(1);
    poll(p, 2);
    expect(p.active).toBe(true);
  });
});

describe("through the hub", () => {
  it("a press the UI took starts no gesture; the next press does", () => {
    const c = controller();
    let claimed = true;
    const [p] = xrPointers([c], () => claimed);
    const hub = new PointerHub();
    hub.add(p!);
    let starts = 0;
    let ends = 0;
    hub.setHandlers({ onStart: () => starts++, onEnd: () => ends++ });
    c.pull(1);
    for (let i = 0; i < 5; i++) hub.update();
    c.pull(0);
    hub.update();
    expect([starts, ends]).toEqual([0, 0]);

    claimed = false;
    c.pull(1);
    for (let i = 0; i < 5; i++) hub.update();
    c.pull(0);
    for (let i = 0; i < 2; i++) hub.update();
    expect([starts, ends]).toEqual([1, 1]);
  });
});

describe("xrPointers", () => {
  it("asks about the controller's own hand, and leaves out a handless one", () => {
    const asked: string[] = [];
    const pointers = xrPointers(
      [controller("left"), controller("none"), controller("right")],
      (hand) => {
        asked.push(hand);
        return false;
      }
    );
    expect(pointers.map((p) => p.id)).toEqual(["left", "right"]);
    for (const p of pointers) {
      // Each pointer's press starts, so each asks once.
      (
        p as unknown as { controller: { pull(v: number): void } }
      ).controller.pull(1);
      p.endPoll();
    }
    expect(asked).toEqual(["left", "right"]);
  });
});
