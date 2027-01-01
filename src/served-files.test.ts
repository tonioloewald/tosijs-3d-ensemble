import { expect, it } from "bun:test";

/*
  THE SITE SERVES WHAT IS COMMITTED, so a .gitignore line can take a page off
  it with nothing failing. An unanchored `llms.txt` (meant for the build's copy
  at the repo root) also hid docs/llms.txt, and ensemble.tosijs.net/llms.txt
  was a 404 until the 0.11.0 review found it.
*/
it("docs/llms.txt is not ignored, so the published site has it", () => {
  const r = Bun.spawnSync(["git", "check-ignore", "-q", "docs/llms.txt"]);
  expect(r.exitCode, "docs/llms.txt is ignored by .gitignore").toBe(1);
});
