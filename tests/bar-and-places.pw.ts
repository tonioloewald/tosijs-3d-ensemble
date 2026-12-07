import { test, expect } from "@playwright/test";
import { collectPageErrors, realErrors } from "./page-errors.js";

/*
  THE EDITOR'S SYSTEM BAR AND ITS PANELS' PLACES (tosijs-3d 0.14.0).

  The owner's direction (2026-12-03): the tools are buttons on the bar
  that stay lit while current, panels remember where they were moved, and
  holding a button brings its panel home. 0.14.0 shipped the pieces
  (`barTools`, `barAction`, a panel `id` kept in localStorage,
  `barMenu({ panel })`, our board #4673, #4672, #4689); this checks the
  editor wires them, by the bar's own buttons pressed with the mouse:

  - Select, Insert and Pan are on the bar ahead of every panel, Select lit;
    a press on Insert makes it the tool and lights it alone, and
    `setTool` from code moves the light without a press;
  - Undo is a bar button that undoes;
  - there is no Tools panel;
  - a panel moved on an earlier visit (its spot seeded the way tosijs-3d
    stores it) opens there, while one never moved opens in its column;
  - holding the Time menu's button opens the Time panel (it starts closed).
*/

type Ed = HTMLElement & {
  ensemble: { name?: string; pieces: Array<{ id: string; at: number[] }> };
  _tool: string;
  setTool(name: string): void;
  edit(describe: string, mutate: (e: Ed["ensemble"]) => void): void;
  _systemPanels: Map<
    string,
    HTMLElement & {
      isOpen: boolean;
      home(): void;
      contentToClient(x: number, y: number): { x: number; y: number } | null;
    }
  >;
  _barMenus: Map<string, HTMLElement>;
  _barTools: { buttons: HTMLElement[] } | null;
  _barActions: HTMLElement[];
  _scene: HTMLElement & { _systemButtonOf: WeakMap<Element, HTMLElement> };
};

const SPOTS_KEY = "tosi-b3d:panel-spots:/editor/";
const MOVED = { left: 460, top: 320 };

test("tools are lit bar buttons, Undo is one, and moved panels open where they were left", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = collectPageErrors(page);
  // The Scene panel was moved on an earlier visit, as tosijs-3d records it.
  await page.addInitScript(
    ({ key, spot }) => {
      try {
        localStorage.setItem(
          key,
          JSON.stringify({ "ensemble-pieces": { flat: spot } })
        );
      } catch {
        /* no storage: the place assertions below will say so */
      }
    },
    { key: SPOTS_KEY, spot: MOVED }
  );
  await page.goto("/editor/", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(
    () => {
      const ed = document.querySelector("tosi-ensemble-editor") as Ed | null;
      return (
        ed?.ensemble?.name === "pirate-cove" &&
        ed._systemPanels?.get("properties") != null
      );
    },
    null,
    { timeout: 60_000 }
  );
  await page.waitForTimeout(1500);

  /** Each bar button the test cares about: its centre, lit, and bar order. */
  const bar = () =>
    page.evaluate(() => {
      const ed = document.querySelector("tosi-ensemble-editor") as Ed;
      const out: Record<
        string,
        { x: number; y: number; lit: boolean; index: number; shown: boolean }
      > = {};
      const all = Array.from(
        ed._scene.shadowRoot?.querySelectorAll("button") ?? []
      );
      const els: Element[] = [
        ...(ed._barTools?.buttons ?? []),
        ...ed._barActions,
        ...ed._barMenus.values(),
        ...ed._systemPanels.values(),
      ];
      for (const el of els) {
        const b = ed._scene._systemButtonOf.get(el);
        // A panel a menu fronts has a hidden button of its own, same title.
        if (!b || b.hidden) continue;
        const title = (el as HTMLElement).title;
        const r = b.getBoundingClientRect();
        out[title] = {
          x: r.x + r.width / 2,
          y: r.y + r.height / 2,
          lit: b.getAttribute("aria-pressed") === "true",
          index: all.indexOf(b as HTMLButtonElement),
          shown: !b.hidden && r.width > 0,
        };
      }
      return out;
    });

  let buttons = await bar();
  for (const name of ["Select", "Insert", "Pan", "Undo", "Redo"])
    expect(buttons[name]?.shown, `no ${name} button on the bar`).toBe(true);
  expect(
    [buttons.Select!.lit, buttons.Insert!.lit, buttons.Pan!.lit],
    "Select is not the one lit at the start"
  ).toEqual([true, false, false]);
  expect(buttons.Undo!.lit, "Undo is lit, as a tool would be").toBe(false);
  // Ahead of every panel's button: a tool group first (tosijs-3d's rule).
  const lastTool = Math.max(
    ...["Select", "Insert", "Pan", "Undo", "Redo"].map((n) => buttons[n]!.index)
  );
  for (const name of ["Ensemble", "Scene", "Properties"])
    if (buttons[name]?.shown)
      expect(
        buttons[name]!.index,
        `${name} is ahead of the tools on the bar`
      ).toBeGreaterThan(lastTool);
  expect(
    await page.evaluate(() => {
      const ed = document.querySelector("tosi-ensemble-editor") as Ed;
      return (
        ed._systemPanels.has("tools") ||
        Array.from(ed.shadowRoot!.querySelectorAll("tosi-b3d-panel")).some(
          (p) => (p as HTMLElement).title === "Tools"
        )
      );
    }),
    "the Tools panel is still there"
  ).toBe(false);

  // A press on Insert makes it the tool, and lights it alone.
  await page.mouse.click(buttons.Insert!.x, buttons.Insert!.y);
  await expect
    .poll(() =>
      page.evaluate(
        () => (document.querySelector("tosi-ensemble-editor") as Ed)._tool
      )
    )
    .toBe("insert");
  buttons = await bar();
  expect([buttons.Select!.lit, buttons.Insert!.lit]).toEqual([false, true]);

  // From code, the light follows without a press.
  await page.evaluate(() =>
    (document.querySelector("tosi-ensemble-editor") as Ed).setTool("select")
  );
  await expect
    .poll(async () => {
      const b = await bar();
      return [b.Select!.lit, b.Insert!.lit];
    })
    .toEqual([true, false]);

  // Undo on the bar undoes an edit.
  const first = await page.evaluate(() => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed;
    const piece = ed.ensemble.pieces[0]!;
    const before = piece.at.slice();
    ed.edit(`nudge ${piece.id}`, (e) => {
      e.pieces.find((p) => p.id === piece.id)!.at[1] += 3;
    });
    return { id: piece.id, before };
  });
  const atOf = () =>
    page.evaluate(
      (id) =>
        (
          document.querySelector("tosi-ensemble-editor") as Ed
        ).ensemble.pieces.find((p) => p.id === id)!.at,
      first.id
    );
  expect((await atOf())[1]).toBeCloseTo(first.before[1]! + 3);
  buttons = await bar();
  await page.mouse.click(buttons.Undo!.x, buttons.Undo!.y);
  await expect
    .poll(async () => (await atOf())[1], {
      message: "Undo on the bar undid nothing",
    })
    .toBeCloseTo(first.before[1]!);

  /*
    PLACES. The Scene panel opens where it was moved on the earlier visit;
    Properties, never moved, opens in its column on the right.
  */
  const places = await page.evaluate(() => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed;
    const canvas = ed._scene.shadowRoot!.querySelector("canvas")!;
    const c = canvas.getBoundingClientRect();
    const at = (key: string) => {
      const p = ed._systemPanels.get(key)!.contentToClient(0, 0);
      return p ? { x: p.x - c.left, y: p.y - c.top } : null;
    };
    return {
      scene: at("pieces"),
      properties: at("properties"),
      width: c.width,
    };
  });
  expect(places.scene, "the Scene panel is not on screen").not.toBeNull();
  expect(
    Math.abs(places.scene!.x - MOVED.left),
    `the Scene panel opened at x ${places.scene!.x}, not where it was moved`
  ).toBeLessThan(24);
  // Below the spot by no more than its title bar.
  expect(places.scene!.y).toBeGreaterThanOrEqual(MOVED.top - 4);
  expect(places.scene!.y).toBeLessThan(MOVED.top + 60);
  expect(places.properties!.x, "Properties left its column").toBeGreaterThan(
    places.width / 2
  );

  // Brought home, it is back in its column, and the spot is forgotten.
  const home = await page.evaluate((key) => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed;
    ed._systemPanels.get("pieces")!.home();
    const kept = JSON.parse(localStorage.getItem(key) ?? "{}");
    return kept["ensemble-pieces"] ?? null;
  }, SPOTS_KEY);
  expect(home, "home() kept the moved spot").toBeNull();
  await expect
    .poll(
      () =>
        page.evaluate(() => {
          const ed = document.querySelector("tosi-ensemble-editor") as Ed;
          const c = ed._scene
            .shadowRoot!.querySelector("canvas")!
            .getBoundingClientRect();
          const p = ed._systemPanels.get("pieces")!.contentToClient(0, 0);
          return p ? p.x - c.left : null;
        }),
      { message: "the Scene panel did not come home to the left column" }
    )
    .toBeLessThan(60);

  /*
    HOLDING THE TIME MENU'S BUTTON opens the Time panel (#4689): the menu
    fronts a panel with no button of its own, and a hold on the menu used
    to bring the menu's empty list home instead.
  */
  expect(
    await page.evaluate(
      () =>
        (
          document.querySelector("tosi-ensemble-editor") as Ed
        )._systemPanels.get("time")!.isOpen
    ),
    "the Time panel starts open"
  ).toBe(false);
  buttons = await bar();
  const time = buttons.Time ?? buttons["Time •"];
  expect(time?.shown, "no Time menu on the bar").toBe(true);
  await page.mouse.move(time!.x, time!.y);
  await page.mouse.down();
  await page.waitForTimeout(1000); // the bar's hold is 600 ms
  await page.mouse.up();
  await expect
    .poll(
      () =>
        page.evaluate(
          () =>
            (
              document.querySelector("tosi-ensemble-editor") as Ed
            )._systemPanels.get("time")!.isOpen
        ),
      { message: "holding the Time menu did not open the Time panel" }
    )
    .toBe(true);

  expect(realErrors(errors)).toEqual([]);
});
