/**
 * KONJA POWER - Landing Page Controller
 * Hydrates all UI copy from window.I18N_DATA[lang] (zero hardcoded content in templates).
 */
(function () {
  const CURRENT_LANG = document.documentElement.dataset.lang || "en";
  const data = (window.I18N_DATA && window.I18N_DATA[CURRENT_LANG]) || window.I18N_DATA.en;

  // Helpers
  const getByPath = (obj, path) =>
    path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);

  // 1. Apply meta & simple text bindings
  if (data.meta) {
    document.title = data.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", data.meta.description);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = getByPath(data, el.dataset.i18n);
    if (typeof val === "string") el.textContent = val;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const val = getByPath(data, el.dataset.i18nPlaceholder);
    if (typeof val === "string") el.setAttribute("placeholder", val);
  });

  // 2. Render Hero Stats
  const statsContainer = document.getElementById("hero-stats");
  if (statsContainer && Array.isArray(data.hero.stats)) {
    statsContainer.innerHTML = data.hero.stats
      .map(
        (s) => `
      <div class="bg-slate-50 border border-slate-200/80 rounded-xl p-4">
        <div class="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">${s.value}</div>
        <div class="text-xs text-slate-600 mt-1 leading-snug">${s.label}</div>
      </div>`
      )
      .join("");
  }

  // 3. Render Overview / Applications Cards
  const overviewGrid = document.getElementById("overview-grid");
  const overviewIcons = [
    `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>`,
    `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>`,
    `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>`,
    `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M13 10V3L4 14h7v7l9-11h-7z"/>`
  ];
  if (overviewGrid && Array.isArray(data.overview.cards)) {
    overviewGrid.innerHTML = data.overview.cards
      .map(
        (card, i) => `
      <div class="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 hover:border-blue-500/40 hover:shadow-sm transition-all">
        <div class="w-11 h-11 rounded-xl bg-blue-50 text-[#0057E7] flex items-center justify-center mb-5">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">${overviewIcons[i] || overviewIcons[0]}</svg>
        </div>
        <h3 class="text-lg font-semibold text-slate-900 mb-2">${card.title}</h3>
        <p class="text-sm text-slate-600 leading-relaxed">${card.desc}</p>
      </div>`
      )
      .join("");
  }

  // 4. Render Architecture Cards
  const archGrid = document.getElementById("architecture-grid");
  if (archGrid && Array.isArray(data.architecture.items)) {
    archGrid.innerHTML = data.architecture.items
      .map(
        (item) => `
      <article class="bg-white border border-slate-200 rounded-2xl p-7 sm:p-8 flex flex-col justify-between hover:shadow-sm transition-shadow">
        <div>
          <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 mb-4">${item.tag}</span>
          <h3 class="text-xl font-bold text-slate-900 mb-3">${item.title}</h3>
          <p class="text-sm text-slate-600 leading-relaxed mb-5">${item.desc}</p>
        </div>
        <ul class="space-y-2 pt-4 border-t border-slate-100">
          ${item.points
            .map(
              (pt) => `
            <li class="flex items-start gap-2.5 text-sm text-slate-700">
              <svg class="w-4 h-4 text-[#00B86B] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
              </svg>
              <span>${pt}</span>
            </li>`
            )
            .join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  // 5. Render Spec Tabs & Table
  const specTabsEl = document.getElementById("spec-tabs");
  const specTableBody = document.getElementById("spec-table-body");
  const tabKeys = Object.keys(data.specs.tabs || {});

  function renderSpecTable(key) {
    const rows = data.specs.tables[key] || [];
    specTableBody.innerHTML = rows
      .map(
        ([label, value], idx) => `
      <tr class="${idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"} border-b border-slate-100 last:border-b-0">
        <td class="px-5 py-3.5 text-sm font-medium text-slate-600 w-5/12 sm:w-4/12">${label}</td>
        <td class="px-5 py-3.5 text-sm font-semibold text-slate-900">${value}</td>
      </tr>`
      )
      .join("");
  }

  if (specTabsEl && tabKeys.length > 0) {
    specTabsEl.innerHTML = tabKeys
      .map(
        (key, idx) => `
      <button type="button" data-tab="${key}" class="spec-tab-btn px-4 py-2 rounded-lg text-sm font-medium border border-slate-200 text-slate-700 hover:border-slate-400 transition-colors ${idx === 0 ? "active" : ""}">
        ${data.specs.tabs[key]}
      </button>`
      )
      .join("");
    renderSpecTable(tabKeys[0]);

    specTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".spec-tab-btn");
      if (!btn) return;
      specTabsEl.querySelectorAll(".spec-tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderSpecTable(btn.dataset.tab);
    });
  }

  // 6. Render Case Study Highlights
  const caseList = document.getElementById("case-highlights");
  if (caseList && Array.isArray(data.caseStudy.highlights)) {
    caseList.innerHTML = data.caseStudy.highlights
      .map(
        (h) => `
      <li class="flex items-start gap-3 text-sm sm:text-base text-slate-700">
        <span class="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
          </svg>
        </span>
        <span>${h}</span>
      </li>`
      )
      .join("");
  }

  // 7. Populate Capacity Select Options
  const capacitySelect = document.getElementById("field-capacity");
  if (capacitySelect && Array.isArray(data.inquiry.form.capacityOptions)) {
    capacitySelect.innerHTML = data.inquiry.form.capacityOptions
      .map((opt) => `<option value="${opt}">${opt}</option>`)
      .join("");
  }

  // 8. Product Cabinet Angle Switcher
  const cabinetImg = document.getElementById("cabinet-main-img");
  document.querySelectorAll(".angle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".angle-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (cabinetImg) cabinetImg.src = btn.dataset.src;
    });
  });

  // 9. Populate 37-Language Switcher (strict directory URLs, NO index.html)
  const langToggleBtn = document.getElementById("lang-toggle-btn");
  const langMenu = document.getElementById("lang-dropdown-menu");
  const langLabel = document.getElementById("current-lang-label");
  const languages = window.KONJA_LANGUAGES || [];
  const baseUrl = window.KONJA_BASE_URL || "https://konjabess.com/125Kw-261kWh-cabinet";

  const currentLangObj = languages.find((l) => l.code === CURRENT_LANG) || languages[0];
  if (langLabel && currentLangObj) {
    langLabel.textContent = `${currentLangObj.flag} ${currentLangObj.code.toUpperCase()}`;
  }

  if (langMenu) {
    langMenu.innerHTML = languages
      .map((l) => {
        const href = `${baseUrl}/${l.code}`;
        const isCurrent = l.code === CURRENT_LANG;
        return `
        <a href="${href}" class="flex items-center justify-between px-3.5 py-2 text-sm rounded-lg transition-colors ${
          isCurrent ? "bg-blue-50 text-[#0057E7] font-semibold" : "text-slate-700 hover:bg-slate-100"
        }">
          <span class="flex items-center gap-2">
            <span>${l.flag}</span>
            <span>${l.native}</span>
          </span>
          <span class="text-[11px] uppercase tracking-wider text-slate-400">${l.code}</span>
        </a>`;
      })
      .join("");
  }

  if (langToggleBtn && langMenu) {
    langToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      langMenu.classList.toggle("hidden");
    });
    document.addEventListener("click", () => langMenu.classList.add("hidden"));
    langMenu.addEventListener("click", (e) => e.stopPropagation());
  }

  // 10. Mobile Navigation Toggle
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener("click", () => {
      mobileNav.classList.toggle("hidden");
    });
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => mobileNav.classList.add("hidden"));
    });
  }

  // 11. Formspree AJAX Inquiry Submission with Validation & Honeypot
  const form = document.getElementById("b2b-inquiry-form");
  const submitBtn = document.getElementById("form-submit-btn");
  const feedback = document.getElementById("form-feedback");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      feedback.className = "hidden mt-4 p-4 rounded-xl text-sm";

      // Honeypot check
      const hp = form.querySelector('input[name="_gotcha"]');
      if (hp && hp.value.trim() !== "") {
        return;
      }

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = data.inquiry.form.submitting;

      try {
        const res = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });

        if (res.ok) {
          form.reset();
          feedback.className = "mt-4 p-4 rounded-xl text-sm bg-emerald-50 border border-emerald-200 text-emerald-800";
          feedback.innerHTML = `<strong>${data.inquiry.form.successTitle}</strong><br>${data.inquiry.form.successText}`;
        } else {
          throw new Error("Server returned error");
        }
      } catch (err) {
        feedback.className = "mt-4 p-4 rounded-xl text-sm bg-red-50 border border-red-200 text-red-800";
        feedback.innerHTML = `<strong>${data.inquiry.form.errorTitle}</strong><br>${data.inquiry.form.errorText}`;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = data.inquiry.form.submit;
      }
    });
  }

  // Footer custom landing page links (centralized via /shared/links.js)
  const relatedEl = document.getElementById("footer-related-links");
  const relatedTitleEl = document.querySelector('[data-i18n="footer.relatedTitle"]');
  const sharedLinks = window.KONJA_SHARED_LINKS && (
    window.KONJA_SHARED_LINKS[CURRENT_LANG] || window.KONJA_SHARED_LINKS.en
  );
  if (relatedTitleEl && sharedLinks && sharedLinks.title) {
    relatedTitleEl.textContent = sharedLinks.title;
  }
  if (relatedEl && sharedLinks && Array.isArray(sharedLinks.items)) {
    relatedEl.innerHTML = sharedLinks.items
      .map((item) => `<a href="${item.href}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-600 text-xs text-slate-300 hover:text-white transition-colors">${item.label}</a>`)
      .join("");
  }


  // KONJA global interaction layer: scroll ambience, progress bar, reveal, card spotlight.
  (function initKonjaInteractions() {
    if (!document.body || document.body.dataset.kjInteractionsReady) return;
    document.body.dataset.kjInteractionsReady = "1";

    const progress = document.createElement("div");
    progress.id = "kj-scroll-progress";
    progress.setAttribute("aria-hidden", "true");
    document.body.appendChild(progress);

    const header = document.querySelector("header");
    let ticking = false;
    const updateScrollState = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      document.documentElement.style.setProperty("--kj-scroll", ratio.toFixed(4));
      document.documentElement.style.setProperty("--kj-progress", ratio.toFixed(4));
      if (header) header.classList.toggle("kj-header-scrolled", window.scrollY > 12);
      ticking = false;
    };
    const requestScrollUpdate = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollState);
      }
    };
    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate, { passive: true });
    updateScrollState();

    const cards = document.querySelectorAll(
      "#hero-stats > div, #case-highlights > div, #overview-grid > div, #architecture-grid > div"
    );
    cards.forEach((card) => card.classList.add("kj-spotlight"));

    if (window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      document.addEventListener("pointermove", (event) => {
        const card = event.target.closest && event.target.closest(".kj-spotlight");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--kj-pointer-x", `${event.clientX - rect.left}px`);
        card.style.setProperty("--kj-pointer-y", `${event.clientY - rect.top}px`);
      }, { passive: true });
    }

    const revealTargets = document.querySelectorAll(
      "#hero-stats > div, #case-highlights > div, #overview-grid > div, #architecture-grid > div, #b2b-inquiry-form"
    );
    if ("IntersectionObserver" in window &&
        !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("kj-visible");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
      revealTargets.forEach((el) => {
        el.classList.add("kj-reveal");
        observer.observe(el);
      });
    }
  })();

})();
