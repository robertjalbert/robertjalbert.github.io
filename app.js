/* ==========================================================================
   ROBERT ALBERT — PORTFOLIO INTERACTIVE APP & AUTHOR STUDIO
   ========================================================================== */

(function () {
  const DRAFT_PROJECTS_KEY = "ra_portfolio_added_projects_v1";
  const DRAFT_POEMS_KEY = "ra_portfolio_added_poems_v1";
  const THEME_KEY = "ra_portfolio_theme";

  // Merge base data with any browser-added author drafts
  const savedDraftProjects = JSON.parse(localStorage.getItem(DRAFT_PROJECTS_KEY) || "[]");
  const savedDraftPoems = JSON.parse(localStorage.getItem(DRAFT_POEMS_KEY) || "[]");

  let allProjects = [...savedDraftProjects, ...(window.PROJECTS || [])];
  let artData = window.ART_DATA || { poetry: [], cinematography: [], photography: { highlights: [], gear: [] } };
  artData.poetry = [...savedDraftPoems, ...(artData.poetry || [])];

  let activeStatus = "ALL";
  let activeCategory = "ALL";
  let searchQuery = "";

  function esc(str) {
    return String(str || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Theme Initialization
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.getElementById("themeToggle").addEventListener("click", function () {
    const cur = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", cur);
    localStorage.setItem(THEME_KEY, cur);
  });

  // Mobile Menu
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  mobileBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
  });
  navLinks.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      navLinks.classList.remove("show");
    });
  });

  // Hydrate Static Config
  function initSiteHeaderAndFooter() {
    const cfg = window.SITE_CONFIG || {};
    if (cfg.availability) document.getElementById("heroAvailability").textContent = cfg.availability;
    if (cfg.heroHeadline) document.getElementById("heroHeadline").textContent = cfg.heroHeadline;
    if (cfg.heroSubheadline) document.getElementById("heroSubheadline").textContent = cfg.heroSubheadline;
    document.getElementById("yearSpan").textContent = new Date().getFullYear();

    if (cfg.links) {
      document.getElementById("upworkBtn").href = cfg.links.upwork || "#";
      document.getElementById("fiverrBtn").href = cfg.links.fiverr || "#";
      const ytEl = document.getElementById("ytPortfolioLink");
      if (ytEl && cfg.links.youtube) ytEl.href = cfg.links.youtube;
      document.getElementById("flickrLink").href = cfg.links.flickr || "#";
      document.getElementById("pixotoLink").href = cfg.links.pixoto || "#";
    }

    // Metrics
    const mGrid = document.getElementById("metricsGrid");
    mGrid.innerHTML = (cfg.metrics || [])
      .map(function (m) {
        return (
          '<div class="metric-card">' +
          '<div class="metric-val">' + esc(m.value) + "</div>" +
          '<div class="metric-lbl">' + esc(m.label) + "</div>" +
          "</div>"
        );
      })
      .join("");

    // Services
    const sGrid = document.getElementById("servicesGrid");
    sGrid.innerHTML = (cfg.services || [])
      .map(function (s) {
        return (
          '<div class="service-card">' +
          "<div><h3>" + esc(s.title) + "</h3><p>" + esc(s.desc) + "</p></div>" +
          '<div class="tag-row">' +
          (s.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") +
          "</div></div>"
        );
      })
      .join("");
  }

  function statusLabel(st) {
    if (st === "COMPLETED") return { text: "Completed", cls: "sb-done" };
    if (st === "UNDER PROCESS") return { text: "In the Lab", cls: "sb-wip" };
    return { text: "R&D Concept", cls: "sb-brain" };
  }

  function renderFilters() {
    const counts = {
      ALL: allProjects.length,
      COMPLETED: allProjects.filter(function (p) { return p.status === "COMPLETED"; }).length,
      "UNDER PROCESS": allProjects.filter(function (p) { return p.status === "UNDER PROCESS"; }).length,
      BRAINSTORMING: allProjects.filter(function (p) { return p.status === "BRAINSTORMING"; }).length
    };

    const tabs = [
      { key: "ALL", label: "All Work" },
      { key: "COMPLETED", label: "Completed Case Studies" },
      { key: "UNDER PROCESS", label: "In the Lab / Under Process" },
      { key: "BRAINSTORMING", label: "R&D & Brainstorming" }
    ];

    document.getElementById("statusTabs").innerHTML = tabs
      .map(function (t) {
        const cls = activeStatus === t.key ? "stab active" : "stab";
        return (
          '<button class="' + cls + '" data-st="' + esc(t.key) + '">' +
          esc(t.label) + '<span class="count">(' + counts[t.key] + ")</span></button>"
        );
      })
      .join("");

    document.querySelectorAll("#statusTabs .stab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeStatus = btn.getAttribute("data-st");
        renderFilters();
        renderProjects();
      });
    });

    // Dynamic categories from current status slice
    const scoped = allProjects.filter(function (p) {
      return activeStatus === "ALL" || p.status === activeStatus;
    });
    const catSet = Array.from(new Set(scoped.map(function (p) { return p.category; }).filter(Boolean)));
    if (activeCategory !== "ALL" && catSet.indexOf(activeCategory) === -1) {
      activeCategory = "ALL";
    }

    const pills = ["ALL"].concat(catSet);
    document.getElementById("categoryPills").innerHTML = pills
      .map(function (c) {
        const cls = activeCategory === c ? "cpill active" : "cpill";
        const label = c === "ALL" ? "All Categories" : c;
        return '<button class="' + cls + '" data-cat="' + esc(c) + '">' + esc(label) + "</button>";
      })
      .join("");

    document.querySelectorAll("#categoryPills .cpill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCategory = btn.getAttribute("data-cat");
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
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

    const grid = document.getElementById("projectsGrid");
    if (!filtered.length) {
      grid.innerHTML =
        '<div style="grid-column:1/-1;text-align:center;padding:42px;color:var(--text-muted);">' +
        "No entries match that filter. Try clearing the search or switching tabs.</div>";
      return;
    }

    grid.innerHTML = filtered
      .map(function (p) {
        const st = statusLabel(p.status);
        const topTags = (p.stack || []).slice(0, 5);
        const extra = (p.stack || []).length - topTags.length;
        return (
          '<article class="pcard" data-pid="' + esc(p.id) + '">' +
          "<div>" +
          '<div class="pcard-top">' +
          '<span class="pcard-cat">' + esc(p.category) + "</span>" +
          '<span class="sbadge ' + st.cls + '">' + esc(st.text) + "</span>" +
          "</div>" +
          "<h3>" + esc(p.title) + "</h3>" +
          '<p class="pcard-desc">' + esc(p.summary) + "</p>" +
          "</div>" +
          "<div>" +
          '<div class="tag-row">' +
          topTags.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") +
          (extra > 0 ? '<span class="tag">+' + extra + "</span>" : "") +
          "</div>" +
          '<div class="pcard-foot">' +
          "<span>" + esc(p.timeline || "") + "</span>" +
          '<span class="read-more">Case Study →</span>' +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    grid.querySelectorAll(".pcard").forEach(function (card) {
      card.addEventListener("click", function () {
        openDetailModal(card.getAttribute("data-pid"));
      });
    });
  }

  // Detail Modal
  function openDetailModal(pid) {
    const p = allProjects.find(function (item) { return item.id === pid; });
    if (!p) return;
    const st = statusLabel(p.status);

    let html =
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">' +
      '<span class="sbadge ' + st.cls + '">' + esc(st.text) + "</span>" +
      '<span class="pcard-cat">' + esc(p.category) + " • " + esc(p.timeline || "") + "</span>" +
      "</div>" +
      '<h2 style="margin:6px 0 10px;font-size:1.45rem;line-height:1.3;">' + esc(p.title) + "</h2>" +
      '<p style="color:var(--text-muted);margin:0 0 16px;">' + esc(p.summary) + "</p>" +
      '<div class="tag-row">' +
      (p.stack || []).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") +
      "</div>";

    if (p.highlights && p.highlights.length) {
      html +=
        '<div class="modal-section-lbl">Architecture &amp; Key Deliverables</div>' +
        '<ul class="modal-list">' +
        p.highlights.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") +
        "</ul>";
    }

    if (p.engineeringWins && p.engineeringWins.length) {
      html +=
        '<div class="modal-section-lbl">Key Engineering &amp; Troubleshooting Wins</div>' +
        '<ul class="modal-list">' +
        p.engineeringWins.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") +
        "</ul>";
    }

    if (p.nextMilestone) {
      html +=
        '<div class="milestone-box"><strong>Next Lab Milestone:</strong> ' +
        esc(p.nextMilestone) +
        "</div>";
    }

    document.getElementById("detailModalBody").innerHTML = html;
    document.getElementById("detailModal").classList.add("open");
  }

  window.closeDetailModal = function () {
    document.getElementById("detailModal").classList.remove("open");
  };

  window.quickJumpStatus = function (statusKey) {
    activeStatus = statusKey;
    activeCategory = "ALL";
    renderFilters();
    renderProjects();
  };

  // Render Art Section
  function renderArt() {
    // Urdu Poetry
    const pGrid = document.getElementById("poetryGrid");
    pGrid.innerHTML = (artData.poetry || [])
      .map(function (poem) {
        return (
          '<article class="poem-card">' +
          '<div class="poem-head">' +
          "<div>" +
          '<p class="poem-roman">' + esc(poem.titleRoman) + (poem.titleEnglish ? " — " + esc(poem.titleEnglish) : "") + "</p>" +
          '<div class="poem-meta">' + esc(poem.form || "Urdu Verse") + (poem.date ? " • " + esc(poem.date) : "") + "</div>" +
          "</div>" +
          '<h4 class="poem-urdu-title" lang="ur" dir="rtl">' + esc(poem.titleUrdu) + "</h4>" +
          "</div>" +
          '<div class="poem-verses" lang="ur" dir="rtl">' +
          (poem.urduLines || []).map(function (line) { return "<div>" + esc(line) + "</div>"; }).join("") +
          "</div>" +
          (poem.note ? '<p class="poem-note">' + esc(poem.note) + "</p>" : "") +
          "</article>"
        );
      })
      .join("");

    // Cinematography
    document.getElementById("cinemaList").innerHTML = (artData.cinematography || [])
      .map(function (c) {
        return (
          '<div class="cinema-item">' +
          '<div class="cinema-title-row"><span>' + esc(c.title) + '</span><span class="cinema-year">' + esc(c.year) + "</span></div>" +
          '<div class="cinema-meta">' + esc(c.role) + " • " + esc(c.gear) + "</div>" +
          '<p class="cinema-desc">' + esc(c.desc) + "</p>" +
          "</div>"
        );
      })
      .join("");

    // Photography
    const ph = artData.photography || {};
    document.getElementById("photoSummary").textContent = ph.summary || "";
    document.getElementById("photoHighlights").innerHTML = (ph.highlights || [])
      .map(function (h) {
        return (
          '<div class="cinema-item">' +
          '<div class="cinema-title-row"><span>' + esc(h.title) + "</span></div>" +
          '<p class="cinema-desc" style="margin-top:3px;">' + esc(h.meta) + "</p>" +
          "</div>"
        );
      })
      .join("");
    document.getElementById("photoGear").innerHTML = (ph.gear || [])
      .map(function (g) { return '<span class="tag">' + esc(g) + "</span>"; })
      .join("");
  }

  // Search Input
  document.getElementById("searchInput").addEventListener("input", function (e) {
    searchQuery = e.target.value || "";
    renderProjects();
  });

  // Author Mode Modal
  window.openAuthorModal = function () {
    document.getElementById("authorModal").classList.add("open");
  };
  window.closeAuthorModal = function () {
    document.getElementById("authorModal").classList.remove("open");
  };
  window.switchAuthorTab = function (which) {
    const isProj = which === "project";
    document.getElementById("tabBtnProj").classList.toggle("active", isProj);
    document.getElementById("tabBtnPoem").classList.toggle("active", !isProj);
    document.getElementById("authorProjForm").style.display = isProj ? "block" : "none";
    document.getElementById("authorPoemForm").style.display = isProj ? "none" : "block";
  };

  window.addProjectFromAuthor = function () {
    const title = document.getElementById("apTitle").value.trim();
    if (!title) {
      alert("Please enter a project title.");
      return;
    }
    const newEntry = {
      id: "P-" + String(allProjects.length + 1).padStart(2, "0"),
      title: title,
      category: document.getElementById("apCategory").value.trim() || "Automation & Software",
      status: document.getElementById("apStatus").value,
      featured: false,
      timeline: document.getElementById("apTimeline").value.trim() || "2027",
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

    activeStatus = newEntry.status;
    activeCategory = "ALL";
    renderFilters();
    renderProjects();
    closeAuthorModal();
    document.getElementById("work").scrollIntoView({ behavior: "smooth" });
  };

  window.addPoemFromAuthor = function () {
    const titleUrdu = document.getElementById("auTitleUrdu").value.trim();
    const lines = document.getElementById("auLines").value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
    if (!titleUrdu || !lines.length) {
      alert("Please enter an Urdu title and at least one verse line.");
      return;
    }
    const newPoem = {
      id: "A-" + String((artData.poetry || []).length + 1).padStart(2, "0"),
      titleUrdu: titleUrdu,
      titleRoman: document.getElementById("auTitleRoman").value.trim() || "Urdu Poem",
      titleEnglish: "",
      form: document.getElementById("auForm").value.trim() || "Nazm / Ghazal",
      date: document.getElementById("auDate").value.trim() || "",
      urduLines: lines,
      note: document.getElementById("auNote").value.trim()
    };

    const existingPoems = JSON.parse(localStorage.getItem(DRAFT_POEMS_KEY) || "[]");
    existingPoems.unshift(newPoem);
    localStorage.setItem(DRAFT_POEMS_KEY, JSON.stringify(existingPoems));
    artData.poetry.unshift(newPoem);

    renderArt();
    closeAuthorModal();
    document.getElementById("art").scrollIntoView({ behavior: "smooth" });
  };

  function triggerDownload(filename, text) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "application/javascript" }));
    a.download = filename;
    a.click();
  }

  window.downloadUpdatedProjectsJS = function () {
    const content =
      "// Auto-generated by Robert Albert Portfolio Author Mode\n" +
      "window.SITE_CONFIG = " + JSON.stringify(window.SITE_CONFIG, null, 2) + ";\n\n" +
      "window.PROJECTS = " + JSON.stringify(allProjects, null, 2) + ";\n";
    triggerDownload("projects.js", content);
  };

  window.downloadUpdatedArtJS = function () {
    const content =
      "// Auto-generated by Robert Albert Portfolio Author Mode\n" +
      "window.ART_DATA = " + JSON.stringify(artData, null, 2) + ";\n";
    triggerDownload("art.js", content);
  };

  // Close modals on Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeDetailModal();
      closeAuthorModal();
    }
  });

  // Boot
  initSiteHeaderAndFooter();
  renderFilters();
  renderProjects();
  renderArt();
})();
