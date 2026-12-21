import { test, expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import { radialLayout } from "tosijs-3d/radial-layout";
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
  animating is to the right. The scene ring is Insert (up), Pause
  animations, Speed, Pause at, Sim speed, and Animate all (greyed while no
  piece is stopped: a ring keeps its slots): six equal slices, so Pause is
  at 60 degrees and Animate all at -60. The second test goes down the
  Insert sub-rings by name, pointing where `radialLayout` puts each one.

  No wait for the doc corpus since tosijs-3d 0.14.0: see piece-ring.pw.ts.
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
        { metadata?: { animationGroups?: Group[] } } | undefined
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
  const a = (-60 * Math.PI) / 180;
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

  // 3. Pause animations, after Insert: every clip stops where it is.
  held = null;
  const pause = (60 * Math.PI) / 180;
  await holdAndPick(
    page,
    onScene!,
    { x: Math.sin(pause), y: -Math.cos(pause) },
    async () => {
      held = await read(page);
    }
  );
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

/** The level of the ring on show: its slices' labels and shapes. */
const ringLevel = (page: Page) =>
  page.evaluate(() => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed;
    const b3d = ed.shadowRoot.querySelector("tosi-b3d") as unknown as {
      _radial?: {
        open?: {
          title?: string;
          items: Array<Record<string, unknown> & { label: string }>;
        } | null;
      };
    };
    const open = b3d._radial?.open;
    if (!open) return null;
    return {
      title: open.title ?? null,
      items: open.items.map((i) => ({
        label: i.label,
        weight: i.weight as number | undefined,
        apart: i.apart === true,
        gated: i.gated === true,
        spacer: i.spacer === true,
        toward: i.toward as number | undefined,
      })),
    };
  });

/**
 * Down the ring held open at `origin`, by name: point at each slice where
 * `radialLayout` puts it, rest on a sub-ring (or a "More" page) until it
 * opens, and stop pointing at the last. Back by the middle each time, so a
 * slice that lies where the last rest was still lights.
 */
async function pointDown(
  page: Page,
  origin: { x: number; y: number },
  path: string[]
): Promise<string[][]> {
  const seen: string[][] = [];
  let at = { ...origin };
  const glide = async (to: { x: number; y: number }) => {
    for (let i = 1; i <= 8; i++) {
      await page.mouse.move(
        at.x + ((to.x - at.x) * i) / 8,
        at.y + ((to.y - at.y) * i) / 8
      );
      await page.waitForTimeout(25);
    }
    at = to;
  };
  for (const [depth, want] of path.entries()) {
    for (let pages = 0; pages < 10; pages++) {
      const level = await ringLevel(page);
      expect(level, `no ring open looking for ${want}`).not.toBeNull();
      const labels = level!.items.map((i) => i.label);
      seen.push(labels);
      let index = labels.indexOf(want);
      const more = index < 0;
      if (more) index = labels.findIndex((l) => l.startsWith("More ("));
      expect(index, `${want} is not in [${labels}]`).toBeGreaterThanOrEqual(0);
      const { mid } = radialLayout(level!.items)[index]!;
      await glide(origin);
      await glide({
        x: origin.x + 130 * Math.sin(mid),
        y: origin.y - 130 * Math.cos(mid),
      });
      // A rest opens a sub-ring (tosijs-3d's RADIAL_DWELL_MS is 500).
      if (more || depth < path.length - 1) await page.waitForTimeout(800);
      if (!more) break;
    }
  }
  return seen;
}

test("a hold on the ground inserts from the library where it was held", async ({
  page,
}) => {
  test.setTimeout(240_000);
  const errors = collectPageErrors(page);
  await openOceanRig(page);
  /*
    The kit shelf (five CDN kits, megabytes) loads when Insert opens, as it
    does when the palette does. Not what this checks: off, so the levels are
    ocean-rig's own `sample` kit and the utilities.
  */
  await page.evaluate(() => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed & {
      libraries: string;
      playAnimations(on: boolean): void;
    };
    ed.libraries = "";
    /*
      STILL, so the point stays scenery (board #5759). The reactor's clips
      move it across the view: about one run in five, `pointOn` chose a
      spot the reactor had just left, the reactor was back by the press,
      and the hold opened ITS ring instead of the scene's.
    */
    ed.playAnimations(false);
  });
  const onScene = await pointOn(page, "scenery");
  expect(onScene, "no scenery on screen").not.toBeNull();
  /* Where the press lands, by the scene's own pick, and the grid step. */
  const ground = await page.evaluate(({ x, y }) => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed & {
      gridSnap: number;
    };
    const b3d = ed.shadowRoot.querySelector("tosi-b3d") as unknown as {
      scene: {
        pick(
          x: number,
          y: number
        ): { pickedPoint: { x: number; y: number; z: number } | null };
        getEngine(): { getRenderingCanvas(): HTMLCanvasElement };
      };
    };
    const canvas = b3d.scene.getEngine().getRenderingCanvas();
    const rect = canvas.getBoundingClientRect();
    const p = b3d.scene.pick(
      ((x - rect.left) * canvas.width) / rect.width,
      ((y - rect.top) * canvas.height) / rect.height
    ).pickedPoint!;
    return { point: [p.x, p.y, p.z], step: ed.gridSnap };
  }, onScene!);
  const before = await read(page);
  const pieces = () =>
    page.evaluate(() =>
      (
        document.querySelector("tosi-ensemble-editor") as Ed & {
          ensemble: {
            pieces: Array<{ id: string; mesh?: string; at?: number[] }>;
          };
        }
      ).ensemble.pieces.map(({ id, mesh, at }) => ({ id, mesh, at }))
    );
  const ids = (await pieces()).map((p) => p.id);

  // Hold on the ground, Insert, then down to the sample kit's cube.
  await page.mouse.move(onScene!.x, onScene!.y);
  await page.mouse.down();
  await page.waitForTimeout(700);
  expect((await ringLevel(page))?.title).toBe("Scene");
  const levels = await pointDown(page, onScene!, ["Insert", "cube"]);
  // The Insert level: back, the armed slot (greyed: nothing placed yet),
  // then the utilities (one kit: no kit level).
  expect(levels[1]!.slice(0, 3)).toEqual([
    "back",
    "nothing placed yet",
    "Utilities",
  ]);
  await page.mouse.up();
  await page.waitForTimeout(1200);

  const placed = (await pieces()).find((p) => !ids.includes(p.id));
  expect(placed, "nothing was inserted").toBeDefined();
  expect(placed).toMatchObject({ id: "cube", mesh: "cube" });
  // Where the press landed, to the grid step.
  for (let i = 0; i < 3; i++)
    expect(
      Math.abs(placed!.at![i]! - ground.point[i]!),
      `axis ${i}: ${placed!.at} vs ${ground.point}`
    ).toBeLessThanOrEqual(ground.step / 2 + 0.05);
  const after = await read(page);
  expect(after.open).toBe(false);
  expect(after.selection, "the new piece is not selected").toBe("cube");
  for (let i = 0; i < 3; i++)
    expect(after.camera[i]).toBeCloseTo(before.camera[i]!, 6);
  expect(
    await page.evaluate(
      () =>
        (
          document.querySelector("tosi-ensemble-editor") as Ed & {
            tool: string;
          }
        ).tool
    )
  ).toBe("select");

  /*
    Another of the same is the first slice now, one level down. Held
    somewhere else: the new cube is selected, and its handles stand where
    the first hold was (a press on a handle grabs it, and opens no ring).
  */
  const elsewhere = await pointOn(page, "scenery");
  expect(elsewhere, "no scenery left on screen").not.toBeNull();
  await page.mouse.move(elsewhere!.x, elsewhere!.y);
  await page.mouse.down();
  await page.waitForTimeout(700);
  const again = await pointDown(page, elsewhere!, ["Insert", "cube"]);
  expect(again[1]![1], "the armed mesh is not first").toBe("cube");
  await page.mouse.up();
  await page.waitForTimeout(1200);
  expect((await pieces()).map((p) => p.id)).toEqual([...ids, "cube", "cube-2"]);

  // THE SKY places nothing: the scene's pick meets the skybox 5 km out.
  const sky = await page.evaluate(() => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed & {
      pickPoint(r: unknown): number[] | null;
    };
    type V = {
      x: number;
      y: number;
      z: number;
      clone(): V;
      set(x: number, y: number, z: number): V;
    };
    const b3d = ed.shadowRoot.querySelector("tosi-b3d") as unknown as {
      scene: {
        activeCamera: {
          position: V;
          getForwardRay(l: number): {
            constructor: new (o: V, d: V) => unknown;
          };
        };
        pickWithRay(
          r: unknown,
          p: (m: unknown) => boolean
        ): {
          hit: boolean;
          distance: number;
          pickedMesh: { name: string } | null;
        };
      };
    };
    const cam = b3d.scene.activeCamera;
    const o = cam.position;
    const point = ed.pickPoint({
      origin: [o.x, o.y, o.z],
      direction: [0.01, 0.9999, 0],
    });
    // The control: the same ray, the sky allowed, as the pick was before.
    const RayOf = cam.getForwardRay(1).constructor;
    const hit = b3d.scene.pickWithRay(
      new RayOf(o.clone(), o.clone().set(0.01, 0.9999, 0)),
      () => true
    );
    return {
      point,
      control: hit.hit
        ? { mesh: hit.pickedMesh?.name, distance: hit.distance }
        : null,
    };
  });
  expect(sky.control?.distance, "the control met nothing").toBeGreaterThan(
    1000
  );
  expect(sky.point, "a press on the sky has somewhere to insert").toBeNull();
  expect(realErrors(errors)).toEqual([]);
});
