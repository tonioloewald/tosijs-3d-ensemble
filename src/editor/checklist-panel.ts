/*
  THE TEST CHECKLIST STAYS BESIDE THE EDITOR'S PANELS: a stopgap for
  tosijs-3d #4717.

  tosijs-3d puts a dev server's test checklist on the scene's system bar
  (0.13.2) as an EXCLUSIVE panel, and in a headset a trigger press with no
  UI under it closes every exclusive panel and is spent doing so. A
  checklist is open because its reader is trying the editor, so a press on
  a piece or a handle only closed it. A long press still selected, through
  the piece ring. The owner, in a headset (2026-12-04): "it took a long
  click to select items in a scene and the manipulator wouldn't work."
  Measured in the emulator: with the list open, a quick press on a piece no
  panel covered selected nothing and closed the list; the next one selected.

  tosijs-3d reads a panel's `exclusive` from its element at every press
  (`toSpec()`), so turning it off as the panel appears is enough. Delete
  this module when the checklist panel is `exclusive: 'off'` upstream.
*/

/** The checklist's icon on the bar, which no editor panel wears (icon-names.test.ts). */
export const CHECKLIST_ICON = "checkSquare";
/** The title tosijs-3d gives the scene's checklist panel. */
export const CHECKLIST_TITLE = "Test checklist";

type PanelLike = Element & {
  title?: string;
  icon?: string;
  exclusive?: unknown;
};

const isChecklistPanel = (el: Element): el is PanelLike =>
  el.tagName === "TOSI-B3D-PANEL" &&
  ((el as PanelLike).icon === CHECKLIST_ICON ||
    (el as PanelLike).title === CHECKLIST_TITLE);

/**
 * Keep the scene's test checklist panel non-exclusive, now and whenever
 * tosijs-3d adds it (it does once a list is posted). Returns the undo.
 */
export function keepChecklistBeside(b3d: Element): () => void {
  const besides = (el: Element) => {
    if (isChecklistPanel(el) && el.exclusive !== "off") el.exclusive = "off";
    for (const inner of Array.from(el.querySelectorAll("tosi-b3d-panel")))
      if (isChecklistPanel(inner) && inner.exclusive !== "off")
        inner.exclusive = "off";
  };
  besides(b3d);
  const watch = new MutationObserver((records) => {
    for (const record of records)
      for (const node of Array.from(record.addedNodes))
        if (node instanceof Element) besides(node);
  });
  watch.observe(b3d, { childList: true, subtree: true });
  return () => watch.disconnect();
}
