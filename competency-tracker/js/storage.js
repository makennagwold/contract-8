// STORAGE: save and load checked rows with localStorage, validating whatever comes back.

const KEY = "competency-tracker:v1";

/** Returns an object of { sliceId: true } for known ids only, or null if nothing usable is saved. */
export function loadChecked(validIds) {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) return null;
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data) || !Array.isArray(data.checked)) return null;
    // Drop anything that is not a known id (outdated or tampered values).
    return data.checked.filter((id) => typeof id === "string" && validIds.has(id));
  } catch {
    return null; // storage blocked or JSON malformed
  }
}

export function saveChecked(checkedSet) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ checked: [...checkedSet] }));
  } catch {
    /* storage unavailable: the tracker still works for this session */
  }
}

export function clearSaved() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
