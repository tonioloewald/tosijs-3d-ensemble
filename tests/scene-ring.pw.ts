import { test, expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import { collectPageErrors, realErrors } from "./page-errors.js";

/*
  THE ANIMATIONS, ONE HOLD AWAY: a press and hold on a piece with clips
  stops it on its own, and a press and hold on the scene (anything that is
  nobody's piece: the water, the sky) opens the Time panel as a ring.

  ocean-rig's `reactor` is the sample library's `cube`, which carries an
  animation group (see time-panel.pw.ts). Measured as outcomes: the reactor's
  clip stands at its first frame and then moves again, every animation
  pauses, the selection survives a hold on the scene (a quick press there
  clears it), and the camera does not turn while a slice is dragged to.

  The slices are reached by direction (tosijs-3d's `radialLayout`: item 0 at
  the top, clockwise, an item set apart pointing down). The piece ring with
  clips is Disable, Duplicate, Stop animating, Delete (apart): Stop
  animating is to the right. The scene ring is Pause animations (up), Speed,
  Pause at, Sim speed, and Animate all when a piece is stopped: five equal
  slices, so Animate all is at -72 degrees.

  ⚠️ Waits for the doc corpus first: see piece-ring.pw.ts and CLAUDE.md.
*/
type Group = {
  isPlaying: boolean;
  from: number;
  to: number;
  animatables: Array<{ masterFrame: number }>;
};
type Ed = HTMLElement & {
  ensemble?: { name?: string };
  load(src: string): Promise<void>;
  select(id: string | null): void;
  setTool(name: string): void;
  selection: { id: string } | null;
  time: { playing: boolean; animations: number; stopped: string[] };
  _hub: { current: unknown };
  _built: { pieces: Map<string, { element?: { mesh?: unknown } }> };
  _handles: { gripOf(m: unknown): unknown } | null;
  _pickIndex(): Map<unknown, string>;
  shadowRoot: ShadowRoot;
};

const TARGET = "reactor";

async function openOceanRig(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1400, height: 1000 });
  await page.goto("/editor/", { waitUntil: "domcontentloaded" });
  // The page's own document first, so it cannot land over ours.
  await page.waitForFunction(
    () =>
      (document.querySelector("tosi-ensemble-editor") as Ed | null)?.ensemble
        ?.name === "pirate-cove",
    null,
    { timeout: 60_000 }
  );
  await page.evaluate(async () => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed;
    await ed.load("/ensembles/ocean-rig.json");
  });
  await expect
    .poll(
      () =>
        page.evaluate(
          () =>
            (document.querySelector("tosi-ensemble-editor") as Ed).time
              .animations
        ),
      { message: "no animation groups arrived", timeout: 60_000 }
    )
    .toBeGreaterThan(0);
  await page.evaluate(async () => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed & {
      update(id: string, patch: Record<string, unknown>): void;
    };
    await (window as { __docTestResults?: Promise<unknown> }).__docTestResults;
    /*
      The sample `table` the rig calls `objective` is big enough to enclose
      the reactor, so every press lands on the table. Off, and the camera on
      the reactor from the open side: the reactor, the ground and the sky.
    */
    ed.update("objective", { enabled: false });
    await new Promise((r) => setTimeout(r, 2500));
    const b3d = ed.shadowRoot.querySelector("tosi-b3d") as unknown as {
      scene: {
        activeCamera: {
          target: { copyFrom(v: unknown): void };
          alpha: number;
          beta: number;
          radius: number;
        };
      };
    };
    const mesh = ed._built.pieces.get("reactor")!.element!.mesh as {
      computeWorldMatrix(force: boolean): void;
      getHierarchyBoundingVectors(b: boolean): {
        min: { add(v: unknown): { scale(n: number): unknown } };
        max: unknown;
      };
    };
    mesh.computeWorldMatrix(true);
    const bb = mesh.getHierarchyBoundingVectors(true);
    const cam = b3d.scene.activeCamera;
    cam.target.copyFrom(bb.min.add(bb.max).scale(0.5));
    cam.alpha = Math.PI;
    cam.beta = 1.2;
    cam.radius = 6;
    await new Promise((r) => setTimeout(r, 1000));
    ed.select(null);
    ed.setTool("select");
  });
}

/**
 * A screen point where the front-most mesh is the reactor (`piece`) or
 * nobody's piece and no handle (`scenery`), nearest the middle of the canvas.
 */
function pointOn(page: Page, what: "piece" | "scenery", piece = TARGET) {
  return page.evaluate(
    ([what, piece]) => {
      const ed = document.querySelector("tosi-ensemble-editor") as Ed;
      const b3d = ed.shadowRoot.querySelector("tosi-b3d") as unknown as {
        scene: {
          pick(x: number, y: number): { hit: boolean; pickedMesh: unknown };
          getEngine(): { getRenderingCanvas(): HTMLCanvasElement };
        };
      };
      const index = ed._pickIndex();
      const owner = (m: unknown) => {
        for (let n = m as { parent?: unknown } | null; n; n = n.parent as never)
          if (index.has(n)) return index.get(n);
        return null;
      };
      const accept = (m: unknown) =>
        ed._handles?.gripOf(m) == null &&
        (what === "piece" ? owner(m) === piece : owner(m) === null);
      const canvas = b3d.scene.getEngine().getRenderingCanvas();
      const rect = canvas.getBoundingClientRect();
      const sx = canvas.width / rect.width;
      const sy = canvas.height / rect.height;
      // A panel drawn over the canvas takes a press there: only a point the
      // canvas itself would get counts.
      const onCanvas = (x: number, y: number) => {
        let el = document.elementFromPoint(x, y);
        while (el?.shadowRoot) {
          const inner = el.shadowRoot.elementFromPoint(x, y);
          if (!inner || inner === el) break;
          el = inner;
        }
        return el === canvas;
      };
      let best: { x: number; y: number; d: number } | null = null;
      for (let y = 20; y < rect.height - 20; y += 6)
        for (let x = 20; x < rect.width - 20; x += 6) {
          const d = Math.hypot(x - rect.width / 2, y - rect.height / 2);
          if (best && d >= best.d) continue;
          const hit = b3d.scene.pick(x * sx, y * sy);
          if (!hit.hit || !accept(hit.pickedMesh)) continue;
          /*
            Scenery CLEAR of pieces: the reactor's clip moves it, and a point
            beside it is on the reactor a moment later (it was, and the third
            hold opened the reactor's ring).
          */
          if (
            what === "scenery" &&
            ![-60, 60].every((dx) =>
              [-60, 0, 60].every((dy) => {
                const h = b3d.scene.pick((x + dx) * sx, (y + dy) * sy);
                return !h.hit || accept(h.pickedMesh);
              })
            )
          )
            continue;
          // Room round it for a drag to a slice, all of it on the canvas.
          const ok = [
            [0, 0],
            [-130, 0],
            [130, 0],
            [0, -130],
            [0, 130],
          ].every(([dx, dy]) =>
            onCanvas(rect.left + x + dx!, rect.top + y + dy!)
          );
          if (ok) best = { x: rect.left + x, y: rect.top + y, d };
        }
      return best;
    },
    [what, piece] as const
  );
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
      playing: ed.time.playing,
      stopped: ed.time.stopped,
      camera: [cam.alpha, cam.beta, cam.radius],
    };
  });

/** The reactor's clip over `ms`: whether it plays and how far it moved. */
const clip = (page: Page, ms = 900) =>
  page.evaluate(async (ms) => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed;
    const g = (
      ed._built.pieces.get("reactor")?.element?.mesh as
        | { metadata?: { animationGroups?: Group[] } }
        | undefined
    )?.metadata?.animationGroups?.[0];
    if (!g) return null;
    const frame = () => g.animatables[0]?.masterFrame ?? g.from;
    const start = frame();
    await new Promise((r) => setTimeout(r, ms));
    return {
      playing: g.isPlaying,
      moved: Math.abs(frame() - start),
      fromStart: Math.abs(frame() - g.from),
    };
  }, ms);

/** Press and hold at `at`, drag `steps` toward (dx, dy), let go. */
async function holdAndPick(
  page: Page,
  at: { x: number; y: number },
  dir: { x: number; y: number },
  onOpen?: () => Promise<void>
) {
  await page.mouse.move(at.x, at.y);
  await page.mouse.down();
  await page.waitForTimeout(700);
  await onOpen?.();
  for (let i = 1; i <= 12; i++) {
    await page.mouse.move(at.x + dir.x * i * 10, at.y + dir.y * i * 10);
    await page.waitForTimeout(30);
  }
  await page.waitForTimeout(200);
  await page.mouse.up();
  await page.waitForTimeout(900);
}

test("a hold on a piece stops its clips; a hold on the scene is the Time panel", async ({
  page,
}) => {
  test.setTimeout(240_000);
  const errors = collectPageErrors(page);
  await openOceanRig(page);
  expect((await clip(page))!.playing, "the reactor is not playing").toBe(true);

  // 1. The reactor's ring: Stop animating, to the right.
  const onPiece = await pointOn(page, "piece");
  expect(onPiece, `no ${TARGET} on screen`).not.toBeNull();
  await holdAndPick(page, onPiece!, { x: 1, y: 0 });
  expect((await read(page)).stopped).toEqual([TARGET]);
  const still = (await clip(page))!;
  expect(still.playing, "the stopped reactor still plays").toBe(false);
  expect(still.moved).toBe(0);
  expect(still.fromStart, "not at its first frame").toBeLessThan(0.001);

  // 2. The scene's ring, with the reactor selected (its ring selected it).
  expect((await read(page)).selection).toBe(TARGET);
  await page.waitForTimeout(500);
  const onScene = await pointOn(page, "scenery");
  expect(onScene, "no scenery on screen").not.toBeNull();
  const before = await read(page);
  let held: Awaited<ReturnType<typeof read>> | null = null;
  const a = (-72 * Math.PI) / 180;
  await holdAndPick(
    page,
    onScene!,
    { x: Math.sin(a), y: -Math.cos(a) },
    async () => {
      held = await read(page);
    }
  );
  expect(held).toMatchObject({ open: true, took: true, gesture: false });
  let after = await read(page);
  expect(after.stopped, "Animate all left a piece stopped").toEqual([]);
  await expect
    .poll(async () => (await clip(page, 400))!.playing, { timeout: 5000 })
    .toBe(true);
  expect(
    (await clip(page))!.moved,
    "the reactor did not move again"
  ).toBeGreaterThan(0);

  // 3. Pause animations, at the top: every clip stops where it is.
  held = null;
  await holdAndPick(page, onScene!, { x: 0, y: -1 }, async () => {
    held = await read(page);
  });
  expect(held, "the second hold on the scene").toMatchObject({
    open: true,
    took: true,
    gesture: false,
  });
  after = await read(page);
  expect(after.playing).toBe(false);
  expect((await clip(page))!.moved, "a paused clip moved").toBe(0);
  // A hold on the scene is the ring's: the selection stays, the view stays.
  expect(after.selection).toBe(TARGET);
  for (let i = 0; i < 3; i++)
    expect(after.camera[i]).toBeCloseTo(before.camera[i]!, 6);

  // THE CONTROL: a quick press on the scene clears the selection.
  await page.mouse.click(onScene!.x, onScene!.y);
  await page.waitForTimeout(400);
  expect((await read(page)).selection).toBe(null);
  expect(realErrors(errors)).toEqual([]);
});
