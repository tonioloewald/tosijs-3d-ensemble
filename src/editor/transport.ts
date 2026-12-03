/*#
# Animation transport

The editor's play / pause / speed / scrub for the animation groups its
pieces carry (board #3355). A view setting: it never touches the document.

Library animation groups arrive **stopped** — tosijs-3d clones a model's
groups onto each instance (`instance.metadata.animationGroups`) and starts
none of them. An editor that leaves them stopped shows a frozen rig and hides
the moving parts it exists to judge (Manta's pump and radar), so the
transport starts them, and pause and scrub are how you check a pose.

**Groups the transport leaves alone.** A piece whose feature drives its own
clips (the world preset's `animation`, or any registration with
`ownsAnimations: true`) is not handed to the transport at all: the editor
shows the clip, loop and speed the game will. A single group can opt out too:
code that sets `__wreckStopped` on it (a destroyed piece's clip, by
convention; nothing in this package or tosijs-3d sets it) keeps it as it is,
so a dead rig stays dead.

**One piece can be stopped while the rest play** (the ring a press and
hold on a piece opens): its groups are handed to `sync` as `still`, and sit
paused at their first frame, the pose a game shows a library rig it never
starts in. Turned back on, a piece does what the rest are doing.

**Sim speed is the scene's, not ours.** `<tosi-b3d>`'s `timeScale` slows
Babylon's animation groups itself (`scene.animationTimeScale`, tosijs-3d
0.11.5, #128), so a group's `speedRatio` is the transport's speed alone.
Pause needs nothing: a paused scene disables animations.
*/
/*{"parent":"Editing","order":3}*/

/** The part of a Babylon `AnimationGroup` the transport drives. */
export interface TransportGroup {
  isPlaying: boolean;
  /**
   * Babylon's `AnimationGroup.isStarted`. Until a group has been played,
   * its `goToFrame` and `pause` do nothing at all, so a scrub has to start
   * it first (0.10.0 review M2). `undefined` on a group never played:
   * Babylon does not initialise it.
   */
  isStarted?: boolean;
  speedRatio: number;
  from: number;
  to: number;
  play(loop?: boolean): unknown;
  pause(): unknown;
  goToFrame(frame: number): unknown;
  __wreckStopped?: boolean;
}

export class AnimationTransport {
  /** Whether groups play. Scrubbing pauses them. */
  playing = true;
  /** Playback speed; the scene's `timeScale` applies on top, upstream. */
  speed = 1;
  /** Where a scrub left the groups, 0 to 1 through each; null when playing. */
  position: number | null = null;

  /** Play, or pause where they are. */
  setPlaying(on: boolean): void {
    this.playing = on;
    if (on) this.position = null;
  }

  /** Pause, and put every group `t` (0 to 1) of the way through its clip. */
  scrub(t: number): void {
    this.playing = false;
    this.position = Math.min(1, Math.max(0, t));
  }

  /** Where each group was last put, so a held scrub seeks it only once. */
  private _placed = new WeakMap<TransportGroup, number>();

  /**
   * Bring `groups` into line, and put the `still` ones (a piece stopped on
   * its own) at their first frame. Cheap enough for every frame: a group
   * already in the wanted state is only read, and a sought group is sought
   * once. A group that arrives while scrubbed (a rebuild, an inserted piece,
   * a loaded document) is started, paused and put at the same place.
   */
  sync(
    groups: Iterable<TransportGroup>,
    still: Iterable<TransportGroup> = []
  ): void {
    const ratio = this.speed;
    for (const g of groups) {
      if (g.__wreckStopped) continue;
      if (this.playing) {
        this._placed.delete(g);
        if (!g.isPlaying) g.play(true);
        if (g.speedRatio !== ratio) g.speedRatio = ratio;
        continue;
      }
      if (g.isPlaying) g.pause();
      if (this.position !== null) this._seek(g, this.position);
    }
    for (const g of still) {
      if (g.__wreckStopped) continue;
      if (g.isPlaying) g.pause();
      this._seek(g, 0);
    }
  }

  /** Pause `g` `at` (0 to 1) of the way through its clip, once. */
  private _seek(g: TransportGroup, at: number): void {
    if (this._placed.get(g) === at) return;
    try {
      /*
        A GROUP NEVER STARTED CANNOT BE SOUGHT. Babylon's `goToFrame` and
        `pause` return early until the group has played, so a scrub was
        recorded as done and the rig sat at rest: every group created
        after a scrub missed it (0.10.0 review M2).
      */
      /*
        ⚠️ NOT `=== false`. Babylon never initialises `_isStarted`, so a
        group that has never played reads `undefined`; only `true` means
        started. A group with no `isStarted` at all (a stand-in) is
        simply sought.
      */
      const knowsStart = "isStarted" in g;
      if (knowsStart && !g.isStarted) {
        g.play(true);
        g.pause();
      }
      g.goToFrame(g.from + (g.to - g.from) * at);
      // Only a seek that landed counts; one that did not is tried again.
      if (!knowsStart || g.isStarted) this._placed.set(g, at);
    } catch {
      // A group with nothing to seek: once is enough.
      this._placed.set(g, at);
    }
  }
}

/** Every animation group on a set of built bodies, deduplicated. */
export function groupsOf(bodies: Iterable<unknown>): TransportGroup[] {
  const out = new Set<TransportGroup>();
  for (const body of bodies) {
    const groups = (
      body as { metadata?: { animationGroups?: TransportGroup[] } } | null
    )?.metadata?.animationGroups;
    if (Array.isArray(groups)) for (const g of groups) out.add(g);
  }
  return [...out];
}
