(function () {
  "use strict";

  var DEFAULT_PAGE = "home";
  var THEME_KEY = "nvim-docs-theme";
  var VALID_PAGES = [
    "home",
    "structure",
    "plugins",
    "lsp",
    "formatters",
    "telescope",
    "languages",
    "ai",
    "keybindings",
  ];

  var contentEl = document.getElementById("content");
  var navEl = document.getElementById("nav");
  var sidebarEl = document.getElementById("sidebar");
  var menuToggleEl = document.getElementById("menu-toggle");
  var themeToggleEl = document.getElementById("theme-toggle");
  var basePath = (document.body.getAttribute("data-base") || "").replace(/\/?$/, "/");

  function escapeHtml(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getPageFromHash() {
    var hash = window.location.hash.replace(/^#/, "").trim();
    if (!hash || VALID_PAGES.indexOf(hash) === -1) {
      return DEFAULT_PAGE;
    }
    return hash;
  }

  function setActiveNav(page) {
    if (!navEl) return;
    var links = navEl.querySelectorAll(".nav-link");
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      if (link.getAttribute("data-page") === page) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    }
  }

  function closeSidebar() {
    if (sidebarEl) sidebarEl.classList.remove("open");
    document.body.classList.remove("sidebar-open");
  }

  function toggleSidebar() {
    if (!sidebarEl) return;
    var open = sidebarEl.classList.toggle("open");
    document.body.classList.toggle("sidebar-open", open);
  }

  function getStoredTheme() {
    return localStorage.getItem(THEME_KEY);
  }

  function resolveTheme(stored) {
    if (stored === "dark" || stored === "light") {
      return stored;
    }
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
  }

  function setTheme(theme, persist) {
    applyTheme(theme);
    if (persist) {
      localStorage.setItem(THEME_KEY, theme);
    }
  }

  function toggleTheme() {
    var current = document.documentElement.dataset.theme || resolveTheme(getStoredTheme());
    var next = current === "dark" ? "light" : "dark";
    setTheme(next, true);
  }

  function initTheme() {
    applyTheme(resolveTheme(getStoredTheme()));

    if (window.matchMedia) {
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
        if (getStoredTheme()) return;
        applyTheme(e.matches ? "dark" : "light");
      });
    }

    if (themeToggleEl) {
      themeToggleEl.addEventListener("click", toggleTheme);
    }
  }

  function renderKeybindingsSearch(container) {
    if (!window.KEYBINDINGS || !Array.isArray(window.KEYBINDINGS)) return;

    var searchWrap = document.createElement("div");
    searchWrap.className = "search-bar";
    var input = document.createElement("input");
    input.type = "search";
    input.id = "kb-search";
    input.placeholder = "Search keybindings…";
    input.autocomplete = "off";
    input.setAttribute("aria-label", "Search keybindings");
    searchWrap.appendChild(input);

    var meta = document.createElement("p");
    meta.className = "search-meta";
    meta.id = "kb-search-meta";

    var empty = document.createElement("div");
    empty.className = "kb-empty";
    empty.id = "kb-empty";
    empty.textContent = "No keybindings match your search.";

    container.insertBefore(empty, container.firstChild);
    container.insertBefore(meta, container.firstChild);
    container.insertBefore(searchWrap, container.firstChild);

    function filterBindings(query) {
      var q = query.trim().toLowerCase();
      var sections = container.querySelectorAll(".kb-section");
      var visibleRows = 0;
      var visibleSections = 0;

      for (var s = 0; s < sections.length; s++) {
        var section = sections[s];
        var rows = section.querySelectorAll("tbody tr");
        var sectionVisible = 0;

        for (var r = 0; r < rows.length; r++) {
          var row = rows[r];
          var text = row.textContent.toLowerCase();
          var match = !q || text.indexOf(q) !== -1;
          row.style.display = match ? "" : "none";
          if (match) {
            sectionVisible++;
            visibleRows++;
          }
        }

        if (sectionVisible === 0) {
          section.classList.add("hidden");
        } else {
          section.classList.remove("hidden");
          visibleSections++;
        }
      }

      meta.textContent = q
        ? visibleRows + " result" + (visibleRows === 1 ? "" : "s") + " in " + visibleSections + " categor" + (visibleSections === 1 ? "y" : "ies")
        : window.KEYBINDINGS.length + " keybindings across " + sections.length + " categories";

      empty.classList.toggle("visible", q.length > 0 && visibleRows === 0);
    }

    input.addEventListener("input", function () {
      filterBindings(input.value);
    });

    filterBindings("");
    input.focus();
  }

  function enhanceKeybindingsPage() {
    if (getPageFromHash() !== "keybindings") return;
    renderKeybindingsSearch(contentEl);
  }

  function loadPage(page) {
    if (VALID_PAGES.indexOf(page) === -1) {
      page = DEFAULT_PAGE;
    }

    setActiveNav(page);
    contentEl.innerHTML = '<p class="page-loading">Loading…</p>';

    var url = basePath + "pages/" + page + ".html";

    fetch(url)
      .then(function (res) {
        if (!res.ok) throw new Error("Failed to load " + page);
        return res.text();
      })
      .then(function (html) {
        contentEl.innerHTML = html;
        document.title = (contentEl.querySelector("h1") || {}).textContent
          ? contentEl.querySelector("h1").textContent.trim() + " · NvChad Config"
          : "NvChad Config · Docs";
        enhanceKeybindingsPage();
        closeSidebar();
        contentEl.scrollIntoView({ behavior: "smooth", block: "start" });
      })
      .catch(function () {
        contentEl.innerHTML =
          '<div class="page-header"><h1>Page not found</h1><p class="lead">Could not load <code>' +
          escapeHtml(page) +
          "</code>. Check that <code>pages/" +
          escapeHtml(page) +
          ".html</code> exists.</p></div>";
      });
  }

  function navigate(page, push) {
    if (VALID_PAGES.indexOf(page) === -1) {
      page = DEFAULT_PAGE;
    }
    if (push !== false && window.location.hash.replace(/^#/, "") !== page) {
      window.location.hash = page;
    }
    loadPage(page);
  }

  function onHashChange() {
    navigate(getPageFromHash(), false);
  }

  function initNav() {
    if (!navEl) return;
    navEl.addEventListener("click", function (e) {
      var link = e.target.closest(".nav-link");
      if (!link) return;
      e.preventDefault();
      var page = link.getAttribute("data-page");
      if (page) navigate(page);
    });
  }

  function initMobileMenu() {
    if (menuToggleEl) {
      menuToggleEl.addEventListener("click", toggleSidebar);
    }
    document.addEventListener("click", function (e) {
      if (!document.body.classList.contains("sidebar-open")) return;
      if (sidebarEl && sidebarEl.contains(e.target)) return;
      if (menuToggleEl && menuToggleEl.contains(e.target)) return;
      closeSidebar();
    });
  }

  initTheme();
  initNav();
  initMobileMenu();

  if (!window.location.hash) {
    window.location.replace("#" + DEFAULT_PAGE);
  } else {
    onHashChange();
  }

  window.addEventListener("hashchange", onHashChange);
})();
