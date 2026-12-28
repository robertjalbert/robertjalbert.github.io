/* ==========================================================================
   ROBERT ALBERT — 4-PAGE PERSONAL SHOWROOM, GALLERY, BUILDS & POETRY (v20)
   Multi-page safe DOM hydration • Interactive Device Mockups • Deep Links
   ========================================================================== */

(function () {
  const DRAFT_PROJECTS_KEY = "ra_showroom_added_projects_v3";
  const DRAFT_POEMS_KEY = "ra_showroom_added_poems_v3";
  const THEME_KEY = "ra_portfolio_theme";

  let savedDraftProjects = [];
  let savedDraftPoems = [];
  try {
    savedDraftProjects = JSON.parse(localStorage.getItem(DRAFT_PROJECTS_KEY) || "[]");
    savedDraftPoems = JSON.parse(localStorage.getItem(DRAFT_POEMS_KEY) || "[]");
  } catch (_) {}

  let allProjects = [...savedDraftProjects, ...(window.PROJECTS || [])];
  let artData = window.ART_DATA || { poetry: [], cinematography: [], photography: { highlights: [], gear: [] }, gallery: [] };
  artData.poetry = [...savedDraftPoems, ...(artData.poetry || [])];

  let activeStatus = "ALL";
  let activeCategory = "ALL";
  let activeGalleryCat = "ALL";
  let lightboxIdx = 0;
  let searchQuery = "";
  let poemFontRem = 1.7;

  function esc(str) {
    return String(str || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Safely escape text while turning https://... URLs into themed clickable links
  function escWithLinks(str) {
    const raw = String(str || "");
    const parts = raw.split(/(https?:\/\/[^\s)]+)/g);
    return parts
      .map(function (part) {
        if (/^https?:\/\//i.test(part)) {
          const safeUrl = esc(part);
          const label = part.indexOf("youtube.com/channel/") !== -1 ? "Visit Channel ↗" : "Open Link ↗";
          return '<a class="inline-ext-link" href="' + safeUrl + '" target="_blank" rel="noopener">' + label + "</a>";
        }
        return esc(part);
      })
      .join("");
  }

  // ========================================================================
  // 1. THEME TOGGLE & MOBILE NAVIGATION (ALL PAGES)
  // ========================================================================
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", function () {
      navLinks.classList.toggle("show");
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navLinks.classList.remove("show");
      });
    });
  }

  // ========================================================================
  // 2. SCROLL PROGRESS, SCROLL-REVEAL & COUNT-UP BRAG STRIP
  // ========================================================================
  const progressEl = document.getElementById("scrollProgress");
  if (progressEl) {
    window.addEventListener(
      "scroll",
      function () {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        progressEl.style.width = pct + "%";
      },
      { passive: true }
    );
  }

  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const revealObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                revealObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
        )
      : null;

  function observeReveals(root) {
    (root || document).querySelectorAll(".reveal:not(.revealed)").forEach(function (el) {
      if (reducedMotion || !revealObserver) {
        el.classList.add("revealed");
      } else {
        revealObserver.observe(el);
      }
    });
  }

  function initBragCountUp() {
    const strip = document.getElementById("bragStrip");
    if (!strip) return;
    let counted = false;

    function runCounters() {
      if (counted) return;
      counted = true;
      strip.querySelectorAll(".brag-number").forEach(function (el) {
        const target = parseInt(el.getAttribute("data-target") || "0", 10);
        const suffix = el.getAttribute("data-suffix") || "";
        if (reducedMotion) {
          el.textContent = target + suffix;
          return;
        }
        const duration = 1350;
        const start = performance.now();
        function tick(now) {
          const elapsed = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - elapsed, 4);
          el.textContent = Math.round(eased * target) + suffix;
          if (elapsed < 1) {
            requestAnimationFrame(tick);
          } else {
            el.textContent = target + suffix;
          }
        }
        requestAnimationFrame(tick);
      });
    }

    if (!("IntersectionObserver" in window)) {
      runCounters();
      return;
    }

    const bragObserver = new IntersectionObserver(
      function (entries) {
        if (entries[0] && entries[0].isIntersecting) {
          runCounters();
          bragObserver.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    bragObserver.observe(strip);
  }

  // ========================================================================
  // 3. SHARED FOOTER YEAR & EXTERNAL LINKS HYDRATION (MULTI-PAGE SAFE)
  // ========================================================================
  function initSharedMetaAndLinks() {
    const cfg = window.SITE_CONFIG || {};
    const yearEl = document.getElementById("yearSpan");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const heroVibe = document.getElementById("heroVibe");
    if (heroVibe && cfg.vibe) heroVibe.textContent = cfg.vibe;

    const heroHeadline = document.getElementById("heroHeadline");
    if (heroHeadline && cfg.heroHeadline) heroHeadline.textContent = cfg.heroHeadline;

    if (cfg.links) {
      const fl = document.getElementById("flickrLink");
      const px = document.getElementById("pixotoLink");
      if (fl && cfg.links.flickr) fl.href = cfg.links.flickr;
      if (px && cfg.links.pixoto) px.href = cfg.links.pixoto;
    }
  }

  // ========================================================================
  // 4. BUILDS & LAB SHOWROOM (builds.html)
  // ========================================================================
  function statusLabel(st) {
    if (st === "COMPLETED") return { text: "Completed", cls: "sb-done" };
    if (st === "UNDER PROCESS") return { text: "In the Lab", cls: "sb-wip" };
    return { text: "R&D Idea", cls: "sb-brain" };
  }

  function renderCardMedia(media, title) {
    if (!media || !media.src) return "";
    const alt = esc(media.alt || title);
    const src = esc(media.src);
    if (media.type === "video") {
      const posterAttr = media.poster ? ' poster="' + esc(media.poster) + '"' : "";
      return (
        '<div class="pcard-media">' +
        '<video src="' + src + '"' + posterAttr + ' muted loop playsinline preload="metadata"></video>' +
        '<span class="media-badge">▶ VIDEO</span>' +
        "</div>"
      );
    }
    const badge = media.type === "gif" ? '<span class="media-badge">GIF</span>' : "";
    return (
      '<div class="pcard-media">' +
      '<img src="' + src + '" alt="' + alt + '" loading="lazy" />' +
      badge +
      "</div>"
    );
  }

  function renderFilters() {
    const statusTabsEl = document.getElementById("statusTabs");
    const categoryPillsEl = document.getElementById("categoryPills");
    if (!statusTabsEl || !categoryPillsEl) return;

    const counts = {
      ALL: allProjects.length,
      COMPLETED: allProjects.filter(function (p) { return p.status === "COMPLETED"; }).length,
      "UNDER PROCESS": allProjects.filter(function (p) { return p.status === "UNDER PROCESS"; }).length,
      BRAINSTORMING: allProjects.filter(function (p) { return p.status === "BRAINSTORMING"; }).length
    };

    const tabs = [
      { key: "ALL", label: "All Builds" },
      { key: "COMPLETED", label: "Completed" },
      { key: "UNDER PROCESS", label: "In the Lab" },
      { key: "BRAINSTORMING", label: "R&D Ideas" }
    ];

    statusTabsEl.innerHTML = tabs
      .map(function (t) {
        const cls = activeStatus === t.key ? "stab active" : "stab";
        return (
          '<button type="button" class="' + cls + '" data-st="' + esc(t.key) + '">' +
          esc(t.label) + '<span class="count">' + counts[t.key] + "</span></button>"
        );
      })
      .join("");

    statusTabsEl.querySelectorAll(".stab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeStatus = btn.getAttribute("data-st");
        renderFilters();
        renderProjects();
      });
    });

    const scoped = allProjects.filter(function (p) {
      return activeStatus === "ALL" || p.status === activeStatus;
    });
    const catSet = Array.from(new Set(scoped.map(function (p) { return p.category; }).filter(Boolean)));
    if (activeCategory !== "ALL" && catSet.indexOf(activeCategory) === -1) {
      activeCategory = "ALL";
    }

    const pills = ["ALL"].concat(catSet);
    categoryPillsEl.innerHTML = pills
      .map(function (c) {
        const cls = activeCategory === c ? "cpill active" : "cpill";
        const label = c === "ALL" ? "All Worlds" : c;
        return '<button type="button" class="' + cls + '" data-cat="' + esc(c) + '">' + esc(label) + "</button>";
      })
      .join("");

    categoryPillsEl.querySelectorAll(".cpill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCategory = btn.getAttribute("data-cat");
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = allProjects.filter(function (p) {
      if (activeStatus !== "ALL" && p.status !== activeStatus) return false;
      if (activeCategory !== "ALL" && p.category !== activeCategory) return false;
      if (q) {
        const haystack = [
          p.id,
          p.title,
          p.category,
          p.summary,
          (p.stack || []).join(" "),
          (p.highlights || []).join(" "),
          (p.engineeringWins || []).join(" ")
        ]
          .join(" ")
          .toLowerCase();
        if (haystack.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML =
        '<div style="grid-column:1/-1;text-align:center;padding:44px;color:var(--text-muted);">' +
        "Nothing matched that search—try another keyword or switch tabs.</div>";
      return;
    }

    grid.innerHTML = filtered
      .map(function (p, idx) {
        const st = p.isCrownJewel ? { text: "★ #1 Flagship", cls: "sb-crown" } : statusLabel(p.status);
        const subtleTags = (p.stack || []).slice(0, 3);
        const extra = (p.stack || []).length - subtleTags.length;
        const delayMs = Math.min(idx % 6, 5) * 40;
        const cardCls = p.isCrownJewel ? "pcard crown-card reveal" : "pcard reveal";
        return (
          '<article class="' + cardCls + '" id="' + esc(p.id) + '" style="--reveal-delay:' + delayMs + 'ms" data-pid="' + esc(p.id) + '">' +
          renderCardMedia(p.media, p.title) +
          '<div class="pcard-inner">' +
          "<div>" +
          '<div class="pcard-top">' +
          '<span class="pcard-cat">' + esc(p.category) + "</span>" +
          '<span class="sbadge ' + st.cls + '">' + esc(st.text) + "</span>" +
          "</div>" +
          "<h3>" + esc(p.title) + "</h3>" +
          '<p class="pcard-desc">' + esc(p.summary) + "</p>" +
          "</div>" +
          "<div>" +
          (subtleTags.length
            ? '<div class="subtle-tag-row">' +
              subtleTags.map(function (t) { return '<span class="subtle-tag">' + esc(t) + "</span>"; }).join("") +
              (extra > 0 ? '<span class="subtle-tag">+' + extra + "</span>" : "") +
              "</div>"
            : "") +
          '<div class="pcard-foot">' +
          "<span>" + esc(p.timeline || "") + "</span>" +
          '<span class="read-more">Full Story &amp; Specs →</span>' +
          "</div>" +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    grid.querySelectorAll(".pcard").forEach(function (card) {
      const vid = card.querySelector("video");
      if (vid) {
        card.addEventListener("mouseenter", function () { vid.play().catch(function () {}); });
        card.addEventListener("mouseleave", function () { vid.pause(); });
      }
      card.addEventListener("click", function () {
        openDetailModal(card.getAttribute("data-pid"));
      });
    });

    observeReveals(grid);
  }

  function openDetailModal(pid) {
    const modal = document.getElementById("detailModal");
    const modalBody = document.getElementById("detailModalBody");
    if (!modal || !modalBody) return;

    const p = allProjects.find(function (item) { return item.id.toUpperCase() === String(pid || "").toUpperCase(); });
    if (!p) return;
    const st = p.isCrownJewel ? { text: "★ #1 Flagship", cls: "sb-crown" } : statusLabel(p.status);

    let mediaHtml = "";
    if (p.media && p.media.src) {
      if (p.media.type === "video") {
        const posterAttr = p.media.poster ? ' poster="' + esc(p.media.poster) + '"' : "";
        mediaHtml =
          '<div class="modal-hero-media">' +
          '<video src="' + esc(p.media.src) + '"' + posterAttr + " controls autoplay muted loop playsinline></video>" +
          "</div>";
      } else {
        mediaHtml =
          '<div class="modal-hero-media">' +
          '<img src="' + esc(p.media.src) + '" alt="' + esc(p.media.alt || p.title) + '" />' +
          "</div>";
      }
    }

    let html =
      mediaHtml +
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">' +
      '<span class="sbadge ' + st.cls + '">' + esc(st.text) + "</span>" +
      '<span class="pcard-cat">' + esc(p.category) + (p.timeline ? " • " + esc(p.timeline) : "") + "</span>" +
      "</div>" +
      '<h2 id="detailModalTitle" style="margin:6px 0 10px;font-size:1.4rem;line-height:1.28;">' + esc(p.title) + "</h2>" +
      '<p style="color:var(--text-secondary);margin:0 0 16px;font-size:0.96rem;">' + esc(p.summary) + "</p>";

    if (p.highlights && p.highlights.length) {
      html +=
        '<div class="modal-section-lbl">What It Does &amp; How I Built It</div>' +
        '<ul class="modal-list">' +
        p.highlights.map(function (h) { return "<li>" + escWithLinks(h) + "</li>"; }).join("") +
        "</ul>";
    }

    if (p.nextMilestone) {
      html +=
        '<div class="milestone-box"><strong>Up Next in the Lab:</strong> ' +
        esc(p.nextMilestone) +
        "</div>";
    }

    if (p.relatedIds && p.relatedIds.length) {
      const relatedItems = p.relatedIds
        .map(function (rid) {
          return allProjects.find(function (item) { return item.id === rid; });
        })
        .filter(Boolean);
      if (relatedItems.length) {
        html +=
          '<div class="modal-section-lbl">Connected Builds in This Ecosystem</div>' +
          '<div class="related-builds-row">' +
          relatedItems
            .map(function (rel) {
              return (
                '<button type="button" class="related-pill" onclick="openProjectById(\'' + esc(rel.id) + '\')">' +
                "🔗 " + esc(rel.title) + " →</button>"
              );
            })
            .join("") +
          "</div>";
      }
    }

    const hasTech = (p.engineeringWins && p.engineeringWins.length) || (p.stack && p.stack.length);
    if (hasTech) {
      html +=
        '<details class="tech-accordion"' + (p.isCrownJewel ? " open" : "") + ">" +
        "<summary>⚙ Under the Hood — Technical Specs &amp; Engineering Notes</summary>" +
        '<div class="tech-accordion-body">';
      if (p.engineeringWins && p.engineeringWins.length) {
        html +=
          '<div class="modal-section-lbl" style="margin-top:4px;">Wildest Engineering Problems Solved</div>' +
          '<ul class="modal-list">' +
          p.engineeringWins.map(function (w) { return "<li>" + escWithLinks(w) + "</li>"; }).join("") +
          "</ul>";
      }
      if (p.stack && p.stack.length) {
        html +=
          '<div style="font-size:0.75rem;color:var(--text-subtle);margin:12px 0 7px;">Tech Stack &amp; Protocols</div>' +
          '<div class="subtle-tag-row" style="opacity:1;">' +
          p.stack.map(function (t) { return '<span class="subtle-tag">' + esc(t) + "</span>"; }).join("") +
          "</div>";
      }
      html += "</div></details>";
    }

    modalBody.innerHTML = html;
    modal.classList.add("open");
  }

  window.openProjectById = function (pid) {
    openDetailModal(pid);
  };

  window.closeDetailModal = function () {
    const modal = document.getElementById("detailModal");
    const body = document.getElementById("detailModalBody");
    if (modal) modal.classList.remove("open");
    if (body) body.innerHTML = "";
  };

  const searchInputEl = document.getElementById("searchInput");
  if (searchInputEl) {
    searchInputEl.addEventListener("input", function (e) {
      searchQuery = e.target.value || "";
      renderProjects();
    });
  }

  function handleBuildHashDeepLink() {
    if (!document.getElementById("projectsGrid")) return;
    if (window.location.hash && /^#P-\d+$/i.test(window.location.hash)) {
      const targetId = window.location.hash.slice(1).toUpperCase();
      activeStatus = "ALL";
      activeCategory = "ALL";
      renderFilters();
      renderProjects();
      setTimeout(function () {
        const card = document.querySelector('[data-pid="' + targetId + '"]');
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
        openDetailModal(targetId);
      }, 90);
    }
  }
  window.addEventListener("hashchange", handleBuildHashDeepLink);

  // ========================================================================
  // 5. PHOTOGRAPHY, CINEMA & LIGHTBOX (gallery.html)
  // ========================================================================
  function renderVisualsShowcase() {
    const cinemaHero = document.getElementById("cinemaHeroMedia");
    const cinemaList = document.getElementById("cinemaList");
    if (cinemaHero && artData.cinemaPreview) {
      cinemaHero.innerHTML =
        '<div class="panel-hero-thumb"><img src="' + esc(artData.cinemaPreview) + '" alt="Still frame from Dedaar official music video (2:52)" loading="lazy" /></div>';
    }
    if (cinemaList) {
      cinemaList.innerHTML = (artData.cinematography || [])
        .map(function (c) {
          if (c.url) {
            return (
              '<a class="cinema-item cinema-link-card" href="' + esc(c.url) + '" target="_blank" rel="noopener">' +
              '<div class="cinema-title-row"><span>' + esc(c.title) + '</span><span class="cinema-watch-group"><span class="watch-pill">▶ Watch on YouTube ↗</span><span class="cinema-year">' + esc(c.year) + "</span></span></div>" +
              '<div class="cinema-meta">' + esc(c.role) + " • " + esc(c.gear) + "</div>" +
              '<p class="cinema-desc">' + esc(c.desc) + "</p>" +
              "</a>"
            );
          }
          return (
            '<div class="cinema-item">' +
            '<div class="cinema-title-row"><span>' + esc(c.title) + '</span><span class="cinema-year">' + esc(c.year) + "</span></div>" +
            '<div class="cinema-meta">' + esc(c.role) + " • " + esc(c.gear) + "</div>" +
            '<p class="cinema-desc">' + esc(c.desc) + "</p>" +
            "</div>"
          );
        })
        .join("");
    }

    const ph = artData.photography || {};
    const photoHero = document.getElementById("photoHeroMedia");
    const photoSummary = document.getElementById("photoSummary");
    const photoHighlights = document.getElementById("photoHighlights");
    const photoGear = document.getElementById("photoGear");

    if (photoHero && ph.preview) {
      photoHero.innerHTML =
        '<div class="panel-hero-thumb"><img src="' + esc(ph.preview) + '" alt="Northern Pakistan twilight mountain photography" loading="lazy" /></div>';
    }
    if (photoSummary) photoSummary.textContent = ph.summary || "";
    if (photoHighlights) {
      photoHighlights.innerHTML = (ph.highlights || [])
        .map(function (h) {
          return (
            '<div class="cinema-item">' +
            '<div class="cinema-title-row"><span>' + esc(h.title) + "</span></div>" +
            '<p class="cinema-desc" style="margin-top:3px;">' + esc(h.meta) + "</p>" +
            "</div>"
          );
        })
        .join("");
    }
    if (photoGear) {
      photoGear.innerHTML = (ph.gear || [])
        .map(function (g) { return '<span class="subtle-tag">' + esc(g) + "</span>"; })
        .join("");
    }
  }

  function renderGallery() {
    const items = artData.gallery || [];
    const pillsWrap = document.getElementById("galleryPills");
    const grid = document.getElementById("photoWallGrid");
    if (!pillsWrap || !grid) return;

    const cats = ["ALL"].concat(Array.from(new Set(items.map(function (i) { return i.category; }))));
    pillsWrap.innerHTML = cats
      .map(function (c) {
        const cls = activeGalleryCat === c ? "cpill active" : "cpill";
        return '<button type="button" class="' + cls + '" data-gcat="' + esc(c) + '">' + esc(c === "ALL" ? "All (" + items.length + ")" : c) + "</button>";
      })
      .join("");

    pillsWrap.querySelectorAll(".cpill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeGalleryCat = btn.getAttribute("data-gcat");
        renderGallery();
      });
    });

    const filtered = items.filter(function (i) {
      return activeGalleryCat === "ALL" || i.category === activeGalleryCat;
    });

    grid.innerHTML = filtered
      .map(function (item) {
        const realIdx = items.indexOf(item);
        return (
          '<article class="gcard reveal" data-gidx="' + realIdx + '">' +
          '<div class="gcard-img"><img src="' + esc(item.src) + '" alt="' + esc(item.title) + '" loading="lazy" /></div>' +
          '<div class="gcard-body">' +
          '<div class="gcard-cat">' + esc(item.category) + "</div>" +
          '<div class="gcard-title">' + esc(item.title) + "</div>" +
          '<div class="gcard-meta">' + esc(item.meta) + "</div>" +
          "</div></article>"
        );
      })
      .join("");

    grid.querySelectorAll(".gcard").forEach(function (card) {
      card.addEventListener("click", function () {
        openLightbox(parseInt(card.getAttribute("data-gidx"), 10));
      });
    });
    observeReveals(grid);
  }

  function openLightbox(idx) {
    const modal = document.getElementById("lightboxModal");
    const items = artData.gallery || [];
    if (!modal || !items.length) return;
    lightboxIdx = (idx + items.length) % items.length;
    const item = items[lightboxIdx];
    document.getElementById("lbCounter").textContent = (lightboxIdx + 1) + " / " + items.length + " • " + item.category;
    document.getElementById("lbImg").src = item.src;
    document.getElementById("lbImg").alt = item.title;
    document.getElementById("lbTitle").textContent = item.title;
    document.getElementById("lbSpecs").textContent = item.meta || "";
    document.getElementById("lbCaption").textContent = item.caption || "";
    modal.classList.add("open");
  }

  window.closeLightbox = function () {
    const modal = document.getElementById("lightboxModal");
    if (modal) modal.classList.remove("open");
  };

  window.stepLightbox = function (delta) {
    openLightbox(lightboxIdx + delta);
  };

  const swipeZone = document.getElementById("lbSwipeZone");
  if (swipeZone) {
    let touchStartX = 0;
    swipeZone.addEventListener(
      "touchstart",
      function (e) {
        if (e.changedTouches && e.changedTouches.length) {
          touchStartX = e.changedTouches[0].screenX;
        }
      },
      { passive: true }
    );
    swipeZone.addEventListener(
      "touchend",
      function (e) {
        if (!e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(dx) > 42) {
          window.stepLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  // ========================================================================
  // 6. POETRY GALLERY & READING ROOM MODAL (poetry.html)
  // ========================================================================
  function renderPoemBodyPreview(poem) {
    if (poem.lang === "en" && poem.englishStanzas && poem.englishStanzas.length) {
      const firstStanza = poem.englishStanzas[0] || [];
      return (
        '<div class="poem-english-preview">' +
        "<p>" + firstStanza.map(esc).join("<br/>") + "</p>" +
        (poem.englishStanzas.length > 1
          ? '<div style="font-size:0.8rem;color:var(--gold);font-style:italic;">+ ' +
            (poem.englishStanzas.length - 1) +
            " more stanzas — tap to read full poem</div>"
          : "") +
        "</div>"
      );
    }
    const allUrdu = poem.urduLines || [];
    const previewUrdu = allUrdu.slice(0, 4);
    const remainingCouplets = Math.max(0, Math.ceil((allUrdu.length - 4) / 2));
    const previewRoman = (poem.romanLines || []).slice(0, 2);
    return (
      '<div class="poem-verses-canvas" lang="ur" dir="rtl">' +
      previewUrdu.map(function (line) { return '<div class="verse-line">' + esc(line) + "</div>"; }).join("") +
      "</div>" +
      (previewRoman.length
        ? '<div class="poem-roman-couplet">' + previewRoman.map(esc).join("<br/>") + "</div>"
        : "") +
      (remainingCouplets > 0
        ? '<div style="text-align:center;margin-top:10px;font-size:0.8rem;color:var(--gold);font-style:italic;">+ ' +
          remainingCouplets +
          " more couplets — tap to read full nazm</div>"
        : "")
    );
  }

  function renderPoetry() {
    const pGrid = document.getElementById("poetryGrid");
    if (!pGrid) return;

    pGrid.innerHTML = (artData.poetry || [])
      .map(function (poem, idx) {
        const photoHtml = poem.photo
          ? '<div class="poem-photo-wrap">' +
            '<img src="' + esc(poem.photo) + '" alt="' + esc(poem.photoCredit || poem.titleRoman) + '" loading="lazy" />' +
            '<span class="shot-by-badge">📷 ' + esc(poem.photoCredit || "Shot by Robert Albert") + "</span>" +
            "</div>"
          : "";

        return (
          '<article class="poem-frame reveal" style="--reveal-delay:' + idx * 65 + 'ms" data-poem-idx="' + idx + '" tabindex="0" role="button" aria-label="Read ' + esc(poem.titleRoman) + '">' +
          '<div class="poem-mat">' +
          photoHtml +
          '<div class="poem-body-pad">' +
          "<div>" +
          '<div class="poem-header-bar">' +
          "<div>" +
          '<h3 class="poem-roman-title">' + esc(poem.titleRoman) + "</h3>" +
          '<div class="poem-meta">' + esc(poem.form || "Original Verse") + (poem.date ? " • " + esc(poem.date) : "") + "</div>" +
          "</div>" +
          (poem.titleUrdu ? '<div class="poem-urdu-title" lang="ur" dir="rtl">' + esc(poem.titleUrdu) + "</div>" : "") +
          "</div>" +
          renderPoemBodyPreview(poem) +
          "</div>" +
          '<div class="poem-frame-footer">' +
          "<span>" + esc(poem.note ? poem.note.slice(0, 62) + (poem.note.length > 62 ? "…" : "") : "100% Original") + "</span>" +
          '<span class="expand-poem-cta">Open Reading Room ↗</span>' +
          "</div>" +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    pGrid.querySelectorAll(".poem-frame").forEach(function (frame) {
      frame.addEventListener("click", function () {
        openPoetryModal(parseInt(frame.getAttribute("data-poem-idx"), 10));
      });
      frame.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPoetryModal(parseInt(frame.getAttribute("data-poem-idx"), 10));
        }
      });
    });
    observeReveals(pGrid);
  }

  function openPoetryModal(idx) {
    const poem = (artData.poetry || [])[idx];
    const modal = document.getElementById("poetryModal");
    const body = document.getElementById("poetryModalBody");
    if (!poem || !modal || !body) return;
    modal.style.setProperty("--poem-modal-size", poemFontRem + "rem");

    const photoBlock = poem.photo
      ? '<div class="reading-room-photo"><img src="' + esc(poem.photo) + '" alt="' + esc(poem.titleRoman) + '" /></div>' +
        '<div class="reading-room-credit">📷 ' + esc(poem.photoCredit || "Original Photograph Shot by Robert Albert") + "</div>"
      : "";

    let versesBlock = "";
    if (poem.lang === "en" && poem.englishStanzas) {
      versesBlock =
        '<h2 class="reading-room-en-title">' + esc(poem.titleRoman) + "</h2>" +
        '<div class="reading-room-sub">' + esc(poem.form || "Original Poem") + (poem.date ? " • " + esc(poem.date) : "") + "</div>" +
        '<div class="reading-room-en-verses">' +
        poem.englishStanzas
          .map(function (stanza) {
            return '<div class="stanza">' + stanza.map(esc).join("<br/>") + "</div>";
          })
          .join("") +
        (poem.signature ? '<div class="reading-room-signature">' + esc(poem.signature) + "</div>" : "") +
        "</div>";
    } else {
      const uLines = poem.urduLines || [];
      let groupedUrdu = "";
      for (let i = 0; i < uLines.length; i += 2) {
        groupedUrdu +=
          '<div style="margin-bottom:22px;">' +
          "<div>" + esc(uLines[i]) + "</div>" +
          (uLines[i + 1] ? "<div>" + esc(uLines[i + 1]) + "</div>" : "") +
          "</div>";
      }
      const rLines = poem.romanLines || [];
      let groupedRoman = "";
      for (let j = 0; j < rLines.length; j += 2) {
        groupedRoman +=
          '<div style="margin-bottom:14px;">' +
          esc(rLines[j]) +
          (rLines[j + 1] ? "<br/>" + esc(rLines[j + 1]) : "") +
          "</div>";
      }
      versesBlock =
        (poem.titleUrdu ? '<h2 class="reading-room-urdu-title" lang="ur" dir="rtl">' + esc(poem.titleUrdu) + "</h2>" : "") +
        '<div class="reading-room-sub"><strong>' + esc(poem.titleRoman) + (poem.titleEnglish ? " — " + esc(poem.titleEnglish) : "") + "</strong> • " +
        esc(poem.form || "Urdu Verse") + (poem.date ? " • " + esc(poem.date) : "") + "</div>" +
        '<div class="reading-room-verses" lang="ur" dir="rtl">' + groupedUrdu + "</div>" +
        (groupedRoman
          ? '<div class="poem-roman-couplet" style="margin-bottom:16px;padding-top:14px;border-top:1px dashed var(--border);">' +
            groupedRoman +
            "</div>"
          : "");
    }

    body.innerHTML =
      photoBlock +
      versesBlock +
      (poem.note ? '<div class="reading-room-note">' + esc(poem.note) + "</div>" : "");

    modal.classList.add("open");
  }

  window.closePoetryModal = function () {
    const modal = document.getElementById("poetryModal");
    if (modal) modal.classList.remove("open");
  };

  window.adjustPoemFont = function (delta) {
    poemFontRem = Math.max(1.25, Math.min(2.6, +(poemFontRem + delta).toFixed(2)));
    const modal = document.getElementById("poetryModal");
    if (modal) modal.style.setProperty("--poem-modal-size", poemFontRem + "rem");
  };

  // ========================================================================
  // 7. HOMEPAGE INTERACTIVE DEMOS (PHOTO SWITCHER, 4-NODE MAP, LED SIM, 3-APPS)
  // ========================================================================
  window.setHeroPhoto = function (src, title, desc, btn) {
    const img = document.getElementById("heroFlagshipPhoto");
    const titleEl = document.getElementById("heroPhotoTitle");
    const descEl = document.getElementById("heroPhotoDesc");
    if (img) img.src = src;
    if (titleEl) titleEl.textContent = title;
    if (descEl) descEl.textContent = desc;
    if (btn && btn.parentElement) {
      btn.parentElement.querySelectorAll(".photo-pick-btn").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
    }
  };

  const nodeMesh = document.getElementById("nodeMesh");
  const nodeExplainBox = document.getElementById("nodeExplainBox");
  if (nodeMesh && nodeExplainBox) {
    nodeMesh.querySelectorAll(".node-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        nodeMesh.querySelectorAll(".node-chip").forEach(function (c) {
          c.classList.remove("active");
        });
        chip.classList.add("active");
        const title = chip.getAttribute("data-title") || "";
        const explain = chip.getAttribute("data-explain") || "";
        if (explain) {
          nodeExplainBox.innerHTML = (title ? "<strong>" + esc(title) + ":</strong> " : "") + esc(explain);
        }
      });
    });
  }

  window.setLedSim = function (mode, label, btn) {
    const bar = document.getElementById("ledStripBar");
    const status = document.getElementById("ledSimStatus");
    if (!bar || !status) return;
    bar.classList.remove("mode-blue", "mode-red", "mode-green");
    bar.classList.add("mode-" + mode);
    status.textContent = label;
    document.querySelectorAll(".led-sim-btn").forEach(function (b) {
      b.classList.remove("active");
    });
    if (btn) btn.classList.add("active");
  };

  window.toggleRealLedClip = function (btn) {
    const wrap = document.getElementById("realLedVideoWrap");
    const vid = document.getElementById("realLedVideo");
    if (!wrap) return;
    const isOpen = wrap.style.display === "block";
    wrap.style.display = isOpen ? "none" : "block";
    if (btn) btn.textContent = isOpen ? "▶ Watch 6s Real Door Clip" : "✕ Hide Door Clip";
    if (vid) {
      if (isOpen) vid.pause();
      else vid.play().catch(function () {});
    }
  };

  window.switchAppScreen = function (imgId, src, captionId, captionText, btn) {
    const img = document.getElementById(imgId);
    const cap = document.getElementById(captionId);
    if (img) img.src = src;
    if (cap && captionText) cap.textContent = captionText;
    if (btn && btn.parentElement) {
      btn.parentElement.querySelectorAll(".device-tab-btn").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
    }
  };

  // ========================================================================
  // 8. HIDDEN AUTHOR CONTENT STUDIO (Ctrl/Cmd + Shift + A)
  // ========================================================================
  window.openAuthorModal = function () {
    const modal = document.getElementById("authorModal");
    if (modal) {
      modal.classList.add("open");
    } else {
      window.location.href = "index.html?studio=1";
    }
  };

  window.closeAuthorModal = function () {
    const modal = document.getElementById("authorModal");
    if (modal) modal.classList.remove("open");
  };

  window.switchAuthorTab = function (which) {
    const isProj = which === "project";
    const bProj = document.getElementById("tabBtnProj");
    const bPoem = document.getElementById("tabBtnPoem");
    const fProj = document.getElementById("authorProjForm");
    const fPoem = document.getElementById("authorPoemForm");
    if (bProj) bProj.classList.toggle("active", isProj);
    if (bPoem) bPoem.classList.toggle("active", !isProj);
    if (fProj) fProj.style.display = isProj ? "block" : "none";
    if (fPoem) fPoem.style.display = isProj ? "none" : "block";
  };

  window.addProjectFromAuthor = function () {
    const titleEl = document.getElementById("apTitle");
    const title = titleEl ? titleEl.value.trim() : "";
    if (!title) {
      alert("Please enter a build title.");
      return;
    }
    const mediaSrc = document.getElementById("apMediaSrc").value.trim();
    const mediaType = document.getElementById("apMediaType").value;

    const newEntry = {
      id: "P-" + String(allProjects.length + 1).padStart(2, "0"),
      title: title,
      category: document.getElementById("apCategory").value.trim() || "IoT & Hardware",
      status: document.getElementById("apStatus").value,
      featured: Boolean(mediaSrc),
      timeline: document.getElementById("apTimeline").value.trim() || "2027",
      media: mediaSrc ? { type: mediaType, src: mediaSrc, alt: title } : undefined,
      summary: document.getElementById("apSummary").value.trim(),
      stack: document.getElementById("apStack").value.split(",").map(function (s) { return s.trim(); }).filter(Boolean),
      highlights: document.getElementById("apHighlights").value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean),
      engineeringWins: document.getElementById("apWins").value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean),
      nextMilestone: document.getElementById("apNext").value.trim()
    };

    const existingDrafts = JSON.parse(localStorage.getItem(DRAFT_PROJECTS_KEY) || "[]");
    existingDrafts.unshift(newEntry);
    localStorage.setItem(DRAFT_PROJECTS_KEY, JSON.stringify(existingDrafts));
    allProjects.unshift(newEntry);

    closeAuthorModal();
    window.location.href = "builds.html#" + newEntry.id;
  };

  window.addPoemFromAuthor = function () {
    const titleUrdu = document.getElementById("auTitleUrdu").value.trim();
    const titleRoman = document.getElementById("auTitleRoman").value.trim();
    const lang = document.getElementById("auLang").value;
    const photo = document.getElementById("auPhoto").value.trim();
    const lines = document.getElementById("auLines").value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
    if ((!titleUrdu && !titleRoman) || !lines.length) {
      alert("Please enter a title and at least one verse line.");
      return;
    }
    const newPoem = {
      id: "A-" + String((artData.poetry || []).length + 1).padStart(2, "0"),
      lang: lang,
      titleUrdu: titleUrdu,
      titleRoman: titleRoman || "Original Verse",
      titleEnglish: "",
      form: document.getElementById("auForm").value.trim() || "Original Verse",
      date: document.getElementById("auDate").value.trim() || "",
      photo: photo,
      photoCredit: photo ? "Original Photograph Shot by Robert Albert" : "",
      urduLines: lang === "ur" ? lines : [],
      englishStanzas: lang === "en" ? [lines] : undefined,
      note: document.getElementById("auNote").value.trim()
    };

    const existingPoems = JSON.parse(localStorage.getItem(DRAFT_POEMS_KEY) || "[]");
    existingPoems.unshift(newPoem);
    localStorage.setItem(DRAFT_POEMS_KEY, JSON.stringify(existingPoems));
    artData.poetry.unshift(newPoem);

    closeAuthorModal();
    window.location.href = "poetry.html";
  };

  function triggerDownload(filename, text) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "application/javascript" }));
    a.download = filename;
    a.click();
  }

  window.downloadUpdatedProjectsJS = function () {
    const content =
      "// Auto-generated by Robert Albert Showroom Author Studio (Ctrl+Shift+A)\n" +
      "window.SITE_CONFIG = " + JSON.stringify(window.SITE_CONFIG, null, 2) + ";\n\n" +
      "window.PROJECTS = " + JSON.stringify(allProjects, null, 2) + ";\n";
    triggerDownload("projects.js", content);
  };

  window.downloadUpdatedArtJS = function () {
    const content =
      "// Auto-generated by Robert Albert Showroom Author Studio (Ctrl+Shift+A)\n" +
      "window.ART_DATA = " + JSON.stringify(artData, null, 2) + ";\n";
    triggerDownload("art.js", content);
  };

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      window.closeDetailModal();
      window.closePoetryModal();
      window.closeLightbox();
      window.closeAuthorModal();
      return;
    }
    const lb = document.getElementById("lightboxModal");
    if (lb && lb.classList.contains("open")) {
      if (e.key === "ArrowRight") window.stepLightbox(1);
      if (e.key === "ArrowLeft") window.stepLightbox(-1);
    }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "A" || e.key === "a")) {
      e.preventDefault();
      const modal = document.getElementById("authorModal");
      if (modal && modal.classList.contains("open")) {
        window.closeAuthorModal();
      } else {
        window.openAuthorModal();
      }
    }
  });

  // Boot Current Page Safely
  initSharedMetaAndLinks();
  renderFilters();
  renderProjects();
  renderVisualsShowcase();
  renderGallery();
  renderPoetry();
  observeReveals(document);
  initBragCountUp();
  handleBuildHashDeepLink();

  if (window.location.search.indexOf("studio=1") !== -1) {
    window.openAuthorModal();
  }
})();
