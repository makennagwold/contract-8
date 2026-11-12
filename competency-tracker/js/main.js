// MAIN: wires state, rendering, and events together.
import { COMPETENCIES } from "./data.js";
import { getChecked, setChecked, subscribe, resetToStart } from "./state.js";
import { overallProgress, competencyProgress } from "./progress.js";
import { buildDonut, updateDonut } from "./render/donut.js";
import { buildSummary, updateSummary } from "./render/summary.js";
import { buildCards, updateCards, focusCard } from "./render/cards.js";

const donutHost = document.getElementById("donut");
const summaryList = document.getElementById("summary-list");
const cardsHost = document.getElementById("cards");
const status = document.getElementById("status");

// 1. Build the markup once from data.
buildDonut(donutHost);
buildSummary(summaryList);
buildCards(cardsHost);

// 2. Redraw numbers whenever state changes.
function renderAll(checked) {
  updateCards(checked);
  updateSummary(checked);
  updateDonut(checked);
}
subscribe(renderAll);
renderAll(getChecked());

function announce(message) {
  // Clear first so repeated identical messages are still read out.
  status.textContent = "";
  requestAnimationFrame(() => { status.textContent = message; });
}

// 3. Events (delegated, so one listener covers every card).
cardsHost.addEventListener("change", (event) => {
  const input = event.target.closest("input[data-slice]");
  if (!input) return;
  setChecked(input.dataset.slice, input.checked);

  const comp = COMPETENCIES.find((c) => c.slices.some((s) => s.id === input.dataset.slice));
  const p = competencyProgress(comp, getChecked());
  const o = overallProgress(COMPETENCIES, getChecked());
  announce(`${comp.title}: ${p.done} of ${p.total} done. Overall ${o.percent} percent.`);
});

cardsHost.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-focus-card]");
  if (!button) return;
  const result = focusCard(button.dataset.focusCard, getChecked());
  if (result) announce(`Next slice for ${result.competency.title}: ${result.slice.text}`);
});

document.getElementById("reset-btn").addEventListener("click", () => {
  if (window.confirm("Reset all checkboxes back to the starting checks?")) {
    resetToStart();
    announce("Checks reset to the starting state.");
  }
});
