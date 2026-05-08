import { fetchEvents } from "./modules/api.js";
import { mapEvents } from "./modules/mapping.js";
import { renderCard, renderEmpty } from "./modules/render.js";
import { initFilters } from "./modules/filters.js";
import { initNav } from "./modules/nav.js";

function renderList(events, container) {
  container.replaceChildren();
  if (events.length === 0) {
    container.appendChild(renderEmpty("Aucun événement ne correspond à votre sélection."));
    return;
  }
  for (const event of events) {
    container.appendChild(renderCard(event));
  }
}

async function init() {
  initNav();

  const listEl = document.querySelector(".vn-list");
  const counterEl = document.querySelector(".vn-counter");
  const chipsContainer = document.querySelector('[aria-labelledby="lbl-categorie"]');
  const searchInput = document.querySelector(".vn-search");
  const paginationNav = document.querySelector(".vn-pagination");
  if (!listEl || !counterEl || !chipsContainer || !searchInput || !paginationNav) return;

  try {
    const rawResponse = await fetchEvents();
    const events = mapEvents(rawResponse.events ?? []);
    initFilters({
      chipsContainer,
      searchInput,
      paginationNav,
      counterEl,
      listEl,
      allEvents: events,
      renderList,
    });
  } catch (error) {
    console.error("[home] Chargement des événements impossible :", error);
    const errorMessage = renderEmpty("Le chargement de l'agenda a échoué. Réessayez plus tard.");
    errorMessage.setAttribute("role", "alert");
    listEl.replaceChildren(errorMessage);
    counterEl.textContent = "Erreur de chargement.";
  } finally {
    listEl.removeAttribute("aria-busy");
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
