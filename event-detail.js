import { mapEvents } from "./modules/mapping.js";
import { renderDetail, updatePageTitle } from "./modules/render.js";

async function init() {
  const article = document.querySelector(".vn-event");
  if (!article) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug");
  if (!slug) return;

  const response = await fetch("assets/events.json");
  const data = await response.json();
  const events = mapEvents(data.events ?? []);
  const event = events.find((e) => e.slug === slug);
  if (!event) return;

  renderDetail(event, article);
  updatePageTitle(event);
}

document.addEventListener("DOMContentLoaded", init);
