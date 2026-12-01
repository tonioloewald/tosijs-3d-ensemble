/*
  --pre for the emulated-headset checks in this folder: open the outpost
  sample, flat, before the session starts. See trigger-select.js for how to
  run them.
*/
(async () => {
  const ed = document.querySelector("tosi-ensemble-editor");
  for (let i = 0; i < 100 && !ed?.shadowRoot?.querySelector("tosi-b3d"); i++)
    await new Promise((r) => setTimeout(r, 200));
  await ed.load("/ensembles/outpost.json");
  await new Promise((r) => setTimeout(r, 3000));
  ed.select(null);
  return { selection: ed.selection?.id ?? null };
})();
