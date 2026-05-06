function formatHour(isoString) {
  const date = new Date(isoString);
  const hours = date.getHours();
  const minutes = date.getMinutes();
  return minutes === 0 ? `${hours} h` : `${hours} h ${String(minutes).padStart(2, "0")}`;
}

// transforme un event api en objet utilisable pour l'affichage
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
    .map((p) => p.trim())
    .filter(Boolean);

  return {
    id: String(rawEvent.uid ?? ""),
    slug: rawEvent.slug ?? "",
    title: rawEvent.title ?? "",
    description: rawEvent.description ?? "",
    longDescriptionParagraphs: paragraphs.length > 0
      ? paragraphs
      : [rawEvent.description].filter(Boolean),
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
