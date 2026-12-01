/*
  A HEADSET'S TRIGGER SELECTS A PIECE, AND A PRESS THE UI TOOK DOES NOT
  (board #4411).

  Through 0.10.0 the editor never added a controller to its pointer hub: the
  right controller's ray lay on the hall, the trigger was pulled, and the
  selection stayed null. This checks the fix in an emulated Quest 3, with
  tosijs-3d's emulator (Meta's `iwer` in headless Chrome), which tosijs-3d
  does not ship, so it runs from a tosijs-3d checkout beside this one:

    bun start   # here, the doc site on https://localhost:8032
    cd ../tosijs-3d && bun bin/xr-emulate.ts https://localhost:8032/editor/ \
      --pre ../tosijs-3d-ensemble/tests/xr/open-outpost.js \
      --script ../tosijs-3d-ensemble/tests/xr/trigger-select.js

  It throws on a wrong answer, and the emulator then exits non-zero. Not in
  CI or the release attestation: it needs the sibling checkout and a GPU.
  An emulated headset is not a headset: a device check is still the last word.

  The target is the watch tower, a solid pillar. A hollow building's
  bounding-box centre can sit on a line through its openings, so a ray aimed
  there can miss its walls and find the ground.
*/
(async () => {
  const t = __xrTest;
  const ed = document.querySelector("tosi-ensemble-editor");
  const b = t.b3d();
  const TARGET = "watch-tower";
  const out = {};
  const expectEq = (what, got, want) => {
    if (got !== want)
      throw new Error(
        `${what}: got ${got}, want ${want} ${JSON.stringify(out)}`
      );
  };
  const pickNow = () => {
    const r = t.ray("right");
    return ed.pick({
      origin: [r.origin.x, r.origin.y, r.origin.z],
      direction: [r.direction.x, r.direction.y, r.direction.z],
    });
  };
  await t.hold("right");
  const up = b.scene.activeCamera.position.clone();
  up.y += 50;
  await t.aim("right", up);
  await t.press("right"); // the emulator's first press after entry may be lost
  const mesh = ed._built.pieces.get(TARGET).element.mesh;
  mesh.computeWorldMatrix(true);
  const bb = mesh.getHierarchyBoundingVectors(true);
  const centre = bb.min.add(bb.max).scale(0.5);

  // 1. Aimed at the tower, a press selects it.
  ed.select(null);
  await t.aim("right", centre);
  await t.aim("right", centre);
  expectEq("aimed (plain)", pickNow(), TARGET);
  await t.press("right", 300);
  out.plain = ed.selection?.id ?? null;
  expectEq("a press selects", out.plain, TARGET);

  // 2. With a ring open the press is the UI's: nothing is selected behind it.
  ed.select(null);
  const close = b.openRadialMenu({
    title: "probe",
    items: ["a", "b", "c"].map((label) => ({ label })),
  });
  await t.wait(600);
  await t.aim("right", centre);
  expectEq("aimed (ring open)", pickNow(), TARGET);
  await t.press("right", 300);
  out.withRing = ed.selection?.id ?? null;
  expectEq("a press on an open ring selects", out.withRing, null);
  close();
  await t.wait(600);

  // 3. The ring gone, the same aim and press select again.
  await t.aim("right", centre);
  expectEq("aimed (ring closed)", pickNow(), TARGET);
  await t.press("right", 300);
  out.afterRing = ed.selection?.id ?? null;
  expectEq("a press after the ring selects", out.afterRing, TARGET);

  out.flatPointers = ed._hub.pointers.filter((p) => p.kind === "flat").length;
  expectEq("flat pointers in the hub", out.flatPointers, 1);
  return out;
})();
