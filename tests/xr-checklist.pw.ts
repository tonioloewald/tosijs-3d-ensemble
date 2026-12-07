import { test, expect } from "@playwright/test";
import {
  xrEmulatorScript,
  XR_EMULATOR_CHROME_ARGS,
} from "tosijs-3d/xr-emulate";
import { collectPageErrors, realErrors } from "./page-errors.js";

/*
  WITH A TEST CHECKLIST OPEN IN A HEADSET, A PRESS IS STILL THE SCENE'S
  (tosijs-3d #4717). In a headset a trigger press with no UI under it closes
  exclusive panels and goes no further, and through 0.13.4 tosijs-3d made the
  scene's checklist panel exclusive. The owner, answering a list in a real
  headset: "it took a long click to select items in a scene and the
  manipulator wouldn't work." The editor kept the panel non-exclusive until
  tosijs-3d 0.14.0 did it itself; with an exclusive panel, the press below
  selects nothing and closes the list (measured on 0.13.4).

  The lane's server reads an empty checklist folder (playwright.config.ts),
  so other tests never see a list. This page alone is shown one, by
  answering its `/__checklist` request.

  The piece pressed is one no panel covers: a press aimed through a panel
  is rightly the panel's. So only the checklist is open: since tosijs-3d
  0.14.0 a headset lays the editor's own panels out ahead as they are on
  screen, and Properties, grown by the selection, covered the selected
  piece's up handle from the controller (the lane's first 0.14.0 run: the
  press went to Properties at 1.27 m, and nothing moved).
*/
test.use({ launchOptions: { args: XR_EMULATOR_CHROME_ARGS } });

const LIST = {
  list: {
    id: "lane-list",
    title: "A list for the lane",
    items: [{ id: "one", text: "Something to check" }],
  },
  answers: {},
  total: 1,
  pass: 0,
  fail: 0,
  open: 1,
};

test("with a checklist open in a headset, a press selects and a handle drags", async ({
  page,
}) => {
  test.setTimeout(240_000);
  const errors = collectPageErrors(page);
  await page.route("**/__checklist", (route) =>
    route.request().method() === "GET"
      ? route.fulfill({ json: LIST })
      : route.fulfill({ status: 204 })
  );
  await page.addInitScript({ content: await xrEmulatorScript() });
  await page.goto("/editor/", { waitUntil: "domcontentloaded" });
  // Enter VR is enabled once the scene has loaded (see xr-headset.pw.ts).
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

  const out = await page.evaluate(async () => {
    /* eslint-disable @typescript-eslint/no-explicit-any */
    const w = window as any;
    const ed = document.querySelector("tosi-ensemble-editor") as any;
    await ed.load("/ensembles/outpost.json");
    await w.__docTestResults;
    await new Promise((r) => setTimeout(r, 1500));
    ed.select(null);
    ed.setTool("select");

    const t = w.__xrTest;
    const b = t.b3d();
    const r: Record<string, unknown> = {};
    const checklist = () =>
      [...b.querySelectorAll("tosi-b3d-panel")].find(
        (p: any) => p.title === "Test checklist"
      ) as any;
    // The scene asks for a list as it connects; give it a few seconds.
    for (let i = 0; i < 40 && checklist() == null; i++) await t.wait(250);
    r.panel = checklist() != null;
    r.exclusive = checklist()?.toSpec?.().exclusive ?? null;

    r.entered = await t.enter();
    await t.wait(500);
    await t.hold("right");
    const up = b.scene.activeCamera.position.clone();
    up.y += 50;
    await t.aim("right", up);
    await t.press("right", 120); // the first press after entry may be lost

    // The editor's own panels closed, so the checklist is the one in view.
    for (const own of ed._systemPanels.values()) own.hide();
    const panel = checklist();
    if (panel && !panel.isOpen) panel.toggle();
    await t.wait(800);
    r.openBefore = checklist()?.isOpen ?? null;

    const centreOf = (mesh: any) => {
      mesh.computeWorldMatrix(true);
      const bb = mesh.getHierarchyBoundingVectors(true);
      return bb.min.add(bb.max).scale(0.5);
    };
    const aimAt = async (p: any) => {
      // Twice: the first turn of a controller lands near, the second on.
      await t.aim("right", p);
      await t.aim("right", p);
    };
    const ownerOf = (mesh: any) => {
      for (let n = mesh; n; n = n.parent)
        if (ed._pickIndex().has(n)) return ed._pickIndex().get(n);
      return null;
    };
    // A piece no panel covers: the ray's first hit is the piece itself.
    let target: string | null = null;
    for (const [id, built] of ed._built.pieces) {
      const mesh = built.element?.mesh;
      if (!mesh?.getHierarchyBoundingVectors) continue;
      await aimAt(centreOf(mesh));
      const under = b.xrHelper?.pointerSelection?.getMeshUnderPointer(
        t.controller("right").uniqueId
      );
      if (under && under.getScene() !== b.scene) continue;
      if (ownerOf(b.scene.pickWithRay(t.ray("right"))?.pickedMesh) !== id)
        continue;
      target = id;
      break;
    }
    r.target = target;
    if (target == null) return r;

    // 1. A quick press on it selects it, and the list stays open.
    ed.select(null);
    await aimAt(centreOf(ed._built.pieces.get(target).element.mesh));
    await t.press("right", 120);
    await t.wait(300);
    r.selection = ed.selection?.id ?? null;
    r.openAfterPress = checklist()?.isOpen ?? null;

    // 2. Its move-up handle drags it up, and the list stays open.
    await t.wait(800);
    const handle = b.scene.meshes.find(
      (m: any) => /translate-y-shaft-pick/.test(m.name) && m.isEnabled()
    );
    r.handle = handle != null;
    if (handle == null) return r;
    const at = () =>
      ed.ensemble.pieces.find((p: any) => p.id === target).at.slice();
    r.before = at();
    const from = centreOf(handle);
    await aimAt(from);
    r.onHandle =
      ed._handles?.gripOf(b.scene.pickWithRay(t.ray("right"))?.pickedMesh) !=
      null;
    // ...and no panel between the controller and the handle.
    await t.wait(200);
    const over = b.xrHelper?.pointerSelection?.getMeshUnderPointer(
      t.controller("right").uniqueId
    );
    r.handleCovered = over != null && over.getScene() !== b.scene;
    t.trigger("right", 1);
    await t.wait(150);
    for (let i = 1; i <= 6; i++) {
      const p = from.clone();
      p.y += 0.25 * i;
      await t.aim("right", p);
      await t.wait(60);
    }
    t.trigger("right", 0);
    await t.wait(400);
    r.after = at();
    r.openAfterDrag = checklist()?.isOpen ?? null;
    return r;
  });

  expect(out.panel, "the routed list put no checklist on the scene").toBe(true);
  expect(out.exclusive, "the checklist panel is still exclusive").toBe(false);
  expect(out.entered, "the emulated session did not start").toBe(true);
  expect(out.openBefore, "the checklist did not open").toBe(true);
  expect(out.target, "every piece was behind a panel").not.toBeNull();
  expect(out.selection, "a press with the list open selected nothing").toBe(
    out.target
  );
  expect(out.openAfterPress, "the press closed the checklist").toBe(true);
  expect(out.handle, "the selected piece showed no move-up handle").toBe(true);
  expect(out.onHandle, "the controller's ray missed the handle").toBe(true);
  expect(out.handleCovered, "a panel covers the handle").toBe(false);
  const [, y0] = out.before as number[];
  const [, y1] = out.after as number[];
  expect(y1, "a handle drag with the list open moved nothing").toBeGreaterThan(
    y0! + 0.5
  );
  expect(out.openAfterDrag, "the drag closed the checklist").toBe(true);
  expect(realErrors(errors)).toEqual([]);
});
