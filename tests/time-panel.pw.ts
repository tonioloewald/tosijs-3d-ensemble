import { test, expect } from "@playwright/test";
import { collectPageErrors, realErrors } from "./page-errors.js";
import { allPanelTexts, locate } from "./panel-locate.js";

/*
  THE TIME PANEL (#3355): sim speed and the animation transport.

  ocean-rig's `reactor` is the sample library's `cube`, which carries an
  animation group. Library groups arrive STOPPED, so the first assertion is
  that the editor starts it. The rest MEASURE playback, the clip's frame
  rate, rather than reading `speedRatio` back: slow motion that leaves a rig
  at full speed is exactly what tosijs-3d#128 found, with every attribute
  reading correct.

  ⚠️ MEASURED AT THE RENDERS, NOT ACROSS A TIMER (0.10.0 review M5). This
  compared frames advanced in two 1000 ms `setTimeout` windows, and failed 3
  runs in 11: under SwiftShader the scene renders ~13 times a second with
  gaps of 250-600 ms, `masterFrame` moves only on a render, so each window's
  ends landed up to one gap off and a 2.0x speed read as 1.34-1.5x. Babylon
  advances animation time by wall time x `animationTimeScale` between
  renders, so frames per millisecond BETWEEN TWO RENDERS is exact; the
  samples are taken in `onAfterAnimationsObservable` and timed there.
*/

type Ed = HTMLElement & {
  ensemble?: { name?: string };
  load(src: string): Promise<void>;
  setTimeScale(n: number): void;
  setAnimationSpeed(n: number): void;
  scrubAnimations(t: number): void;
  playAnimations(on?: boolean): void;
  time: { playing: boolean; animations: number; timeScale: number };
  dirty: boolean;
};

test("the editor plays a rig's animations, slows them with the sim, and scrubs them", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.setViewportSize({ width: 1400, height: 1100 });
  const errors = collectPageErrors(page);
  await page.goto("/editor/", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(
    () =>
      (document.querySelector("tosi-ensemble-editor") as Ed | null)?.ensemble
        ?.name === "pirate-cove",
    null,
    { timeout: 60_000 }
  );
  await page.evaluate(() =>
    (document.querySelector("tosi-ensemble-editor") as Ed).load(
      "/ensembles/ocean-rig.json"
    )
  );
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

  /**
   * The reactor's clip over at least `ms` and 4 renders: whether it plays,
   * frames advanced (summed per render, so a loop's wrap is counted), its
   * RATE in frames per second between the first and last render, and where
   * it ended up (0 to 1 through the clip).
   */
  const advance = (ms: number) =>
    page.evaluate(async (ms) => {
      type Group = {
        isPlaying: boolean;
        from: number;
        to: number;
        animatables: Array<{ masterFrame: number }>;
      };
      const ed = document.querySelector("tosi-ensemble-editor") as unknown as {
        _built: { pieces: Map<string, { element?: { mesh?: unknown } }> };
        _scene: {
          scene: {
            onAfterAnimationsObservable: {
              add(fn: () => void): unknown;
              remove(o: unknown): void;
            };
          };
        };
      };
      const group = (): Group | undefined =>
        (
          ed._built.pieces.get("reactor")?.element?.mesh as
            | { metadata?: { animationGroups?: Group[] } }
            | undefined
        )?.metadata?.animationGroups?.[0];
      const g = group()!;
      const span = g.to - g.from;
      const frame = () => g.animatables[0]?.masterFrame ?? g.from;
      let last = frame();
      let frames = 0;
      let first = 0;
      let lastAt = 0;
      let renders = 0;
      const obs = ed._scene.scene.onAfterAnimationsObservable.add(() => {
        const now = performance.now();
        const f = frame();
        if (renders === 0) first = now;
        else frames += (f - last + span) % span;
        last = f;
        lastAt = now;
        renders++;
      });
      const started = performance.now();
      while (performance.now() - started < ms || renders < 5)
        await new Promise((r) => setTimeout(r, 50));
      ed._scene.scene.onAfterAnimationsObservable.remove(obs);
      return {
        playing: g.isPlaying,
        frames,
        rate: lastAt > first ? (frames / (lastAt - first)) * 1000 : 0,
        at: (last - g.from) / span,
      };
    }, ms);

  // Started: a library delivers it stopped.
  await expect
    .poll(async () => (await advance(100)).playing, { timeout: 10_000 })
    .toBe(true);
  const full = await advance(1500);
  expect(full.frames, "the rig never moved").toBeGreaterThan(10);

  /*
    Closed at first. Its button on the system bar is a MENU (the character
    builder's pattern): the Time panel's toggle, then the transport. Pressed,
    then "Time panel" in the list, it opens and says what there is to play.
  */
  const button = await page.evaluate(() => {
    const ed = document.querySelector("tosi-ensemble-editor") as unknown as {
      _systemPanels: Map<string, Element & { isOpen: boolean }>;
      _barMenus: Map<string, Element>;
      _scene: { _systemButtonOf: Map<Element, Element> };
    };
    const panel = ed._systemPanels.get("time")!;
    const menu = ed._barMenus.get("time")!;
    const r = ed._scene._systemButtonOf.get(menu)!.getBoundingClientRect();
    return {
      open: panel.isOpen,
      // The panel's own button is off the bar (hidden): the menu has its place.
      ownButton:
        (ed._scene._systemButtonOf.get(panel) as HTMLElement | undefined)
          ?.hidden === false,
      x: r.x + r.width / 2,
      y: r.y + r.height / 2,
    };
  });
  expect(button.open).toBe(false);
  expect(button.ownButton, "the Time panel still has a button").toBe(false);
  await page.mouse.click(button.x, button.y);
  await page.waitForTimeout(500);
  const toggle = await locate(page, "Time panel");
  expect(toggle, "the Time menu has no Time panel row").not.toBeNull();
  await page.mouse.click(toggle!.x + toggle!.w / 2, toggle!.y + toggle!.h / 2);
  await page.waitForTimeout(500);
  expect(
    await page.evaluate(
      () =>
        (
          document.querySelector("tosi-ensemble-editor") as unknown as {
            _systemPanels: Map<string, { isOpen: boolean }>;
          }
        )._systemPanels.get("time")!.isOpen
    ),
    "the menu's Time panel row did not open it"
  ).toBe(true);
  const texts = await allPanelTexts(page);
  expect(
    texts.some((t) => /^Animations \(\d+\)/.test(t)),
    texts.join(" | ")
  ).toBe(true);

  // Slow motion slows the rig (tosijs-3d#128: on its own it did not).
  await page.evaluate(() =>
    (document.querySelector("tosi-ensemble-editor") as Ed).setTimeScale(0.25)
  );
  await advance(200); // let a frame apply it
  const slow = await advance(1500);
  // 0.25 expected; the bounds are wide enough for frame quantization only.
  const slowRatio = slow.rate / full.rate;
  expect(slowRatio, `full ${full.rate}/s, slow ${slow.rate}/s`).toBeLessThan(
    0.4
  );
  expect(slowRatio).toBeGreaterThan(0.15);

  // So does the transport's own speed, on top of the sim's.
  await page.evaluate(() => {
    const ed = document.querySelector("tosi-ensemble-editor") as Ed;
    ed.setTimeScale(1);
    ed.setAnimationSpeed(2);
  });
  await advance(200);
  const fast = await advance(1500);
  // 2 expected. Speed pinned at 1 reads 1 and fails.
  const fastRatio = fast.rate / full.rate;
  expect(fastRatio, `full ${full.rate}/s, fast ${fast.rate}/s`).toBeGreaterThan(
    1.7
  );
  expect(fastRatio).toBeLessThan(2.3);

  // A scrub pauses the clip where it was put, and turns Play off.
  await page.evaluate(() =>
    (document.querySelector("tosi-ensemble-editor") as Ed).scrubAnimations(0.5)
  );
  await advance(200);
  const held = await advance(500);
  expect(held.playing).toBe(false);
  expect(held.frames).toBe(0);
  expect(Math.abs(held.at - 0.5)).toBeLessThan(0.02);
  expect(
    await page.evaluate(
      () => (document.querySelector("tosi-ensemble-editor") as Ed).time.playing
    )
  ).toBe(false);

  /*
    A REBUILD WHILE SCRUBBED (0.10.0 review M2). The rebuild makes new
    groups, never started, and Babylon's `goToFrame` does nothing to a group
    that has not played: the new rig sat at rest while the panel said 0.5.
  */
  const before = await page.evaluate(() => {
    const ed = document.querySelector("tosi-ensemble-editor") as unknown as {
      _built: { pieces: Map<string, { element?: { mesh?: unknown } }> };
      rebuild(o?: { chrome?: boolean }): void;
    };
    const g = (
      ed._built.pieces.get("reactor")!.element!.mesh as {
        metadata: { animationGroups: unknown[] };
      }
    ).metadata.animationGroups[0];
    (window as unknown as { __oldGroup: unknown }).__oldGroup = g;
    ed.rebuild({ chrome: false });
    return !!g;
  });
  expect(before).toBe(true);
  await expect
    .poll(
      () =>
        page.evaluate(() => {
          const ed = document.querySelector(
            "tosi-ensemble-editor"
          ) as unknown as {
            _built: { pieces: Map<string, { element?: { mesh?: unknown } }> };
          };
          const g = (
            ed._built.pieces.get("reactor")?.element?.mesh as
              | { metadata?: { animationGroups?: unknown[] } }
              | undefined
          )?.metadata?.animationGroups?.[0];
          return (
            !!g &&
            g !== (window as unknown as { __oldGroup: unknown }).__oldGroup
          );
        }),
      { message: "the rebuild made no new group", timeout: 30_000 }
    )
    .toBe(true);
  await advance(300);
  const rebuilt = await advance(500);
  expect(rebuilt.playing).toBe(false);
  expect(rebuilt.frames).toBe(0);
  expect(Math.abs(rebuilt.at - 0.5), `at ${rebuilt.at}`).toBeLessThan(0.02);

  // Play resumes it.
  await page.evaluate(() =>
    (document.querySelector("tosi-ensemble-editor") as Ed).playAnimations()
  );
  await advance(200);
  expect((await advance(500)).frames).toBeGreaterThan(5);

  // None of it is the document's.
  expect(
    await page.evaluate(
      () => (document.querySelector("tosi-ensemble-editor") as Ed).dirty
    )
  ).toBe(false);
  expect(realErrors(errors)).toEqual([]);
});
