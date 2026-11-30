import { afterEach, describe, expect, it } from "bun:test";
import { ensembleEditor } from "./ensemble-editor.js";

/*
  WITH NO STORE, KEEPING THE DOCUMENT CLEARS `dirty` (0.10.0 review M1).

  Since #3495 an editor with no store compares the document against how it
  arrived, but only the store's Save ever refreshed that baseline: on a site
  with no store the mark came on at the first edit and nothing cleared it,
  and a host guarding unload on `dirty` asked again right after its own
  `handleSave` succeeded. An editor that is never connected builds nothing,
  so all of this is plain state.
*/

interface Doc {
  name: string;
  version?: number;
  pieces: Array<{ id: string; at: number[] }>;
}
type Ed = HTMLElement & {
  ensemble: Doc;
  dirty: boolean;
  handleSave: ((doc: Doc) => void | Promise<void>) | null;
  save(): Promise<void>;
  saveLocal(): void;
  saveFile(): void;
  load(url: string): Promise<void>;
  edit(d: string, m: (e: Doc) => void): void;
};

const doc = (): Doc => ({
  name: "cove",
  version: 1,
  pieces: [{ id: "crate", at: [0, 0, 0] }],
});
const move = (ed: Ed, x: number) =>
  ed.edit("move crate", (e) => {
    e.pieces[0]!.at = [x, 0, 0];
  });

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
  localStorage.clear();
});

describe("dirty with no store (0.10.0 review M1)", () => {
  it("a handed-over document is clean, an edit dirties it, a host save cleans it", async () => {
    const ed = ensembleEditor() as unknown as Ed;
    const saved: Doc[] = [];
    ed.handleSave = async (d) => {
      saved.push(d);
    };
    ed.ensemble = doc();
    expect(ed.dirty).toBe(false);
    move(ed, 3);
    expect(ed.dirty).toBe(true);
    await ed.save();
    expect(saved[0]!.pieces[0]!.at).toEqual([3, 0, 0]);
    expect(ed.dirty).toBe(false);
  });

  it("a host save that rejects leaves the document dirty", async () => {
    const ed = ensembleEditor() as unknown as Ed;
    ed.handleSave = async () => {
      throw new Error("disk full");
    };
    ed.ensemble = doc();
    move(ed, 3);
    await expect(ed.save()).rejects.toThrow("disk full");
    expect(ed.dirty).toBe(true);
  });

  it("an edit made while the host is saving stays unsaved", async () => {
    const ed = ensembleEditor() as unknown as Ed;
    let release = () => {};
    ed.handleSave = () => new Promise<void>((r) => (release = r));
    ed.ensemble = doc();
    move(ed, 3);
    const saving = ed.save();
    move(ed, 7);
    release();
    await saving;
    expect(ed.dirty).toBe(true);
  });

  it("Download and a browser save each count as keeping the document", () => {
    const ed = ensembleEditor() as unknown as Ed;
    ed.ensemble = doc();
    move(ed, 3);
    expect(ed.dirty).toBe(true);
    ed.saveFile();
    expect(ed.dirty).toBe(false);
    move(ed, 4);
    expect(ed.dirty).toBe(true);
    ed.saveLocal();
    expect(ed.dirty).toBe(false);
  });

  it("a document fetched by url, never stored, is clean when it lands", async () => {
    const text = JSON.stringify(doc());
    globalThis.fetch = (async () =>
      new Response(text, {
        headers: { "content-type": "application/json" },
      })) as unknown as typeof fetch;
    const ed = ensembleEditor() as unknown as Ed;
    await ed.load("/ensembles/cove.json");
    expect(ed.ensemble.name).toBe("cove");
    expect(ed.dirty).toBe(false);
    move(ed, 3);
    expect(ed.dirty).toBe(true);
  });
});
