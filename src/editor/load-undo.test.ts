import { describe, expect, it } from "bun:test";
import { ensembleEditor } from "./ensemble-editor.js";

/*
  A NEW DOCUMENT IS NOT AN UNDO STEP (the owner, from the 2026-12-11
  checklist: "Undo removes the scene which it probably shouldn't. Redo
  restores it though.").

  Handing the editor a document writes the store and clears the history at
  once, but the store tells its observer on the next frame. The observer's
  snapshot was still the document before (on a fresh page, the empty one),
  so it saw a change and recorded that document as a step: the first Undo
  emptied the scene, and after Open file it brought back the previous
  ensemble, which `_setDocument` says history must never cross into.

  The observer is attached only when a scene mounts. `_watchDocument` is the
  mount's own wiring, so it is called here directly instead of copied.
*/

interface Doc {
  name: string;
  pieces: Array<{ id: string; at: number[] }>;
}
type Ed = HTMLElement & {
  ensemble: Doc;
  edit(d: string, m: (e: Doc) => void): void;
  canUndo(): boolean;
  undo(): void;
  _watchDocument(): void;
};

const cove = (): Doc => ({
  name: "cove",
  pieces: [
    { id: "crate", at: [0, 0, 0] },
    { id: "barrel", at: [2, 0, 0] },
  ],
});
// tosijs notifies on a frame; 80 ms covers it here (tosi-store.test.ts).
const frames = () => new Promise((r) => setTimeout(r, 80));

function watched(): Ed {
  const ed = ensembleEditor() as unknown as Ed;
  ed._watchDocument();
  return ed;
}

describe("a new document is not an undo step", () => {
  it("the first document leaves nothing to undo", async () => {
    const ed = watched();
    ed.ensemble = cove();
    await frames();
    expect(ed.canUndo()).toBe(false);
    ed.undo();
    expect(ed.ensemble.pieces.map((p) => p.id)).toEqual(["crate", "barrel"]);
  });

  it("an edit is still a step, and undoing it keeps the document", async () => {
    // The control: the observer still records what it should.
    const ed = watched();
    ed.ensemble = cove();
    await frames();
    ed.edit("move crate", (e) => {
      e.pieces[0]!.at = [5, 0, 0];
    });
    await frames();
    expect(ed.canUndo()).toBe(true);
    ed.undo();
    await frames();
    expect(ed.ensemble.pieces[0]!.at).toEqual([0, 0, 0]);
    expect(ed.ensemble.pieces).toHaveLength(2);
    expect(ed.canUndo()).toBe(false);
  });

  it("rounding a document as it arrives is not a step either", async () => {
    // The observer rounds every feature value (3 places by default). Done on
    // the next frame, the unrounded document became a step that changed
    // nothing you could see.
    const ed = watched();
    const doc = cove() as Doc & {
      pieces: Array<{ features?: Record<string, Record<string, number>> }>;
    };
    doc.pieces[0]!.features = { probe: { amount: 0.123456789 } };
    ed.ensemble = doc;
    await frames();
    expect(ed.canUndo()).toBe(false);
    const p = ed.ensemble.pieces[0] as { features?: Record<string, unknown> };
    expect(p.features).toEqual({ probe: { amount: 0.123 } });
  });

  it("opening another document does not reach back into the first", async () => {
    const ed = watched();
    ed.ensemble = cove();
    await frames();
    ed.edit("move crate", (e) => {
      e.pieces[0]!.at = [5, 0, 0];
    });
    ed.ensemble = { name: "other", pieces: [{ id: "tower", at: [0, 0, 0] }] };
    await frames();
    expect(ed.canUndo()).toBe(false);
    ed.undo();
    expect(ed.ensemble.name).toBe("other");
  });
});
