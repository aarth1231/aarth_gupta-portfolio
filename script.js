document.addEventListener("DOMContentLoaded", () => {
  const THEME_KEY = "aarth-portfolio-cyber-theme";

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.querySelector(".menu-toggle");
  const navigationMatrix = document.querySelector("#navigation-matrix");

  if (menuToggle && navigationMatrix) {
    const closeMenu = () => {
      navigationMatrix.classList.remove("active-menu");
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      navigationMatrix.classList.toggle("active-menu", !isOpen);
    });

    navigationMatrix.querySelectorAll(".nav-item").forEach(item => {
      item.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- Theme (initial value is already set by inline <head> script) ---------- */
  const themeSwitch = document.querySelector("#theme-switch");
  const modeLabel = document.querySelector(".mode-label");

  function applyTheme(theme) {
    const safeTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", safeTheme);
    if (modeLabel) modeLabel.textContent = `Mode: ${safeTheme === "dark" ? "Dark" : "Light"}`;
    try {
      localStorage.setItem(THEME_KEY, safeTheme);
    } catch (e) {}
  }

  applyTheme(document.documentElement.getAttribute("data-theme"));

  if (themeSwitch) {
    themeSwitch.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  /* ---------- Project search + category filter ---------- */
  const searchBar = document.querySelector("#project-search-node");
  const filterTags = document.querySelectorAll(".filter-tag");
  const cards = document.querySelectorAll(".project-registry-card");
  const emptyState = document.querySelector("#no-results");

  let activeFilter = "all";
  let activeSearch = "";

  function runFilter() {
    let visible = 0;

    cards.forEach(card => {
      const category = card.getAttribute("data-category");
      const haystack = (
        card.querySelector(".card-project-title").textContent + " " +
        card.querySelector(".card-project-text").textContent + " " +
        card.querySelector(".card-tech-pills").textContent
      ).toLowerCase();

      const matches =
        (activeFilter === "all" || category === activeFilter) &&
        haystack.includes(activeSearch);

      if (matches) {
        visible++;
        card.style.display = "flex";
        card.classList.remove("animate-card");
        void card.offsetWidth; // restart entry animation
        card.classList.add("animate-card");
      } else {
        card.style.display = "none";
      }
    });

    if (emptyState) emptyState.hidden = visible > 0;
  }

  filterTags.forEach(tag => {
    tag.addEventListener("click", () => {
      filterTags.forEach(t => {
        t.classList.remove("active");
        t.setAttribute("aria-pressed", "false");
      });
      tag.classList.add("active");
      tag.setAttribute("aria-pressed", "true");
      activeFilter = tag.getAttribute("data-filter");
      runFilter();
    });
  });

  if (searchBar) {
    searchBar.addEventListener("input", e => {
      activeSearch = e.target.value.toLowerCase().trim();
      runFilter();
    });
  }
});