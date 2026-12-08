/* Renders the page from window.SITE (see content.js) and wires up interactions. */
(function () {
  "use strict";
  const S = window.SITE;
  if (!S) return;

  /* ---------- Icons (24x24 stroke icons) ---------- */
  const ICONS = {
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
    cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    external: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    bug: '<path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3 3 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    graduation: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    puzzle: '<path d="M4 8h3a2 2 0 1 1 4 0h3v3a2 2 0 1 1 0 4v4h-4a2 2 0 1 0-4 0H4v-4a2 2 0 1 0 0-4z"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  };
  const icon = (name, cls) =>
    `<svg class="icon ${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ""}</svg>`;

  /* ---------- Helpers ---------- */
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const chips = (arr, cls) =>
    `<ul class="chips ${cls || ""}">${(arr || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  const btn = (c, kind) =>
    `<a class="btn btn-${kind}" href="${esc(c.href)}">${esc(c.label)}${kind === "primary" ? icon("arrow") : ""}</a>`;
  const cvBtn = (kind) =>
    typeof S.links.cv === "string" && S.links.cv.trim()
      ? `<a class="btn btn-${kind}" href="${esc(S.links.cv.trim())}" download>Download CV</a>`
      : "";
  const ext = (href) => (/^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : "");
  const mail = S.links.email ? `mailto:${S.links.email}?subject=${encodeURIComponent("Project inquiry")}` : "#contact";

  /* ---------- Brand / nav ---------- */
  $("brandMark").textContent = S.initials;
  const toggle = $("navToggle");
  toggle.innerHTML = icon("menu");
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.innerHTML = icon(open ? "close" : "menu");
  });
  document.querySelectorAll("#primary-nav a").forEach((a) =>
    a.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.innerHTML = icon("menu");
    })
  );

  /* ---------- Hero ---------- */
  $("heroEyebrow").textContent = S.hero.eyebrow;
  $("heroName").textContent = S.name;
  $("hero-title").innerHTML = `${esc(S.hero.title)} <span class="grad">${esc(S.hero.titleAccent)}</span>`;
  $("heroIntro").textContent = S.hero.intro;
  $("heroCtas").innerHTML = btn(S.hero.primaryCta, "primary") + btn(S.hero.secondaryCta, "ghost") + cvBtn("ghost");
  $("heroChips").innerHTML = S.hero.chips.map((c) => `<li>${esc(c)}</li>`).join("");

  /* ---------- About ---------- */
  $("about-title").textContent = S.about.heading;
  $("aboutCopy").innerHTML =
    (S.about.photo
      ? `<figure class="about-photo"><img src="${esc(S.about.photo)}" alt="${esc(S.about.photoAlt || `${S.name} profile photo`)}" loading="lazy" decoding="async" /></figure>`
      : "") +
    S.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("") +
    `<h3 class="mini-title">${esc(S.about.goalsTitle)}</h3><p>${esc(S.about.goals)}</p>` +
    `<h3 class="mini-title">Interests</h3>${chips(S.about.interests, "chips-soft")}`;
  $("pillars").innerHTML = S.about.pillars
    .map(
      (p) => `<article class="pillar reveal"><span class="icon-tile">${icon(p.icon)}</span>
        <div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div></article>`
    )
    .join("");

  /* ---------- Value proposition ---------- */
  $("valueKicker").textContent = S.value.kicker;
  $("value-title").textContent = S.value.quote;
  $("valueGrid").innerHTML = S.value.points
    .map(
      (p) => `<li class="value-item reveal"><span class="icon-tile icon-tile-sm">${icon(p.icon)}</span>
        <div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div></li>`
    )
    .join("");

  /* ---------- Skills ---------- */
  const skillCards = S.skills
    .map(
      (g) => `<article class="card skill-card reveal">
        <header class="card-head"><span class="icon-tile">${icon(g.icon)}</span><h3>${esc(g.title)}</h3></header>
        ${chips(g.items)}</article>`
    )
    .join("");
  const L = S.learning;
  $("skillsGrid").innerHTML =
    skillCards +
    `<article class="card skill-card skill-learning reveal">
      <header class="card-head"><span class="icon-tile icon-tile-dark">${icon("sparkles")}</span><h3>${esc(L.title)}</h3><span class="pulse" aria-hidden="true"></span></header>
      <p class="learning-note">${esc(L.note)}</p>${chips(L.items, "chips-dark")}</article>`;

  /* ---------- Services ---------- */
  $("servicesGrid").innerHTML = S.services
    .map(
      (s, i) => `<article class="card service-card reveal">
        <span class="service-num">${String(i + 1).padStart(2, "0")}</span>
        <span class="icon-tile">${icon(s.icon)}</span>
        <h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`
    )
    .join("");

  /* ---------- Projects ---------- */
  $("projectsIntro").textContent = S.projectsIntro;
  const ghLink = (url, label) =>
    url
      ? `<a class="link-btn" href="${esc(url)}"${ext(url)}>${icon("github")}${esc(label || "GitHub")}${icon("external", "icon-xs")}</a>`
      : `<span class="link-btn link-soon" title="Repository link will be added">${icon("github")}Repository coming soon</span>`;

  const subItems = (items) =>
    items && items.length
      ? `<ul class="sub-items">${items
          .map(
            (it) => `<li>${it.image && it.imageAlt ? `<figure class="sub-item-media"><img src="${esc(it.image)}" alt="${esc(it.imageAlt)}" loading="lazy" decoding="async" /></figure>` : ""}
              <div class="sub-top"><h4>${esc(it.title)}</h4>
              <span class="sub-links">${it.github ? `<a href="${esc(it.github)}"${ext(it.github)} aria-label="${esc(it.title)} on GitHub">${icon("github")}</a>` : ""}${it.live ? `<a href="${esc(it.live)}"${ext(it.live)} aria-label="${esc(it.title)} live demo">${icon("external")}</a>` : ""}</span></div>
              <p>${esc(it.text)}</p>${it.tech ? chips(it.tech, "chips-xs") : ""}</li>`
          )
          .join("")}</ul>`
      : items
      ? `<div class="empty-slot">${icon("folder")}<p>Individual projects are being added here as they're completed.</p></div>`
      : "";

  $("projectsGrid").innerHTML = S.projects
    .map(
      (p, i) => `<article class="card project-card ${p.featured ? "is-featured" : ""} reveal" id="project-${esc(p.id)}">
        ${p.image && p.imageAlt ? `<figure class="project-media"><img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy" decoding="async" /></figure>` : ""}
        <div class="project-top">
          <span class="icon-tile ${p.featured ? "icon-tile-dark" : ""}">${p.logo ? `<img class="project-logo" src="${esc(p.logo)}" alt="" />` : icon(p.icon)}</span>
          <span class="status">${esc(p.status)}</span>
        </div>
        <p class="project-index">Project ${String(i + 1).padStart(2, "0")}</p>
        <h3>${esc(p.title)}</h3>
        <p class="project-sub">${esc(p.subtitle)}</p>
        <p class="project-desc">${esc(p.description)}</p>
        ${p.highlights ? `<ul class="ticks">${p.highlights.map((h) => `<li>${icon("check")}<span>${esc(h)}</span></li>`).join("")}</ul>` : ""}
        ${subItems(p.items)}
        <div class="project-foot">${chips(p.tech, "chips-xs")}${!p.github && p.items && p.items.some((item) => item.github) ? "" : ghLink(p.github, p.githubLabel)}</div>
      </article>`
    )
    .join("");

  /* ---------- Education & training ---------- */
  const tl = (e) => `<article class="tl-item reveal"><span class="icon-tile icon-tile-sm">${icon(e.icon || "award")}</span>
      <div><h4>${e.url ? `<a href="${esc(e.url)}"${ext(e.url)}>${esc(e.title)}</a>` : esc(e.title)}</h4>
      <p class="tl-org">${esc(e.org)}${e.period ? ` · ${esc(e.period)}` : ""}${e.status ? `<span class="status status-sm">${esc(e.status)}</span>` : ""}</p>
      ${e.text ? `<p>${esc(e.text)}</p>` : ""}</div></article>`;
  $("eduList").innerHTML = S.education.map(tl).join("");
  $("trainingList").innerHTML = S.training.map(tl).join("");

  /* ---------- Contact ---------- */
  $("contact-title").textContent = S.contact.heading;
  $("contactText").textContent = S.contact.text;
  $("contactCtas").innerHTML =
    `<a class="btn btn-light" href="${esc(mail)}">${icon("mail")}${esc(S.contact.cta)}</a>` +
    `<a class="btn btn-outline-light" href="${esc(S.links.upwork)}"${ext(S.links.upwork)}>${icon("briefcase")}Hire me on Upwork</a>` +
    cvBtn("outline-light");
  const rows = [
    { i: "mail", l: "Email", v: "Email me", h: mail },
    { i: "linkedin", l: "LinkedIn", v: S.links.linkedin.replace(/^https?:\/\/(www\.)?/, ""), h: S.links.linkedin },
    { i: "github", l: "GitHub", v: S.links.github.replace(/^https?:\/\/(www\.)?/, ""), h: S.links.github },
    { i: "briefcase", l: "Upwork", v: "View my Upwork profile", h: S.links.upwork },
  ];
  $("contactLinks").innerHTML = rows
    .map(
      (r) => `<li><a href="${esc(r.h)}"${ext(r.h)}><span class="icon-tile icon-tile-glass">${icon(r.i)}</span>
        <span class="cl-text"><small>${esc(r.l)}</small><strong>${esc(r.v)}</strong></span>${icon("external", "icon-xs cl-arrow")}</a></li>`
    )
    .join("");

  $("footerText").textContent = `© ${new Date().getFullYear()} ${S.name}. All rights reserved.`;

  /* ---------- Reveal on scroll ---------- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 60}ms`;
      io.observe(el);
    });
  }

  /* ---------- Active nav link + header shadow ---------- */
  const links = [...document.querySelectorAll("#primary-nav a[href^='#']:not(.nav-cta)")];
  const secs = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const onScroll = () => {
    document.querySelector(".site-header").classList.toggle("scrolled", window.scrollY > 8);
    const y = window.scrollY + 120;
    let cur = null;
    secs.forEach((s) => { if (s.offsetTop <= y) cur = s.id; });
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
