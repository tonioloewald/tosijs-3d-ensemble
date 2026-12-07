import { test, expect } from "@playwright/test";
import {
  xrEmulatorScript,
  XR_EMULATOR_CHROME_ARGS,
} from "tosijs-3d/xr-emulate";
import { collectPageErrors, realErrors } from "./page-errors.js";

/*
  A HEADSET'S TRIGGER SELECTS A PIECE, AND A PRESS THE UI TOOK DOES NOT
  (board #4411). A trigger hold opens a ring: a piece's on the piece, the
  scene's on the ground. Both grips open the system ring, where a bar menu
  (the Time button) is a sub-ring.

  Through 0.10.0 the editor never added a controller to its pointer hub: the
  right controller's ray lay on a piece, the trigger was pulled, and the
  selection stayed null, while the XR pointer's page said it was wired. This
  drives an emulated Quest 3: tosijs-3d's `tosijs-3d/xr-emulate` (0.13.4),
  Meta's iwer installed before the page loads. An emulated headset is not a
  headset: a device check is still the last word.

  The target is the watch tower, a solid pillar. A hollow building's
  bounding-box centre can sit on a line through its openings, so a ray aimed
  there can miss its walls and find the ground.
*/
test.use({ launchOptions: { args: XR_EMULATOR_CHROME_ARGS } });

const TARGET = "watch-tower";

test("in a headset the trigger selects, and a press the UI took does not", async ({
  page,
}) => {
  test.setTimeout(240_000);
  const errors = collectPageErrors(page);
  await page.addInitScript({ content: await xrEmulatorScript() });
  await page.goto("/editor/", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(
    () =>
      (
        window as unknown as { __deep(s: string): { scene?: unknown } | null }
      ).__deep("tosi-b3d")?.scene != null,
    undefined,
    { timeout: 90_000 }
  );

  /*
    ENTER VR IS ENABLED ONCE THE SCENE HAS LOADED, and the page's own
    document (pirate-cove) waits on a 2.5 MB kit from the CDN: 19 s on a
    slow day, past the emulator's 10 s wait in `enter()`, which then
    reported no session (and every controller read after it failed).
  */
  await page.waitForFunction(
    () =>
      (
        window as unknown as {
          __deep(s: string): {
            parts?: { enterVrButton?: HTMLButtonElement };
          } | null;
        }
      ).__deep("tosi-b3d")?.parts?.enterVrButton?.disabled === false,
    undefined,
    { timeout: 90_000 }
  );

  const out = await page.evaluate(async (TARGET) => {
    /* eslint-disable @typescript-eslint/no-explicit-any */
    const w = window as any;
    const ed = document.querySelector("tosi-ensemble-editor") as any;
    await ed.load("/ensembles/outpost.json");
    // The doc corpus's hidden scenes take the focus while they start (see
    // piece-ring.pw.ts); let them finish before driving anything.
    await w.__docTestResults;
    await new Promise((r) => setTimeout(r, 1500));
    ed.select(null);
    ed.setTool("select");

    const t = w.__xrTest;
    const b = t.b3d();
    const result: Record<string, unknown> = {};
    result.entered = await t.enter();
    const f0 = t.frames();
    await t.wait(500);
    // A session that is not ticking makes every later reading a lie.
    result.ticking = t.frames() > f0;

    const pickNow = () => {
      const r = t.ray("right");
      return ed.pick({
        origin: [r.origin.x, r.origin.y, r.origin.z],
        direction: [r.direction.x, r.direction.y, r.direction.z],
      });
    };
    await t.hold("right");
    const up = b.scene.activeCamera.position.clone();
    up.y += 50;
    await t.aim("right", up);
    // The first press after entry may be lost. A tap: the emulator's default
    // press is 500 ms, a hold, and a hold on scenery opens the scene's ring.
    await t.press("right", 120);
    const mesh = ed._built.pieces.get(TARGET).element.mesh;
    mesh.computeWorldMatrix(true);
    const bb = mesh.getHierarchyBoundingVectors(true);
    const centre = bb.min.add(bb.max).scale(0.5);
    const aim = async () => {
      // Twice: the first turn of a controller lands near, the second on.
      await t.aim("right", centre);
      await t.aim("right", centre);
      return pickNow();
    };

    // 1. Aimed at the tower, a press selects it.
    ed.select(null);
    result.aimedPlain = await aim();
    await t.press("right", 120);
    await t.wait(200);
    result.plain = ed.selection?.id ?? null;

    // 2. With a ring open the press is the UI's: nothing is selected behind it.
    ed.select(null);
    const close = b.openRadialMenu({
      title: "probe",
      items: ["a", "b", "c"].map((label: string) => ({ label })),
    });
    await t.wait(600);
    result.aimedRing = await aim();
    await t.press("right", 120);
    await t.wait(200);
    result.withRing = ed.selection?.id ?? null;
    close();
    await t.wait(600);

    // 3. The ring gone, the same aim and press select again.
    result.aimedAfter = await aim();
    await t.press("right", 120);
    await t.wait(200);
    result.afterRing = ed.selection?.id ?? null;

    // 4. A HOLD on the tower opens its ring, and the editor stands down: the
    // press it had begun is cancelled, so letting go is the ring's alone.
    ed.select(null);
    const ids = JSON.stringify(ed.ensemble.pieces.map((p: any) => p.id));
    const at = JSON.stringify(
      ed.ensemble.pieces.find((p: any) => p.id === TARGET).at
    );
    result.aimedHold = await aim();
    t.trigger("right", 1);
    await t.wait(900);
    result.held = {
      open: b.radialOpen,
      uiHolds: b.uiHolds("right"),
      gesture: ed._hub.current != null,
      selection: ed.selection?.id ?? null,
    };
    // Let go in the middle: in a headset, the way out without a pick.
    t.trigger("right", 0);
    await t.wait(900);
    result.released = {
      open: b.radialOpen,
      sameIds: JSON.stringify(ed.ensemble.pieces.map((p: any) => p.id)) === ids,
      sameAt:
        JSON.stringify(
          ed.ensemble.pieces.find((p: any) => p.id === TARGET).at
        ) === at,
    };

    // 5. A HOLD ON THE GROUND is the scene's ring (the Time panel's
    // settings), and the release there clears nothing: the tower stays
    // selected. The sky is 5b.
    ed.select(TARGET);
    const eye = b.scene.activeCamera.position;
    const ground = centre.clone();
    ground.x = (eye.x + centre.x) / 2;
    ground.z = (eye.z + centre.z) / 2;
    ground.y = 0;
    await t.aim("right", ground);
    await t.aim("right", ground);
    result.groundPick = pickNow();
    {
      // What the ray is on, whoever owns it (a Babylon Ray, borrowed).
      const r = t.ray("right");
      const ray = b.scene.activeCamera.getForwardRay(1e4);
      ray.origin.copyFrom(r.origin);
      ray.direction.copyFrom(r.direction);
      const hit = b.scene.pickWithRay(
        ray,
        (m: any) => m.isPickable && m.isEnabled()
      );
      result.groundMesh = hit?.pickedMesh?.name ?? null;
    }
    t.trigger("right", 1);
    await t.wait(900);
    result.groundHeld = {
      open: b.radialOpen,
      uiHolds: b.uiHolds("right"),
      gesture: ed._hub.current != null,
      title: b._radial?.open?.title ?? null,
    };
    t.trigger("right", 0);
    await t.wait(900);
    result.groundReleased = {
      open: b.radialOpen,
      selection: ed.selection?.id ?? null,
      playing: ed.time.playing,
    };
    // THE CONTROL: a quick press on the ground clears the selection.
    await t.press("right", 120);
    await t.wait(300);
    result.groundTap = ed.selection?.id ?? null;

    /*
      5b. A HOLD ON THE SKY is the scene's ring too. Through 0.13.4 a
      headset press on the sky reported no mesh, so no ring could open
      there; 0.14.0 makes it a press on the skybox, as it is flat (our
      board #4637).
    */
    const sky = b.scene.activeCamera.position.clone();
    sky.y += 1000;
    await t.aim("right", sky);
    await t.aim("right", sky);
    t.trigger("right", 1);
    await t.wait(900);
    result.skyHeld = {
      open: b.radialOpen,
      title: b._radial?.open?.title ?? null,
    };
    t.trigger("right", 0);
    await t.wait(900);
    result.skyReleased = b.radialOpen;

    /*
      6. SQUEEZING GIVES YOU THE SYSTEM RING (both grips, held still), and
      the Time button is a bar menu there: a sub-ring with the Time panel's
      toggle, then the transport. Let go without pointing and it closes.
    */
    const grips = (v: number) => {
      for (const hand of ["left", "right"])
        w.__xr.controllers[hand].updateButtonValue("squeeze", v);
    };
    grips(1);
    await t.wait(900);
    {
      const items = (b._radial?.open?.items ?? []) as any[];
      const time = items.find((i) => i.label === "Time");
      result.squeezed = {
        open: b.radialOpen,
        hasTime: time != null,
        time: time?.items ? (time.items() as any[]).map((i) => i.label) : null,
      };
    }
    grips(0);
    await t.wait(900);
    result.squeezeReleased = b.radialOpen;

    result.flatPointers = ed._hub.pointers.filter(
      (p: any) => p.kind === "flat"
    ).length;
    return result;
  }, TARGET);

  expect(out.entered, "the emulated session did not start").toBe(true);
  expect(out.ticking, "the session is not ticking").toBe(true);
  for (const k of ["aimedPlain", "aimedRing", "aimedAfter", "aimedHold"])
    expect(out[k], `${k}: the controller's ray is not on the tower`).toBe(
      TARGET
    );
  expect(out.plain, "a press selects").toBe(TARGET);
  expect(out.withRing, "a press on an open ring selected behind it").toBe(null);
  expect(out.afterRing, "a press after the ring closed").toBe(TARGET);
  expect(out.held).toEqual({
    open: true,
    uiHolds: true,
    gesture: false,
    selection: TARGET,
  });
  expect(out.released).toEqual({ open: false, sameIds: true, sameAt: true });
  expect(out.groundPick, "the controller's ray is on a piece").toBe(null);
  expect(out.groundMesh, "the controller's ray is not on the ground").toBe(
    "ground"
  );
  expect(out.groundHeld).toEqual({
    open: true,
    uiHolds: true,
    gesture: false,
    title: "Scene",
  });
  expect(out.groundReleased).toEqual({
    open: false,
    selection: TARGET,
    playing: true,
  });
  expect(out.groundTap, "a quick press on the ground").toBe(null);
  expect(out.skyHeld, "a hold on the sky").toEqual({
    open: true,
    title: "Scene",
  });
  expect(out.skyReleased, "the sky's ring after letting go").toBe(false);
  expect(out.squeezed).toEqual({
    open: true,
    hasTime: true,
    time: [
      "Time panel",
      "Pause animations",
      "Speed",
      "Pause at",
      "Sim speed",
      "Animate all",
    ],
  });
  expect(out.squeezeReleased, "letting go without pointing").toBe(false);
  expect(out.flatPointers, "flat pointers in the hub").toBe(1);
  expect(realErrors(errors)).toEqual([]);
});
