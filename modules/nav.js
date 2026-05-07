export function initNav() {
  const button = document.querySelector(".vn-menu-btn");
  const header = document.querySelector(".vn-header");
  if (!button || !header) return;

  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", isOpen ? "false" : "true");
    button.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
    header.dataset.menuOpen = isOpen ? "false" : "true";
  });
}
