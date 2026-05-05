// transforme un event api en objet utilisable pour l'affichage
export function mapEvent(rawEvent) {
  const keyword = (rawEvent.keywords?.[0] ?? "").toLowerCase();
  const category = keyword ? keyword[0].toUpperCase() + keyword.slice(1) : "";

  const paragraphs = (rawEvent.longDescription ?? "")
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return {
    id: String(rawEvent.uid ?? ""),
    slug: rawEvent.slug ?? "",
    title: rawEvent.title ?? "",
    description: rawEvent.description ?? "",
    longDescriptionParagraphs: paragraphs,
    category,
    categorySlug: keyword,
    locationName: rawEvent.location?.name ?? "",
    locationAddress: rawEvent.location?.address ?? "",
    dateLabel: rawEvent.dateRange ?? "",
    tarif: rawEvent.conditions ?? "",
    horaires: rawEvent.horaires ?? "",
    accessibilite: rawEvent.accessibilite ?? "",
  };
}

export const mapEvents = (rawEvents) => rawEvents.map(mapEvent);
