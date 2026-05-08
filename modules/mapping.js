// table de correspondance slug api -> nom de fichier image
const API_SLUG_TO_LOCAL_IMAGE = {
  "photographies-du-port-industriel": "photographies-port-industriel",
  "quatuor-a-cordes-salle-des-tilleuls": "quatuor-cordes-tilleuls",
  "theatre-de-rue-place-de-la-liberte": "theatre-rue-liberte",
  "atelier-deveil-musical-4-a-7-ans": "atelier-eveil-musical",
  "initiation-au-tournage-de-poterie": "initiation-poterie",
  "rencontres-de-la-scene-jeune-creation": "rencontres-jeune-creation",
};

function formatHour(isoString) {
  const date = new Date(isoString);
  const hours = date.getHours();
  const minutes = date.getMinutes();
  return minutes === 0 ? `${hours} h` : `${hours} h ${String(minutes).padStart(2, "0")}`;
}

function resolveImageSlug(rawSlug) {
  if (!rawSlug) return "";
  if (Object.values(API_SLUG_TO_LOCAL_IMAGE).includes(rawSlug)) return rawSlug;
  return API_SLUG_TO_LOCAL_IMAGE[rawSlug] ?? "";
}

export function mapEvent(rawEvent) {
  const keyword = (rawEvent.keywords?.[0] ?? "").toLowerCase();
  const category = keyword ? keyword[0].toUpperCase() + keyword.slice(1) : "";

  const firstTiming = rawEvent.firstTiming ?? rawEvent.timings?.[0];
  const horaires = rawEvent.horaires
    ?? (firstTiming ? `${formatHour(firstTiming.begin)} – ${formatHour(firstTiming.end)}` : "");

  const accessibilite = rawEvent.accessibilite
    ?? (rawEvent.accessibility?.mi ? "Accessible PMR" : "");

  const paragraphs = (rawEvent.longDescription ?? "")
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  const eventSlug = rawEvent.slug ?? "";

  return {
    id: String(rawEvent.uid ?? ""),
    slug: eventSlug,
    title: rawEvent.title ?? "",
    description: rawEvent.description ?? "",
    longDescriptionParagraphs: paragraphs.length > 0
      ? paragraphs
      : [rawEvent.description].filter(Boolean),
    imageSlug: resolveImageSlug(eventSlug),
    imageAlt: rawEvent.imageAlt ?? rawEvent.title ?? "",
    category,
    categorySlug: keyword,
    locationName: rawEvent.location?.name ?? "",
    locationAddress: rawEvent.location?.address ?? "",
    dateLabel: rawEvent.dateRange ?? rawEvent.dateLabel ?? "",
    tarif: rawEvent.conditions ?? rawEvent.tarif ?? "",
    horaires,
    accessibilite,
  };
}

export const mapEvents = (rawEvents) => rawEvents.map(mapEvent);
