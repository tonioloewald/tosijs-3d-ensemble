import { describe, expect, it } from "bun:test";
import { barOptions, ensembleEditor } from "./ensemble-editor.js";
import type { BarMenuOption } from "tosijs-3d";
import { registerEditorTools } from "./tools/built-in.js";
import { registerSceneFeatures } from "../runtime/features-scene.js";

/*
  A PANEL'S BUTTON AS A MENU (the character builder's Animation menu): the
  panel's toggle, then the commands it is reached for. Flat a list under
  the bar, in a headset a sub-ring of the system ring. These check what the
  menus offer; tests/time-panel.pw.ts presses one in a real scene.
*/
type Menus = HTMLElement & {
  time: { playing: boolean; speed: number; stopped: string[] };
  _timeMenu(): BarMenuOption[];
  _fileMenu(): BarMenuOption[];
  _store_: unknown;
  _storeEntries: Array<{ id: string; name?: string }>;
  _storeId: string | null;
  _storeHistory: Array<{ revision: string; at?: string; message?: string }>;
  _animatedPieces(): Map<string, unknown[]>;
};
const labels = (items: BarMenuOption[]) =>
  items.map((i) => (i.separator ? "—" : i.label));
const make = () => {
  registerEditorTools();
  registerSceneFeatures();
  const ed = ensembleEditor() as unknown as Menus;
  (ed as unknown as { _scene: unknown })._scene = Object.assign(
    document.createElement("div"),
    { timeScale: 1 }
  );
  return ed;
};

describe("barOptions", () => {
  it("keeps a ring's choices: labels, icons, ticks, greys and sub-lists", () => {
    let picked = "";
    const out = barOptions([
      { label: "a", icon: "play", handleSelect: () => (picked = "a") },
      { label: "b", disabled: true, checked: true },
      {
        label: "c",
        items: () => [{ label: "d", handleSelect: () => (picked = "d") }],
      },
    ]);
    expect(
      out.map(({ label, icon, disabled, checked }) => [
        label,
        icon,
        disabled,
        checked,
      ])
    ).toEqual([
      ["a", "play", undefined, undefined],
      ["b", undefined, true, true],
      ["c", undefined, undefined, undefined],
    ]);
    out[0]!.handleSelect!();
    expect(picked).toBe("a");
    const sub = out[2]!.items as () => BarMenuOption[];
    expect(sub().map((o) => o.label)).toEqual(["d"]);
    sub()[0]!.handleSelect!();
    expect(picked).toBe("d");
  });
});

describe("the Time menu", () => {
  it("is the scene ring's time choices, in the same order", () => {
    const ed = make();
    ed._animatedPieces = () => new Map([["rock", [{}]]]);
    const menu = ed._timeMenu();
    expect(labels(menu)).toEqual([
      "Pause animations",
      "—",
      "Speed",
      "Pause at",
      "Sim speed",
      "—",
      "Animate all",
    ]);
    // Animate all keeps its place, greyed while nothing is stopped.
    expect(menu.at(-1)!.disabled).toBe(true);
    menu[0]!.handleSelect!();
    expect(ed.time.playing).toBe(false);
    expect(ed._timeMenu()[0]!.label).toBe("Animate");
    const speeds = (ed._timeMenu()[2]!.items as () => BarMenuOption[])();
    speeds.find((o) => o.label === "2×")!.handleSelect!();
    expect(ed.time.speed).toBe(2);
    expect(
      (ed._timeMenu()[2]!.items as () => BarMenuOption[])().find(
        (o) => o.checked
      )?.label
    ).toBe("2×");
  });
});

describe("the Ensemble menu", () => {
  it("without a store: New, Open file…, Download, and the AO preview", () => {
    const ed = make();
    expect(labels(ed._fileMenu())).toEqual([
      "New",
      "Open file…",
      "Download",
      "—",
      "Ambient occlusion",
    ]);
  });

  it("with a store: Open its documents, Save once one is open, History when kept", () => {
    const ed = make();
    ed._store_ = {};
    ed._storeEntries = [{ id: "a.json", name: "harbour" }, { id: "b.json" }];
    let menu = ed._fileMenu();
    expect(labels(menu)).toEqual([
      "New",
      "Open file…",
      "Download",
      "—",
      "Open",
      "Save",
      "History",
      "—",
      "Ambient occlusion",
    ]);
    const by = (label: string) => menu.find((o) => o.label === label)!;
    // Nothing stored is open yet, and there is no history: greyed, in place.
    expect([by("Save").disabled, by("History").disabled]).toEqual([true, true]);
    const open = (by("Open").items as () => BarMenuOption[])();
    expect(open.map((o) => o.label)).toEqual(["harbour", "b.json"]);
    ed._storeId = "a.json";
    ed._storeHistory = [{ revision: "abcdef1234", message: "first" }];
    menu = ed._fileMenu();
    expect([by("Save").disabled, by("History").disabled]).toEqual([
      false,
      false,
    ]);
    expect(
      (by("Open").items as () => BarMenuOption[])().find((o) => o.checked)
        ?.label
    ).toBe("harbour");
  });
});
