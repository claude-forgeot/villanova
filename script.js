import { fetchEvents } from "./modules/api.js";
import { mapEvents } from "./modules/mapping.js";
import { renderCard, renderEmpty } from "./modules/render.js";
import { initFilters } from "./modules/filters.js";
import { initNav } from "./modules/nav.js";

function renderList(events, container) {
  container.replaceChildren();
  if (events.length === 0) {
    container.appendChild(renderEmpty("Aucun evenement ne correspond a votre selection."));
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

  const data = await fetchEvents();
  const events = mapEvents(data.events ?? []);
  initFilters({ chipsContainer, searchInput, paginationNav, counterEl, listEl, allEvents: events, renderList });
}

document.addEventListener("DOMContentLoaded", init);
