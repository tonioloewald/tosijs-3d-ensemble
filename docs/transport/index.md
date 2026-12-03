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
