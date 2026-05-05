// rendu d'une card a partir d'un event
export function renderCard(event) {
  const article = document.createElement("article");
  article.className = "vn-card";

  const link = document.createElement("a");
  link.className = "vn-card__link";
  link.href = `event-detail.html?slug=${encodeURIComponent(event.slug)}`;

  const body = document.createElement("div");
  body.className = "vn-card__body";

  const cat = document.createElement("p");
  cat.className = "vn-cat";
  cat.textContent = event.category;
  body.appendChild(cat);

  const title = document.createElement("h3");
  title.className = "vn-card__title";
  title.textContent = event.title;
  body.appendChild(title);

  if (event.dateLabel) {
    const date = document.createElement("p");
    date.className = "vn-card__meta";
    date.textContent = event.dateLabel;
    body.appendChild(date);
  }

  link.appendChild(body);
  article.appendChild(link);
  return article;
}

export function renderEmpty(message) {
  const p = document.createElement("p");
  p.className = "vn-list__empty";
  p.textContent = message;
  return p;
}

export function renderDetail(event, container) {
  container.replaceChildren();

  const header = document.createElement("header");
  header.className = "vn-event-header";

  const cat = document.createElement("p");
  cat.className = "vn-cat";
  cat.textContent = event.category;
  header.appendChild(cat);

  const title = document.createElement("h1");
  title.className = "vn-event-title";
  title.textContent = event.title;
  header.appendChild(title);

  if (event.dateLabel || event.locationName) {
    const meta = document.createElement("p");
    meta.className = "vn-event-meta";
    meta.textContent = [event.dateLabel, event.locationName].filter(Boolean).join(" - ");
    header.appendChild(meta);
  }

  const description = document.createElement("div");
  description.className = "vn-event-description";
  for (const para of event.longDescriptionParagraphs) {
    const p = document.createElement("p");
    p.textContent = para;
    description.appendChild(p);
  }

  container.appendChild(header);
  container.appendChild(description);
}

export function updatePageTitle(event) {
  document.title = `${event.title} - Villanova`;
}

