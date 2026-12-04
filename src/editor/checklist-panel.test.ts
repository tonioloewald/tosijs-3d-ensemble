import { describe, expect, test } from "bun:test";
import {
  CHECKLIST_ICON,
  CHECKLIST_TITLE,
  keepChecklistBeside,
} from "./checklist-panel.js";

/*
  The stopgap for tosijs-3d #4717: the scene's test checklist panel must not
  be exclusive, or in a headset a press on the scene closes it and selects
  nothing. Measured as the property tosijs-3d reads at each press.
*/
type Panel = HTMLElement & {
  title: string;
  icon?: string;
  exclusive?: unknown;
};

const panel = (props: Partial<Panel>): Panel => {
  const el = document.createElement("tosi-b3d-panel") as Panel;
  Object.assign(el, { exclusive: "on", ...props });
  return el;
};

const settle = () => new Promise((r) => setTimeout(r, 0));

describe("keepChecklistBeside", () => {
  test("turns off exclusive on a checklist panel already there", () => {
    const b3d = document.createElement("tosi-b3d");
    const list = panel({ title: CHECKLIST_TITLE, icon: CHECKLIST_ICON });
    b3d.append(list);
    const undo = keepChecklistBeside(b3d);
    expect(list.exclusive).toBe("off");
    undo();
  });

  test("turns it off on one added later, however deep", async () => {
    const b3d = document.createElement("tosi-b3d");
    const undo = keepChecklistBeside(b3d);
    const list = panel({ title: CHECKLIST_TITLE });
    const wrapper = document.createElement("div");
    wrapper.append(list);
    b3d.append(wrapper);
    await settle();
    expect(list.exclusive).toBe("off");
    undo();
  });

  test("knows it by its icon when the title differs", async () => {
    const b3d = document.createElement("tosi-b3d");
    const undo = keepChecklistBeside(b3d);
    const list = panel({ title: "Checks", icon: CHECKLIST_ICON });
    b3d.append(list);
    await settle();
    expect(list.exclusive).toBe("off");
    undo();
  });

  test("leaves every other panel as it is", async () => {
    const b3d = document.createElement("tosi-b3d");
    const undo = keepChecklistBeside(b3d);
    const settings = panel({ title: "Inventory", icon: "backpack" });
    b3d.append(settings);
    await settle();
    expect(settings.exclusive).toBe("on");
    undo();
  });

  test("stops watching once undone", async () => {
    const b3d = document.createElement("tosi-b3d");
    keepChecklistBeside(b3d)();
    const list = panel({ title: CHECKLIST_TITLE, icon: CHECKLIST_ICON });
    b3d.append(list);
    await settle();
    expect(list.exclusive).toBe("on");
  });
});
