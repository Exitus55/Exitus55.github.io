/* ==========================================================================
   KI-PFOTEN & PIXEL – APP-LOGIK (Vanilla JS, keine Abhängigkeiten)
   Liest alle Inhalte aus js/content-data.js und rendert Filter, Projekte,
   Workflows, Videos/Reels, Lern-Hub und das Kontaktformular.
   ========================================================================== */
(function () {
  "use strict";
  const DATA = window.KPP_DATA;
  if (!DATA) return;

  const ICONS = {
    jarvis: "◈", video: "▶", server: "▤", learn: "✦", nodes: "⬡", image: "◫",
    terminal: ">_", prompt: "✎", film: "▣", youtube: "▶", tiktok: "♪",
    instagram: "◎", facebook: "f", x: "𝕏", launch: "⬢"
  };
  const state = { filter: "Alle" };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
  const icon = (name) => ICONS[name] || "◆";
  const matches = (item) => state.filter === "Alle" || (Array.isArray(item.tags) && item.tags.includes(state.filter));

  function statusClass(status) {
    const s = String(status || "").toUpperCase();
    if (s === "LIVE") return "live";
    if (s === "DEMNÄCHST") return "upcoming";
    return "planned";
  }

  function chips(tags) {
    if (!tags || !tags.length) return "";
    return '<div class="chip-row">' + tags.map((t) => '<span class="chip">' + esc(t) + "</span>").join("") + "</div>";
  }

  function linksHtml(links) {
    if (!links || !links.length) return "";
    return '<div class="card-links">' + links.map((l) => {
      const cls = l.style === "orange" ? "btn orange" : l.style === "primary" ? "btn btn-primary" : "btn";
      const ext = l.external ? ' target="_blank" rel="noopener"' : "";
      return '<a class="' + cls + '" href="' + esc(l.url) + '"' + ext + ">" + esc(l.label) + "</a>";
    }).join("") + "</div>";
  }

  /* ---------- Filter ---------- */
  function renderFilters() {
    const box = $("#filterTabs");
    if (!box) return;
    box.innerHTML = DATA.filters.map((f) => {
      const active = f === state.filter;
      return '<button type="button" class="filter-btn" data-filter="' + esc(f) + '" aria-pressed="' + active + '">' + esc(f) + "</button>";
    }).join("");
    $$(".filter-btn", box).forEach((btn) => {
      btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
    });
  }

  function applyFilter(filter) {
    state.filter = filter;
    $$(".filter-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === filter)));
    renderProjects();
    renderWorkflows();
    renderVideos();
    renderLearn();
    updateFilterCount();
    observeReveals();
  }

  function updateFilterCount() {
    const el = $("#filterCount");
    if (!el) return;
    const n = DATA.projects.filter(matches).length +
      DATA.workflows.filter(matches).length +
      DATA.videos.socials.filter(matches).length +
      DATA.learn.filter(matches).length;
    el.textContent = n + " Eintr" + (n === 1 ? "ag" : "äge") + " · Filter: " + state.filter;
  }

  /* ---------- Projekte ---------- */
  function renderProjects() {
    const grid = $("#projectsGrid");
    if (!grid) return;
    const items = DATA.projects.filter(matches);
    if (!items.length) {
      grid.innerHTML = '<div class="empty-state">Keine Projekte für den Filter „' + esc(state.filter) + '“ gefunden. Wähle „Alle“ oder einen anderen Filter.</div>';
      return;
    }
    grid.innerHTML = items.map((p) => {
      const hl = (p.highlights || []).map((h) => "<li>" + esc(h) + "</li>").join("");
      return '<article class="project-card glass reveal" id="projekt-' + esc(p.id) + '">' +
        '<div class="card-top"><div class="card-icon" aria-hidden="true">' + icon(p.icon) + "</div>" +
        '<span class="status-pill ' + statusClass(p.status) + '">' + esc(p.status) + "</span></div>" +
        "<h3>" + esc(p.title) + "</h3>" +
        '<p class="card-sub">' + esc(p.subtitle) + " · " + esc(p.year) + "</p>" +
        '<p class="card-desc">' + esc(p.description) + "</p>" +
        (hl ? '<ul class="highlight-list">' + hl + "</ul>" : "") +
        shotsHtml(p.screens) +
        chips(p.tags) + linksHtml(p.links) + "</article>";
    }).join("");
    wireShots(grid);
  }

  /* ---------- Screenshot-Galerie (Projektkarten mit p.screens) ---------- */
  function shotsHtml(screens) {
    if (!Array.isArray(screens) || !screens.length) return "";
    const first = screens[0];
    const thumbs = screens.slice(1).map((s, i) =>
      '<button type="button" class="shot-thumb" data-src="' + esc(s.src) + '" data-caption="' + esc(s.caption || "") +
      '" aria-label="Screenshot ' + (i + 2) + ' anzeigen"><img src="' + esc(s.src) + '" alt="' + esc(s.caption || "") +
      '"></button>').join("");
    return '<div class="shot-showcase" data-shot-showcase>' +
      '<a class="shot-main-link" href="' + esc(first.src) + '" target="_blank" rel="noopener">' +
      '<img class="shot-main" src="' + esc(first.src) + '" alt="' + esc(first.caption || "") + '"></a>' +
      '<p class="shot-caption">' + esc(first.caption || "") + "</p>" +
      (thumbs ? '<div class="shot-thumbs">' + thumbs + "</div>" : "") +
      "</div>";
  }

  function wireShots(root) {
    $$("[data-shot-showcase]", root).forEach((box) => {
      const main = $(".shot-main", box);
      const link = $(".shot-main-link", box);
      const cap = $(".shot-caption", box);
      if (!main) return;
      $$(".shot-thumb", box).forEach((btn) => {
        btn.addEventListener("click", () => {
          if (link) link.setAttribute("href", btn.dataset.src);
          main.setAttribute("src", btn.dataset.src);
          main.setAttribute("alt", btn.dataset.caption || "");
          if (cap) cap.textContent = btn.dataset.caption || "";
          $$(".shot-thumb", box).forEach((b) => b.classList.toggle("is-active", b === btn));
        });
      });
    });
  }

  /* ---------- Workflows & Tools ---------- */
  function renderWorkflows() {
    const grid = $("#workflowsGrid");
    if (!grid) return;
    const items = DATA.workflows.filter(matches);
    if (!items.length) {
      grid.innerHTML = '<div class="empty-state">Keine Workflows für diesen Filter gefunden – in Planung oder unter „Alle“ verfügbar.</div>';
      return;
    }
    grid.innerHTML = items.map((w) => {
      const list = (w.items || []).map((i) => "<span>" + esc(i) + "</span>").join("");
      return '<article class="workflow-card glass reveal" id="workflow-' + esc(w.id) + '">' +
        '<div class="workflow-top"><div class="card-icon" aria-hidden="true">' + icon(w.icon) + "</div>" +
        '<span class="format-badge">' + esc(w.format) + "</span>" +
        '<span class="wf-status">' + esc(w.status) + "</span></div>" +
        "<h3>" + esc(w.title) + "</h3>" + chips(w.tags) +
        '<p class="card-desc">' + esc(w.description) + "</p>" +
        (list ? '<div class="items-list">' + list + "</div>" : "") +
        linksHtml(w.links) + "</article>";
    }).join("");
  }

  /* ---------- Videos, Shorts & Reels ---------- */
  function renderVideos() {
    const wrap = $("#videoEmbedWrap");
    const feat = DATA.videos.featured;
    if (wrap && feat) {
      wrap.innerHTML =
        '<div class="video-frame"><iframe src="' + esc(feat.embedUrl) + '" title="' + esc(feat.title) +
        '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>' +
        '<div class="video-meta"><p class="kicker">FEATURED VIDEO</p><h3>' + esc(feat.title) + "</h3>" +
        '<p class="card-sub">' + esc(feat.subtitle) + "</p><p>" + esc(feat.description) + "</p>" +
        chips(feat.tags) +
        '<div class="card-links"><a class="btn btn-primary" href="' + esc(feat.watchUrl) +
        '" target="_blank" rel="noopener">Auf YouTube ansehen</a>' +
        '<a class="btn" href="' + esc(DATA.meta.github) + '" target="_blank" rel="noopener">Code auf GitHub</a></div></div>';
    }
    const grid = $("#socialsGrid");
    if (!grid) return;
    const items = DATA.videos.socials.filter(matches);
    if (!items.length) {
      grid.innerHTML = '<div class="empty-state">Keine Social-Karten für diesen Filter – wähle „Alle“ oder eine andere Kategorie.</div>';
      return;
    }
    grid.innerHTML = items.map((s) =>
      '<a class="social-card glass reveal ' + esc(s.color || "") + '" href="' + esc(s.url) +
      '" target="_blank" rel="noopener">' +
      '<div class="card-icon" aria-hidden="true">' + icon(s.icon) + "</div>" +
      "<h4>" + esc(s.platform) + "</h4><p>" + esc(s.note) + "</p>" +
      chips(s.tags) +
      '<span class="social-cta">' + esc(s.cta) + " &rarr;</span></a>"
    ).join("");
  }

  /* ---------- Lern-Hub ---------- */
  function renderLearn() {
    const wrap = $("#learnGrid");
    if (!wrap) return;
    const items = DATA.learn.filter(matches);
    if (!items.length) {
      wrap.innerHTML = '<div class="empty-state">Keine Lernmodule für diesen Filter – wähle „Alle“ oder eine andere Kategorie.</div>';
      return;
    }
    const topics = [];
    items.forEach((m) => { if (!topics.includes(m.topic)) topics.push(m.topic); });
    wrap.innerHTML = topics.map((topic) => {
      const mods = items.filter((m) => m.topic === topic);
      const cards = mods.map((m) => {
        const bullets = (m.bullets || []).map((b) => "<li>" + esc(b) + "</li>").join("");
        return '<article class="learn-card glass reveal">' +
          '<div class="learn-meta"><span class="badge">' + esc(m.level) + "</span><span>" + esc(m.duration) +
          "</span><span>·</span><span>" + esc(m.status) + "</span></div>" +
          "<h4>" + esc(m.title) + "</h4><p>" + esc(m.description) + "</p>" +
          (bullets ? '<ul class="highlight-list">' + bullets + "</ul>" : "") +
          chips(m.tags) + "</article>";
      }).join("");
      return '<section class="learn-topic" aria-label="Thema ' + esc(topic) + '">' +
        '<div class="topic-head"><span class="topic-badge">THEMA</span><h3>' + esc(topic) +
        '</h3><span class="wf-status">' + mods.length + " Modul" + (mods.length === 1 ? "" : "e") + "</span></div>" +
        '<div class="learn-grid">' + cards + "</div></section>";
    }).join("");
  }

  /* ---------- Kontakt & Ideenformular ---------- */
  const isPlaceholder = (v) => !v || /DEIN_|DEINE_|example\.com/i.test(String(v));

  function setupContact() {
    const c = DATA.contact || {};
    const form = $("#contactForm");
    if (!form) return;
    const sel = $("#cf-category");
    if (sel) {
      sel.innerHTML = (c.categories || []).map((cat) => '<option value="' + esc(cat) + '">' + esc(cat) + "</option>").join("");
    }
    const note = $("#formNote");
    if (note) note.textContent = c.formNote || "";
    const direct = $("#directEmail");
    if (direct) {
      direct.textContent = c.fallbackEmail || "—";
      direct.href = "mailto:" + encodeURIComponent(c.fallbackEmail || "") + "?subject=" + encodeURIComponent("KI-Pfoten & Pixel – Kontakt");
    }
    function updateMailto() {
      const link = $("#mailFallback");
      if (!link) return;
      const name = ($("#cf-name") || {}).value || "";
      const email = ($("#cf-email") || {}).value || "";
      const cat = ($("#cf-category") || {}).value || "";
      const msg = ($("#cf-message") || {}).value || "";
      const subject = "[" + cat + "] KI-Pfoten & Pixel – " + (name || "Kontakt");
      const body = "Name: " + name + "\nE-Mail: " + email + "\nKategorie: " + cat + "\n\n" + msg;
      link.href = "mailto:" + encodeURIComponent(c.fallbackEmail || "") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    }
    form.addEventListener("input", updateMailto);
    form.addEventListener("change", updateMailto);
    updateMailto();

    const status = $("#formStatus");
    function setStatus(text, cls) {
      if (!status) return;
      status.textContent = text;
      status.className = "form-status" + (cls ? " " + cls : "");
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const hp = form.querySelector('input[name="botcheck"]');
      if (hp && hp.checked) return;
      const btn = $("#cf-submit");
      const fd = new FormData(form);
      const name = String(fd.get("name") || "").trim();
      const email = String(fd.get("email") || "").trim();
      const category = String(fd.get("category") || "");
      const message = String(fd.get("message") || "").trim();
      updateMailto();
      const useWeb3 = c.provider === "web3forms" && !isPlaceholder(c.web3formsAccessKey);
      const useFormspree = c.provider === "formspree" && !isPlaceholder(c.formspreeEndpoint);
      if (!useWeb3 && !useFormspree) {
        setStatus("Das Formular ist noch nicht mit einem Web3Forms-Key/Formspree-Endpoint verbunden. Bitte nutze den E-Mail-Fallback – dein Text ist dort schon vorbefüllt.", "err");
        return;
      }
      if (btn) { btn.disabled = true; btn.dataset.old = btn.textContent; btn.textContent = "Sende ..."; }
      setStatus("Nachricht wird gesendet ...", "");
      try {
        let payload, url, headers;
        if (useWeb3) {
          url = "https://api.web3forms.com/submit";
          headers = { "Content-Type": "application/json", "Accept": "application/json" };
          payload = {
            access_key: c.web3formsAccessKey,
            subject: fd.get("subject") || "KI-Pfoten & Pixel – Neue Nachricht",
            from_name: "KI-Pfoten & Pixel Website",
            name, email, category, message, replyto: email, botcheck: ""
          };
        } else {
          url = c.formspreeEndpoint;
          headers = { "Content-Type": "application/json", "Accept": "application/json" };
          payload = { name, email, category, message, _replyto: email, _subject: "[" + category + "] KI-Pfoten & Pixel – " + name };
        }
        const res = await fetch(url, { method: "POST", headers, body: JSON.stringify(payload) });
        let result = {};
        try { result = await res.json(); } catch (err) { result = {}; }
        if (!res.ok || (useWeb3 && result.success === false)) {
          throw new Error(result.message || ("HTTP " + res.status));
        }
        setStatus("Danke, " + name + "! Deine Nachricht ist auf dem Weg. Wir melden uns so bald wie möglich.", "ok");
        form.reset();
        updateMailto();
      } catch (err) {
        setStatus("Senden fehlgeschlagen: " + err.message + " – bitte nutze den E-Mail-Fallback.", "err");
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = btn.dataset.old || "Nachricht senden →"; }
      }
    });
  }

  /* ---------- Navigation, Motion & Start ---------- */
  let revealObserver = null;
  function observeReveals() {
    const els = $$(".reveal:not(.in)");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06, rootMargin: "0px 0px -30px 0px" });
    }
    els.forEach((el) => revealObserver.observe(el));
  }

  function setupNav() {
    const toggle = $("#navToggle");
    const nav = $("#mainNav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
      });
      $$("a", nav).forEach((a) => a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Menü öffnen");
      }));
    }
    const header = $(".site-header");
    if (header) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
    const year = $("#year");
    if (year) year.textContent = String((DATA.meta && DATA.meta.year) || new Date().getFullYear());
  }

  function init() {
    setupNav();
    renderFilters();
    renderProjects();
    renderWorkflows();
    renderVideos();
    renderLearn();
    setupContact();
    updateFilterCount();
    observeReveals();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
