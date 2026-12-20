const DATA = {
  mapk: {
    title: "MAPK / ERK Cascade",
    normal: "Growth factor binds RTK -> Ras-GTP -> Raf -> MEK -> ERK.",
    mutant: "Ras locked ON (no ligand needed) -> persistent ERK signaling.",
    steps: ["Ligand (EGF)", "RTK Phosphorylation", "Ras -> Raf -> MEK", "ERK Nuclear Entry"]
  },
  pi3k: {
    title: "PI3K / AKT Pathway",
    normal: "Insulin/GF -> PI3K -> PIP3 -> AKT -> survival & uptake.",
    mutant: "PTEN loss -> PIP3 stays high -> elevated AKT signaling.",
    steps: ["Ligand (Insulin)", "PIP3 Generation", "AKT Activation", "Metabolic Response"]
  }
};
let mutant = false;
const sel = document.getElementById("pathwaySelect");
const btn = document.getElementById("mutateBtn");
const banner = document.getElementById("banner");
const stepsEl = document.getElementById("steps");

Object.entries(DATA).forEach(([k, v]) => {
  const o = document.createElement("option");
  o.value = k; o.textContent = v.title; sel.appendChild(o);
});

function render() {
  const p = DATA[sel.value];
  btn.textContent = `Mutation: ${mutant ? "ON" : "OFF"}`;
  banner.textContent = mutant ? p.mutant : p.normal;
  stepsEl.innerHTML = p.steps.map((s, i) => `<div class="card"><strong>Step ${i+1}</strong><p>${s}</p></div>`).join("");
}
sel.onchange = () => { mutant = false; render(); };
btn.onclick = () => { mutant = !mutant; render(); };
render();
