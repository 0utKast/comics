(() => {
  const I18N = {
    es: {
      skipToCatalog: "Saltar al catálogo",
      navHub: "← La Central",
      navHighlights: "Destacadas",
      navShorts: "Cortos 4K",
      navGames: "Juegos",
      navBooks: "Libros",
      navArchive: "Archivo",
      navCommunity: "Comunidad",
      navCatalog: "Catálogo",
      navAbout: "Edición Abierta",
      footerHub: "La Central",
      heroFeatured: "DESTACADO",
      pagesUpper: "PÁGINAS",
      readOnline: "Leer Online",
      continuePage: "Seguir p.",
      downloadPdf: "Descargar PDF",
      watchShort: "Corto 4K YouTube",
      watchTrailer: "Tráiler 4K",
      nexusMod: "Mod en Nexus",
      statBooks: "Novelas Gráficas",
      statEditions: "Ediciones ES / EN",
      statPages: "Páginas a Color",
      statPrice: "Gratuitas · Open Source",
      catalogKicker: "ARCHIVO COMPLETO · LECTURA GRATUITA",
      catalogTitle: "Biblioteca de Novelas Gráficas",
      filterAll: "Todas",
      aboutKicker: "TRANSPARENCIA Y PERMISOS ABIERTOS",
      aboutTitle: "Novelas Gráficas 100 % Gratuitas",
      aboutBody: "Todas las novelas gráficas de esta biblioteca acompañan a sus respectivas expansiones narrativas para Fallout 4, Starfield y Cyberpunk 2077 (Juegos Base). Están publicadas sin ánimo de lucro bajo las directrices comunitarias de Bethesda Game Studios / CD Projekt RED y el código abierto del pipeline se comparte bajo licencia MIT.",
      feat1Title: "Lector Triple Modo",
      feat1Desc: "Página única, libro a doble página y scroll vertical fluido.",
      feat2Title: "Descarga PDF y CBZ",
      feat2Desc: "Ediciones completas en Español e Inglés en GitHub Releases.",
      feat3Title: "Ecosistema Transmedia",
      feat3Desc: "Acceso directo al mod en Nexus Mods y a los cortos animados 4K.",
      footerCopy: "0utKast Comics · Biblioteca digital gratuita en Español e Inglés.",
      footerLegal: "Obra de fans gratuita no comercial creada para las comunidades de Fallout 4, Starfield (Bethesda Game Studios) y Cyberpunk 2077 (CD Projekt RED / R. Talsorian Games). Scripts del portal y pipeline bajo licencia MIT.",
      readerClose: "Cerrar",
      modeSingle: "1 Pág",
      modeSpread: "Doble",
      modeVertical: "Scroll",
      pagesIndex: "Índice de páginas",
      finishedTitle: "Fin del volumen",
      finishedSub: "Puedes descargar esta novela gráfica completa en alta resolución, ver el corto en YouTube o jugar el mod en Nexus Mods.",
      nextIssueBtn: "Siguiente cómic",
    },
    en: {
      skipToCatalog: "Skip to catalog",
      navHub: "← Main Hub",
      navHighlights: "Highlights",
      navShorts: "4K Shorts",
      navGames: "Games",
      navBooks: "Books",
      navArchive: "Archive",
      navCommunity: "Community",
      navCatalog: "Catalog",
      navAbout: "Open Edition",
      footerHub: "Main Hub",
      heroFeatured: "FEATURED",
      pagesUpper: "PAGES",
      readOnline: "Read Online",
      continuePage: "Resume p.",
      downloadPdf: "Download PDF",
      watchShort: "4K Short on YouTube",
      watchTrailer: "4K Trailer",
      nexusMod: "Nexus Mod",
      statBooks: "Graphic Novels",
      statEditions: "EN / ES Editions",
      statPages: "Full-Color Pages",
      statPrice: "Free · Open Source",
      catalogKicker: "COMPLETE ARCHIVE · FREE WEB READER",
      catalogTitle: "Graphic Novel Library",
      filterAll: "All",
      aboutKicker: "TRANSPARENCY & OPEN PERMISSIONS",
      aboutTitle: "100% Free Companion Graphic Novels",
      aboutBody: "Every graphic novel in this library adapts its companion Fallout 4, Starfield, or Cyberpunk 2077 Base Game quest expansion. Published strictly free and non-commercial under community fan content guidelines, with open-source portal and comic pipeline scripts under MIT.",
      feat1Title: "Three Reading Modes",
      feat1Desc: "Single page, dual-page book spread, and continuous vertical scroll.",
      feat2Title: "PDF & CBZ Downloads",
      feat2Desc: "Full English & Spanish high-resolution editions via GitHub Releases.",
      feat3Title: "Transmedia Ecosystem",
      feat3Desc: "Direct links to the playable Nexus Mods release and 4K YouTube videos.",
      footerCopy: "0utKast Comics · Free bilingual English & Spanish digital graphic novel library.",
      footerLegal: "Free non-commercial fan work created for the Fallout 4, Starfield (Bethesda Game Studios), and Cyberpunk 2077 (CD Projekt RED / R. Talsorian Games) communities. Portal & pipeline code released under MIT License.",
      readerClose: "Close",
      modeSingle: "1 Page",
      modeSpread: "Spread",
      modeVertical: "Scroll",
      pagesIndex: "Pages index",
      finishedTitle: "End of issue",
      finishedSub: "Download this complete graphic novel in PDF or CBZ, watch the 4K YouTube adaptation, or play the companion mod on Nexus Mods.",
      nextIssueBtn: "Next comic",
    }
  };

  const state = {
    catalog: null,
    lang: "es",
    filter: "all",
    reader: { open: false, slug: null, lang: "es", page: 1, mode: "single" },
  };

  const $ = (id) => document.getElementById(id);

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || key;
  }

  function detectInitialLang() {
    const saved = localStorage.getItem("outkast_lang") || localStorage.getItem("outkast_comics_lang");
    if (saved === "es" || saved === "en") return saved;
    const navLang = (navigator.language || "en").toLowerCase();
    return navLang.startsWith("es") ? "es" : "en";
  }

  function getProgress(slug) {
    const val = parseInt(localStorage.getItem(`outkast_progress_${slug}`) || "0", 10);
    return Number.isFinite(val) && val > 1 ? val : 0;
  }

  function saveProgress(slug, page) {
    localStorage.setItem(`outkast_progress_${slug}`, String(page));
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    const dict = I18N[state.lang] || {};
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k === "filterAll" && state.catalog) {
        el.textContent = `${t("filterAll")} (${state.catalog.comics.length})`;
      } else if (k && Object.prototype.hasOwnProperty.call(dict, k)) {
        el.textContent = dict[k];
      }
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === state.lang ? "true" : "false");
    });
  }

  function renderHero() {
    const heroComic = state.catalog.comics.find((c) => c.featured) || state.catalog.comics[0];
    const meta = heroComic[state.lang];
    const dl = heroComic.downloads[state.lang];
    const resumeP = getProgress(heroComic.slug);
    const totalPagesAll = state.catalog.comics.reduce((acc, c) => acc + c.pagesCount * 2, 0);

    $("heroIssueTag").textContent = `ISSUE #${heroComic.issueNumber} · ${t("heroFeatured")}`;
    $("heroTitle").textContent = meta.title;
    $("heroSubtitle").textContent = meta.subtitle;
    $("heroSynopsis").textContent = meta.synopsis;
    $("heroCoverImg").src = heroComic.covers[state.lang];
    $("heroCoverImg").alt = meta.title;
    $("heroBackdrop").style.backgroundImage = `url('${heroComic.covers[state.lang]}')`;
    $("heroPagesBadge").textContent = `${heroComic.pagesCount} ${t("pagesUpper")}`;

    const ytUrl = state.lang === "es"
      ? (heroComic.links.youtubeShortEs || heroComic.links.youtubeTrailer)
      : (heroComic.links.youtubeShortEn || heroComic.links.youtubeTrailer);
    const nexusBtnHtml = heroComic.links.nexus
      ? `<a class="btn btn-secondary" href="${heroComic.links.nexus}" target="_blank" rel="noopener noreferrer">${t("nexusMod")}</a>`
      : "";
    const ytBtnHtml = ytUrl
      ? `<a class="btn btn-secondary" href="${ytUrl}" target="_blank" rel="noopener noreferrer">${t("watchShort")}</a>`
      : "";

    $("heroActions").innerHTML = `
      <button type="button" class="btn btn-primary" id="heroReadBtn">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 6h6a4 4 0 0 1 4 4v10a3 3 0 0 0-3-3H2z"></path><path d="M22 6h-6a4 4 0 0 0-4 4v10a3 3 0 0 1 3-3h7z"></path></svg>
        ${resumeP ? `${t("continuePage")} ${resumeP}` : t("readOnline")}
      </button>
      <a class="btn btn-secondary" href="${dl.pdfUrl}" target="_blank" rel="noopener noreferrer">
        PDF (${dl.pdfSizeMb} MB)
      </a>
      ${ytBtnHtml}
      ${nexusBtnHtml}
    `;

    $("heroReadBtn").onclick = () => openReader(heroComic.slug, state.lang, resumeP || 1);
    $("heroCoverFrame").onclick = () => openReader(heroComic.slug, state.lang, resumeP || 1);

    $("heroStats").innerHTML = `
      <div class="stat-box"><span class="stat-val">${state.catalog.comics.length}</span><span class="stat-lbl">${t("statBooks")}</span></div>
      <div class="stat-box"><span class="stat-val">${state.catalog.comics.length * 2}</span><span class="stat-lbl">${t("statEditions")}</span></div>
      <div class="stat-box"><span class="stat-val">${totalPagesAll}</span><span class="stat-lbl">${t("statPages")}</span></div>
      <div class="stat-box"><span class="stat-val">100%</span><span class="stat-lbl">${t("statPrice")}</span></div>
    `;
  }

  function renderCatalog() {
    const grid = $("catalogGrid");
    const items = state.catalog.comics.filter(
      (c) => state.filter === "all" || c.universe === state.filter
    );

    grid.innerHTML = items.map((c) => {
      const m = c[state.lang];
      const dl = c.downloads[state.lang];
      const prog = getProgress(c.slug);
      const ytShort = state.lang === "es" ? c.links.youtubeShortEs : c.links.youtubeShortEn;
      const ytMain = ytShort || c.links.youtubeTrailer;
      const ytLabel = ytShort ? t("watchShort") : t("watchTrailer");
      const tagsHtml = m.tags.map((tg) => `<span class="tag">${tg}</span>`).join("");
      const extLinks = [
        c.links.nexus ? `<a class="ext-link" href="${c.links.nexus}" target="_blank" rel="noopener noreferrer">${t("nexusMod")} ↗</a>` : "",
        ytMain ? `<a class="ext-link" href="${ytMain}" target="_blank" rel="noopener noreferrer">${ytLabel} ↗</a>` : "",
        c.links.github ? `<a class="ext-link" href="${c.links.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : "",
      ].filter(Boolean).join("\n                ");

      return `
        <article class="comic-card" data-slug="${c.slug}">
          <div class="card-cover-wrap" data-read="${c.slug}" role="button" tabindex="0" aria-label="${t("readOnline")} ${m.title}">
            <img src="${c.covers[state.lang]}" alt="${m.title}" loading="lazy" width="600" height="900" />
            <span class="card-issue-pill">#${c.issueNumber}</span>
            ${prog ? `<span class="card-progress-pill">${t("continuePage")} ${prog}/${c.pagesCount}</span>` : ""}
          </div>
          <div class="card-body">
            <div>
              <div class="card-top-meta">
                <span>${c.universe.toUpperCase()}</span>
                <span>${c.pagesCount} ${t("pagesUpper")} · ${state.lang.toUpperCase()}</span>
              </div>
              <h3 class="card-title">${m.title}</h3>
              <p class="card-sub">${m.subtitle}</p>
              <p class="card-synopsis">${m.synopsis}</p>
              <div class="card-tags">${tagsHtml}</div>
            </div>
            <div class="card-actions">
              <div class="card-primary-row">
                <button type="button" class="btn btn-primary" data-read-btn="${c.slug}">
                  ${prog ? `${t("continuePage")} ${prog}` : t("readOnline")}
                </button>
                <a class="btn btn-secondary" href="${dl.pdfUrl}" target="_blank" rel="noopener noreferrer">PDF · ${dl.pdfSizeMb} MB</a>
                <a class="btn btn-secondary" href="${dl.cbzUrl}" target="_blank" rel="noopener noreferrer">CBZ · ${dl.cbzSizeMb} MB</a>
              </div>
              <div class="card-ext-links">
                ${extLinks}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-read-btn], [data-read]").forEach((el) => {
      const slug = el.dataset.readBtn || el.dataset.read;
      const activate = () => openReader(slug, state.lang, getProgress(slug) || 1);
      el.addEventListener("click", activate);
      if (el.hasAttribute("data-read")) {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); }
        });
      }
    });
  }

  function getComic(slug) {
    return state.catalog.comics.find((c) => c.slug === slug);
  }

  function openReader(slug, lang, page = 1) {
    const comic = getComic(slug) || state.catalog.comics[0];
    state.reader.open = true;
    state.reader.slug = comic.slug;
    state.reader.lang = (lang === "es" || lang === "en") ? lang : state.lang;
    state.reader.page = Math.max(1, Math.min(comic.pagesCount, page));
    $("readerOverlay").hidden = false;
    document.body.classList.add("reader-open");
    renderReader();
    updateHash();
  }

  function closeReader() {
    state.reader.open = false;
    $("readerOverlay").hidden = true;
    document.body.classList.remove("reader-open");
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    history.replaceState(null, "", "#catalog");
    renderHero();
    renderCatalog();
  }

  function updateHash() {
    if (!state.reader.open) return;
    history.replaceState(null, "", `#read/${state.reader.slug}/${state.reader.lang}/${state.reader.page}`);
  }

  function preloadPages(comic, lang, page) {
    const list = comic.pages[lang];
    [page + 1, page + 2].forEach((p) => {
      if (p >= 1 && p <= list.length) {
        const img = new Image();
        img.src = list[p - 1];
      }
    });
  }

  function renderReader() {
    const { slug, lang, page, mode } = state.reader;
    const comic = getComic(slug);
    const meta = comic[lang];
    const pages = comic.pages[lang];
    const thumbs = comic.thumbs[lang];
    const dl = comic.downloads[lang];

    $("readerIssue").textContent = `ISSUE #${comic.issueNumber}`;
    $("readerTitle").textContent = meta.title;
    $("readerLangLabel").textContent = lang === "es" ? "ES → EN" : "EN → ES";
    $("readerPdfLink").href = dl.pdfUrl;

    document.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.mode === mode);
    });

    const stage = $("readerStage");
    const viewport = $("pageViewport");
    stage.classList.toggle("is-vertical", mode === "vertical");
    viewport.classList.toggle("is-spread", mode === "spread");
    $("readerBottombar").hidden = (mode === "vertical");

    if (mode === "vertical") {
      viewport.innerHTML = pages.map((src, i) =>
        `<img class="comic-page-img" src="${src}" alt="${meta.title} — ${i + 1}" loading="${i < 3 ? "eager" : "lazy"}" />`
      ).join("") + buildEndCardHtml(comic, lang);
    } else if (mode === "spread") {
      let leftIdx = page;
      let rightIdx = null;
      if (page > 1) {
        leftIdx = page % 2 === 0 ? page : page - 1;
        if (leftIdx + 1 <= pages.length) rightIdx = leftIdx + 1;
      }
      const imgs = [`<img class="comic-page-img" src="${pages[leftIdx - 1]}" alt="${meta.title} — ${leftIdx}" />`];
      if (rightIdx) {
        imgs.push(`<img class="comic-page-img" src="${pages[rightIdx - 1]}" alt="${meta.title} — ${rightIdx}" />`);
      }
      viewport.innerHTML = imgs.join("");
      $("pageCounter").textContent = rightIdx ? `${leftIdx}–${rightIdx} / ${pages.length}` : `${leftIdx} / ${pages.length}`;
    } else {
      viewport.innerHTML = `<img class="comic-page-img" src="${pages[page - 1]}" alt="${meta.title} — ${page}" />`;
      $("pageCounter").textContent = `${page} / ${pages.length}`;
    }

    $("pageScrubber").max = String(pages.length);
    $("pageScrubber").value = String(page);

    $("thumbGrid").innerHTML = thumbs.map((src, i) => `
      <button type="button" class="thumb-item ${i + 1 === page ? "is-active" : ""}" data-thumb="${i + 1}">
        <img src="${src}" alt="Page ${i + 1}" loading="lazy" />
        <span>${i + 1}</span>
      </button>
    `).join("");
    $("thumbGrid").querySelectorAll("[data-thumb]").forEach((btn) => {
      btn.onclick = () => goToPage(parseInt(btn.dataset.thumb, 10));
    });

    saveProgress(slug, page);
    preloadPages(comic, lang, page);
  }

  function buildEndCardHtml(comic, lang) {
    const dl = comic.downloads[lang];
    const yt = lang === "es"
      ? (comic.links.youtubeShortEs || comic.links.youtubeTrailer)
      : (comic.links.youtubeShortEn || comic.links.youtubeTrailer);
    const nexusActionHtml = comic.links.nexus
      ? `<a class="btn btn-secondary" href="${comic.links.nexus}" target="_blank" rel="noopener noreferrer">Nexus Mods</a>`
      : "";
    const ytActionHtml = yt
      ? `<a class="btn btn-secondary" href="${yt}" target="_blank" rel="noopener noreferrer">YouTube 4K</a>`
      : "";
    return `
      <div class="end-card">
        <h3>${t("finishedTitle")}</h3>
        <p>${t("finishedSub")}</p>
        <div class="end-card-actions">
          <a class="btn btn-primary" href="${dl.pdfUrl}" target="_blank" rel="noopener noreferrer">PDF (${dl.pdfSizeMb} MB)</a>
          <a class="btn btn-secondary" href="${dl.cbzUrl}" target="_blank" rel="noopener noreferrer">CBZ (${dl.cbzSizeMb} MB)</a>
          ${ytActionHtml}
          ${nexusActionHtml}
        </div>
      </div>
    `;
  }

  function goToPage(p) {
    const comic = getComic(state.reader.slug);
    state.reader.page = Math.max(1, Math.min(comic.pagesCount, p));
    renderReader();
    updateHash();
  }

  function stepPage(dir) {
    const { slug, page, mode } = state.reader;
    const comic = getComic(slug);
    let step = dir;
    if (mode === "spread") {
      if (dir > 0) step = page === 1 ? 1 : 2;
      else step = page <= 2 ? -1 : -2;
    }
    const target = Math.max(1, Math.min(comic.pagesCount, page + step));
    if (target !== page) goToPage(target);
  }

  function handleHashRoute() {
    const h = window.location.hash || "";
    const m = h.match(/^#read\/([^/]+)\/(es|en)(?:\/(\d+))?$/);
    if (m) {
      openReader(m[1], m[2], parseInt(m[3] || "1", 10));
    }
  }

  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        localStorage.setItem("outkast_lang", state.lang);
        localStorage.setItem("outkast_comics_lang", state.lang);
        applyStaticI18n();
        renderHero();
        renderCatalog();
        if (state.reader.open) {
          state.reader.lang = state.lang;
          renderReader();
          updateHash();
        }
      });
    });

    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.filter = chip.dataset.filter;
        document.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("is-active", c === chip));
        renderCatalog();
      });
    });

    $("readerCloseBtn").onclick = closeReader;
    $("navPrevZone").onclick = () => stepPage(-1);
    $("navNextZone").onclick = () => stepPage(1);
    $("prevPageBtn").onclick = () => stepPage(-1);
    $("nextPageBtn").onclick = () => stepPage(1);

    $("pageScrubber").addEventListener("input", (e) => {
      goToPage(parseInt(e.target.value, 10));
    });

    document.querySelectorAll(".seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        state.reader.mode = b.dataset.mode;
        renderReader();
      });
    });

    $("readerLangBtn").onclick = () => {
      state.reader.lang = state.reader.lang === "es" ? "en" : "es";
      renderReader();
      updateHash();
    };

    $("readerThumbsBtn").onclick = () => {
      $("thumbDrawer").hidden = !$("thumbDrawer").hidden;
    };
    $("thumbCloseBtn").onclick = () => {
      $("thumbDrawer").hidden = true;
    };

    $("readerFullscreenBtn").onclick = () => {
      const ov = $("readerOverlay");
      if (!document.fullscreenElement) ov.requestFullscreen().catch(() => {});
      else document.exitFullscreen().catch(() => {});
    };

    // Touch swipe in reader
    let touchX = 0;
    $("readerStage").addEventListener("touchstart", (e) => {
      touchX = e.changedTouches[0].clientX;
    }, { passive: true });
    $("readerStage").addEventListener("touchend", (e) => {
      if (state.reader.mode === "vertical") return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 48) stepPage(dx < 0 ? 1 : -1);
    }, { passive: true });

    document.addEventListener("keydown", (e) => {
      if (!state.reader.open) return;
      if (e.key === "Escape") closeReader();
      else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D" || e.key === " ") {
        if (state.reader.mode !== "vertical") { e.preventDefault(); stepPage(1); }
      } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        if (state.reader.mode !== "vertical") { e.preventDefault(); stepPage(-1); }
      } else if (e.key === "g" || e.key === "G") {
        $("thumbDrawer").hidden = !$("thumbDrawer").hidden;
      } else if (e.key === "l" || e.key === "L") {
        $("readerLangBtn").click();
      } else if (e.key === "f" || e.key === "F") {
        $("readerFullscreenBtn").click();
      }
    });

    window.addEventListener("hashchange", handleHashRoute);
  }

  async function init() {
    state.lang = detectInitialLang();
    const res = await fetch("data/catalog.json", { cache: "no-store" });
    state.catalog = await res.json();
    applyStaticI18n();
    renderHero();
    renderCatalog();
    bindEvents();
    handleHashRoute();
  }

  init().catch((err) => console.error("0utKast Comics init failed:", err));
})();
