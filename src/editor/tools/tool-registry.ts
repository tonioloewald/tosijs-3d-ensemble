/*#
# Tools and commands

The editor's tools and commands are **whatever is registered**, not a
hardcoded list — deliberately the same shape as [[registry|The feature registry]], so a
consumer can add a tool to the editor exactly the way it adds a feature to the format.

Two kinds of thing are registered, because two kinds of thing belong there:

- a **tool** is modal. Picking it changes what a gesture means, and it owns the
  options panel while it is current. Every tool is a button on the scene's
  **system bar**, lit while it is current (and a slice of the system ring in a
  headset).
- a **command** runs once and returns you to what you were doing. Every command
  is a button on the system bar beside the tools, as Undo and Redo are, except
  Duplicate and Delete: they act on one piece, so they are on its ring (a press
  and hold) and its row in the piece list. Making them modes would be a lie
  about how they behave.

Register before the editor mounts, or the bar takes the new button at its next
render.

```typescript
registerTool({
  name: 'paint',
  label: 'Paint',
  icon: 'colorPicker',
  optionsSchema: {
    type: 'object',
    properties: {
      colour: { type: 'string', default: '#8a6a52' },
      radius: { type: 'number', default: 1, 'x-unit': 'm' },
    },
  },
  onGesture: {
    start(gesture, ctx) { ... },
    move(gesture, ctx) { ... },
    end(gesture, ctx) { ... },
    cancel(gesture, ctx) { ... }, // the press was taken: put back what move changed
  },
})

registerCommand({
  name: 'frame-all',
  label: 'Frame all',
  icon: 'maximize',
  // Asked when the button is pressed: a bar button can't be greyed yet.
  enabled: (ctx) => ctx.ensemble.pieces.length > 0,
  run(ctx) { ... },
})
```

The options are **JSON Schema**, so the panel that edits them is generated, not
written — the same renderer the piece property panel uses. A tool with a
bespoke panel would drift from the rest of the editor within a week.
*/
/*{"parent":"Editing","order":2}*/
import type { EditorRay, Gesture } from "../input/pointer.js";
import type { Ensemble, Piece, Vec3 } from "../../format/types.js";
import type { FeatureSchema, SceneElement } from "../../format/registry.js";

/** What a tool or command is given to work with. */
export interface ToolContext {
  /** The ensemble as authored. Never mutate it directly — see `edit`. */
  readonly ensemble: Ensemble;
  /** The selected piece, or null. Single selection for now. */
  readonly selection: Piece | null;
  select(id: string | null): void;
  /** The `<tosi-b3d>` element. */
  readonly scene: SceneElement;
  /**
   * THE mutation path. Every edit goes through here — manipulator release,
   * insert, delete, a panel field — so that undo, dirty-tracking and autosave
   * are one change each rather than an archaeology exercise across the editor.
   */
  /**
   * Mutate the ensemble, recording one undo step.
   *
   * `rebuild: false` for an edit the scene is already showing — a drag release,
   * where the body was written live and re-instantiating it only produces a
   * visible flash. Omit it for anything structural.
   */
  edit(
    describe: string,
    mutate: (ensemble: Ensemble) => void,
    options?: { rebuild?: boolean }
  ): void;
  /** Current options for the active tool, already defaulted from its schema. */
  readonly options: Record<string, unknown>;
  /**
   * What piece a ray hits, walking up to the owning piece — or null for
   * scenery. A tool asks this without knowing the engine or how bodies are
   * indexed, which is what lets the same tool run from a mouse or a hand.
   */
  pick(ray: EditorRay): string | null;
  /**
   * Where a ray meets the scene — ground, terrain, anything — as a world point.
   *
   * Distinct from `pick`, which answers "which PIECE", because placing needs a
   * PLACE and the useful answer is usually the ground the author is aiming at
   * rather than the piece they are not.
   */
  pickPoint(ray: EditorRay): Vec3 | null;
  /** Mesh names the mounted libraries expose, for a palette to offer. */
  meshNames(): string[];
  /**
   * Every mesh, with the library it came from.
   *
   * Two libraries can export the same name, so a palette that offers bare
   * strings cannot record which one the author picked — and the piece then
   * resolves to whichever library loaded first.
   */
  meshCatalog(): CatalogEntry[];
  /**
   * Take the camera out of the way for the duration of a drag.
   *
   * Without this a drag does BOTH — the piece moves and the view orbits under
   * it, so the thing you are aiming at keeps sliding away from the pointer.
   * Babylon's own gizmos detach camera control for exactly this reason.
   */
  captureCamera(capture: boolean): void;
  /**
   * Shift the view by a WORLD vector — the camera and what it looks at, together.
   *
   * A world delta rather than screen pixels because a tool is written once for
   * a mouse, a touch and a controller, and only one of those has pixels. The
   * caller works out what the drag means; this only moves the view.
   */
  panCamera(delta: Vec3): void;
  /** Step back through `edit` calls. No-op with nothing to undo. */
  undo(): void;
  /** Step forward again, until the next edit forks the timeline. */
  redo(): void;
  /** Whether there is anything to step to, for a command's enabled state. */
  canUndo(): boolean;
  canRedo(): boolean;
}

/** One offerable mesh: which library, what it is called, and its family. */
export interface CatalogEntry {
  library: string;
  mesh: string;
  /**
   * The library's own category when it declares one, else the leading word of
   * the name. A packed kit annotates each model, and that beats any inference.
   */
  category: string;
  /** Free tags from the library, for filtering. */
  tags?: string[];
  /** Animation clips this model has — known WITHOUT instantiating it. */
  clips?: string[];
}

export interface ToolRegistration {
  name: string;
  label: string;
  /** Its button's icon on the system bar, a tosijs-3d icon name; a square when omitted. */
  icon?: string;
  /** JSON Schema for the options panel. Omit for a tool with no settings. */
  optionsSchema?: FeatureSchema;
  activate?(ctx: ToolContext): void;
  deactivate?(ctx: ToolContext): void;
  onGesture?: {
    start?(gesture: Gesture, ctx: ToolContext): void;
    move?(gesture: Gesture, ctx: ToolContext): void;
    end?(gesture: Gesture, ctx: ToolContext): void;
    /**
     * The press was taken from the tool mid-gesture: a radial menu opened
     * under it (a press and hold on a piece), or a panel claimed it. Put back
     * anything `move` changed, commit nothing, and forget the gesture. The
     * editor gives the camera back afterwards.
     */
    cancel?(gesture: Gesture, ctx: ToolContext): void;
  };
}

export interface CommandRegistration {
  name: string;
  /** Its button's title on the system bar (and its slice's, on a piece's ring). */
  label: string;
  /** Its button's icon, a tosijs-3d icon name; a square when omitted. */
  icon?: string;
  /**
   * Whether the command can run right now, asked when its button is pressed:
   * a system-bar button can't be greyed yet (tosijs-3d board #4970), so one
   * that can't run does nothing. On a piece's ring it greys the slice.
   */
  enabled?(ctx: ToolContext): boolean;
  run(ctx: ToolContext): void;
}

const tools = new Map<string, ToolRegistration>();
const commands = new Map<string, CommandRegistration>();

export function registerTool(tool: ToolRegistration): void {
  tools.set(tool.name, tool);
}

export function registerCommand(command: CommandRegistration): void {
  commands.set(command.name, command);
}

export function getTool(name: string): ToolRegistration | undefined {
  return tools.get(name);
}

export function registeredTools(): ToolRegistration[] {
  return [...tools.values()];
}

export function registeredCommands(): CommandRegistration[] {
  return [...commands.values()];
}

/** Drop registrations. Mainly for tests, which must not leak into each other. */
export function unregisterTool(name: string): boolean {
  return tools.delete(name);
}

export function unregisterCommand(name: string): boolean {
  return commands.delete(name);
}

/**
 * Default values for a tool's options, read from its schema.
 *
 * The schema is the single source of truth for what an option IS, including its
 * default — a second copy in the tool's code is a second thing to keep in sync,
 * and the one that drifts is always the one nobody is looking at.
 */
export function defaultOptions(
  schema: FeatureSchema | undefined
): Record<string, unknown> {
  const properties = (schema?.properties ?? {}) as Record<
    string,
    { default?: unknown }
  >;
  const out: Record<string, unknown> = {};
  for (const [key, spec] of Object.entries(properties)) {
    if (spec?.default !== undefined) out[key] = spec.default;
  }
  return out;
}
