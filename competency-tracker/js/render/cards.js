// RENDER: one card per competency, built from a single template function.
import { COMPETENCIES } from "../data.js";
import { competencyProgress } from "../progress.js";
import { el, svgEl, textWithCode, isLight } from "../dom.js";

const refs = new Map();

function flameIcon() {
  const svg = svgEl("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", focusable: "false" });
  svg.append(svgEl("path", { d: "M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z" }));
  return svg;
}

function buildCard(c, index) {
  const tag = el("span", { class: "card-tag" });
  const count = el("span");
  const fill = el("span", { class: "bar-fill" });
  const button = el("button", { type: "button", class: "btn-primary", "data-focus-card": c.id });
  const buttonLabel = el("span");
  button.append(flameIcon(), buttonLabel);

  const rows = c.slices.map((s) => {
    const input = el("input", { type: "checkbox", id: `row-${s.id}`, "data-slice": s.id });
    const text = el("span", { class: "row-text" }, [textWithCode(s.text)]);
    return el("li", { class: "row" }, [el("label", {}, [input, text])]);
  });

  const card = el("article", { class: "card", id: `card-${c.id}`, "aria-labelledby": `title-${c.id}`, style: `--accent:${c.color}` }, [
    el("div", { class: "card-head" }, [
      el("div", {}, [
        tag,
        el("h3", { class: "card-title", id: `title-${c.id}`, text: c.title }),
        el("p", { class: "card-focus", text: `Focus: ${c.focus}` }),
      ]),
      el("div", { class: "card-badge", "aria-hidden": "true", "data-tone": isLight(c.color) ? "light" : "dark", text: String(index + 1) }),
    ]),
    el("div", { class: "card-progress" }, [
      el("div", { class: "card-progress-top" }, [el("span", { text: "Slices passed off" }), count]),
      el("div", { class: "bar", "aria-hidden": "true" }, [fill]),
    ]),
    el("fieldset", {}, [el("legend", { class: "visually-hidden", text: `Slices for ${c.title}` }), el("ul", { class: "checklist" }, rows)]),
    button,
  ]);

  refs.set(c.id, { tag, count, fill, buttonLabel, card });
  return card;
}

export function buildCards(container) {
  container.append(...COMPETENCIES.map(buildCard));
}

export function updateCards(checked) {
  for (const c of COMPETENCIES) {
    const { done, total, percent, complete } = competencyProgress(c, checked);
    const r = refs.get(c.id);
    r.count.textContent = `${done} of ${total} Done`;
    r.fill.style.setProperty("--value", `${percent}%`);
    r.tag.textContent = complete ? "Complete" : c.optional ? "Optional" : "Self-Check";
    r.buttonLabel.textContent = complete ? "Review Self-Check" : "Start Self-Check";
    for (const s of c.slices) {
      const input = r.card.querySelector(`#row-${s.id}`);
      if (input.checked !== checked.has(s.id)) input.checked = checked.has(s.id);
    }
  }
}

/** Moves focus to the first unfinished row of a card (or its first row if all are done). */
export function focusCard(competencyId, checked) {
  const c = COMPETENCIES.find((x) => x.id === competencyId);
  if (!c) return null;
  const target = c.slices.find((s) => !checked.has(s.id)) ?? c.slices[0];
  const input = document.getElementById(`row-${target.id}`);
  input?.focus();
  return { competency: c, slice: target };
}
