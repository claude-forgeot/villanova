const IMAGE_FOLDER = "assets/images";

const IMAGE_DIMENSIONS = {
  card: { mobileWidth: 480, mobileHeight: 300, desktopWidth: 1100, desktopHeight: 688 },
  hero: { mobileWidth: 800, mobileHeight: 450, desktopWidth: 1600, desktopHeight: 900 },
};

function makeElement(tagName, options = {}) {
  const node = document.createElement(tagName);
  if (options.className) node.className = options.className;
  if (options.text) node.textContent = options.text;
  if (options.attrs) {
    for (const [attrName, attrValue] of Object.entries(options.attrs)) {
      if (attrValue !== null && attrValue !== undefined && attrValue !== false) {
        node.setAttribute(attrName, attrValue === true ? "" : String(attrValue));
      }
    }
  }
  return node;
}

function buildPicture({ imageSlug, usage, alt, isHero = false, imgClassName }) {
  const dimensions = IMAGE_DIMENSIONS[usage];
  const fileStem = `${IMAGE_FOLDER}/${imageSlug}-${usage}`;
  const sizesAttr = `(min-width: 768px) ${dimensions.desktopWidth}px, ${dimensions.mobileWidth}px`;

  function srcsetForFormat(format) {
    return `${fileStem}-mobile.${format} ${dimensions.mobileWidth}w, `
      + `${fileStem}-desktop.${format} ${dimensions.desktopWidth}w`;
  }

  const picture = document.createElement("picture");
  picture.appendChild(makeElement("source", {
    attrs: { type: "image/avif", srcset: srcsetForFormat("avif"), sizes: sizesAttr },
  }));
  picture.appendChild(makeElement("source", {
    attrs: { type: "image/webp", srcset: srcsetForFormat("webp"), sizes: sizesAttr },
  }));
  picture.appendChild(makeElement("img", {
    className: imgClassName,
    attrs: {
      src: `${fileStem}-mobile.jpg`,
      srcset: srcsetForFormat("jpg"),
      sizes: sizesAttr,
      alt,
      width: dimensions.desktopWidth,
      height: dimensions.desktopHeight,
      loading: isHero ? null : "lazy",
      decoding: "async",
      fetchpriority: isHero ? "high" : null,
    },
  }));

  return picture;
}

export function renderCard(event) {
  const article = makeElement("article", { className: "vn-card" });

  const link = makeElement("a", {
    className: "vn-card__link",
    attrs: { href: `event-detail.html?slug=${encodeURIComponent(event.slug)}` },
  });

  link.appendChild(buildPicture({
    imageSlug: event.imageSlug,
    usage: "card",
    alt: event.imageAlt,
    imgClassName: "vn-card__media",
  }));

  const body = makeElement("div", { className: "vn-card__body" });
  body.appendChild(makeElement("p", { className: "vn-cat", text: event.category }));
  body.appendChild(makeElement("h3", { className: "vn-card__title", text: event.title }));
  if (event.dateLabel) {
    body.appendChild(makeElement("p", { className: "vn-card__meta", text: event.dateLabel }));
  }
  if (event.locationName) {
    body.appendChild(makeElement("p", { className: "vn-card__meta", text: event.locationName }));
  }

  link.appendChild(body);
  article.appendChild(link);
  return article;
}

export function renderEmpty(message) {
  return makeElement("p", { className: "vn-list__empty", text: message });
}

export function renderDetail(event, container) {
  container.replaceChildren();

  const header = makeElement("header", { className: "vn-event-header" });
  header.appendChild(buildPicture({
    imageSlug: event.imageSlug,
    usage: "hero",
    alt: event.imageAlt,
    isHero: true,
    imgClassName: "vn-event-hero",
  }));
  header.appendChild(makeElement("p", { className: "vn-cat", text: event.category }));
  header.appendChild(makeElement("h1", { className: "vn-h1 vn-event-title", text: event.title }));
  if (event.dateLabel || event.locationName) {
    const metaParts = [event.dateLabel, event.locationName].filter(Boolean).join(" · ");
    header.appendChild(makeElement("p", { className: "vn-event-meta", text: metaParts }));
  }

  const description = makeElement("div", { className: "vn-event-description" });
  for (const paragraph of event.longDescriptionParagraphs) {
    description.appendChild(makeElement("p", { text: paragraph }));
  }

  const aside = makeElement("aside", {
    className: "vn-event-infos",
    attrs: { "aria-labelledby": "lbl-infos" },
  });
  aside.appendChild(makeElement("h2", {
    className: "vn-event-infos__title",
    attrs: { id: "lbl-infos" },
    text: "Infos pratiques",
  }));

  const infosFields = [
    ["Tarif", event.tarif],
    ["Horaires", event.horaires],
    ["Adresse", [event.locationName, event.locationAddress].filter(Boolean).join(", ")],
    ["Accessibilité", event.accessibilite],
  ];
  const definitionList = makeElement("dl", { className: "vn-event-infos__list" });
  for (const [term, value] of infosFields) {
    if (!value) continue;
    definitionList.appendChild(makeElement("dt", { text: term }));
    definitionList.appendChild(makeElement("dd", { text: value }));
  }
  aside.appendChild(definitionList);

  const content = makeElement("div", { className: "vn-event-content" });
  content.appendChild(description);
  content.appendChild(aside);

  container.appendChild(header);
  container.appendChild(content);
}

export function updateBreadcrumb(event) {
  const middleCrumb = document.querySelector(".vn-breadcrumb li:nth-child(2) a");
  const currentCrumb = document.querySelector(".vn-breadcrumb li[aria-current='page']");
  if (middleCrumb && event.category) {
    middleCrumb.textContent = event.category;
    middleCrumb.setAttribute("href", `index.html?categorie=${encodeURIComponent(event.categorySlug)}`);
  }
  if (currentCrumb) currentCrumb.textContent = event.title;
}

export function updatePageTitle(event) {
  document.title = `${event.title} — VillaNova`;
}
