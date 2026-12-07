import { describe, expect, it } from "bun:test";
import { iconData, iconExists, isRegisteredIcon } from "tosijs-3d";
import { registerEditorTools } from "./tools/built-in.js";
import { registeredCommands, registeredTools } from "./tools/tool-registry.js";
import {
  BAR_COMMANDS,
  EDITOR_ICONS,
  MENU_ICONS,
  PANEL_ICONS,
  PIECE_ROW_ICONS,
  SCENE_RING_ICONS,
  registerEditorIcons,
} from "./ensemble-editor.js";

/*
  AN ICON NAME IS A STRING, AND A WRONG ONE FAILS QUIETLY.

  `iconGlyph` draws a fallback BOX for a name it cannot resolve. That is how
  `cornerUpLeft` shipped as an empty square where Undo should be, with the
  console filling up behind it, reported twice before it was traced.

  The rule this pins CHANGED in tosijs-3d 0.7.6, so the test changed with it.
  Before: only names stored as literal markup resolved, because every mirrored
  name (`cornerUpLeft` is stored as the string `cornerUpRight0f`) failed to
  parse on the texture path. Now the icon language works, and a name is good if
  tosijs-3d can resolve it: its own artwork, a redirect to a variant, or an
  icon a consumer registered. `iconExists()` answers exactly that, and is in
  the barrel now; it also sees the editor's own icons (`EDITOR_ICONS`), which
  `iconData` never will (registering copies into a separate map).
*/

const KNOWN = iconData as unknown as Record<string, string>;

registerEditorTools();
registerEditorIcons();

const iconsInUse = (): Array<{ owner: string; icon: string }> => [
  ...registeredTools().map((t) => ({
    owner: `tool:${t.name}`,
    icon: t.icon ?? "",
  })),
  ...registeredCommands().map((c) => ({
    owner: `command:${c.name}`,
    icon: c.icon ?? "",
  })),
  // The piece list's row menu, which no registry knows about — its glyphs are
  // chosen at the call site and would otherwise be the only unchecked ones in
  // the editor.
  ...Object.entries(PIECE_ROW_ICONS).map(([name, icon]) => ({
    owner: `piece-row:${name}`,
    icon,
  })),
  // The system panels' bar buttons.
  ...Object.entries(PANEL_ICONS).map(([name, icon]) => ({
    owner: `panel:${name}`,
    icon,
  })),
  // The bar menus' items (Time, Ensemble).
  ...Object.entries(MENU_ICONS).map(([name, icon]) => ({
    owner: `menu:${name}`,
    icon,
  })),
  // The scene ring's slices (a press and hold on the ground).
  ...Object.entries(SCENE_RING_ICONS).map(([name, icon]) => ({
    owner: `scene-ring:${name}`,
    icon,
  })),
];

describe("icon names", () => {
  it("has a real icon table to check against", () => {
    // Guards the guard: if the upstream shape changes, every assertion below
    // could pass vacuously against an empty object.
    expect(Object.keys(KNOWN).length).toBeGreaterThan(50);
    expect("cornerUpRight" in KNOWN).toBe(true);
  });

  it("uses only names icon-data knows", () => {
    const unknown = iconsInUse()
      .filter(({ icon }) => icon !== "")
      .filter(({ icon }) => !iconExists(icon));
    expect(unknown).toEqual([]);
  });

  it("registers its own icons without replacing one of tosijs-3d's", () => {
    // `registerIcons` replaces an existing name silently, so a name of ours
    // that upstream later ships would quietly swap its artwork everywhere.
    for (const name of Object.keys(EDITOR_ICONS)) {
      expect([name, name in KNOWN]).toEqual([name, false]);
      expect([name, isRegisteredIcon(name)]).toEqual([name, true]);
    }
  });

  it("gives every bar button its own glyph, and none the test checklist's", () => {
    // tosijs-3d puts the dev server's test checklist on the bar as
    // `checkSquare` (b3d-checklist, 0.13.2). Properties wore it too, so a
    // posted list showed two identical buttons side by side, and two
    // identical slices in the system ring.
    // The bar holds the tools (tosijs-3d 0.14.0's `barTools`), Undo and
    // Redo, then the panels.
    const icons = [
      ...registeredTools().map((t) => t.icon ?? ""),
      ...BAR_COMMANDS.map(
        (name) => registeredCommands().find((c) => c.name === name)?.icon ?? ""
      ),
      ...Object.values(PANEL_ICONS),
    ];
    expect(icons).not.toContain("");
    expect(new Set(icons).size).toBe(icons.length);
    expect(icons).not.toContain("checkSquare");
  });

  it("can reach a mirrored name, which 0.7.6 fixed", () => {
    // Undo depends on this one. If it ever regresses, Undo silently becomes a
    // box again — which is precisely how this started.
    expect("cornerUpLeft" in KNOWN).toBe(true);
  });

  it("mirrors undo horizontally from redo", () => {
    // `cornerUpLeft` is `cornerUpRight` mirrored — equivalently a 180° turn of
    // `cornerDownRight`. Undo is the mirrored name, so if the icon language
    // regresses upstream this is the assertion that catches it.
    const by = (name: string) =>
      iconsInUse().find((i) => i.owner === `command:${name}`)?.icon;
    expect([by("undo"), by("redo")]).toEqual(["cornerUpLeft", "cornerUpRight"]);
  });
});
