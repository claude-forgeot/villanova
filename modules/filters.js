const SEARCH_DEBOUNCE_MS = 300;

function counterMessage(total) {
  if (total === 0) return "Aucun evenement ne correspond a votre selection.";
  if (total === 1) return "1 evenement correspond a votre selection.";
  return `${total} evenements correspondent a votre selection.`;
}

function normalizeForSearch(input) {
  return input.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export function initFilters({ chipsContainer, searchInput, counterEl, listEl, allEvents, renderList }) {
  const chips = Array.from(chipsContainer.querySelectorAll(".vn-chip"));

  let selectedCategorySlugs = [];
  let searchQuery = "";

  for (const chip of chips) {
    chip.dataset.category = chip.textContent.trim().toLowerCase();
    chip.setAttribute("aria-pressed", "false");
  }

  function eventsAfterFilters() {
    const categoryFiltered = selectedCategorySlugs.length === 0
      ? allEvents
      : allEvents.filter((e) => selectedCategorySlugs.includes(e.categorySlug));

    if (searchQuery === "") return categoryFiltered;
    const q = normalizeForSearch(searchQuery);
    return categoryFiltered.filter((e) => normalizeForSearch(e.title).includes(q));
  }

  function refresh() {
    const filtered = eventsAfterFilters();
    renderList(filtered, listEl);
    counterEl.textContent = counterMessage(filtered.length);
  }

  for (const chip of chips) {
    chip.addEventListener("click", () => {
      const wasPressed = chip.getAttribute("aria-pressed") === "true";
      chip.setAttribute("aria-pressed", wasPressed ? "false" : "true");
      selectedCategorySlugs = chips
        .filter((c) => c.getAttribute("aria-pressed") === "true")
        .map((c) => c.dataset.category);
      refresh();
    });
  }

  let debounceTimer = null;
  searchInput.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      searchQuery = searchInput.value.trim();
      refresh();
    }, SEARCH_DEBOUNCE_MS);
  });

  refresh();
}
