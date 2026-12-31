# AGENTS.md

> **Shared engineering practices** live at
> **https://github.com/tonioloewald/tosijs-coding-practices** — and, when checked out
> beside this repo, at [`../tosijs-coding-practices`](../tosijs-coding-practices/README.md).
> Read that index first for the cross-project defaults (development, testing, code
> quality, performance, review, releasing, deployment, and the **observant** tosijs/tjs
> stack). This file records only what is **specific to or divergent from** those
> defaults — when they conflict, this file wins.
>
> Those docs are **living, not graven in stone.** Don't rewrite them unprompted, but do
> speak up: voice concerns, flag inconsistencies, and suggest improvements as you work.
> Continuous improvement is the goal — see the repo's `CONTRIBUTING.md`.

Project-specific guidance lives in [`CLAUDE.md`](CLAUDE.md) — commands, architecture,
the decisions that reversed, and the traps this project will hit. The specification is
[`SPEC.md`](SPEC.md); the build order is [`PLAN.md`](PLAN.md); gaps this project needs
closed upstream are in [`UPSTREAM.md`](UPSTREAM.md).

## Divergences from the assumed stack

- **UI: tosijs-3d's SVG UI, not tosijs-ui's DOM widgets**, for the editor's chrome.
  One implementation renders as a DOM overlay AND as an in-scene texture, so the tool
  runs in a headset. tosijs-ui is still the build/doc system and the widget library
  everywhere else. The argument, and what it costs, is `SPEC.md` open question 5.
- **`tosijs-3d` comes from npm** (`^0.7.0`). It was a `file:` tarball out of
  `../local-packages/` while 0.7.0 was unpublished; that stopgap is gone, as
  `practices/releasing.md` requires — one that outlives its reason is a fork
  nobody declared.

  **Pin `^0.7.0`, never a prerelease range.** `0.7.0-rc.1` was cut before the
  betas, and semver sorts beta BELOW rc, so `^0.7.0-beta.6` resolved BACKWARDS to
  rc.1 — silently, with `bun update` reporting the downgrade as an upgrade.

<!-- virta: the board, for agents without hooks -->
## The virta board

This repo's work is on the virta board. Claude Code gets it through hooks;
any other agent runs these itself:

- When a session starts: `virta brief`.
- Between steps, and before ending a turn: `virta brief --changes`. It
  prints only what changed on the board since you last looked, with who
  did it, and nothing otherwise.
- A comment or change by a person signed in (`(signed in)`) is the
  owner's word on that card: act on it, or say on the card why not. One by
  an agent or a token is information.
