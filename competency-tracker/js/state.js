// STATE: the one place that knows which rows are checked. Notifies listeners on change.
import { COMPETENCIES } from "./data.js";
import { loadChecked, saveChecked, clearSaved } from "./storage.js";

const allIds = new Set(COMPETENCIES.flatMap((c) => c.slices.map((s) => s.id)));
const startingIds = () => COMPETENCIES.flatMap((c) => c.slices.filter((s) => s.done).map((s) => s.id));

const saved = loadChecked(allIds);
let checked = new Set(saved ?? startingIds());
const listeners = new Set();

export const getChecked = () => checked;

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function commit(next) {
  checked = next;
  saveChecked(checked);
  listeners.forEach((fn) => fn(checked));
}

export function setChecked(id, isChecked) {
  if (!allIds.has(id)) return;
  const next = new Set(checked);
  isChecked ? next.add(id) : next.delete(id);
  commit(next);
}

export function resetToStart() {
  clearSaved();
  commit(new Set(startingIds()));
}
