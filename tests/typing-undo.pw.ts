import { test, expect } from "@playwright/test";
import { collectPageErrors, realErrors } from "./page-errors.js";
import { reveal } from "./panel-locate.js";

/*
  ⌘Z TYPED INTO A FIELD DRAWN IN THE SCENE IS THE FIELD'S, NOT THE SCENE'S
  (board #4411, tosijs-3d 0.13.3's `isTyping`).

  The editor's ⌘Z handler stepped aside for a DOM input or a contentEditable.
  A property field is neither: it is drawn in the scene and fed keys by
  tosijs-3d's keyboard group. So ⌘Z typed while editing a field undid the
  scene under the author instead. `isTyping(event)` also asks whether a
  scene field has the keys.

  Asserted as the scene's history, not the field's text: if the editor's
  undo ran, there is something to redo.
*/
type Ed = Element & {
  load: (u: string) => Promise<void>;
  edit(d: string, m: (e: { pieces: Array<{ at: number[] }> }) => void): void;
  select: (id: string | null) => void;
  canRedo(): boolean;
  canUndo(): boolean;
  ensemble?: { pieces?: Array<Record<string, unknown>> };
};

test("⌘Z in a scene field does not undo the scene", async ({ page }) => {
  test.setTimeout(120_000);
  // Tall enough that the property panel's texture row is on screen.
  await page.setViewportSize({ width: 1400, height: 1100 });
  const errors = collectPageErrors(page);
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
    await ed.load("/ensembles/standard-scene.json");
    await new Promise((r) => setTimeout(r, 600));
    ed.select("ground");
    await new Promise((r) => setTimeout(r, 600));
  });

  // THE CONTROL: with no field being typed in, ⌘Z is the scene's undo.
  await page.evaluate(() => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed;
    ed.edit("nudge", (e) => {
      e.pieces[0]!.at = [...e.pieces[0]!.at];
      e.pieces[0]!.at[0] += 1;
    });
  });
  await page.keyboard.press("ControlOrMeta+z");
  await page.waitForTimeout(300);
  expect(
    await page.evaluate(() =>
      (document.querySelector("tosi-ensemble-editor") as Ed).canRedo()
    ),
    "⌘Z with nothing being typed in should undo the scene"
  ).toBe(true);

  const field = await reveal(page, "/grid-10.svg", "exact", "text");
  expect(field).toBeTruthy();
  await page.mouse.click(field!.x + field!.w / 2, field!.y + field!.h / 2);
  await page.keyboard.type("9");
  await page.waitForTimeout(400);

  const state = () =>
    page.evaluate(() => {
      const ed = document.querySelector("tosi-ensemble-editor") as Ed;
      const ground = ed.ensemble?.pieces?.find((p) => p.id === "ground") as
        | { features?: { ground?: { texture?: string } } }
        | undefined;
      return {
        texture: ground?.features?.ground?.texture,
        canUndo: ed.canUndo(),
        canRedo: ed.canRedo(),
      };
    });

  const typed = await state();
  // The precondition: typing is a document edit the scene could undo.
  expect(typed.texture).not.toBe("/grid-10.svg");
  expect(typed.canUndo).toBe(true);
  expect(typed.canRedo).toBe(false);

  await page.keyboard.press("ControlOrMeta+z");
  await page.waitForTimeout(400);
  const after = await state();
  expect(after.canRedo, "the scene's undo ran under the field").toBe(false);

  expect(realErrors(errors)).toEqual([]);
});
