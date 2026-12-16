document.addEventListener("componentsLoaded", () => {
  const buttons = document.querySelectorAll(".portfolio-filter button");
  const cards = [...document.querySelectorAll(".project-card")];
  const search = document.getElementById("portfolioSearch");
  let activeFilter = "all";

  function filterProjects() {
    const term = (search?.value || "").trim().toLowerCase();
    cards.forEach((card) => {
      const matchesFilter = activeFilter === "all" || card.classList.contains(activeFilter);
      const matchesSearch = card.textContent.toLowerCase().includes(term);
      card.hidden = !(matchesFilter && matchesSearch);
    });
  }

  buttons.forEach((button) => button.addEventListener("click", () => {
    buttons.forEach((item) => item.classList.toggle("active", item === button));
    activeFilter = button.dataset.filter || "all";
    filterProjects();
  }));
  search?.addEventListener("input", filterProjects);
});