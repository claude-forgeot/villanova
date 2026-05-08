const EVENTS_PER_PAGE = 3;
const SEARCH_DEBOUNCE_MS = 300;

function counterMessage(visibleCount, totalAfterFilters) {
  if (totalAfterFilters === 0) return "Aucun événement ne correspond à votre sélection.";
  if (totalAfterFilters === 1) return "1 événement correspond à votre sélection.";
  return `${totalAfterFilters} événements correspondent à votre sélection.`;
}

function normalizeForSearch(input) {
  return input.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export function initFilters({
  chipsContainer,
  searchInput,
  paginationNav,
  counterEl,
  listEl,
  allEvents,
  renderList,
}) {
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
      : allEvents.filter((event) => selectedCategorySlugs.includes(event.categorySlug));

    if (searchQuery === "") return categoryFiltered;
    const normalizedQuery = normalizeForSearch(searchQuery);
    return categoryFiltered.filter((event) =>
      normalizeForSearch(event.title).includes(normalizedQuery)
    );
  }

  function pageCountFor(totalCount) {
    return Math.max(1, Math.ceil(totalCount / EVENTS_PER_PAGE));
  }

  function renderPipeline() {
    const filteredEvents = eventsAfterFilters();
    const totalPages = pageCountFor(filteredEvents.length);
    if (currentPage > totalPages) currentPage = totalPages;

    const startIndex = (currentPage - 1) * EVENTS_PER_PAGE;
    const eventsForPage = filteredEvents.slice(startIndex, startIndex + EVENTS_PER_PAGE);

    renderList(eventsForPage, listEl);
    counterEl.textContent = counterMessage(eventsForPage.length, filteredEvents.length);

    const showPagination = filteredEvents.length > EVENTS_PER_PAGE;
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
        .filter((candidate) => candidate.getAttribute("aria-pressed") === "true")
        .map((candidate) => candidate.dataset.category);
      currentPage = 1;
      renderPipeline();
    });
  }

  // debounce de la recherche
  let searchDebounceTimer = null;
  searchInput.addEventListener("input", () => {
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
      searchQuery = searchInput.value.trim();
      currentPage = 1;
      renderPipeline();
    }, SEARCH_DEBOUNCE_MS);
  });

  previousButton.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage -= 1;
      renderPipeline();
    }
  });
  nextButton.addEventListener("click", () => {
    currentPage += 1;
    renderPipeline();
  });

  renderPipeline();
}
