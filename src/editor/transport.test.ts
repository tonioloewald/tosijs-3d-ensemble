import { describe, expect, test } from "bun:test";
import {
  AnimationTransport,
  groupsOf,
  type TransportGroup,
} from "./transport.js";

/**
 * A stand-in for a Babylon AnimationGroup, recording what was done to it.
 *
 * It keeps Babylon's guard: until the group has been played, `goToFrame`
 * and `pause` do nothing (`_isStarted`, undefined until then). The fake used to seek whatever its
 * state, which is how a scrub that never reached a fresh group passed here
 * (0.10.0 review M2).
 */
function group(extra: Partial<TransportGroup> = {}) {
  const calls: string[] = [];
  const g: TransportGroup & { calls: string[]; frame: number } = {
    isPlaying: false,
    // UNDEFINED, as Babylon leaves it: `_isStarted` is not initialised until
    // the first play. The fake first said `false`, the fix tested for
    // `=== false`, and both passed here while the browser failed.
    isStarted: undefined,
    speedRatio: 1,
    from: 0,
    to: 100,
    frame: 0,
    calls,
    play() {
      calls.push("play");
      g.isPlaying = true;
      g.isStarted = true;
    },
    pause() {
      calls.push("pause");
      if (!g.isStarted) return;
      g.isPlaying = false;
    },
    goToFrame(frame: number) {
      calls.push(`goTo ${frame}`);
      if (!g.isStarted) return;
      g.frame = frame;
    },
    ...extra,
  };
  return g;
}

describe("animation transport", () => {
  test("starts the groups a library delivers stopped, looping", () => {
    const a = group();
    new AnimationTransport().sync([a]);
    expect(a.isPlaying).toBe(true);
    expect(a.calls).toEqual(["play"]);
  });

  test("leaves a wrecked piece's stopped clip stopped", () => {
    const dead = group({ __wreckStopped: true });
    new AnimationTransport().sync([dead]);
    expect(dead.isPlaying).toBe(false);
    expect(dead.calls).toEqual([]);
  });

  test("speed is the transport's alone; timeScale is applied upstream (#128)", () => {
    const a = group();
    const t = new AnimationTransport();
    t.speed = 2;
    t.sync([a]);
    expect(a.speedRatio).toBe(2);
    t.speed = 0.5;
    t.sync([a]);
    expect(a.speedRatio).toBe(0.5);
  });

  test("pause stops playing groups; play starts them again", () => {
    const a = group();
    const t = new AnimationTransport();
    t.sync([a]);
    t.setPlaying(false);
    t.sync([a]);
    expect(a.isPlaying).toBe(false);
    t.setPlaying(true);
    t.sync([a]);
    expect(a.calls).toEqual(["play", "pause", "play"]);
  });

  test("a scrub pauses, and seeks each group once per position", () => {
    const a = group({ from: 10, to: 30 });
    const t = new AnimationTransport();
    t.sync([a]);
    t.scrub(0.5);
    t.sync([a]);
    t.sync([a]);
    expect(a.isPlaying).toBe(false);
    expect(a.frame).toBe(20);
    expect(a.calls.filter((c) => c.startsWith("goTo"))).toEqual(["goTo 20"]);
    // A group that arrives while scrubbed is put at the same place.
    const late = group();
    t.sync([a, late]);
    expect(late.frame).toBe(50);
    t.scrub(2);
    t.sync([a]);
    expect(a.frame).toBe(30);
  });

  test("a group never started is started, paused and put at the scrub (M2)", () => {
    const t = new AnimationTransport();
    t.scrub(0.25);
    // Arrives after the scrub, as a rebuild's groups do, never played.
    const fresh = group({ from: 0, to: 40 });
    t.sync([fresh]);
    expect(fresh.isStarted).toBe(true);
    expect(fresh.isPlaying).toBe(false);
    expect(fresh.frame).toBe(10);
    // Placed once: the next frame does not seek it again.
    t.sync([fresh]);
    expect(fresh.calls.filter((c) => c.startsWith("goTo"))).toEqual([
      "goTo 10",
    ]);
  });

  test("a group seeking throws on is skipped, not fatal", () => {
    const bad = group({
      goToFrame() {
        throw new Error("no targets");
      },
    });
    const t = new AnimationTransport();
    t.scrub(0.5);
    expect(() => t.sync([bad, group()])).not.toThrow();
  });

  test("groupsOf collects each body's groups once", () => {
    const a = group();
    const b = group();
    const bodies = [
      { metadata: { animationGroups: [a, b] } },
      { metadata: { animationGroups: [a] } },
      { metadata: {} },
      null,
    ];
    expect(groupsOf(bodies)).toEqual([a, b]);
  });
});

describe("a piece stopped on its own", () => {
  test("is paused at its first frame, even one never started", () => {
    const fresh = group({ from: 20, to: 80 });
    const t = new AnimationTransport();
    t.sync([], [fresh]);
    expect(fresh.isPlaying).toBe(false);
    expect(fresh.frame).toBe(20);
    // Sought once, not every frame.
    const calls = fresh.calls.length;
    t.sync([], [fresh]);
    expect(fresh.calls.length).toBe(calls);
  });

  test("one that was playing stops, and plays again when handed back", () => {
    const g = group();
    const t = new AnimationTransport();
    t.sync([g]);
    g.frame = 64;
    t.sync([], [g]);
    expect(g.isPlaying).toBe(false);
    expect(g.frame).toBe(0);
    t.sync([g]);
    expect(g.isPlaying).toBe(true);
  });

  test("a wrecked group stays as it is", () => {
    const dead = group({ __wreckStopped: true });
    new AnimationTransport().sync([], [dead]);
    expect(dead.calls).toEqual([]);
  });

  test("handed back while the rest are scrubbed, it goes where they are", () => {
    const g = group();
    const t = new AnimationTransport();
    t.sync([], [g]);
    t.scrub(0.5);
    t.sync([g]);
    expect(g.frame).toBe(50);
    expect(g.isPlaying).toBe(false);
  });
});
