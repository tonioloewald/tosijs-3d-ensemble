/*#
# Schema-driven panels

The editor must not know what `destroyable` *means* — only how to render an
editor for it from a description. Same for a tool's options. So there is **one**
renderer, JSON Schema in, SVG UI widgets out, and it serves both.

```typescript
const panel = schemaPanel({
  schema: turretSchema,
  values: piece.features.turret,
  handleChange: (key, value) => edit(`turret ${key}`, () => { ... }),
})
```

Two hand-rolled panels would drift apart inside a week — the tool panel would
grow a nicer number field, the property panel would grow a better label, and
neither would get the other. Building it once is also what makes a consumer's
feature a first-class citizen: it renders because it has a schema, not because
someone added a case for it.

## Disposing a panel

A bound row subscribes to its box, so a panel holds subscriptions until it
is let go: call `panel.dispose()` when you drop it. Folding a section is
handled inside (the panel rebuilds, releasing the rows it drops), and the
`dispose` of the panel you hold releases whichever panel is current.

## Widget mapping

| schema | widget |
|---|---|
| `number` with `minimum`/`maximum` | `slider3d` |
| `boolean` | `toggle3d` |
| `string` with `enum` | `select3d` |
| `string` | `inputField` (an SVG keyboard, so it works in a headset) |

`x-unit` joins the VALUE for a picker and the label otherwise, because a number
without its unit is how a
range of 260 metres gets typed into a field that wanted kilometres.

A slider ALSO carries it into the readout, along with the wavelength where the
schema says the number is a frequency (`x-wavelength`) — so `terrain.grossScale`
reads `0.015 1/m ≈66.7 m` rather than `0.015`. That one is tosijs-3d's own
annotation on its own most misleading field: a thing called a scale that gets
smaller as the hills get bigger.

⚠️ The readout only appears while a pointer is on the control
(`slider3d`'s default `showValue: 'peek'`), so it is invisible to a text scrape
at rest. `tests/schema-readout.pw.ts` hovers a real one.

Anything unrecognised renders as a **disabled label showing the value**, not
nothing: a field an author cannot see is a field they will assume is unset.
A property marked `readOnly: true` (JSON Schema's own keyword) renders the
same way, deliberately.

## Sections

A schema may group its properties: `x-sections: [{ title, icon?, keys }]`,
tosijs-3d's own spelling (0.8.9, tosijs-3d#98, ours) — so its sky, water and
cloud deck arrive sectioned, and a consumer's feature uses the same shape.
Each section gets a collapsible header and the host folds the rows with
tosijs-3d's `foldSections` (0.8.8, our #99). Properties in no section come
first and always show. The first section starts open, the rest folded; what
you open is remembered. The sky is the reason: 30 fields in one column before.
*/
/*{"parent":"Internals","order":7}*/
import {
  foldSections,
  colorPicker3d,
  iconGrid3d,
  label3d,
  panel3d,
  select3d,
  slider3d,
  toggle3d,
  ui,
  curve3d,
  curveProgram3d,
  lightEditor3d,
} from "tosijs-3d";
import type { Panel3d } from "tosijs-3d";
import {
  DEFAULT_TOOL_CELLS,
  TOOL_CELLS,
  resolveToolCells,
} from "./tools/transform.js";
import type { FeatureSchema } from "../format/registry.js";

export interface PropertySpec {
  type?: string;
  title?: string;
  /** JSON Schema's own: shown as its value, with no control and no binding. */
  readOnly?: boolean;
  description?: string;
  enum?: Array<string | number>;
  /**
   * Display names for particular enum VALUES, keyed by the value as a string.
   *
   * For the cases where the number is not the word: a snap of `0` means "Off",
   * and showing the digit invites the reader to wonder what zero-metre snapping
   * does. Only the values named here are relabelled; the rest render as
   * themselves, so a table stays readable as a table.
   */
  "x-labels"?: Record<string, string>;
  minimum?: number;
  maximum?: number;
  /** JSON Schema's step: the slider moves in multiples of it. */
  multipleOf?: number;
  default?: unknown;
  "x-unit"?: string;
  "x-widget"?: string;
  /**
   * JSON Schema's own annotation, which is what tosijs-3d's scene schemas use
   * (`format: 'color'`). `pick()` translates it into `x-widget` on the way in;
   * this is here for a schema that did not come through `pick()` — a
   * consumer's own feature, or one written straight against JSON Schema.
   */
  format?: string;
  /** Which domain a `curve` field is in: `profile`, `falloff` or `radial`. */
  "x-curve-kind"?: string;
  /**
   * Show this property only while the other options match.
   *
   * `{'x-requires': {cell: 2}}` hides a field unless cell 2 is lit;
   * `{anyCell: [1, 2, 3]}` needs any of them. Plain keys still compare against
   * the option's value, and an ARRAY there means one of.
   *
   * Without it a panel contradicts itself. The select tool showed "Move: on"
   * beside "Mode: select", so an author switched a control that could not act,
   * saw the camera orbit instead, and reasonably concluded transforms were
   * broken. A control that cannot act should not be on screen claiming to be
   * on — and an angle snap has nothing to say to a tool that is not turning
   * anything.
   */
  "x-requires"?: Record<string, unknown>;
  /**
   * Decimal places to store, overriding the default three.
   *
   * Read by the editor when the value lands in the document, not here — the
   * widget shows whatever the pointer is doing, and only what is KEPT needs
   * rounding. See `format/round.ts`.
   */
  "x-precision"?: number;
  /**
   * Slider scale — `"log"` or `"log2"` where a field spans decades.
   *
   * A linear track is the wrong instrument for a quantity whose useful values
   * cover orders of magnitude: terrain's `grossScale` ran 1..1,000,000 with its
   * default at 0.4% of the travel, so every value anybody wanted lived in the
   * first few pixels. Owner: "a lot of the slider ranges for the terrain are
   * pathological. A whole bunch of the values do all their useful work between
   * 0 and 1" — of the track, which is exactly what this fixes.
   *
   * ⚠️ A log scale cannot represent zero. It used to fall back to LINEAR for a
   * range including zero, silently, so a field whose zero MEANS something
   * (`reach: 0` is "auto", `realtimeScale: 0` is a still sky) had to keep a
   * tightened linear range. `x-zero-stop` ends that split — see below.
   */
  "x-scale"?: "linear" | "log" | "log2";
  /** Named values on the track (an effect's dormant / erupting). */
  "x-stops"?: Array<{ value: number; label: string }>;
  /** Worked out from another field when unset (a crater from a radius). */
  "x-derived"?: { from: string; scale: number };
  /**
   * A log slider whose handle CATCHES at zero, rather than approaching it
   * asymptotically and never arriving.
   *
   * The case is a decade-spanning quantity with a real off — a sky's
   * `realtimeScale`, fog density, any rate — where zero is often the DEFAULT.
   * Without it the default becomes unreachable the moment you touch the
   * control, which is worse than the cramped linear track it replaced. `min`
   * then means the log FLOOR, the smallest non-zero value.
   *
   * ✅ tosijs-3d@0.8.0 (#62, ours). tosijs-3d's own `skyboxSchema()` and
   * `fogSchema()` already spell their fields this way, so adopting
   * `scene-schemas` brought it with them and retired the named-decade cyclers
   * that stood in for it.
   */
  "x-zero-stop"?: boolean;
  /**
   * The value is a spatial FREQUENCY, so the number a person thinks in is its
   * RECIPROCAL — a wavelength.
   *
   * The most misleading shape in tosijs-3d's scene schemas: terrain's
   * `grossScale` is called a scale and gets SMALLER as the hills get BIGGER.
   * Owner, filing it: _"it's not at all obvious when a scale is actually a
   * frequency and where the useful values are."_
   *
   * Read by `numberReadout`, which puts the wavelength beside the value:
   * `0.015 1/m ≈66.7 m`. The reciprocal UNIT is parsed out of `x-unit` —
   * `1/m` gives `m` — because the schema already says it and a second
   * annotation would be a second thing to keep in sync.
   */
  "x-wavelength"?: boolean;
  /**
   * The sub-range of `[minimum, maximum]` where the values anybody wants live.
   *
   * Drawn as a shaded band on the slider's track (`slider3d`'s `useful`,
   * tosijs-3d 0.8.4, our #83); the handle still reaches both ends. For 0.3.x
   * this was declared and deliberately NOT rendered, because narrowing the
   * track would have made a documented range unreachable and there was
   * nowhere else to put it.
   */
  "x-useful"?: [number, number];
}

/** One of a schema's `x-sections`: a caption, an icon, and its keys in order. */
export interface SchemaSection {
  title: string;
  icon?: string;
  keys: string[];
}

/**
 * A schema's keys in PANEL order, with each section's header before its keys.
 *
 * Keys in no section come first: they are rows before any header, which
 * `foldSections` always shows. Then each section in the schema's order, its
 * keys in the section's order, skipping keys the schema does not have — a
 * feature `pick()`s a subset of an upstream schema whose sections name all of
 * it — and skipping a section left with none.
 */
export function panelOrder(
  schema: FeatureSchema | undefined
): Array<{ key: string } | { section: SchemaSection }> {
  const properties = (schema?.properties ?? {}) as Record<string, unknown>;
  const sections = (schema?.["x-sections"] ?? []) as SchemaSection[];
  const claimed = new Set(sections.flatMap((s) => s.keys));
  const out: Array<{ key: string } | { section: SchemaSection }> = Object.keys(
    properties
  )
    .filter((k) => !claimed.has(k))
    .map((key) => ({ key }));
  for (const section of sections) {
    const keys = section.keys.filter((k) => k in properties);
    if (!keys.length) continue;
    out.push({ section }, ...keys.map((key) => ({ key })));
  }
  return out;
}

/**
 * Round to about four significant digits and print the shortest exact form.
 *
 * Not `toFixed` with a constant: this serves a control that spans decades, so
 * four DECIMALS would round 0.0001234 to 0.0001 and anything smaller to zero —
 * destroying the end of the range a log scale exists to reach. And not raw
 * `String(v)` either, because exponentiating a float leaves 0.015 looking like
 * 0.014999999999999999.
 */
const sig = (v: number): string => {
  if (!Number.isFinite(v)) return String(v);
  if (v === 0) return "0";
  const a = Math.abs(v);
  const decimals =
    a >= 100
      ? 0
      : a >= 10
        ? 1
        : a >= 1
          ? 2
          : Math.min(8, 3 - Math.floor(Math.log10(a)));
  return String(Number(v.toFixed(decimals)));
};

/**
 * The readout for a number field: the value, its unit, and — for a spatial
 * frequency — the wavelength.
 *
 * Only used where the schema has something to add (`x-unit` or
 * `x-wavelength`). Everywhere else `slider3d`'s own step-derived formatting is
 * already right, and overriding it for every number would be changing a
 * hundred readouts to fix two.
 */
export function numberReadout(spec: PropertySpec, v: number): string {
  const unit = spec["x-unit"] ?? "";
  const head = unit ? `${sig(v)} ${unit}` : sig(v);
  if (!spec["x-wavelength"] || !Number.isFinite(v) || v === 0) return head;
  // `1/m` → `m`. A unit that is not a reciprocal still gets the number.
  const recip = /^1\/(.+)$/.exec(unit)?.[1] ?? "";
  return `${head} ≈${sig(1 / v)}${recip ? ` ${recip}` : ""}`;
}

export interface SchemaPanelOptions {
  schema: FeatureSchema | undefined;
  values: Record<string, unknown>;
  handleChange: (key: string, value: unknown) => void;
  /**
   * A BOX for a property — a tosijs leaf with `.value` and `.observe()`.
   *
   * Hand one over and the widget binds to it: `boundValue` in widgets3d reads
   * and writes THROUGH the store and updates the widget in place when the value
   * changes elsewhere. Nothing here re-renders, because nothing needs to.
   *
   * This is the whole point, and it is what tosijs is for. The model is
   * observant, not reactive — a write queues an rAF update that touches the one
   * bound node that changed, it checks whether the value is actually new before
   * bothering anybody, and it is heavily tested. Measured: 50 writes to one path
   * produce 1 notification. Re-rendering a panel to show a number is doing that
   * work again, worse.
   *
   * Return `undefined` for a key with no stable address and the widget falls
   * back to a plain value plus `handleChange`, which is what tool options do — they
   * are not part of the document, so they have no path to bind to.
   */
  box?: (key: string) => BoxLike | undefined;
  /**
   * OUT: the keys whose widget actually ended up bound to a box.
   *
   * A caller that skips its own write for bound fields has to know which those
   * are, and the only honest source is what happened here — a caller that
   * re-derives the rule from `boundIfSet` is asserting that every branch which
   * receives a box also USES it, and one branch does not.
   *
   * ⚠️ That is not hypothetical: `ui.inputField` types `value` as `string`, so
   * the string/colour branch cannot bind at all. Re-deriving the rule made
   * every already-set string and colour field a silent no-op — the caller
   * declined to write because a box existed, and the widget never wrote
   * through it. Ten fields across the scene schemas, including two that
   * shipped samples set on open.
   *
   * Filled synchronously during the call, so it is complete before any widget
   * callback can fire.
   */
  boundKeys?: Set<string>;
  /**
   * OUT: the `InputField`s this call created, for the caller's `fieldGroup`.
   *
   * ⚠️ **A field outside the group is not merely unfocusable — it steals
   * nothing and the keystroke goes somewhere else.** tosijs-3d's
   * `fieldGroup.attach()` sets a module-global that makes the window key
   * listener return early, and `handleKey` routes only to the GROUP's own
   * active field. Tapping an ungrouped field lights its caret and sets the
   * module-global, but never moves `group.active` — so with a piece selected,
   * typing `123` into a colour field committed `x: 1123` on the piece's
   * position vector. Two lit carets, and the characters went to the wrong one.
   *
   * So a caller that builds a group must be given the fields to put in it, for
   * the same reason it must be told which keys were bound: the fact belongs to
   * the widget that made it.
   */
  fields?: unknown[];
  /**
   * A GESTURE finished — write it to the document, one undo step.
   *
   * Widgets with a drag report twice: `handleChange` continuously so the scene can
   * follow the hand, and this once at the end. Without the split, one drag of a
   * curve point would be fifty entries in the history; without the live half,
   * the 3D preview would only catch up when you let go. Falls back to
   * `handleChange` for widgets that have no gesture to end.
   */
  handleCommit?: (key: string, value: unknown, describe?: string) => void;
  /**
   * Prefixed to every section header's caption, so two features' sections
   * of the same name are two sections. `foldSections` keys its open set by
   * caption, and the editor's property panel hosts many features at once.
   */
  sectionPrefix?: string;
  /** Panel heading. Omitted for an embedded group. */
  title?: string;
  width?: number;
  /** Upper bound before the panel scrolls. Height itself is the content's. */
  maxHeight?: number;
}

/**
 * The box for `key`, but ONLY if the document has a value there.
 *
 * Named and exported so the rule can be checked without standing up a DOM —
 * the whole defect is one `??` reaching an object instead of a default, and
 * that is not something a screenshot makes obvious.
 */
/**
 * What `box(key)` hands back: a tosijs box, as far as a widget can tell.
 *
 * `value: any` is deliberate — a document's values are untyped at this layer,
 * and `any` here is what lets a box satisfy `Bindable<number>` for the slider
 * and `Bindable<boolean>` for the toggle WITHOUT a cast at each call site.
 * That matters more than it sounds: the casts that used to sit there
 * (tosijs-3d#76) made every branch look identical at the type level, which is
 * how a fourth branch handed a box to `inputField` — whose `value` is a plain
 * string and cannot bind — and wrote nothing, as 0.3.0's release blocker.
 * Without the casts, doing that again is a type error.
 */
export type BoxLike = {
  value: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  observe(cb: (...args: any[]) => void): unknown; // eslint-disable-line @typescript-eslint/no-explicit-any
};

export const boundIfSet = (
  values: Record<string, unknown>,
  key: string,
  box: ((key: string) => BoxLike | undefined) | undefined
): BoxLike | undefined => (values[key] === undefined ? undefined : box?.(key));

/** Widgets for one schema's properties, in panel order (see `panelOrder`). */
export function schemaWidgets(options: SchemaPanelOptions): unknown[] {
  const { schema, values, handleChange, handleCommit, box, boundKeys, fields } =
    options;
  const properties = (schema?.properties ?? {}) as Record<string, PropertySpec>;
  const widgets: unknown[] = [];
  let sections = 0;

  for (const item of panelOrder(schema)) {
    /*
      A SECTION HEADER before the section's rows — emitted before any of its
      fields is tested against `x-requires`, so a section whose first field is
      hidden still has its header. The first section opens and the rest start
      folded: the point is a panel that fits, and the open set is remembered
      once someone opens another.
    */
    if ("section" in item) {
      const { title, icon } = item.section;
      widgets.push(
        label3d({
          text: options.sectionPrefix
            ? `${options.sectionPrefix} · ${title}`
            : title,
          ...(icon ? { icon } : {}),
          collapsible: true,
          open: sections++ === 0,
        })
      );
      continue;
    }
    const key = item.key;
    const spec = properties[key]!;

    const requires = spec["x-requires"];
    const lit = Array.isArray(values.cells) ? (values.cells as number[]) : [];
    const satisfied = (k: string, v: unknown) => {
      // `cell` / `anyCell` read the lit tool cells rather than a named option,
      // because the grid's value IS a set and "is this one on" is the question
      // every dependent field actually asks.
      if (k === "cell") return lit.includes(v as number);
      if (k === "anyCell") return (v as number[]).some((c) => lit.includes(c));
      return Array.isArray(v) ? v.includes(values[k]) : values[k] === v;
    };
    if (
      requires &&
      !Object.entries(requires).every(([k, v]) => satisfied(k, v))
    )
      continue;

    if (spec["x-widget"] === "tool-cells") {
      widgets.push(
        iconGrid3d({
          mode: "checkbox",
          // Captions as tooltips (owner: compact panels; tosijs-3d#112):
          // one icon row.
          items: (
            TOOL_CELLS as unknown as Array<{ icon: string; label?: string }>
          ).map((c) => ({ icon: c.icon, title: c.label })),
          selected: (values[key] as number[]) ?? DEFAULT_TOOL_CELLS,
          columns: 4,
          // The rule lives in the tool, not here — the grid asks what SHOULD
          // happen and this hands back the answer, or `previous` to veto.
          handleChange: (change: { index: number; selection: number[] }) =>
            resolveToolCells(change),
          handleSelect: (selection: number[]) => handleChange(key, selection),
        }) as never
      );
      continue;
    }
    /*
      THE UNIT BELONGS TO THE VALUE, NOT THE CAPTION.

      "Grid snap (m) … 1" makes the reader carry the unit across the row and
      reassemble it; "Grid snap … 1m" is the quantity as anyone would write it.
      So for a picker the unit goes on each option, and only a control that has
      no options keeps it in the label.
    */
    const rawUnit = spec["x-unit"] ?? "";
    const picker = Array.isArray(spec.enum) && spec.enum.length > 0;
    const unit = rawUnit && !picker ? ` (${rawUnit})` : "";
    const label = `${spec.title ?? key}${unit}`;
    /*
      A DERIVED field (`x-derived: { from, scale }`, tosijs-3d#119) has no
      default on purpose: left out of the document, upstream works it out
      from its source (a volcano's crater is `radius × 0.22`), and keeps
      following it. Shown as that number, never written until moved.
    */
    const derived = spec["x-derived"];
    const derivedValue = derived
      ? Number(
          values[derived.from] ??
            (properties[derived.from] as { default?: unknown } | undefined)
              ?.default
        ) * derived.scale
      : undefined;
    const value =
      values[key] ??
      spec.default ??
      (Number.isFinite(derivedValue) ? derivedValue : undefined);
    /*
      READ-ONLY: what it is, not a control that cannot do anything (a
      control that does nothing invites trust in a reading). The editor marks
      an effect's own fields so while the effect tool is open (#3437).
    */
    if (spec.readOnly) {
      widgets.push(
        label3d({
          text: `${label}: ${
            value === undefined || value === null ? "—" : String(value)
          }${picker ? "" : rawUnit}`,
          muted: true,
          compact: true,
        })
      );
      continue;
    }
    /*
      ⚠️ BIND ONLY WHAT THE DOCUMENT ACTUALLY HAS.

      `box(key)` returns a box for any key with a stable address — including
      one the document has never set. A box over an absent path has no value,
      and a widget bound to it renders at the BOTTOM of its range: the sky
      panel read `latitude -90` and `luminance 0` while the element sat at 40
      and 1. The schema's default was right there in `value` and the box, being
      an object, is never nullish, so `??` never reached it.

      That is a control that LIES rather than one that does nothing, which is
      worse — it invites you to trust a reading nothing produced. It was easy
      to miss while we exposed six mostly-authored properties per feature;
      adopting tosijs-3d's schemas took the sky to eleven, of which an untouched
      file sets two, and it became the first thing anyone would see.

      So an unset field is UNBOUND and shows its default. Editing it writes
      through `handleChange` exactly as a tool option does, the document gains
      the key, and the next render binds it for real.
    */
    const rawBound = boundIfSet(values, key, box);
    /*
      RECORD AT THE POINT OF USE. `bound` is a function, not a constant, so a
      branch that does not call it does not get counted — which is the whole
      distinction the caller needs and the one that got lost when the rule was
      re-derived from `boundIfSet` alone.
    */
    const bound = () => {
      if (rawBound !== undefined) boundKeys?.add(key);
      return rawBound;
    };

    /*
      WIDGETS THAT OWN A COMPOSITE, handed the whole field.

      `light` is a lamp — power, colour, intensity and its four-curve program;
      `light-program` is that program alone; `curve` is one curve. They nest,
      and each is marked on the FIELD it edits rather than being assembled here
      from parts, which is what lets the widget hold invariants our document
      cannot express — a light program's attack and sustain splits are shared
      across all four channels, and six sibling fields could not keep them so.

      Commit-only to the document: these all report live as well, but a live
      write here would rebuild the scene on every pointer-move.
    */
    const commit = handleCommit ?? ((k, v) => handleChange(k, v));
    if (spec["x-widget"] === "light") {
      widgets.push(
        lightEditor3d({
          value: value as never,
          handleCommit: (settings, describe) => commit(key, settings, describe),
        })
      );
      continue;
    }
    if (spec["x-widget"] === "light-program") {
      widgets.push(
        curveProgram3d({
          value: value as never,
          handleCommit: (program: unknown, describe?: string) =>
            commit(key, program, describe),
        } as never)
      );
      continue;
    }
    if (spec["x-widget"] === "curve") {
      widgets.push(
        curve3d({
          value: value as never,
          // The domain travels in its own key, so a falloff and a height
          // profile can share one widget and still clamp differently.
          kind: spec["x-curve-kind"] as never,
          handleCommit: (points: unknown, describe?: string) =>
            commit(key, points, describe),
        } as never)
      );
      continue;
    }

    /*
      A NESTED OBJECT IS A GROUP OF ITS OWN FIELDS (board #3352, from
      Manta). A `type: "object"` property with `properties` fell through to
      the text field below, which showed `[object Object]` and would have
      written that STRING over the object on the first keystroke. So it is
      drawn as its fields under its title, by this same function, and an edit
      writes the whole object back with the one field changed. Its fields are
      unbound: the object is one value in the document, and its parent key is
      what changes.
    */
    const props = (spec as { properties?: Record<string, PropertySpec> })
      .properties;
    if (spec.type === "object" && props && Object.keys(props).length) {
      /*
        CURRENT, not as built: a value write does not rebuild the panel, so
        merging into the object captured at build time wrote an earlier
        sibling's edit back to its old value (0.7.0 review M1). Each write
        moves `current` on.
      */
      let current =
        value && typeof value === "object" && !Array.isArray(value)
          ? { ...(value as Record<string, unknown>) }
          : {};
      const merged = (k: string, v: unknown) => {
        current = { ...current, [k]: v };
        return current;
      };
      widgets.push(label3d({ text: label, bold: true, compact: true }));
      widgets.push(
        ...schemaWidgets({
          schema: { type: "object", properties: props } as never,
          values: current,
          fields,
          handleChange: (k, v) => handleChange(key, merged(k, v)),
          ...(handleCommit
            ? {
                handleCommit: (k: string, v: unknown, describe?: string) =>
                  handleCommit(key, merged(k, v), describe),
              }
            : {}),
        })
      );
      continue;
    }
    /*
      ANYTHING ELSE THAT IS NOT A SCALAR — an array, an object without
      `properties` — is shown, not edited: a text field would turn it into a
      string. Saying so beats a control that silently destroys the value.
    */
    if (
      spec.type === "object" ||
      spec.type === "array" ||
      (value !== null && typeof value === "object")
    ) {
      widgets.push(label3d({ text: label, muted: true, compact: true }));
      widgets.push(
        label3d({
          text: "(edit in the file — no control for this shape)",
          muted: true,
          compact: true,
        })
      );
      continue;
    }

    if (spec.type === "boolean") {
      widgets.push(
        toggle3d({
          label,
          /*
            The BOX if there is one, else the plain value. `boundValue` decides:
            anything with `.observe()` is driven through the store, anything else
            is held locally. So one call site serves a bound document field and
            an unbound tool option without either knowing about the other.
          */
          value: bound() ?? value === true,
          handleChange: (v: boolean) => handleChange(key, v),
        })
      );
      continue;
    }

    if (Array.isArray(spec.enum) && spec.enum.length) {
      widgets.push(
        select3d({
          label,
          value: bound() ?? (value as string | number) ?? spec.enum[0]!,
          options: spec.enum.map((option) => {
            const named = spec["x-labels"]?.[String(option)];
            // A named value is a word, not a quantity — "Off" takes no unit.
            if (named !== undefined) return { label: named, value: option };
            return rawUnit
              ? { label: `${option}${rawUnit}`, value: option }
              : option;
          }),
          handleChange: (v: string | number) => handleChange(key, v),
        })
      );
      continue;
    }

    if (spec.type === "number" || spec.type === "integer") {
      // A slider needs bounds. Without them in the schema, derive a range around
      // the current value rather than refusing to render — an unbounded number
      // is common in hand-written schemas and the field still has to be editable.
      const min = spec.minimum ?? Math.min(0, Number(value) || 0);
      const max = spec.maximum ?? Math.max(1, (Number(value) || 0) * 4 || 1);
      widgets.push(
        slider3d({
          label,
          value: bound() ?? (Number(value) || 0),
          min,
          max,
          // `multipleOf` is how tosijs-3d's schemas say "whole numbers" on a
          // `number` (lightning's `seed`, the shafts' `count`); without it a
          // count slides through 13.37.
          step: spec.type === "integer" ? 1 : spec.multipleOf,
          ...(spec["x-scale"] && spec["x-scale"] !== "linear"
            ? { scale: spec["x-scale"] }
            : {}),
          ...(spec["x-zero-stop"] ? { zeroStop: true } : {}),
          ...(spec["x-unit"] || spec["x-wavelength"]
            ? { format: (v: number) => numberReadout(spec, v) }
            : {}),
          // A shaded band where the useful values live; the handle still
          // reaches min and max (tosijs-3d#83, ours).
          ...(spec["x-useful"] ? { useful: spec["x-useful"] } : {}),
          // Named values, straight through (tosijs-3d#121, ours): a tick, a
          // detent, and the name beside the number while it is on one.
          ...(spec["x-stops"] ? { stops: spec["x-stops"] } : {}),
          handleChange: (v: number) => handleChange(key, v),
        })
      );
      continue;
    }

    /*
      STRINGS ARE EDITABLE NOW, INCLUDING COLOURS.

      This branch used to render a muted label — "show the value rather than
      hide the field", pending the SVG keyboard. The keyboard has been here
      since 0.7.4 and the label stayed, so every string property in every scene
      feature was read-only: `ground.texture`, `water.normalMap`,
      `clouds.model`, and — after adopting tosijs-3d's own scene schemas —
      SEVEN colour fields, four of them on the sky alone.

      Read-only is at least honest, which is why this was never urgent. It is
      still a panel that shows you a setting and refuses to let you change it.

      A COLOUR IS tosijs-3d's `colorPicker3d`: one row with a swatch, which
      opens the HSV(A) picker with presets and saved swatches. This comment
      used to say tosijs-3d had no colour control and offered a hex text
      field instead, long after the picker shipped; the owner caught it
      ("We do have a color picker! It was a showcase"). An EMPTY colour means
      "the element's own" (a planet's `seaShallow` from its `world`), so it
      is shown, not invented: the picker opens at white, and only a pick
      writes.
    */
    const isColor = spec["x-widget"] === "color" || spec.format === "color";
    if (isColor) {
      const shown = value === undefined || value === null ? "" : String(value);
      widgets.push(
        colorPicker3d({
          label,
          value: shown || "#ffffff",
          // A colour from a schema may carry alpha (`rgba(…)`): offer it.
          alpha: true,
          // Commit-only: a live write per drag would rebuild the scene on
          // every pointer move, as the composite widgets above note.
          handleCommit: (hex: string) => commit(key, hex),
        }) as never
      );
      continue;
    }
    widgets.push(label3d({ text: label, muted: true, compact: true }));
    const field = ui.inputField({
      value: value === undefined || value === null ? "" : String(value),
      placeholder: "—",
      handleChange: (next: string) => handleChange(key, next),
    });
    fields?.push(field);
    widgets.push(field as never);
  }

  return widgets;
}

/**
 * `foldSections`, disposing the rows it folds away.
 *
 * A row is bound when it is BUILT, and a folded one never reaches the panel,
 * so the panel's `dispose()` never releases it: every repaint leaked each
 * folded section's subscriptions, one more per fold (#3262, found by its
 * test). Whoever folds rows they built goes through here.
 */
export function foldDisposing<T>(
  rows: T[],
  options: Parameters<typeof foldSections>[1]
): T[] {
  const shown = foldSections(rows as never[], options) as unknown as T[];
  const kept = new Set(shown);
  for (const row of rows)
    if (!kept.has(row)) (row as { dispose?: () => void }).dispose?.();
  return shown;
}

/**
 * A standalone panel for one schema.
 *
 * Sections fold: a panel is laid out once, so a header's tap REBUILDS it from
 * fresh rows and swaps the new element in where the old one was.
 */
export function schemaPanel(options: SchemaPanelOptions): DisposablePanel {
  /*
    A fold REBUILDS the panel, so the rows it drops are disposed first: a bound
    row holds a subscription to its box, and without the dispose each fold
    leaked a panel's worth (0.5.1 review m2, tosijs-3d#100).

    The panel a caller holds goes stale at the first fold (a new element takes
    its place), so EVERY panel this returns disposes whichever is current.
  */
  const heading = () =>
    options.title ? [label3d({ text: options.title, bold: true })] : [];
  let panel: DisposablePanel;
  let disposeRows = () => {};
  const build = (): DisposablePanel => {
    const next = panel3d(
      {
        width: options.width ?? 260,
        // Sized by content (tosijs-3d 0.7.5's default) with a bound to scroll
        // past rather than a guess to clip against.
        maxHeight: options.maxHeight ?? 420,
        padding: 10,
        gap: 6,
      },
      ...(heading() as never[]),
      ...(foldDisposing(schemaWidgets(options) as never[], {
        repaint: () => {
          disposeRows();
          const old = panel;
          panel = build();
          old.replaceWith(panel);
        },
      }) as never[])
    );
    disposeRows = next.dispose;
    next.dispose = () => disposeRows();
    return next;
  };
  panel = build();
  return panel;
}

/**
 * What `panel3d` returns: tosijs-3d's own `Panel3d` (0.10.10, our #104), whose
 * `dispose()` releases its rows. The name stays because 0.6.0 exported it.
 */
export type DisposablePanel = Panel3d;
