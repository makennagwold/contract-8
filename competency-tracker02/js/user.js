import "../css/base.css";
import "../css/layout.css";
import "../css/components.css";
import { initNavigation } from "./navigation.js";
import { resetToStart } from "./state.js";

initNavigation();

const status = document.getElementById("status");

document.getElementById("reset-btn").addEventListener("click", () => {
  if (window.confirm("Reset all checkboxes back to the starting checks? Your edited slices are kept.")) {
    resetToStart();
    status.textContent = "Checks reset to the starting state.";
  }
});
