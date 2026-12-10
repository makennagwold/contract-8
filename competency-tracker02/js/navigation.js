export function initNavigation() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav.hidden = isOpen;
    if (!isOpen) nav.querySelector("a")?.focus();
  });

  nav.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      toggle.click();
      toggle.focus();
    }
  });
}
