import { test, expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import { collectPageErrors, realErrors } from "./page-errors.js";

/*
  A PRESS AND HOLD ON A PIECE OPENS ITS RING, AND THE RELEASE IS THE RING'S
  (board #4411, tosijs-3d 0.13.4's `meshMenu` and `ringTookPress`).

  The select tool selects on RELEASE, and the ring opens after the hold, when
  the press is already the editor's gesture. So the editor cancels the
  gesture once `<tosi-b3d>` says the ring took the press. Measured here as
  outcomes, not flags: the slice's action ran, the camera stayed still, and
  the release selected nothing behind the ring.

  The second test is the first scene check that a handle drag COMMITS. Every
  drag test before it asserted the live body, which moved; the document did
  not, whenever the pointer paused before letting go (the drag measured from
  the body it was moving).

  Neither waits for the doc corpus any more. The doc browser runs each
  page's tests in hidden iframes on load, and through tosijs-3d 0.13.4 a
  `<tosi-b3d>` there, paused because its document is hidden, took the
  focus: the editor's canvas blurred, Babylon read the blur as a release,
  and the ring lost the press it was held by, on every run. Both tests
  waited for `window.__docTestResults` until 0.14.0 fixed it (#4611),
  measured 2026-12-08: holds made while the corpus ran kept their ring in
  every run, and the canvas never blurred.
*/
type Piece = { id: string; at: number[] };
type Ed = Element & {
  load: (u: string) => Promise<void>;
  select: (id: string | null) => void;
  setTool: (name: string) => void;
  selection: { id: string } | null;
  ensemble: { pieces: Piece[] };
  _hub: { current: unknown };
  _built: { pieces: Map<string, { element: { mesh: unknown } }> };
  _handles: { gripOf(m: unknown): { kind: string; axis?: string } | null };
  shadowRoot: ShadowRoot;
};

const TARGET = "watch-tower";

async function openOutpost(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1400, height: 1000 });
  await page.goto("/editor/", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(
    () =>
      !!(
        document.querySelector("tosi-ensemble-editor") as Element | null
      )?.shadowRoot?.querySelector("tosi-b3d"),
    { timeout: 60_000 }
  );
  await page.evaluate(async () => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed;
    await ed.load("/ensembles/outpost.json");
    await new Promise((r) => setTimeout(r, 1500));
    ed.select(null);
    ed.setTool("select");
  });
}

/**
 * A screen point where the scene's own pick lands on `accept`, nearest the
 * middle of the canvas (the panels are at its edges).
 */
function pointOn(
  page: Page,
  what: { piece?: string; grip?: { kind: string; axis: string } }
) {
  return page.evaluate((what) => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed;
    const b3d = ed.shadowRoot.querySelector("tosi-b3d") as unknown as {
      scene: {
        pick(
          x: number,
          y: number,
          p: (m: unknown) => boolean
        ): { hit: boolean };
        getEngine(): { getRenderingCanvas(): HTMLCanvasElement };
      };
    };
    const root = what.piece
      ? ed._built.pieces.get(what.piece)?.element.mesh
      : null;
    const accept = (m: unknown) => {
      if (what.grip) {
        const g = ed._handles.gripOf(m);
        return g?.kind === what.grip.kind && g?.axis === what.grip.axis;
      }
      for (let n = m as { parent?: unknown } | null; n; n = n.parent as never)
        if (n === root) return true;
      return false;
    };
    const canvas = b3d.scene.getEngine().getRenderingCanvas();
    const rect = canvas.getBoundingClientRect();
    const sx = canvas.width / rect.width;
    const sy = canvas.height / rect.height;
    let best: { x: number; y: number; d: number } | null = null;
    for (let y = 0; y < rect.height; y += 6)
      for (let x = 0; x < rect.width; x += 6) {
        if (!b3d.scene.pick(x * sx, y * sy, accept).hit) continue;
        const d = Math.hypot(x - rect.width / 2, y - rect.height / 2);
        if (!best || d < best.d)
          best = { x: rect.left + x, y: rect.top + y, d };
      }
    return best;
  }, what);
}

const read = (page: Page) =>
  page.evaluate(() => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed;
    const b3d = ed.shadowRoot.querySelector("tosi-b3d") as unknown as {
      radialOpen: boolean;
      ringTookPress: boolean;
      scene: { activeCamera: { alpha: number; beta: number; radius: number } };
    };
    const cam = b3d.scene.activeCamera;
    return {
      open: b3d.radialOpen,
      took: b3d.ringTookPress,
      gesture: ed._hub.current != null,
      selection: ed.selection?.id ?? null,
      ids: ed.ensemble.pieces.map((p) => p.id),
      camera: [cam.alpha, cam.beta, cam.radius],
    };
  });

test("a hold on a piece opens its ring; the slice acts and the release selects nothing", async ({
  page,
}) => {
  test.setTimeout(180_000);
  const errors = collectPageErrors(page);
  await openOutpost(page);
  const at = await pointOn(page, { piece: TARGET });
  expect(at, `no ${TARGET} on screen`).not.toBeNull();

  // THE CONTROL: a quick press still selects (the ring has no tap).
  await page.mouse.click(at!.x, at!.y);
  await page.waitForTimeout(400);
  expect((await read(page)).selection).toBe(TARGET);
  await page.evaluate(() =>
    (document.querySelector("tosi-ensemble-editor") as Ed).select(null)
  );
  await page.waitForTimeout(300);

  const before = await read(page);
  await page.mouse.move(at!.x, at!.y);
  await page.mouse.down();
  await page.waitForTimeout(700);
  const held = await read(page);
  expect(held.open, "the hold opened no ring").toBe(true);
  expect(held.took).toBe(true);
  expect(held.gesture, "the editor still owns the press").toBe(false);
  // The piece held is the one the ring acts on, and it shows.
  expect(held.selection).toBe(TARGET);

  // Duplicate is straight up (Disable left, Stop animating right, greyed
  // on a tower with no clips, and Delete set apart below).
  for (let i = 1; i <= 12; i++) {
    await page.mouse.move(at!.x, at!.y - i * 11);
    await page.waitForTimeout(30);
  }
  await page.waitForTimeout(200);
  await page.mouse.up();
  await page.waitForTimeout(900);
  const after = await read(page);
  expect(after.open).toBe(false);
  expect(after.ids).toEqual([...before.ids, `${TARGET}-2`]);
  // Duplicate selects its copy; the release behind the ring selected nothing.
  expect(after.selection).toBe(`${TARGET}-2`);
  // The drag to the slice was the ring's, not the camera's.
  for (let i = 0; i < 3; i++)
    expect(after.camera[i]).toBeCloseTo(before.camera[i]!, 6);
  expect(realErrors(errors)).toEqual([]);
});

test("a handle drag that pauses before letting go commits where the piece is", async ({
  page,
}) => {
  test.setTimeout(180_000);
  const errors = collectPageErrors(page);
  await openOutpost(page);
  await page.evaluate((id) => {
    (document.querySelector("tosi-ensemble-editor") as Ed).select(id);
  }, TARGET);
  await page.waitForTimeout(800);
  const grip = await pointOn(page, {
    grip: { kind: "translate", axis: "y" },
  });
  expect(grip, "no move-up handle on screen").not.toBeNull();
  await page.mouse.move(grip!.x, grip!.y);
  await page.mouse.down();
  // Grab, then move, as a hand does: past the hold time, which must not turn
  // a press on a handle into the piece's ring (the rotate ring did).
  await page.waitForTimeout(600);
  for (let i = 1; i <= 12; i++) {
    await page.mouse.move(grip!.x, grip!.y - i * 8);
    await page.waitForTimeout(30);
  }
  // Still: every frame of this measured the drag's own movement as the
  // pointer coming back.
  await page.waitForTimeout(400);
  await page.mouse.up();
  await page.waitForTimeout(600);
  const r = await page.evaluate((id) => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed;
    const el = ed._built.pieces.get(id)!.element as unknown as {
      y: number;
    };
    return {
      body: el.y,
      doc: ed.ensemble.pieces.find((p) => p.id === id)!.at[1]!,
    };
  }, TARGET);
  expect(r.body, "the drag did not move the piece").toBeGreaterThan(0.2);
  expect(r.doc, "the document does not say where the piece is").toBeCloseTo(
    r.body,
    4
  );
  expect(realErrors(errors)).toEqual([]);
});
