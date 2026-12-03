import { describe, expect, it } from "bun:test";
import { ensembleEditor } from "./ensemble-editor.js";
import type { XrControllerLike } from "./input/xr-pointer.js";
import { registerEditorTools } from "./tools/built-in.js";
import { registerSceneFeatures } from "../runtime/features-scene.js";

/*
  HANDS JOIN THE HUB WITH A SESSION AND LEAVE WITH IT (board #4411).

  Through 0.10.0 nothing added a controller to the editor's pointer hub, so a
  headset's trigger did nothing to a piece while the docs said the XR pointer
  was wired. The emulated-headset check is `tests/xr-headset.pw.ts`; this is
  the wiring without a browser: `<tosi-b3d>`'s `xrenter` / `xrexit` and
  Babylon's controller observables, faked with their real shapes.
*/

interface Hub {
  pointers: Array<{ kind: string; id: string }>;
  current: unknown;
  add(p: unknown): () => void;
  update(): void;
  setHandlers(h: Record<string, (g: unknown) => void>): void;
}
type Ed = HTMLElement & {
  ensemble: { name: string; pieces: Array<Record<string, unknown>> };
  selection: { id: string } | null;
  _standDownForUi(): void;
  _attachRings(): void;
  _detachRings: (() => void) | null;
  _pickIndex(): Map<unknown, string>;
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
      expect(ed._hub.pointers.filter((p) => p.kind === "flat").length).toBe(1);
    } finally {
      ed._stopFrames?.();
      ed._unobserve?.();
      ed._unobserveTime?.();
      ed._detachShortcuts?.();
      ed._detachXr?.();
    }
  });
});

/*
  WHOSE A PRESS IS, HALF-WAY THROUGH (tosijs-3d 0.13.4, board #4411).

  A press and hold on a piece opens its ring after the hold, when the press
  is already the editor's gesture. Each frame the editor asks the scene, and
  cancels the gesture once the UI has the press: flat by `ringTookPress`, in
  a headset by `uiHolds(hand)`.
*/
describe("a gesture the UI took is cancelled, not ended", () => {
  const held = (kind: "flat" | "xr", id: string) => ({
    kind,
    id,
    active: true,
    secondary: false,
    ray: () => ({ origin: [0, 0, 0], direction: [0, 0, 1] }),
    grip: () => null,
  });
  const setUp = (kind: "flat" | "xr", id: string) => {
    const ed = ensembleEditor() as unknown as Ed;
    const b3d = document.createElement("div") as HTMLDivElement & {
      ringTookPress: boolean;
      uiHolds(hand: string): boolean;
    };
    const holds = new Set<string>();
    b3d.ringTookPress = false;
    b3d.uiHolds = (hand) => holds.has(hand);
    ed._scene = b3d;
    const seen: string[] = [];
    ed._hub.setHandlers({
      onStart: () => seen.push("start"),
      onEnd: () => seen.push("end"),
      onCancel: () => seen.push("cancel"),
    });
    ed._hub.add(held(kind, id));
    ed._hub.update();
    return { ed, b3d, holds, seen };
  };

  it("flat: once a ring took the press", () => {
    const { ed, b3d, seen } = setUp("flat", "primary");
    ed._standDownForUi();
    expect(seen).toEqual(["start"]);
    b3d.ringTookPress = true;
    ed._standDownForUi();
    expect(seen).toEqual(["start", "cancel"]);
    expect(ed._hub.current).toBeNull();
  });

  it("headset: once that hand's trigger is the UI's, and only that hand's", () => {
    const { ed, b3d, holds, seen } = setUp("xr", "right");
    // The flat report is not the headset's answer.
    b3d.ringTookPress = true;
    holds.add("left");
    ed._standDownForUi();
    expect(seen).toEqual(["start"]);
    holds.add("right");
    ed._standDownForUi();
    expect(seen).toEqual(["start", "cancel"]);
  });

  it("a headset hand is claimed through uiHolds, not tosijs-3d's private Set", () => {
    const ed = ensembleEditor() as unknown as Ed;
    const { el } = fakeB3d([hand("right")]);
    const asked: string[] = [];
    (el as unknown as { uiHolds(h: string): boolean }).uiHolds = (h) => {
      asked.push(h);
      return true;
    };
    el.xrActive = true;
    ed._scene = el;
    ed._attachXr();
    const pointer = ed._hub.pointers.find(
      (p) => p.kind === "xr"
    ) as unknown as {
      claimedByUi(): boolean;
    };
    expect(pointer.claimedByUi()).toBe(true);
    expect(asked).toEqual(["right"]);
  });
});

/*
  A PRESS AND HOLD ON A PIECE OPENS ITS RING (tosijs-3d's `meshMenu`): the
  piece's own actions, the ones its row in the piece list has.
*/
describe("the piece ring", () => {
  type Action = {
    title?: string;
    menu?: () => Array<Record<string, unknown>>;
  };
  const setUp = () => {
    // On connect in a page; this editor is never connected.
    registerEditorTools();
    registerSceneFeatures();
    const ed = ensembleEditor() as unknown as Ed;
    ed.ensemble = {
      name: "t",
      pieces: [
        { id: "rock", mesh: "Rock", at: [0, 0, 0] },
        { id: "sky", at: [0, 0, 0], features: { skybox: {} } },
      ],
    };
    const meshes = { rock: { parent: null }, sky: { parent: null } };
    const child = { parent: meshes.rock };
    ed._pickIndex = () =>
      new Map<unknown, string>([
        [meshes.rock, "rock"],
        [meshes.sky, "sky"],
      ]);
    const rings: Array<{ test: (m: unknown) => boolean; action: Action }> = [];
    let undone = 0;
    const b3d = document.createElement("div") as HTMLDivElement & {
      meshMenu(t: (m: unknown) => boolean, a: Action): () => void;
    };
    b3d.meshMenu = (test, action) => {
      rings.push({ test, action });
      return () => undone++;
    };
    ed._scene = b3d;
    return { ed, rings, meshes, child, undone: () => undone };
  };

  it("is one ring for every piece and one for the scene, replaced (not stacked) on re-attach", () => {
    const { ed, rings, undone } = setUp();
    ed._attachRings();
    ed._attachRings();
    expect(rings.length).toBe(4);
    expect(undone()).toBe(2);
    ed._detachRings?.();
    expect(undone()).toBe(4);
  });

  it("opens on a piece's mesh or its children, not on scenery", () => {
    const { ed, rings, meshes, child } = setUp();
    ed._attachRings();
    const { test } = rings[0]!;
    expect(test(meshes.rock)).toBe(true);
    expect(test(child)).toBe(true);
    expect(test({ parent: null })).toBe(false);
  });

  it("acts on the piece held: selects it, offers its row's actions, Delete set apart", () => {
    const { ed, rings, child } = setUp();
    ed._attachRings();
    const { test, action } = rings[0]!;
    test(child);
    const items = action.menu!();
    expect(ed.selection?.id).toBe("rock");
    expect(items.map((i) => i.label)).toEqual([
      "Disable",
      "Duplicate",
      "Delete",
    ]);
    const del = items.find((i) => i.label === "Delete")!;
    expect([del.apart, del.gated, del.disabled]).toEqual([
      true,
      true,
      undefined,
    ]);
    // Picking a slice runs the piece's own action.
    (items.find((i) => i.label === "Duplicate")!.handleSelect as () => void)();
    expect(ed.ensemble.pieces.map((p) => p.id)).toEqual([
      "rock",
      "sky",
      "rock-2",
    ]);
  });

  it("offers nothing for a press a tool grabbed something with (a handle under it)", () => {
    const { ed, rings, child } = setUp();
    ed._attachRings();
    const { test, action } = rings[0]!;
    ed._hub.add({
      kind: "flat",
      id: "primary",
      active: true,
      secondary: false,
      ray: () => ({ origin: [0, 0, 0], direction: [0, 0, 1] }),
      grip: () => null,
    });
    ed._hub.update();
    (ed as unknown as { select(id: string | null): void }).select(null);
    // The select tool grabbed a rotate ring: it holds the camera.
    (ed as unknown as { captureCamera(c: boolean): void }).captureCamera(true);
    test(child);
    expect(action.menu!()).toEqual([]);
    expect(ed.selection).toBeNull();
    // Let go of the handle, and the next hold is a ring again.
    (ed as unknown as { captureCamera(c: boolean): void }).captureCamera(false);
    expect(action.menu!().length).toBe(3);
  });

  it("greys what a one-per-scene piece cannot do", () => {
    const { ed, rings, meshes } = setUp();
    ed._attachRings();
    const { test, action } = rings[0]!;
    test(meshes.sky);
    const items = action.menu!();
    const disabled = Object.fromEntries(
      items.map((i) => [i.label, i.disabled === true])
    );
    expect(disabled).toEqual({ Disable: false, Duplicate: true, Delete: true });
  });

  it("a scene without meshMenu (before tosijs-3d 0.13.4) is left alone", () => {
    const ed = ensembleEditor() as unknown as Ed;
    ed._scene = document.createElement("div");
    ed._attachRings();
    expect(ed._detachRings).toBeNull();
  });
});

/*
  A PRESS AND HOLD ON THE SCENE (anything that is nobody's piece: the
  ground, the sky, the water) opens the Time panel as a ring, and a piece
  with clips the editor plays offers to stop them on its own.
*/
describe("the scene ring", () => {
  type Item = Record<string, unknown> & {
    label: string;
    handleSelect?: () => void;
    items?: () => Item[];
  };
  type Action = { title?: string; menu?: () => Item[] };
  type TimeEd = Ed & {
    time: {
      playing: boolean;
      speed: number;
      timeScale: number;
      stopped: string[];
    };
    setTool(name: string): void;
    captureCamera(c: boolean): void;
    animatePiece(id: string, on?: boolean): void;
    _animatedPieces(): Map<string, unknown[]>;
    _handles: { gripOf(m: unknown): unknown } | null;
  };
  const setUp = (clips = false) => {
    registerEditorTools();
    registerSceneFeatures();
    const ed = ensembleEditor() as unknown as TimeEd;
    ed.ensemble = {
      name: "t",
      pieces: [{ id: "rock", mesh: "Rock", at: [0, 0, 0] }],
    };
    const rock = { parent: null };
    const grip = { parent: null };
    ed._pickIndex = () => new Map<unknown, string>([[rock, "rock"]]);
    ed._handles = { gripOf: (m: unknown) => (m === grip ? {} : null) };
    // Clips on the rock, as a library instance carries them.
    if (clips) ed._animatedPieces = () => new Map([["rock", [{}]]]);
    const rings: Array<{ test: (m: unknown) => boolean; action: Action }> = [];
    const ui = { left: false, right: false };
    const b3d = Object.assign(document.createElement("div"), {
      timeScale: 1,
      meshMenu(test: (m: unknown) => boolean, action: Action) {
        rings.push({ test, action });
        return () => {};
      },
      uiHolds: (hand: "left" | "right") => ui[hand],
    });
    ed._scene = b3d;
    ed._attachRings();
    const [piece, scene] = rings;
    return { ed, piece: piece!, scene: scene!, rock, grip, ui };
  };
  const labels = (items: Item[]) => items.map((i) => i.label);

  it("opens on scenery, not on a piece or a handle", () => {
    const { scene, rock, grip } = setUp();
    expect(scene.action.title).toBe("Scene");
    expect(scene.test({ parent: null })).toBe(true);
    expect(scene.test(rock)).toBe(false);
    expect(scene.test({ parent: rock })).toBe(false);
    expect(scene.test(grip)).toBe(false);
  });

  it("is the Time panel: with nothing to animate, only the sim speed acts", () => {
    const { ed, scene } = setUp();
    const items = scene.action.menu!();
    expect(labels(items)).toEqual([
      "Pause animations",
      "Speed",
      "Pause at",
      "Sim speed",
    ]);
    expect(items.map((i) => i.disabled === true)).toEqual([
      true,
      true,
      true,
      false,
    ]);
    const sim = items[3]!.items!();
    expect(labels(sim)).toEqual(["Stop", "¼×", "½×", "1×", "2×", "4×"]);
    // The value in force is marked.
    expect(sim.find((i) => i.checked)?.label).toBe("1×");
    sim.find((i) => i.label === "¼×")!.handleSelect!();
    expect(ed.time.timeScale).toBe(0.25);
    expect(
      scene.action.menu!()[3]!.items!().find((i) => i.checked)?.label
    ).toBe("¼×");
  });

  it("pauses, speeds and poses the animations", () => {
    const { ed, scene } = setUp(true);
    let items = scene.action.menu!();
    expect(items.every((i) => i.disabled !== true)).toBe(true);
    items[0]!.handleSelect!();
    expect(ed.time.playing).toBe(false);
    items = scene.action.menu!();
    // Each slice says what picking it does.
    expect(items[0]!.label).toBe("Animate");
    items[1]!.items!().find((i) => i.label === "2×")!.handleSelect!();
    expect(ed.time.speed).toBe(2);
    const at = scene.action.menu!()[2]!.items!();
    expect(labels(at)).toEqual(["Start", "¼", "½", "¾", "End"]);
    at.find((i) => i.label === "½")!.handleSelect!();
    expect(
      scene.action.menu!()[2]!.items!().find((i) => i.checked)?.label
    ).toBe("½");
    scene.action.menu!()[0]!.handleSelect!();
    expect(ed.time.playing).toBe(true);
  });

  it("offers nothing outside the select tool, with a handle grabbed, or to a trigger the UI has", () => {
    const { ed, scene, ui } = setUp();
    ed.setTool("pan");
    expect(scene.action.menu!()).toEqual([]);
    ed.setTool("select");
    expect(scene.action.menu!().length).toBe(4);
    ed._hub.add({
      kind: "flat",
      id: "primary",
      active: true,
      secondary: false,
      ray: () => ({ origin: [0, 0, 0], direction: [0, 0, 1] }),
      grip: () => null,
    });
    ed._hub.update();
    ed.captureCamera(true);
    expect(scene.action.menu!()).toEqual([]);
    ed.captureCamera(false);
    ui.right = true;
    expect(scene.action.menu!()).toEqual([]);
    ui.right = false;
    expect(scene.action.menu!().length).toBe(4);
  });

  it("a piece with clips can be stopped from its ring, and the scene ring sets it going", () => {
    const { ed, piece, scene, rock } = setUp(true);
    piece.test(rock);
    const items = piece.action.menu!();
    expect(labels(items)).toEqual([
      "Disable",
      "Duplicate",
      "Stop animating",
      "Delete",
    ]);
    items[2]!.handleSelect!();
    expect(ed.time.stopped).toEqual(["rock"]);
    piece.test(rock);
    expect(labels(piece.action.menu!())).toContain("Animate");
    const all = scene.action.menu!().at(-1)!;
    expect(all.label).toBe("Animate all (1 stopped)");
    all.handleSelect!();
    expect(ed.time.stopped).toEqual([]);
    expect(scene.action.menu!().length).toBe(4);
  });
});
