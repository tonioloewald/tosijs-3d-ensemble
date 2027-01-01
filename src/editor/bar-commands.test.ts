import { afterEach, describe, expect, it } from "bun:test";
import { ensembleEditor, RING_COMMANDS } from "./ensemble-editor.js";
import { registerEditorTools } from "./tools/built-in.js";
import { registerCommand, unregisterCommand } from "./tools/tool-registry.js";

/*
  A CONSUMER'S COMMAND IS A BAR BUTTON, AS UNDO AND REDO ARE (0.11.0
  review, board #6252).

  Through 0.10.0 the Tools panel listed every registered command. When the
  tools moved to the system bar, only a fixed Undo and Redo went with them:
  a command registered under any other name was stored and never shown or
  run, with nothing reported, while the docs still said it appeared "in
  the palette". So: every registered command but the piece ring's is a bar
  action, and one registered after the editor mounted joins the bar at the
  next render.

  An editor with no Babylon scene: a bare element stands in for its
  `<tosi-b3d>`, as in `bar-menus.test.ts`; the bar's buttons are
  `<tosi-b3d-panel>`s inserted into it. It is in the document, because a
  panel takes its title only once connected. A bar action runs
  `whenPressed` when pressed (tosijs-3d's `barAction`).
*/
type Action = HTMLElement & { title: string; whenPressed?: () => void };
type Ed = HTMLElement & {
  _scene: HTMLElement;
  _syncBarTools(): void;
  _barActions: Action[];
};

const scenes: HTMLElement[] = [];
const make = (): Ed => {
  registerEditorTools();
  const ed = ensembleEditor() as unknown as Ed;
  ed._scene = document.createElement("div");
  document.body.append(ed._scene);
  scenes.push(ed._scene);
  return ed;
};
const titles = (ed: Ed) => ed._barActions.map((a) => a.title);

afterEach(() => {
  unregisterCommand("probe");
  unregisterCommand("probe-off");
  for (const scene of scenes.splice(0)) scene.remove();
});

describe("commands on the system bar", () => {
  it("Undo and Redo are bar actions, the piece ring's commands are not", () => {
    const ed = make();
    ed._syncBarTools();
    expect(titles(ed)).toEqual(["Undo", "Redo"]);
    for (const name of RING_COMMANDS)
      expect(titles(ed).map((t) => t.toLowerCase())).not.toContain(name);
  });

  it("a command registered after the editor mounted is a bar action that runs", () => {
    const ed = make();
    ed._syncBarTools();
    let ran = 0;
    registerCommand({
      name: "probe",
      label: "Probe",
      icon: "star",
      run: () => ran++,
    });
    ed._syncBarTools(); // the next render
    const probe = ed._barActions.find((a) => a.title === "Probe");
    expect(probe, "the registered command has no bar button").toBeTruthy();
    expect(ed._scene.contains(probe!)).toBe(true);
    probe!.whenPressed!();
    expect(ran).toBe(1);
    // Undo and Redo keep their place ahead of it.
    expect(titles(ed)).toEqual(["Undo", "Redo", "Probe"]);
  });

  it("a command that can't run does nothing when pressed (a bar action can't be greyed yet)", () => {
    const ed = make();
    let ran = 0;
    registerCommand({
      name: "probe-off",
      label: "Off",
      enabled: () => false,
      run: () => ran++,
    });
    ed._syncBarTools();
    ed._barActions.find((a) => a.title === "Off")!.whenPressed!();
    expect(ran).toBe(0);
  });

  it("an unregistered command leaves the bar at the next render", () => {
    const ed = make();
    registerCommand({ name: "probe", label: "Probe", run: () => {} });
    ed._syncBarTools();
    expect(titles(ed)).toContain("Probe");
    unregisterCommand("probe");
    ed._syncBarTools();
    expect(titles(ed)).not.toContain("Probe");
  });
});
