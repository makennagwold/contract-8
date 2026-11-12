// RENDER: the donut. One equal arc per competency; its colored part grows with progress.
import { COMPETENCIES } from "../data.js";
import { competencyProgress, overallProgress } from "../progress.js";
import { el, svgEl } from "../dom.js";

const R = 76;
const CIRC = 2 * Math.PI * R;
const SEG = 360 / COMPETENCIES.length;
const GAP_DEG = 3;
const ARC = (CIRC * (SEG - GAP_DEG)) / 360; // visible length of one segment

let fills = [];
let percentEl;
let host;

export function buildDonut(container) {
  host = container;
  host.setAttribute("role", "img");

  const svg = svgEl("svg", { viewBox: "0 0 200 200", "aria-hidden": "true", focusable: "false" });
  fills = [];

  COMPETENCIES.forEach((c, i) => {
    const rotate = -90 + i * SEG + GAP_DEG / 2;
    const common = {
      cx: 100,
      cy: 100,
      r: R,
      fill: "none",
      "stroke-width": 22,
      stroke: c.color,
      transform: `rotate(${rotate} 100 100)`,
    };
    svg.append(svgEl("circle", { ...common, class: "donut-track", "stroke-dasharray": `${ARC} ${CIRC}` }));
    const fill = svgEl("circle", { ...common, class: "donut-fill", "stroke-dasharray": `0 ${CIRC}` });
    fills.push(fill);
    svg.append(fill);
  });

  percentEl = el("span", { class: "donut-percent" });
  host.append(svg, el("div", { class: "donut-center", "aria-hidden": "true" }, [percentEl, el("span", { class: "donut-label", text: "OVERALL" })]));
}

export function updateDonut(checked) {
  COMPETENCIES.forEach((c, i) => {
    const { percent } = competencyProgress(c, checked);
    fills[i].setAttribute("stroke-dasharray", `${(ARC * percent) / 100} ${CIRC}`);
  });
  const overall = overallProgress(COMPETENCIES, checked);
  percentEl.textContent = `${overall.percent}%`;
  host.setAttribute("aria-label", `Overall progress: ${overall.percent} percent, ${overall.done} of ${overall.total} rows checked off`);
}
