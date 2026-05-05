import { mapEvents } from "./modules/mapping.js";
import { renderCard, renderEmpty } from "./modules/render.js";

async function init() {
  const listEl = document.querySelector(".vn-list");
  if (!listEl) return;

  const response = await fetch("assets/events.json");
  const data = await response.json();
  const events = mapEvents(data.events ?? []);

  listEl.replaceChildren();
  if (events.length === 0) {
    listEl.appendChild(renderEmpty("Aucun evenement pour le moment."));
    return;
  }
  for (const event of events) {
    listEl.appendChild(renderCard(event));
  }
}

document.addEventListener("DOMContentLoaded", init);
