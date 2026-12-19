(function () {
  "use strict";

  var corpus = window.CORPUS;
  var app = document.getElementById("app");
  var nav = document.getElementById("site-nav");
  var navToggle = document.getElementById("nav-toggle");
  var themeToggle = document.getElementById("theme-toggle");
  var searchForm = document.getElementById("search-form");
  var searchInput = document.getElementById("search-input");

  var TYPE_LABEL = {
    synthesis: "Synthesis",
    source: "Source",
    entity: "Entity",
    concept: "Concept",
    brief: "Brief",
    index: "Index",
    log: "Log"
  };

  var FILTERS = [
    { id: "all", label: "All" },
    { id: "synthesis", label: "Syntheses" },
    { id: "source", label: "Sources" },
    { id: "entity", label: "Entities" },
    { id: "concept", label: "Concepts" }
  ];

  function pages() {
    return corpus.pages;
  }

  function bySlug(slug) {
    return corpus.bySlug[slug] || null;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("media-news-theme", theme);
    } catch (e) {}
    themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
    themeToggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  }

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function parseRoute() {
    var raw = (location.hash || "#/").replace(/^#/, "");
    if (!raw || raw === "/") return { name: "home" };
    var qIndex = raw.indexOf("?");
    var path = qIndex === -1 ? raw : raw.slice(0, qIndex);
    var query = {};
    if (qIndex !== -1) {
      raw
        .slice(qIndex + 1)
        .split("&")
        .forEach(function (pair) {
          if (!pair) return;
          var parts = pair.split("=");
          query[decodeURIComponent(parts[0])] = decodeURIComponent(parts.slice(1).join("=") || "");
        });
    }
    var parts = path.split("/").filter(Boolean);
    if (parts[0] === "page" && parts[1]) return { name: "page", slug: decodeURIComponent(parts[1]) };
    if (parts[0] === "browse") return { name: "browse", type: parts[1] || "all" };
    if (parts[0] === "search") return { name: "search", q: query.q || "", type: query.type || "all" };
    if (parts[0] === "brief") return { name: "page", slug: "research-brief" };
    if (parts[0] === "index") return { name: "page", slug: "index" };
    if (parts[0] === "log") return { name: "page", slug: "log" };
    return { name: "missing", slug: parts.join("/") };
  }

  function setNav(route) {
    var links = nav.querySelectorAll("a");
    links.forEach(function (a) {
      a.removeAttribute("aria-current");
    });
    var key = "home";
    if (route.name === "browse") key = "browse";
    else if (route.name === "search") key = "search";
    else if (route.name === "page") {
      if (route.slug === "research-brief") key = "brief";
      else if (route.slug === "index") key = "index";
      else if (route.slug && route.slug.indexOf("q") === 0) key = "home";
    }
    var current = nav.querySelector('[data-nav="' + key + '"]');
    if (current) current.setAttribute("aria-current", "page");
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  function badgeHtml(status) {
    if (!status) return "";
    var token = "keep";
    if (/CONTESTED/.test(status) && !/^KEEP/.test(status)) token = "contested";
    else if (/^DROP/.test(status)) token = "drop";
    else if (/^SUPERSEDED/.test(status)) token = "superseded";
    else if (/CONTESTED/.test(status)) token = "keep";
    var short = status.split(".")[0];
    return '<span class="badge badge-' + token + '">' + escapeHtml(short) + "</span>";
  }

  function renderHome() {
    var brief = bySlug("research-brief");
    var html = [];
    html.push('<section class="home-lead">');
    html.push("<p class=\"topic\">" + escapeHtml(corpus.topic) + "</p>");
    corpus.briefNotes.forEach(function (note) {
      html.push("<p>" + note + "</p>");
    });
    html.push("</section>");

    html.push('<div class="stats">');
    html.push(statLink("#/browse/synthesis", corpus.counts.syntheses, "Syntheses"));
    html.push(statLink("#/browse/source", corpus.counts.sources, "Sources"));
    html.push(statLink("#/browse/entity", corpus.counts.entities, "Entities"));
    html.push(statLink("#/browse/concept", corpus.counts.concepts, "Concepts"));
    html.push("</div>");

    html.push('<h2 class="section-title">Eight research questions</h2>');
    html.push('<div class="question-grid">');
    corpus.questions.forEach(function (q) {
      html.push('<a class="q-card" href="#/page/' + encodeURIComponent(q.slug) + '">');
      html.push('<div class="q-num">Question ' + q.n + "</div>");
      html.push("<h2>" + escapeHtml(q.title) + "</h2>");
      html.push("<p>" + escapeHtml(q.question) + "</p>");
      html.push("</a>");
    });
    html.push("</div>");

    html.push('<p style="margin-top:1.5rem"><a href="#/brief">Research brief</a> · <a href="#/index">Wiki index</a> · <a href="#/log">Wiki log</a></p>');
    app.innerHTML = html.join("");
    document.title = corpus.title;
  }

  function statLink(href, n, label) {
    return (
      '<a class="stat" href="' +
      href +
      '"><strong>' +
      n +
      "</strong><span>" +
      escapeHtml(label) +
      "</span></a>"
    );
  }

  function renderPage(slug) {
    var page = bySlug(slug);
    if (!page) {
      app.innerHTML = '<p class="error">No page is filed under <code>' + escapeHtml(slug) + "</code>.</p>";
      document.title = "Not found · " + corpus.title;
      return;
    }
    var html = [];
    html.push('<article class="article">');
    html.push('<header class="page-head">');
    html.push('<p class="page-kicker">' + escapeHtml(TYPE_LABEL[page.type] || page.type) + "</p>");
    html.push("<h1>" + escapeHtml(page.title) + "</h1>");
    html.push('<div class="meta-row">');
    html.push(badgeHtml(page.status));
    html.push('<span class="slug">' + escapeHtml(page.slug) + "</span>");
    html.push("</div></header>");
    html.push(page.html);
    html.push("</article>");
    app.innerHTML = html.join("");
    document.title = page.title + " · " + corpus.title;
    if (location.hash.indexOf("#h-") === -1) {
      window.scrollTo(0, 0);
    }
  }

  function catalogPages(type) {
    return pages().filter(function (p) {
      if (p.type === "brief" || p.type === "index" || p.type === "log") return type === "all";
      if (!type || type === "all") return p.type === "synthesis" || p.type === "source" || p.type === "entity" || p.type === "concept";
      return p.type === type;
    });
  }

  function renderBrowse(type) {
    var selected = type || "all";
    if (selected === "syntheses") selected = "synthesis";
    if (selected === "sources") selected = "source";
    if (selected === "entities") selected = "entity";
    if (selected === "concepts") selected = "concept";
    var list = catalogPages(selected).slice().sort(function (a, b) {
      return a.title.localeCompare(b.title);
    });
    var html = [];
    html.push('<h1 class="section-title">Catalog</h1>');
    html.push('<div class="filters" role="group" aria-label="Filter by type">');
    FILTERS.forEach(function (f) {
      var pressed = (selected === "all" && f.id === "all") || selected === f.id;
      html.push(
        '<button class="chip" type="button" data-filter="' +
          f.id +
          '" aria-pressed="' +
          (pressed ? "true" : "false") +
          '">' +
          escapeHtml(f.label) +
          "</button>"
      );
    });
    html.push("</div>");
    html.push('<p class="empty">' + list.length + " pages</p>");
    html.push('<div class="catalog">');
    list.forEach(function (p) {
      html.push(entryHtml(p));
    });
    html.push("</div>");
    app.innerHTML = html.join("");
    document.title = "Catalog · " + corpus.title;
    app.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-filter");
        location.hash = id === "all" ? "#/browse" : "#/browse/" + id;
      });
    });
  }

  function entryHtml(p, snippet) {
    return (
      '<a class="entry" href="#/page/' +
      encodeURIComponent(p.slug) +
      '"><div class="type">' +
      escapeHtml(TYPE_LABEL[p.type] || p.type) +
      "</div><h2>" +
      escapeHtml(p.title) +
      "</h2><p>" +
      (snippet || escapeHtml(p.summary || "")) +
      "</p></a>"
    );
  }

  function tokenize(q) {
    return q
      .toLowerCase()
      .split(/[^a-z0-9$%./+-]+/i)
      .map(function (t) {
        return t.trim();
      })
      .filter(function (t) {
        return t.length > 1;
      });
  }

  function snippetFor(page, terms) {
    var text = page.text;
    var lower = text.toLowerCase();
    var idx = -1;
    for (var i = 0; i < terms.length; i++) {
      idx = lower.indexOf(terms[i]);
      if (idx !== -1) break;
    }
    if (idx === -1) return escapeHtml(page.summary || text.slice(0, 220));
    var start = Math.max(0, idx - 80);
    var end = Math.min(text.length, idx + 180);
    var slice = (start > 0 ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");
    var escaped = escapeHtml(slice);
    terms.forEach(function (term) {
      var re = new RegExp("(" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
      escaped = escaped.replace(re, "<mark>$1</mark>");
    });
    return escaped;
  }

  function searchPages(q, type) {
    var terms = tokenize(q);
    var pool = catalogPages(type === "all" ? "all" : type);
    if (!terms.length) return [];
    var scored = [];
    pool.forEach(function (p) {
      var hay = (p.title + " " + p.slug + " " + p.text).toLowerCase();
      var score = 0;
      var hit = true;
      terms.forEach(function (term) {
        var n = 0;
        var from = 0;
        while (true) {
          var i = hay.indexOf(term, from);
          if (i === -1) break;
          n++;
          from = i + term.length;
        }
        if (!n) hit = false;
        score += n;
        if (p.title.toLowerCase().indexOf(term) !== -1) score += 8;
        if (p.slug.indexOf(term) !== -1) score += 5;
      });
      if (hit) scored.push({ page: p, score: score });
    });
    scored.sort(function (a, b) {
      return b.score - a.score || a.page.title.localeCompare(b.page.title);
    });
    return scored;
  }

  function renderSearch(q, type) {
    var selected = type || "all";
    searchInput.value = q || "";
    var html = [];
    html.push('<h1 class="section-title">Search</h1>');
    html.push('<div class="filters" role="group" aria-label="Filter search by type">');
    FILTERS.forEach(function (f) {
      var pressed = selected === f.id;
      html.push(
        '<button class="chip" type="button" data-filter="' +
          f.id +
          '" aria-pressed="' +
          (pressed ? "true" : "false") +
          '">' +
          escapeHtml(f.label) +
          "</button>"
      );
    });
    html.push("</div>");
    if (!q) {
      html.push('<p class="empty">Enter a word or phrase from the wiki, brief, or index.</p>');
      app.innerHTML = html.join("");
      document.title = "Search · " + corpus.title;
      bindSearchFilters(q, selected);
      return;
    }
    var results = searchPages(q, selected);
    html.push('<p class="empty">' + results.length + " pages match “" + escapeHtml(q) + "”</p>");
    html.push('<div class="catalog">');
    var terms = tokenize(q);
    results.forEach(function (r) {
      html.push(entryHtml(r.page, snippetFor(r.page, terms)));
    });
    html.push("</div>");
    if (!results.length) html.push('<p class="empty">No compiled page contains every search term.</p>');
    app.innerHTML = html.join("");
    document.title = "Search · " + corpus.title;
    bindSearchFilters(q, selected);
  }

  function bindSearchFilters(q, selected) {
    app.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-filter");
        location.hash = "#/search?q=" + encodeURIComponent(q || "") + "&type=" + encodeURIComponent(id);
      });
    });
  }

  function render() {
    var route = parseRoute();
    setNav(route);
    if (route.name === "home") renderHome();
    else if (route.name === "page") renderPage(route.slug);
    else if (route.name === "browse") renderBrowse(route.type);
    else if (route.name === "search") renderSearch(route.q, route.type);
    else {
      app.innerHTML = '<p class="error">That address is not a page on this site.</p>';
      document.title = corpus.title;
    }
  }

  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  themeToggle.addEventListener("click", function () {
    setTheme(currentTheme() === "dark" ? "light" : "dark");
  });

  searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = searchInput.value.trim();
    location.hash = "#/search?q=" + encodeURIComponent(q);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== searchInput && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  var skip = document.getElementById("skip-link");
  if (skip) {
    skip.addEventListener("click", function (e) {
      e.preventDefault();
      app.focus();
    });
  }

  window.addEventListener("hashchange", render);

  var stored = null;
  try {
    stored = localStorage.getItem("media-news-theme");
  } catch (e) {}
  if (stored === "dark" || stored === "light") setTheme(stored);
  else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) setTheme("dark");
  else setTheme("light");

  if (!location.hash) location.hash = "#/";
  else render();
})();
