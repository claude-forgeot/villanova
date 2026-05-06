const FIXTURE_URL = "assets/events.json";

let LIVE_URL = null;
try {
  const config = await import("../assets/config.local.js");
  LIVE_URL = `https://api.openagenda.com/v2/agendas/${config.AGENDA_UID}/events?key=${config.API_KEY}&size=20&monolingual=fr&detailed=1`;
} catch {}

export async function fetchEvents() {
  if (LIVE_URL) {
    try {
      const response = await fetch(LIVE_URL);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      console.warn("OpenAgenda KO, on prend la fixture", error.message);
    }
  }
  const response = await fetch(FIXTURE_URL);
  return await response.json();
}
