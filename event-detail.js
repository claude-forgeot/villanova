import { fetchEvents } from "./modules/api.js";
import { mapEvents } from "./modules/mapping.js";
import { renderDetail, updateBreadcrumb, updatePageTitle } from "./modules/render.js";
import { initNav } from "./modules/nav.js";

function findEventForUrlParams(events, urlParams) {
  const slug = urlParams.get("slug");
  if (slug) {
    const matchBySlug = events.find((candidate) => candidate.slug === slug);
    if (matchBySlug) return matchBySlug;
  }
  const id = urlParams.get("id");
  if (id) {
    const matchById = events.find((candidate) => candidate.id === id);
    if (matchById) return matchById;
  }
  return null;
}

function announceError(article, message) {
  const banner = document.createElement("p");
  banner.setAttribute("role", "alert");
  banner.className = "vn-list__empty";
  banner.textContent = message;
  article.replaceChildren(banner);
}

async function init() {
  initNav();

  const article = document.querySelector(".vn-event");
  if (!article) return;

  const urlParams = new URLSearchParams(window.location.search);
  if (!urlParams.has("slug") && !urlParams.has("id")) return;

  try {
    const rawResponse = await fetchEvents();
    const events = mapEvents(rawResponse.events ?? []);
    const event = findEventForUrlParams(events, urlParams);
    if (!event) {
      announceError(article, "Cet événement est introuvable. Retournez à l'accueil pour consulter l'agenda.");
      return;
    }
    renderDetail(event, article);
    updateBreadcrumb(event);
    updatePageTitle(event);
  } catch (error) {
    console.error("[detail] Chargement de la fiche impossible :", error);
    announceError(article, "Le chargement de la fiche a échoué. Réessayez plus tard.");
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
