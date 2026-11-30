
(function () {
  "use strict";

  const root = document.documentElement;
  const themeButton = document.querySelector(".theme-toggle");
  const navButton = document.querySelector(".mobile-nav-toggle");
  const nav = document.querySelector(".primary-navigation");
  const searchInput = document.querySelector("#site-search");
  const resultsBox = document.querySelector("#search-results");

  // Theme
  try {
    const savedTheme = localStorage.getItem("cyphermita-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      root.dataset.theme = savedTheme;
    } else {
      root.dataset.theme =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    }

    if (themeButton) {
      themeButton.addEventListener("click", function () {
        const next = root.dataset.theme === "light" ? "dark" : "light";
        root.dataset.theme = next;
        localStorage.setItem("cyphermita-theme", next);
      });
    }
  } catch (error) {
    // The site remains usable if browser storage is unavailable.
    root.dataset.theme = "light";
  }

  // Mobile navigation
  if (navButton && nav) {
    navButton.addEventListener("click", function () {
      const open = navButton.getAttribute("aria-expanded") !== "true";
      navButton.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    });
  }

  // Search index format:
  // { config: {...}, docs: [{ title, text, location }] }
  if (searchInput && resultsBox) {
    let documents = [];
    let indexLoaded = false;
    let indexFailed = false;

    const searchUrl = document.body.dataset.searchUrl;
    const siteRoot = document.body.dataset.siteRoot || "/";

    function closeResults() {
      resultsBox.hidden = true;
      resultsBox.replaceChildren();
    }

    function showMessage(message) {
      resultsBox.replaceChildren();

      const paragraph = document.createElement("p");
      paragraph.className = "search-empty";
      paragraph.textContent = message;

      resultsBox.appendChild(paragraph);
      resultsBox.hidden = false;
    }

    // Decode HTML entities and remove markup from indexed HTML text.
    function plainText(value) {
      const element = document.createElement("div");
      element.innerHTML = value || "";
      return (element.textContent || "").replace(/\s+/g, " ").trim();
    }

    function makePageUrl(location) {
      const cleanLocation = String(location || "").replace(/^\/+/, "");
      return siteRoot + cleanLocation;
    }

    function renderResults(query) {
      const normalized = query.trim().toLowerCase();

      if (!normalized) {
        closeResults();
        return;
      }

      if (!indexLoaded) {
        showMessage("Loading search…");
        return;
      }

      if (indexFailed) {
        showMessage("Search is currently unavailable. Please try again later.");
        return;
      }

      const terms = normalized.split(/\s+/).filter(Boolean);

      const matches = documents
        .map((page) => {
          const title = page.title.toLowerCase();
          const content = page.content.toLowerCase();

          let score = 0;
          let matchedTerms = 0;

          terms.forEach((term) => {
            let termMatched = false;

            if (title.includes(term)) {
              score += 10;
              termMatched = true;
            }

            if (content.includes(term)) {
              score += 1;
              termMatched = true;
            }

            if (termMatched) matchedTerms += 1;
          });

          return { ...page, score, matchedTerms };
        })
        .filter((page) => page.score > 0)
        .sort((a, b) =>
          b.matchedTerms - a.matchedTerms || b.score - a.score
        )
        .slice(0, 6);

      if (!matches.length) {
        showMessage("No matching pages found.");
        return;
      }

      resultsBox.replaceChildren();

      matches.forEach((page) => {
        const link = document.createElement("a");
        link.className = "search-result";
        link.href = makePageUrl(page.location);

        const title = document.createElement("strong");
        title.textContent = page.title || "Untitled page";

        const excerpt = document.createElement("span");
        const matchPosition = terms.reduce((earliest, term) => {
          const position = page.content.toLowerCase().indexOf(term);

          return position >= 0 && (earliest < 0 || position < earliest)
            ? position
            : earliest;
        }, -1);

        excerpt.textContent = matchPosition >= 0
          ? page.content
              .slice(Math.max(0, matchPosition - 55), matchPosition + 120)
              .trim()
          : "Open this page";

        link.append(title, excerpt);
        resultsBox.appendChild(link);
      });

      resultsBox.hidden = false;
    }

    async function loadSearchIndex() {
      if (!searchUrl) {
        throw new Error("The search index URL is missing.");
      }

      const response = await fetch(searchUrl, {
        cache: "no-cache"
      });

      if (!response.ok) {
        throw new Error("Search index request failed: " + response.status);
      }

      const data = await response.json();

      if (!data || !Array.isArray(data.docs)) {
        throw new Error("The search index does not contain a docs array.");
      }

      documents = data.docs.map((doc) => ({
        title: plainText(doc.title || ""),
        content: plainText(doc.text || ""),
        location: doc.location || ""
      }));

      indexLoaded = true;
      renderResults(searchInput.value);
    }

    loadSearchIndex().catch((error) => {
      console.error("Cyphermita search error:", error);
      indexFailed = true;
      indexLoaded = true;
      renderResults(searchInput.value);
    });

    searchInput.addEventListener("input", function () {
      renderResults(searchInput.value);
    });

    searchInput.addEventListener("focus", function () {
      if (searchInput.value.trim()) {
        renderResults(searchInput.value);
      }
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".search-box")) {
        closeResults();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (
        event.key === "/" &&
        !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
      ) {
        event.preventDefault();
        searchInput.focus();
      }

      if (event.key === "Escape") {
        closeResults();
        searchInput.blur();
      }
    });
  }
})();
