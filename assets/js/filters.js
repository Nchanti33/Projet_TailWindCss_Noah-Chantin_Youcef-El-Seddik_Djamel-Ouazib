/*
 * Nomade — filtrage des destinations (page destinations.html)
 * Filtre les cartes selon le texte saisi, le continent et le budget.
 */
const filterForm = document.querySelector("#filters");
const cards = [...document.querySelectorAll("[data-destination]")];
const counter = document.querySelector("[data-results-count]");
const emptyState = document.querySelector("[data-empty-state]");
const budgetOutput = document.querySelector("[data-budget-output]");

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function applyFilters() {
  const data = new FormData(filterForm);
  const query = normalize(data.get("q") || "");
  const continent = data.get("continent");
  const budget = Number(data.get("budget"));
  const types = data.getAll("type");

  budgetOutput.textContent = `${budget.toLocaleString("fr-FR")} €`;

  let visible = 0;
  cards.forEach((card) => {
    const matches =
      normalize(card.dataset.name).includes(query) &&
      (continent === "all" || card.dataset.continent === continent) &&
      Number(card.dataset.price) <= budget &&
      (types.length === 0 || types.includes(card.dataset.type));

    card.classList.toggle("hidden", !matches);
    if (matches) visible++;
  });

  counter.textContent = visible === 1 ? "1 destination" : `${visible} destinations`;
  emptyState.classList.toggle("hidden", visible > 0);
}

if (filterForm) {
  filterForm.addEventListener("input", applyFilters);
  filterForm.addEventListener("submit", (event) => event.preventDefault());
  filterForm.addEventListener("reset", () => setTimeout(applyFilters));
  applyFilters();
}
