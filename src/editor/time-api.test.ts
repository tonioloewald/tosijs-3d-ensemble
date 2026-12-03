import { describe, expect, it } from "bun:test";
import { ensembleEditor } from "./ensemble-editor.js";
import { registerWorldPreset } from "../presets/world.js";

/*
  THE TIME API, WITHOUT A BROWSER. An editor that is never connected builds
  nothing, so the transport and the panel's state are plain state, and a
  scene is an object with a `timeScale`.
*/

interface Transport {
  playing: boolean;
  speed: number;
  position: number | null;
}
type Ed = HTMLElement & {
  time: {
    timeScale: number;
    playing: boolean;
    speed: number;
    scrub: number;
    animations: number;
  };
  setTimeScale(n: number): void;
  playAnimations(on?: boolean): void;
  setAnimationSpeed(n: number): void;
  scrubAnimations(t: number): void;
  _transport: Transport;
  _scene: { timeScale: number } | null;
  _applySceneTime(): void;
  _built: unknown;
};

/** The transport and the scene do what `editor.time` says they do. */
function expectApplied(ed: Ed) {
  const t = ed.time;
  expect(ed._transport.speed).toBe(t.speed);
  expect(ed._transport.playing).toBe(t.playing);
  // A pause with no scrub leaves the groups where they are (position null).
  if (ed._transport.position !== null)
    expect(ed._transport.position).toBe(t.scrub);
  if (ed._scene) expect(ed._scene.timeScale).toBe(t.timeScale);
}

describe("every Time setter is applied, not only reported (review M3)", () => {
  it("before mount, then at mount", () => {
    const ed = ensembleEditor() as unknown as Ed;
    ed.setAnimationSpeed(2);
    ed.playAnimations(false);
    ed.setTimeScale(0.25);
    expectApplied(ed);
    // Mount: the scene arrives with its own default.
    ed._scene = { timeScale: 1 };
    ed._applySceneTime();
    expectApplied(ed);
    expect(ed._scene.timeScale).toBe(0.25);
  });

  it("called again with the value it already has", () => {
    const ed = ensembleEditor() as unknown as Ed;
    ed._scene = { timeScale: 1 };
    // scrub 0 on a fresh editor: the box already says 0.
    ed.scrubAnimations(0);
    expect(ed._transport.playing).toBe(false);
    expect(ed._transport.position).toBe(0);
    expectApplied(ed);
    // scrub, play, the same scrub: the rig must stop again.
    ed.scrubAnimations(0.5);
    ed.playAnimations(true);
    ed.scrubAnimations(0.5);
    expectApplied(ed);
    expect(ed._transport.playing).toBe(false);
    // A host moved the scene's clock; the same sim speed puts it back.
    ed.setTimeScale(0.5);
    ed._scene.timeScale = 2;
    ed.setTimeScale(0.5);
    expectApplied(ed);
    ed.setAnimationSpeed(1);
    ed.setAnimationSpeed(1);
    ed.playAnimations(true);
    ed.playAnimations(true);
    expectApplied(ed);
  });
});

describe("a feature that drives its own clips keeps the transport off them (review M4)", () => {
  // Not unregistered after: registerWorldPreset runs once per process, and
  // other files rely on its features being there.
  it("leaves out the groups of a piece with the world preset's `animation`", () => {
    registerWorldPreset();
    const ed = ensembleEditor() as unknown as Ed;
    const walk = { name: "walk" };
    const idle = { name: "idle" };
    const pump = { name: "pump" };
    const body = (groups: unknown[]) => ({
      metadata: { animationGroups: groups },
    });
    ed._built = {
      pieces: new Map([
        [
          "walker",
          {
            element: null,
            node: body([walk, idle]),
            handles: new Map([["animation", {}]]),
          },
        ],
        ["rig", { element: null, node: body([pump]), handles: new Map() }],
      ]),
    };
    // The transport is handed the rig's pump and nothing of the walker's.
    expect(ed.time.animations).toBe(1);
  });
});

describe("one piece stopped while the rest play (the piece ring)", () => {
  type Group = {
    name: string;
    isPlaying: boolean;
    isStarted?: boolean;
    speedRatio: number;
    from: number;
    to: number;
    frame: number;
    play(): void;
    pause(): void;
    goToFrame(f: number): void;
  };
  const clip = (name: string): Group => {
    const g: Group = {
      name,
      isPlaying: false,
      isStarted: undefined,
      speedRatio: 1,
      from: 10,
      to: 50,
      frame: 0,
      play() {
        g.isPlaying = true;
        g.isStarted = true;
      },
      pause() {
        if (g.isStarted) g.isPlaying = false;
      },
      goToFrame(f: number) {
        if (g.isStarted) g.frame = f;
      },
    };
    return g;
  };
  const setUp = () => {
    const ed = ensembleEditor() as unknown as Ed & {
      animatePiece(id: string, on?: boolean): void;
      animateAllPieces(): void;
      time: Ed["time"] & { stopped: string[] };
      ensemble: unknown;
      _scene: { timeScale: number } | null;
      _syncTime(): void;
    };
    ed.ensemble = {
      name: "t",
      pieces: [
        { id: "pump", at: [0, 0, 0] },
        { id: "radar", at: [0, 0, 0] },
      ],
    };
    const pump = clip("pump");
    const radar = clip("radar");
    const body = (groups: unknown[]) => ({
      metadata: { animationGroups: groups },
    });
    ed._built = {
      pieces: new Map([
        ["pump", { element: null, node: body([pump]), handles: new Map() }],
        ["radar", { element: null, node: body([radar]), handles: new Map() }],
      ]),
    };
    // An element, as `<tosi-b3d>` is: the chrome's panels are appended to it.
    ed._scene = Object.assign(document.createElement("div"), { timeScale: 1 });
    return { ed, pump, radar };
  };

  it("holds a stopped piece at its first frame and plays the rest", () => {
    const { ed, pump, radar } = setUp();
    ed._syncTime();
    expect([pump.isPlaying, radar.isPlaying]).toEqual([true, true]);
    pump.frame = 33; // it has been playing
    ed.animatePiece("pump", false);
    expect(ed.time.stopped).toEqual(["pump"]);
    ed._syncTime();
    expect(pump.isPlaying).toBe(false);
    expect(pump.frame).toBe(pump.from);
    expect(radar.isPlaying).toBe(true);
    // Every animation is still counted: stopped is not gone.
    expect(ed.time.animations).toBe(2);
  });

  it("set going again, it does what the rest do", () => {
    const { ed, pump } = setUp();
    ed.animatePiece("pump", false);
    ed._syncTime();
    ed.animatePiece("pump", true);
    ed._syncTime();
    expect(pump.isPlaying).toBe(true);
    expect(ed.time.stopped).toEqual([]);
    // With the rest scrubbed, it joins them where they are.
    ed.animatePiece("pump", false);
    ed._syncTime();
    ed.scrubAnimations(0.5);
    ed.animatePiece("pump", true);
    ed._syncTime();
    expect(pump.isPlaying).toBe(false);
    expect(pump.frame).toBe(30);
  });

  it("a nested ensemble stopped stops its own pieces' clips", () => {
    const { ed, pump } = setUp();
    const inner = clip("inner");
    const body = (groups: unknown[]) => ({
      metadata: { animationGroups: groups },
    });
    (ed._built as { pieces: Map<string, unknown> }).pieces.set("rig/pump", {
      element: null,
      node: body([inner]),
      handles: new Map(),
    });
    ed._syncTime();
    expect(inner.isPlaying).toBe(true);
    ed.animatePiece("rig", false);
    ed._syncTime();
    expect(inner.isPlaying).toBe(false);
    // Not a piece whose id merely starts the same way.
    expect(pump.isPlaying).toBe(true);
  });

  it("a deleted piece is not counted as stopped, and an undo brings it back stopped", () => {
    const { ed } = setUp();
    ed.animatePiece("pump", false);
    expect(ed.time.stopped).toEqual(["pump"]);
    (
      ed as unknown as { ensemble: { pieces: unknown[] } }
    ).ensemble.pieces.shift();
    expect(ed.time.stopped).toEqual([]);
  });

  it("Animate all sets every stopped piece going, and a new document starts with none stopped", () => {
    const { ed } = setUp();
    ed.animatePiece("pump", false);
    ed.animatePiece("radar", false);
    expect(ed.time.stopped.sort()).toEqual(["pump", "radar"]);
    ed.animateAllPieces();
    expect(ed.time.stopped).toEqual([]);
    ed.animatePiece("pump", false);
    ed.ensemble = { name: "next", pieces: [] };
    expect(ed.time.stopped).toEqual([]);
  });
});
