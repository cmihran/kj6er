// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Entry counts for the lists written directly in index.html
document.querySelectorAll("[data-auto-count]").forEach((el) => {
  el.textContent = el.closest(".plan-group").querySelectorAll(":scope > ul > li").length;
});

// =========================================================
// Plans rendering
// =========================================================
(function renderPlansSection() {
  const container = document.getElementById("plans-container");
  const guidesContainer = document.getElementById("guides-container");
  const primersContainer = document.getElementById("primers-container");
  if (typeof PLANS === "undefined") return;

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[c]);

  const renderGroups = (categories) => {
    const groups = new Map();
    categories.forEach((c) => groups.set(c, []));
    PLANS.forEach((p) => {
      if (groups.has(p.category)) groups.get(p.category).push(p);
    });

    let html = "";
    for (const [category, items] of groups) {
      if (!items.length) continue;
      html += `<section class="plan-group" data-category="${esc(category.toLowerCase())}">`;
      html += `<h3 class="plan-group__title"><span class="plan-group__name">${esc(category)}</span><span class="plan-group__count">${items.length}</span></h3>`;
      html += `<ul class="plans">`;
      for (const p of items) {
        const searchBlob = esc((p.name + " " + p.category + " " + p.specs + (p.beta ? " beta" : "")).toLowerCase());
        const nameHtml = (p.nameHtml || esc(p.name)) +
          (p.beta ? ` <span class="plan__badge">Beta</span>` : "");
        if (p.comingSoon) {
          html += `
          <li class="plan plan--coming-soon" data-search="${searchBlob}">
            <div class="plan__link" aria-disabled="true">
              <span class="plan__name">${nameHtml}</span>
              <span class="plan__specs">${esc(p.specs)}</span>
              <span class="plan__cta">Coming Soon</span>
            </div>
          </li>`;
        } else {
          html += `
          <li class="plan" data-search="${searchBlob}">
            <a class="plan__link" href="${esc(p.href)}" target="_blank" rel="noopener">
              <span class="plan__name">${nameHtml}</span>
              <span class="plan__specs">${esc(p.specs)}</span>
              <span class="plan__cta">Download PDF <span aria-hidden="true">&rarr;</span></span>
            </a>
          </li>`;
        }
      }
      html += `</ul></section>`;
    }
    return html;
  };

  if (container) {
    const order = (typeof CATEGORY_ORDER !== "undefined" && CATEGORY_ORDER) || [];
    container.innerHTML = renderGroups(order);
  }
  if (guidesContainer) {
    const guidesOrder = (typeof GUIDES_CATEGORY_ORDER !== "undefined" && GUIDES_CATEGORY_ORDER) || [];
    guidesContainer.innerHTML = renderGroups(guidesOrder);
  }
  if (primersContainer) {
    const primersOrder = (typeof PRIMERS_CATEGORY_ORDER !== "undefined" && PRIMERS_CATEGORY_ORDER) || [];
    primersContainer.innerHTML = renderGroups(primersOrder);
  }
  if (!container) return;

  // --- JSON-LD: Plans ItemList (TechArticles) ---
  try {
    const items = PLANS
      .filter((p) => !p.comingSoon && p.href)
      .map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "TechArticle",
          name: p.name,
          description: p.specs,
          url: p.href,
          isAccessibleForFree: true,
          author: {
            "@type": "Person",
            name: "Greg Mihran",
            alternateName: "KJ6ER",
          },
        },
      }));
    const ld = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "KJ6ER Free Antenna Plans",
      itemListElement: items,
    };
    const tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.textContent = JSON.stringify(ld);
    document.head.appendChild(tag);
  } catch (_) {}

  // --- Search ---
  const searchInput = document.getElementById("plans-search");
  const emptyMsg = document.getElementById("plans-empty");
  if (!searchInput) return;

  const applyFilter = () => {
    const q = searchInput.value.trim().toLowerCase();
    const plans = container.querySelectorAll(".plan");
    let visible = 0;
    plans.forEach((p) => {
      const match = !q || p.dataset.search.includes(q);
      p.hidden = !match;
      if (match) visible++;
    });
    container.querySelectorAll(".plan-group").forEach((g) => {
      const any = Array.from(g.querySelectorAll(".plan")).some((p) => !p.hidden);
      g.hidden = !any;
    });
    if (emptyMsg) emptyMsg.hidden = visible > 0;
  };

  searchInput.addEventListener("input", applyFilter);

  // Pre-fill from ?q= so the SearchAction sitelinks search box deep-links work.
  const initialQuery = new URLSearchParams(window.location.search).get("q");
  if (initialQuery) {
    searchInput.value = initialQuery;
    applyFilter();
    document.getElementById("plans")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
})();

// =========================================================
// Newsletters filter
// =========================================================
(function setupNewslettersFilter() {
  const input = document.getElementById("newsletters-search");
  const container = document.getElementById("newsletters-container");
  const emptyMsg = document.getElementById("newsletters-empty");
  if (!input || !container) return;

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    let visible = 0;
    container.querySelectorAll(".plan").forEach((p) => {
      const match = !q || (p.dataset.search || "").includes(q);
      p.hidden = !match;
      if (match) visible++;
    });
    if (emptyMsg) emptyMsg.hidden = visible > 0;
  });
})();


