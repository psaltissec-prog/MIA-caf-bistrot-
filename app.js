(function () {
  const state = { language: "el", category: "all", catalog: null };

  const translations = {
    el: {
      story: "Η εμπειρία", menu: "Μενού", visit: "Επίσκεψη", eyebrow: "Χαλάνδρι · Από 09:00",
      heroLead: "Καφές με χαρακτήρα και καθημερινές γεύσεις, σε ρυθμό που θέλει να συνεχίσεις.",
      exploreMenu: "Εξερεύνησε το μενού", findUs: "Βρες μας ",
      storyKicker: "Στη γειτονιά σου",
      storyTitle: "Μια στάση για τον καφέ σου. Μια θέση για όλη την ημέρα.",
      storyCopy: "Στην Ηρώων Πολυτεχνείου 17, το MIA συνδυάζει τον καφέ, το brunch και τις καθημερινές επιλογές σε ένα σύγχρονο bistrot στην καρδιά του Χαλανδρίου.",
      viewSelections: "Δες τις επιλογές ", menuKicker: "Πραγματικό μενού",
      menuTitle: "Επιλογές MIA", entries: "επιλογές", all: "Όλα",
      visitKicker: "Ραντεβού στο MIA", visitTitle: "Είμαστε στο Χαλάνδρι.",
      hoursLabel: "Ώρες", call: "210 672 8888", directions: "Οδηγίες ",
      backTop: "Πάνω ↑"
    },
    en: {
      story: "The experience", menu: "Menu", visit: "Visit", eyebrow: "Chalandri · From 09:00",
      heroLead: "Characterful coffee and everyday favourites, at a pace worth staying for.",
      exploreMenu: "Explore the menu", findUs: "Find us ",
      storyKicker: "In the neighbourhood",
      storyTitle: "A stop for your coffee. A place for the whole day.",
      storyCopy: "At Heron Polytechniou 17, MIA brings coffee, brunch and everyday favourites together in a modern bistrot in the heart of Chalandri.",
      viewSelections: "View selections ", menuKicker: "The real menu",
      menuTitle: "MIA selections", entries: "selections", all: "All",
      visitKicker: "Meet at MIA", visitTitle: "Find us in Chalandri.",
      hoursLabel: "Hours", call: "210 672 8888", directions: "Directions ",
      backTop: "Top ↑"
    }
  };

  function formatPrice(cents) {
    return new Intl.NumberFormat(state.language === "el" ? "el-GR" : "en-GR", {
      style: "currency", currency: "EUR", minimumFractionDigits: 2
    }).format(cents / 100);
  }

  function priceText(product) {
    if (product.variants && product.variants.length > 1) {
      return product.variants.map((variant) => `${variant.label}: ${formatPrice(variant.price_cents)}`).join(" · ");
    }
    return formatPrice(product.price_cents);
  }

  function displayCategory(category) {
    if (state.language === "en") {
      const beforeSlash = category.split("/")[0].trim();
      const english = beforeSlash.match(/[A-Za-z]/)
        ? beforeSlash
        : category.split(/[&]/)[0].trim();
      return english || category;
    }
    return category;
  }

  function renderFilters() {
    const filters = document.getElementById("menu-filters");
    const categories = [...new Set(state.catalog.products.map((product) => product.category))];
    const labels = [{ value: "all", label: translations[state.language].all }, ...categories.map((value) => ({
      value,
      label: displayCategory(value)
    }))];
    filters.innerHTML = labels.map((item) => `
      <button class="filter-button" type="button" role="button" aria-pressed="${state.category === item.value}" data-category="${item.value}">
        ${escapeHtml(item.label)}
      </button>
    `).join("");
  }

  function renderMenu() {
    const grid = document.getElementById("menu-grid");
    const products = state.category === "all"
      ? state.catalog.products
      : state.catalog.products.filter((product) => product.category === state.category);
    document.getElementById("menu-count").textContent = String(state.category === "all" ? state.catalog.product_count : products.length);
    if (!products.length) {
      grid.innerHTML = '<p class="menu-empty">No selections found.</p>';
      return;
    }
    grid.innerHTML = products.map((product) => `
      <article class="menu-item">
        <div class="menu-item-head">
          <h3>${escapeHtml(product.name)}</h3>
          <span class="menu-price">${escapeHtml(priceText(product))}</span>
        </div>
        ${product.description ? `<p class="menu-description">${escapeHtml(product.description)}</p>` : ""}
      </article>
    `).join("");
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[character]);
  }

  function applyTranslations() {
    document.documentElement.lang = state.language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (translations[state.language][key]) element.textContent = translations[state.language][key];
    });
    const toggle = document.querySelector(".language-toggle");
    toggle.textContent = state.language === "el" ? "EN" : "ΕΛ";
    toggle.setAttribute("aria-label", state.language === "el" ? "Switch to English" : "Αλλαγή στα ελληνικά");
  }

  document.getElementById("menu-filters").addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    state.category = button.dataset.category;
    renderFilters();
    renderMenu();
  });

  document.querySelector(".language-toggle").addEventListener("click", () => {
    state.language = state.language === "el" ? "en" : "el";
    applyTranslations();
    renderFilters();
    renderMenu();
  });

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  navToggle.addEventListener("click", () => {
    const open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!open));
    navLinks.classList.toggle("is-open", !open);
  });
  navLinks.addEventListener("click", () => {
    navToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("is-open");
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  fetch("/data/menu-catalog.json")
    .then((response) => {
      if (!response.ok) throw new Error("Menu could not be loaded");
      return response.json();
    })
    .then((catalog) => {
      state.catalog = catalog;
      renderFilters();
      renderMenu();
    })
    .catch(() => {
      document.getElementById("menu-grid").innerHTML =
        '<p class="menu-empty">Το μενού δεν φορτώθηκε. / The menu could not be loaded.</p>';
    });

  applyTranslations();
})();
