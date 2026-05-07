const EVENTS_PER_PAGE = 3;
const SEARCH_DEBOUNCE_MS = 300;

function counterMessage(total) {
  if (total === 0) return "Aucun evenement ne correspond a votre selection.";
  if (total === 1) return "1 evenement correspond a votre selection.";
  return `${total} evenements correspondent a votre selection.`;
}

function normalizeForSearch(input) {
  return input.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export function initFilters({ chipsContainer, searchInput, paginationNav, counterEl, listEl, allEvents, renderList }) {
  const chips = Array.from(chipsContainer.querySelectorAll(".vn-chip"));
  const previousButton = paginationNav.querySelector('[data-action="prev"]');
  const nextButton = paginationNav.querySelector('[data-action="next"]');
  const paginationStatus = paginationNav.querySelector(".vn-pagination__status");

  let selectedCategorySlugs = [];
  let searchQuery = "";
  let currentPage = 1;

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

  function pageCountFor(total) {
    return Math.max(1, Math.ceil(total / EVENTS_PER_PAGE));
  }

  function refresh() {
    const filtered = eventsAfterFilters();
    const totalPages = pageCountFor(filtered.length);
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * EVENTS_PER_PAGE;
    const pageEvents = filtered.slice(start, start + EVENTS_PER_PAGE);

    renderList(pageEvents, listEl);
    counterEl.textContent = counterMessage(filtered.length);

    const showPagination = filtered.length > EVENTS_PER_PAGE;
    paginationNav.hidden = !showPagination;
    paginationStatus.textContent = `Page ${currentPage} sur ${totalPages}`;
    previousButton.disabled = currentPage <= 1;
    nextButton.disabled = currentPage >= totalPages;
  }

  for (const chip of chips) {
    chip.addEventListener("click", () => {
      const wasPressed = chip.getAttribute("aria-pressed") === "true";
      chip.setAttribute("aria-pressed", wasPressed ? "false" : "true");
      selectedCategorySlugs = chips
        .filter((c) => c.getAttribute("aria-pressed") === "true")
        .map((c) => c.dataset.category);
      currentPage = 1;
      refresh();
    });
  }

  let debounceTimer = null;
  searchInput.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      searchQuery = searchInput.value.trim();
      currentPage = 1;
      refresh();
    }, SEARCH_DEBOUNCE_MS);
  });

  previousButton.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage -= 1;
      refresh();
    }
  });
  nextButton.addEventListener("click", () => {
    currentPage += 1;
    refresh();
  });

  refresh();
}
