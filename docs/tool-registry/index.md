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
