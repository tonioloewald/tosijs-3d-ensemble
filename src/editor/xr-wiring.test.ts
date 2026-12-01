import { describe, expect, it } from "bun:test";
import { ensembleEditor } from "./ensemble-editor.js";
import type { XrControllerLike } from "./input/xr-pointer.js";

/*
  HANDS JOIN THE HUB WITH A SESSION AND LEAVE WITH IT (board #4411).

  Through 0.10.0 nothing added a controller to the editor's pointer hub, so a
  headset's trigger did nothing to a piece while the docs said the XR pointer
  was wired. The emulated-headset check is in the XR pointer's page; this is
  the wiring without a browser: `<tosi-b3d>`'s `xrenter` / `xrexit` and
  Babylon's controller observables, faked with their real shapes.
*/

interface Hub {
  pointers: Array<{ kind: string; id: string }>;
  current: unknown;
}
type Ed = HTMLElement & {
  _scene: unknown;
  _hub: Hub;
  _attachXr(): void;
  _detachXr: (() => void) | null;
  _attachPointers(): void;
  _stopFrames: (() => void) | null;
  _unobserve: (() => void) | null;
  _unobserveTime: (() => void) | null;
  _detachShortcuts: (() => void) | null;
};

class Observable<T> {
  private observers = new Set<(v: T) => void>();
  add(cb: (v: T) => void) {
    this.observers.add(cb);
    return cb;
  }
  remove(o: unknown) {
    this.observers.delete(o as (v: T) => void);
  }
  notify(v: T) {
    for (const cb of this.observers) cb(v);
  }
  get size() {
    return this.observers.size;
  }
}

const hand = (h: string): XrControllerLike => ({
  inputSource: { handedness: h },
});

function fakeB3d(controllers: XrControllerLike[] = []) {
  const el = document.createElement("div") as HTMLDivElement & {
    xrActive: boolean;
    xrHelper: unknown;
  };
  const input = {
    controllers,
    onControllerAddedObservable: new Observable<XrControllerLike>(),
    onControllerRemovedObservable: new Observable<XrControllerLike>(),
  };
  el.xrActive = false;
  el.xrHelper = { input };
  return { el, input };
}

const hands = (ed: Ed) =>
  ed._hub.pointers
    .filter((p) => p.kind === "xr")
    .map((p) => p.id)
    .sort();

describe("the editor's hub follows a headset session", () => {
  it("adds a pointer per hand on xrenter and drops them on xrexit", () => {
    const ed = ensembleEditor() as unknown as Ed;
    const { el, input } = fakeB3d([hand("left"), hand("right"), hand("none")]);
    ed._scene = el;
    ed._attachXr();
    expect(hands(ed)).toEqual([]);

    el.xrActive = true;
    el.dispatchEvent(new CustomEvent("xrenter"));
    expect(hands(ed)).toEqual(["left", "right"]);

    el.dispatchEvent(new CustomEvent("xrexit"));
    expect(hands(ed)).toEqual([]);
    // Nothing left listening for controllers once the session is over.
    expect(input.onControllerAddedObservable.size).toBe(0);
    expect(input.onControllerRemovedObservable.size).toBe(0);
  });

  it("a controller that connects or leaves mid-session joins or leaves", () => {
    const ed = ensembleEditor() as unknown as Ed;
    const { el, input } = fakeB3d([hand("right")]);
    ed._scene = el;
    ed._attachXr();
    el.dispatchEvent(new CustomEvent("xrenter"));
    const left = hand("left");
    input.onControllerAddedObservable.notify(left);
    expect(hands(ed)).toEqual(["left", "right"]);
    input.onControllerRemovedObservable.notify(left);
    expect(hands(ed)).toEqual(["right"]);
  });

  it("a session already running when the editor attaches is joined", () => {
    const ed = ensembleEditor() as unknown as Ed;
    const { el } = fakeB3d([hand("right")]);
    el.xrActive = true;
    ed._scene = el;
    ed._attachXr();
    expect(hands(ed)).toEqual(["right"]);
  });

  it("attaching again, or detaching, leaves no hands and no listeners behind", () => {
    const ed = ensembleEditor() as unknown as Ed;
    const { el, input } = fakeB3d([hand("right")]);
    ed._scene = el;
    ed._attachXr();
    ed._attachXr();
    el.dispatchEvent(new CustomEvent("xrenter"));
    expect(hands(ed)).toEqual(["right"]);
    ed._detachXr?.();
    expect(hands(ed)).toEqual([]);
    expect(input.onControllerAddedObservable.size).toBe(0);
    // A session after detaching reaches nothing.
    el.dispatchEvent(new CustomEvent("xrenter"));
    expect(hands(ed)).toEqual([]);
  });
});

describe("one flat pointer however often pointers attach", () => {
  it("a second attach replaces the first in the hub", () => {
    const ed = ensembleEditor() as unknown as Ed;
    const canvas = document.createElement("canvas");
    const { el } = fakeB3d();
    (el as unknown as { scene: unknown }).scene = {
      getEngine: () => ({ getRenderingCanvas: () => canvas }),
      createPickingRay: () => ({
        origin: { x: 0, y: 0, z: 0 },
        direction: { x: 0, y: 0, z: 1 },
      }),
    };
    ed._scene = el;
    try {
      ed._attachPointers();
      ed._attachPointers();
      expect(
        ed._hub.pointers.filter((p) => p.kind === "flat").length
      ).toBe(1);
    } finally {
      ed._stopFrames?.();
      ed._unobserve?.();
      ed._unobserveTime?.();
      ed._detachShortcuts?.();
      ed._detachXr?.();
    }
  });
});
