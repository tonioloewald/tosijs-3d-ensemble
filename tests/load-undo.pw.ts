import { test, expect } from "@playwright/test";
import { collectPageErrors, realErrors } from "./page-errors.js";

/*
  UNDO RIGHT AFTER A DOCUMENT LOADS LEAVES IT THERE (the owner, from the
  2026-12-11 checklist: "Undo removes the scene which it probably
  shouldn't. Redo restores it though.").

  The page's own `src` load and a later `load()` both wrote the store and
  cleared the history, and the store's observer then recorded the document
  before as a step, a frame later. `src/editor/load-undo.test.ts` pins the
  mechanism; this is the path the owner took, in the real page.
*/
type Ed = Element & {
  load: (u: string) => Promise<void>;
  canUndo(): boolean;
  canRedo(): boolean;
  ensemble?: { name?: string; pieces?: unknown[] };
};

const doc = (page: import("@playwright/test").Page) =>
  page.evaluate(() => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed;
    return {
      name: ed.ensemble?.name,
      pieces: ed.ensemble?.pieces?.length ?? 0,
      canUndo: ed.canUndo(),
      canRedo: ed.canRedo(),
    };
  });

test("Undo right after a document loads leaves the document", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const errors = collectPageErrors(page);
  await page.goto("/editor/", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(
    () => {
      const ed = document.querySelector("tosi-ensemble-editor") as Ed | null;
      return (
        !!ed?.shadowRoot?.querySelector("tosi-b3d") &&
        (ed.ensemble?.pieces?.length ?? 0) > 0
      );
    },
    { timeout: 60_000 }
  );
  // Several frames: the stray step was recorded on the frame after the load.
  await page.waitForTimeout(1000);

  const loaded = await doc(page);
  expect(loaded.name).toBe("pirate-cove");
  expect(loaded.canUndo, "the page's own document is not an undo step").toBe(
    false
  );
  await page.keyboard.press("ControlOrMeta+z");
  await page.waitForTimeout(300);
  const undone = await doc(page);
  expect(undone.pieces, "Undo emptied the scene").toBe(loaded.pieces);
  expect(undone.canRedo).toBe(false);

  // A document opened after it: Undo does not bring the first one back.
  await page.evaluate(async () => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed;
    await ed.load("/ensembles/standard-scene.json");
  });
  await page.waitForTimeout(1000);
  const opened = await doc(page);
  expect(opened.name).not.toBe("pirate-cove");
  expect(opened.canUndo, "the previous document is not an undo step").toBe(
    false
  );
  await page.keyboard.press("ControlOrMeta+z");
  await page.waitForTimeout(300);
  expect((await doc(page)).name).toBe(opened.name);

  expect(realErrors(errors)).toEqual([]);
});
