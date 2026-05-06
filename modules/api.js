const FIXTURE_URL = "assets/events.json";

export async function fetchEvents() {
  const response = await fetch(FIXTURE_URL);
  return await response.json();
}
