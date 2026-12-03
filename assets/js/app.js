/* ==========================================================================
   Renders the sidebar and every page from window.SITE (config.js).
   Pages are hash routes (#/projects ...) so GitHub Pages needs no server setup.
   ========================================================================== */
(function () {
  const S = window.SITE;
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- Icons (24px stroke icons) ---------- */
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
    code: '<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m14 5-4 14"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    gallery: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 12h18M12 3v18"/><path d="m6.5 9.5 2-3 2 3M15 6.5h3M15 9h2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M5 3h4l2 5-3 2a11 11 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z"/>',
    pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12Z"/><circle cx="12" cy="9" r="2.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    arrow: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    left: '<path d="m15 5-7 7 7 7"/>',
    right: '<path d="m9 5 7 7-7 7"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"/>',
    beam: '<path d="M3 6h18M3 18h18M12 6v12"/>',
    frame: '<path d="M4 21V5M20 21V5M4 5h16M4 12h16"/>',
    ruler: '<path d="m3 17 14-14 4 4L7 21Z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    found: '<path d="M3 15h18M6 15v5h12v-5M9 15V5h6v10"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    facebook: '<path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2Z"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    github: '<path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5a3 3 0 0 0-1-2.5c3 0 6-1.5 6-6a4.5 4.5 0 0 0-1.3-3.2 4 4 0 0 0-.1-3.3s-1.1-.3-3.6 1.3a12 12 0 0 0-6 0C6.5 2.7 5.4 3 5.4 3a4 4 0 0 0-.1 3.3A4.5 4.5 0 0 0 4 9.5c0 4.5 3 6 6 6a3 3 0 0 0-1 2.5V22"/>',
    website: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/>'
  };
  const icon = (name, cls = "icon") =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ""}</svg>`;
  const verifiedIcon = '<svg class="verified" viewBox="0 0 24 24" aria-label="Verified"><path fill="currentColor" d="m12 1.5 2.6 1.9 3.2-.1 1 3 2.6 1.9-1 3.1 1 3-2.6 1.9-1 3.1-3.2-.1L12 22.5l-2.6-2-3.2.2-1-3.1-2.6-1.9 1-3-1-3.1 2.6-1.9 1-3 3.2.1Z"/><path d="m8 12.2 2.7 2.6L16.2 9.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- Blueprint thumbnails (drawn, so no images are needed) ---------- */
  function thumb(kind) {
    const st = 'stroke="currentColor" fill="none"';
    const dim = (x1, x2, y, txt) =>
      `<g class="dim" stroke-width="0.8"><path d="M${x1} ${y}H${x2}M${x1} ${y - 4}v8M${x2} ${y - 4}v8"/><text x="${(x1 + x2) / 2}" y="${y - 5}" text-anchor="middle" font-size="8" fill="currentColor" stroke="none" font-family="JetBrains Mono, monospace">${txt}</text></g>`;
    let body = "";
    if (kind === "frame") {
      const xs = [60, 140, 220, 300], ys = [180, 130, 80, 30];
      body += `<path d="M30 180H330" stroke-width="2"/>`;
      xs.forEach((x) => (body += `<path d="M${x} 180V30" stroke-width="2.4"/>`));
      ys.slice(1).forEach((y) => (body += `<path d="M60 ${y}H300" stroke-width="2.4"/>`));
      xs.forEach((x) => (body += `<path d="M${x - 8} 188h16l-8-8Z" fill="currentColor" stroke="none" opacity=".5"/>`));
      body += `<path d="M60 80 140 130M140 80 60 130" stroke-width="1" stroke-dasharray="4 3" opacity=".6"/>`;
      body += dim(60, 140, 200, "6.00 m") + dim(140, 220, 200, "6.00 m") + dim(220, 300, 200, "6.00 m");
      body += `<path class="accent" d="M60 30 C 120 26, 240 26, 300 30" stroke-width="1.6" stroke-dasharray="3 3"/>`;
    } else if (kind === "truss") {
      body += `<path d="M30 150H330" stroke-width="2.4"/><path d="M30 150 180 50 330 150" stroke-width="2.4"/>`;
      const top = (x) => 150 - Math.min(x - 30, 330 - x) * (100 / 150);
      for (let i = 1; i < 6; i++) {
        const x = 30 + i * 50;
        body += `<path d="M${x} 150V${top(x)}" stroke-width="1.4"/>`;
      }
      for (let i = 0; i < 6; i++) {
        const x1 = 30 + i * 50, x2 = x1 + 50;
        body += x2 <= 180
          ? `<path d="M${x1} 150L${x2} ${top(x2)}" stroke-width="1.4"/>`
          : `<path d="M${x1} ${top(x1)}L${x2} 150" stroke-width="1.4"/>`;
      }
      body += `<path d="M22 162h16l-8-12Z M322 162h16l-8-12Z" fill="currentColor" stroke="none" opacity=".5"/>`;
      for (let x = 30; x <= 330; x += 50) body += `<path class="accent" d="M${x} 20v18M${x - 3} 33l3 5 3-5" stroke-width="1.2"/>`;
      body += dim(30, 330, 182, "18.00 m span");
    } else if (kind === "foundation") {
      body += `<rect x="40" y="110" width="280" height="40" stroke-width="2.4"/>`;
      [80, 180, 280].forEach((x) => (body += `<rect x="${x - 12}" y="40" width="24" height="70" stroke-width="2"/>`));
      for (let x = 50; x < 320; x += 12) body += `<path d="M${x} 143v-6" stroke-width="0.8" opacity=".6"/>`;
      body += `<path d="M20 150H340" stroke-width="1"/>`;
      for (let x = 24; x < 340; x += 14) body += `<path d="M${x} 158l8-8" stroke-width="0.8" opacity=".5"/>`;
      body += `<path class="accent" d="M40 168 Q 180 186 320 168" stroke-width="1.4" stroke-dasharray="3 3"/>`;
      body += dim(40, 320, 30, "14.0 m × 0.60 m mat");
    } else if (kind === "wall") {
      body += `<rect x="130" y="20" width="100" height="170" stroke-width="2.4"/>`;
      for (let y = 30; y < 190; y += 16) body += `<path d="M138 ${y}H222" stroke-width="0.9" opacity=".6"/>`;
      for (let x = 140; x < 225; x += 14) body += `<path d="M${x} 24V186" stroke-width="0.9" opacity=".6"/>`;
      body += `<rect class="accent" x="130" y="20" width="20" height="170" stroke-width="1.4"/><rect class="accent" x="210" y="20" width="20" height="170" stroke-width="1.4"/>`;
      body += dim(130, 230, 204, "Lw = 3.00 m");
    } else {
      // plan
      const gx = [50, 130, 210, 290], gy = [40, 105, 170];
      gx.forEach((x, i) => (body += `<path d="M${x} 22V188" stroke-width="0.8" stroke-dasharray="6 3 1 3"/><circle cx="${x}" cy="14" r="8" stroke-width="1"/><text x="${x}" y="17" text-anchor="middle" font-size="8" fill="currentColor" stroke="none" font-family="JetBrains Mono, monospace">${String.fromCharCode(65 + i)}</text>`));
      gy.forEach((y, i) => (body += `<path d="M38 ${y}H310" stroke-width="0.8" stroke-dasharray="6 3 1 3"/><circle cx="326" cy="${y}" r="8" stroke-width="1"/><text x="326" y="${y + 3}" text-anchor="middle" font-size="8" fill="currentColor" stroke="none" font-family="JetBrains Mono, monospace">${i + 1}</text>`));
      gx.forEach((x) => gy.forEach((y) => (body += `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="currentColor" stroke="none" opacity=".55"/>`)));
      body += `<path d="M50 40H290M50 105H290M50 170H290M50 40V170M130 40V170M210 40V170M290 40V170" stroke-width="2"/>`;
      body += `<path class="accent" d="M130 40 210 105M210 40 130 105" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    }
    return `<svg viewBox="0 0 360 215" preserveAspectRatio="xMidYMid meet" ${st} style="color:var(--blue)"><style>.accent{stroke:var(--accent)}</style>${body}</svg>`;
  }
  // Projects: a 720 px "-sm" copy sits next to each 1400 px photo; the browser picks the size it needs
  const projectVisual = (p) => {
    if (!p.image) return thumb(p.thumb);
    const sm = p.image.replace(/\.webp$/, "-sm.webp");
    return `<img src="${esc(sm)}" srcset="${esc(sm)} 720w, ${esc(p.image)} 1400w" sizes="(max-width: 900px) 92vw, 560px" width="720" height="540" alt="${esc(p.title)}" loading="lazy" decoding="async">`;
  };

  /* ---------- Sidebar ---------- */
  const NAV = [
    ["", "Home", "home"],
    ["projects", "Projects", "folder"],
    ["services", "Services", "layers"],
    ["software", "Software", "code"],
    ["credentials", "Credentials", "award"],
    ["portfolio", "Design Portfolio", "gallery"],
    ["about", "About", "user"],
    ["contact", "Contact", "mail"]
  ];
  // Initials skip titles and post-nominals: "Engr. Arvin Kyle C. Roullo, RMP" -> "AR"
  const nameWords = S.profile.name.split(",")[0].replace(/^(Engr|Eng|Dr|Arch|Atty|Mr|Ms|Mrs)\.?\s+/i, "").split(/\s+/).filter(Boolean);
  const initials = (nameWords[0][0] + (nameWords.length > 1 ? nameWords[nameWords.length - 1][0] : "")).toUpperCase();

  function renderSidebar() {
    $("#avatar").innerHTML = S.profile.photo
      ? `<img src="${esc(S.profile.photo)}" width="480" height="480" alt="${esc(S.profile.name)}">`
      : `<svg class="avatar-grid" viewBox="0 0 100 100" stroke="#fff" stroke-width=".6" fill="none"><path d="M0 25h100M0 50h100M0 75h100M25 0v100M50 0v100M75 0v100"/><path d="M0 100 100 0" stroke-dasharray="3 3"/></svg><span class="initials">${esc(initials)}</span>`;
    $("#profileName").innerHTML = esc(S.profile.name) + (S.profile.verified ? verifiedIcon : "");
    $("#profileHandle").textContent = S.profile.handle || "";
    $("#profileHandle").hidden = !S.profile.handle;
    $("#topbarName").textContent = S.profile.name;
    $("#socials").innerHTML =
      Object.entries(S.profile.socials)
        .filter(([, url]) => url)
        .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${({ facebook: "Facebook", linkedin: "LinkedIn", website: "ACR Engineering website", instagram: "Instagram" })[k] || k} (opens in a new tab)">${icon(k)}</a>`)
        .join("") + `<button class="icon-btn theme-toggle" aria-label="Toggle dark mode">${icon("moon")}</button>`;
    $("#nav").innerHTML = NAV.map(([r, label, ic]) => `<a href="#/${r}" data-route="${r}">${icon(ic)}<span>${label}</span></a>`).join("");
    $("#availability").innerHTML = S.profile.available ? `<span class="pulse"></span>Open for projects` : "";
    $("#copyright").textContent = `© ${new Date().getFullYear()} ${S.profile.name}`;
    document.querySelectorAll("[data-icon]").forEach((el) => (el.outerHTML = icon(el.dataset.icon)));
  }

  /* ---------- Shared bits ---------- */
  const cardHead = (ic, title, desc) =>
    `<div class="card-head"><span class="card-icon">${icon(ic)}</span><h2 class="card-title">${title}</h2></div>${desc ? `<p class="card-desc">${desc}</p>` : ""}`;
  const arrow = `<span class="arrow">${icon("arrow")}</span>`;
  // Title strip at the top of the board on every page except Home
  const boardHead = (ic, title, text) =>
    `<header class="board-head"><span class="card-icon">${icon(ic)}</span><div><h2>${title}</h2>${text ? `<p>${text}</p>` : ""}</div><a class="btn ghost" href="#/">${icon("home")}Dashboard</a></header>`;
  const svcIcons = ["frame", "search", "ruler", "layers", "user", "globe"];
  const statusClass = (s) => (/live/i.test(s) ? "live" : /internal/i.test(s) ? "internal" : "");

  function heroTitle(t) {
    // Colour the last sentence's final word with the accent
    const m = t.match(/^(.*\s)(\S+)$/);
    return m ? `${esc(m[1])}<span class="accent">${esc(m[2])}</span>` : esc(t);
  }

  /* ---------- Fixed header (hero + tools), shown on every page ---------- */
  function renderHeader() {
    const tools = S.tools.map((t) => `<span class="chip"><span class="dot"></span>${esc(t)}</span>`).join("");
    $("#hero").innerHTML = `
      <div><h1>${heroTitle(S.hero.title)}</h1><p>${esc(S.hero.subtitle)}</p></div>
      <a class="btn" href="#/contact">${esc(S.hero.cta)} ${icon("send")}</a>`;
    $("#tools").innerHTML = `
      <div class="tools-label"><span class="eyebrow">${esc(S.toolsLabel.tag)}</span><strong>${esc(S.toolsLabel.title)}</strong></div>
      <div class="marquee"><div class="marquee-track">${tools}${tools}</div></div>`;
  }

  /* ---------- Board pages ---------- */
  const pages = {
    "": function home() {
      const slides = S.projects.map((p, i) =>
        `<div class="slide${i ? "" : " on"}"><div class="thumb">${projectVisual(p)}</div><div class="slide-cap"><b>${esc(p.title)}</b><span>${esc(p.location)}</span></div></div>`).join("");
      const apps = S.software.map((a) => `<span class="chip"><span class="${/live/i.test(a.status) ? "live" : "dev"}"></span>${esc(a.name)}</span>`).join("");
      return `
        <div class="bento">
          <a class="card span-6 projects-card" href="#/projects">${arrow}
            <div class="card-body">
              ${cardHead("folder", "Projects", "Structures designed and analysed, from homes to long-span roofs.")}
              <div class="mini-list">${S.projects.slice(0, 3).map((p) => `<div><span>${esc(p.title)}</span></div>`).join("")}</div>
            </div>
            <div class="slideshow" id="slideshow"><div class="dots">${S.projects.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>${slides}</div>
          </a>

          <a class="card span-3" href="#/about">${arrow}
            ${cardHead("user", "About", "Who I am and how I work.")}
            <div class="about-art">${aboutArt()}</div>
          </a>

          <a class="card span-3" href="#/software">${arrow}
            ${cardHead("code", "Software", "Tools I build and run on real projects.")}
            <div class="app-marquee">
              <div class="marquee"><div class="marquee-track">${apps.repeat(4)}</div></div>
              <div class="marquee reverse"><div class="marquee-track">${S.tools.slice(0, 6).map((t) => `<span class="chip sm">${esc(t)}</span>`).join("").repeat(2)}</div></div>
            </div>
          </a>

          <a class="card span-4" href="#/credentials">${arrow}
            ${cardHead("award", "Credentials", `${esc(S.credentials.badge.title)}. ${esc(S.credentials.badge.issuer)}.`)}
            <div class="badge-wrap">${badgeArt()}<span class="chip badge-chip">${icon("check")}${esc(S.credentials.badge.title)}</span></div>
          </a>

          <a class="card span-4" href="#/services">${arrow}
            ${cardHead("layers", "Services", "What I do for owners, architects and builders.")}
            <ul class="svc-list">${S.services.slice(0, 5).map((s, i) => `<li><span class="ic">${icon(svcIcons[i % svcIcons.length])}</span><span class="t">${esc(s.title)}</span><span class="n">${pad(i + 1)}</span></li>`).join("")}</ul>
          </a>

          <a class="card span-4" href="#/portfolio">${arrow}
            ${cardHead("gallery", "Design Portfolio", `${esc(S.portfolio.edition)} · ${S.portfolio.pages} pages.`)}
            <div class="pf-cover"><img src="${esc(pfPage(1))}" alt="${esc(S.portfolio.title)} cover" loading="lazy"><img src="${esc(pfPage(2))}" alt="" loading="lazy"></div>
          </a>
        </div>`;
    },

    projects: () => boardHead("folder", "Projects", "Designing ripples that inspire lasting waves. Hover a project to see it.") +
      `<div class="board-body proj-split">
        <div class="card"><div class="timeline" id="projList">${S.projects.map((p, i) => `
          <div class="tl${i ? "" : " active"}" data-i="${i}" tabindex="0"><span class="kind">${esc(p.code)}</span><div><h3>${esc(p.title)}</h3><p>${esc(p.type)} · ${esc(p.location)}</p></div><span class="yr">${esc(p.year)}</span></div>`).join("")}</div></div>
        <div class="card project-detail" id="projDetail">${projDetail(S.projects[0])}</div>
      </div>`,

    services: () => boardHead("layers", "Services", "Serving people through structures: safe structures should be a right for everyone, not a privilege.") +
      `<div class="board-body grid-3">${S.services.map((s, i) => `
        <article class="card item"><span class="num">${pad(i + 1)}</span>
          <span class="card-icon">${icon(svcIcons[i % svcIcons.length])}</span>
          <h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
        </article>`).join("")}</div>`,

    software: () => boardHead("code", "Software", "Engineering apps and automation I build for my own practice.") +
      `<div class="board-body grid-3">${S.software.map((a) => `
        <article class="card item app">
          <div class="app-shot">${a.image
            ? `<a href="${esc(a.image)}" target="_blank" rel="noopener" title="Open full size"><img src="${esc(a.image)}" alt="${esc(a.name)} screenshot" loading="lazy"></a>`
            : `<div class="app-shot-ph">${icon("globe")}<span>${esc((a.link || "").replace(/^https?:\/\//, ""))}</span></div>`}</div>
          <span class="status ${statusClass(a.status)}">${esc(a.status)}</span>
          <h3>${esc(a.name)}</h3><p>${esc(a.summary)}</p>
          <div class="tags">${a.stack.map((t) => `<span class="chip sm">${esc(t)}</span>`).join("")}</div>
          ${a.link ? `<div class="link-row"><a href="${esc(a.link)}" target="_blank" rel="noopener">Visit ${icon("arrow")}</a></div>` : ""}
        </article>`).join("")}${S.softwareSoon ? `
        <article class="card item app-soon">
          <span class="soon-ic">${icon("code")}</span>
          <span class="eyebrow">Stay tuned</span>
          <h3>${esc(S.softwareSoon.title)}</h3>
          <p>${esc(S.softwareSoon.text)}</p>
        </article>` : ""}</div>`,

    credentials: () => boardHead("award", "Credentials", "Licences, membership, education and trainings. Hover a row to see its details.") +
      `<div class="board-body split">
        <div class="card"><div class="timeline" id="credList">${S.credentials.items.map((c, i) => `
          <div class="tl${i ? "" : " active"}" data-i="${i}" tabindex="0"><span class="kind">${esc(c.kind)}</span><div><h3>${esc(c.title)}</h3><p>${esc(c.issuer)}</p></div><span class="yr">${esc(c.year)}</span></div>`).join("")}</div></div>
        <div class="card badge-card" id="credDetail">${credDetail(S.credentials.items[0])}</div>
      </div>`,

    portfolio: () => boardHead("gallery", "Design Portfolio", `${esc(S.portfolio.edition)}. Click a page, swipe, or use the arrow keys to turn.`) +
      `<div class="board-body fb-wrap" id="fbWrap">
        <div class="fb-stage" id="fbStage"><div class="book" id="book">
          <div class="pg pg-l" id="pgL"></div><div class="pg pg-r" id="pgR"></div>
          <div class="leaf" id="leaf"><div class="face front"></div><div class="face back"></div></div>
        </div></div>
        <div class="fb-bar">
          <button class="icon-btn" id="fbPrev" aria-label="Previous page">${icon("left")}</button>
          <span class="fb-label" id="fbLabel"></span>
          <button class="icon-btn" id="fbNext" aria-label="Next page">${icon("right")}</button>
          <div class="fb-progress"><span id="fbProg"></span></div>
          <button class="icon-btn" id="fbFull" aria-label="Full screen">${icon("expand")}</button>
        </div>
      </div>`,

    about: () => boardHead("user", "About", `${esc(S.profile.role)} · ${esc(S.profile.location)}`) +
      `<div class="board-body about-layout">
        <div class="card about-text">${S.about.label ? `<span class="eyebrow about-label">${esc(S.about.label)}</span>` : ""}<p class="lead">${esc(S.about.intro)}</p>${S.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        <div class="card">${cardHead("ruler", "By the numbers", "")}
          <div class="stats">${S.stats.map((s) => `<div class="stat"><div class="num"><span data-count="${s.value}">0</span><small>${esc(s.suffix)}</small></div><div class="lbl">${esc(s.label)}</div></div>`).join("")}</div>
          ${S.about.codes.length ? `<div class="codes">${S.about.codes.map((c) => `<span class="chip"><span class="dot"></span>${esc(c)}</span>`).join("")}</div>` : ""}
        </div>
        ${S.about.process.length ? `<div class="process">${S.about.process.map((p, i) => `<div class="card"><span class="n">${pad(i + 1)}</span><h3>${esc(p.step)}</h3><p>${esc(p.text)}</p></div>`).join("")}</div>` : ""}
      </div>`,

    contact: () => {
      const C = S.contact;
      const email = S.profile.email;
      return boardHead("mail", "Contact", "Tell me about your project: what you're building, where, and when.") +
        `<div class="board-body contact-split">
          <div class="card contact-info">
            <span class="eyebrow">${esc(C.tag)}</span>
            <h3 class="contact-title">${esc(C.title)}</h3>
            <p class="contact-text">${esc(C.text)}</p>
            <div class="contact-items">
              <div class="contact-item"><small>Practice</small><span>${C.office.map(esc).join("<br>")}</span></div>
              <div class="contact-item"><small>Email</small><a href="mailto:${esc(email)}">${esc(email)}</a></div>
              <div class="contact-item"><small>See the work</small>${C.socials.map((x) => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${icon(x.icon)}${esc(x.label)}</a>`).join("")}</div>
            </div>
          </div>
          <form class="card cta-card inquiry" id="inquiry" action="${esc(C.form.action)}" method="POST" novalidate>
            <span class="eyebrow">Send an inquiry</span>
            <input type="hidden" name="_subject" value="${esc(C.form.subject)}">
            <input type="text" name="_gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
            <div class="f-row">
              <label>Name<input name="name" required placeholder="Juan dela Cruz" autocomplete="name"></label>
              <label>Email<input type="email" name="email" required placeholder="you@example.com" autocomplete="email"></label>
            </div>
            <div class="f-row">
              <label>Phone<input type="tel" name="phone" placeholder="+63 9XX XXX XXXX" autocomplete="tel"></label>
              <label>Project type<select name="project_type"><option value="">Select a service…</option>${S.services.map((v) => `<option>${esc(v.title)}</option>`).join("")}</select></label>
            </div>
            <label class="f-brief">Project brief<textarea name="message" required placeholder="Location, building type, number of storeys, floor area, timeline… If you have plans, mention it and I'll ask for them by email."></textarea></label>
            <div class="f-foot">
              <p class="f-status" id="fStatus" role="status"></p>
              <button class="btn" type="submit" id="fSend">Send inquiry ${icon("send")}</button>
            </div>
          </form>
        </div>`;
    }
  };

  /* ---------- Illustrations ---------- */
  function aboutArt() {
    // Isometric building under construction with a crane
    return `<svg viewBox="0 0 220 170" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="110" cy="152" rx="90" ry="10" fill="var(--chip)"/>
      <g stroke="var(--ink)" stroke-width="1.6">
        <path d="M60 140 110 160 160 140 110 120Z" fill="var(--card-solid)"/>
        <path d="M60 140V70l50-20 50 20v70" fill="var(--card-solid)"/>
        <path d="M110 160V90M60 70l50 20 50-20"/>
        <path d="M60 105l50 20 50-20M60 87l50 20 50-20M60 122l50 20 50-20" stroke-width="1"/>
      </g>
      <g fill="var(--blue)" opacity=".35"><path d="M70 92l12 5v10l-12-5Z M90 100l12 5v10l-12-5Z M118 105l12-5v10l-12 5Z M138 97l12-5v10l-12 5Z"/></g>
      <g stroke="var(--accent)" stroke-width="1.8">
        <path d="M175 150V22M168 150h14M175 22h-110M175 22l-20 14M175 36h6M162 22l13-12 13 12"/>
        <path d="M95 22v26" stroke-dasharray="3 3"/><rect x="88" y="48" width="14" height="8" fill="var(--accent)"/>
        <path d="M175 30l-8 8M175 46l-8 8M175 62l-8 8M175 78l-8 8M175 94l-8 8M175 110l-8 8M175 126l-8 8" stroke-width="1"/>
      </g>
      <circle cx="40" cy="40" r="10" fill="var(--accent-soft)"/>
    </svg>`;
  }
  // Right-hand panel on the Projects page
  function projDetail(p) {
    return `<div class="thumb">${projectVisual(p)}</div>
      <div class="body">
        <div class="meta"><span>${esc(p.type)}</span><span>${esc(p.location)}</span><span class="status">${esc(p.year)}</span></div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <div class="tags">${p.tags.map((t) => `<span class="chip sm">${esc(t)}</span>`).join("")}</div>
      </div>`;
  }
  // Hovering, focusing or tapping a row in a list swaps the detail panel
  function bindHoverList(listSel, panelSel, render) {
    const list = $(listSel), panel = $(panelSel);
    if (!list) return;
    const show = (row) => {
      if (!row || row.classList.contains("active")) return;
      list.querySelectorAll(".tl").forEach((r) => r.classList.toggle("active", r === row));
      panel.innerHTML = render(+row.dataset.i);
      panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
    };
    ["mouseover", "focusin", "click"].forEach((ev) => list.addEventListener(ev, (e) => show(e.target.closest(".tl"))));
  }

  // Right-hand panel on the Credentials page for one item
  function credDetail(c) {
    const rating = typeof c.rating === "number"
      ? `<div class="rating">
          <div class="rating-head"><span>Board exam rating</span><b>${c.rating.toFixed(1)}%</b></div>
          <div class="rating-bar"><i style="width:${Math.min(100, c.rating)}%"></i><em style="left:70%" title="Passing rating 70%"></em></div>
          <div class="rating-foot"><span>0</span><span>70% passing</span><span>100</span></div>
        </div>` : "";
    const verify = c.verify && S.credentials.verifyUrl
      ? `<a class="btn verify" href="${esc(S.credentials.verifyUrl)}" target="_blank" rel="noopener">${icon("check")}Verify my licence on PRC</a>` : "";
    const link = c.link
      ? `<a class="btn verify" href="${esc(c.link.url)}" target="_blank" rel="noopener">${icon("globe")}${esc(c.link.label)}</a>` : "";
    if (c.gallery) return certGallery();
    return `${badgeArt(c.icon, c.logo)}
      <span class="chip badge-chip">${icon("check")}${esc(c.badge || c.title)}</span>
      <div class="cred-info"><span class="eyebrow">${esc(c.kind)} · ${esc(c.year)}</span><p>${esc(c.issuer)}</p></div>
      ${rating}${verify}${link}`;
  }

  // Certificate slideshow: slides one by one, title below; pauses while the pointer is on it
  const CERT_DIR = "assets/img/certificates/";
  let galleryTimer = null;
  function certGallery() {
    const list = S.credentials.certificates || [];
    return `<div class="cert-gallery" id="certGallery">
        <div class="cert-stage">
          <div class="cert-track">${list.map((c) => `<figure class="cert-slide"><img data-src="${CERT_DIR}${esc(c.file)}" alt="${esc(c.title)} certificate"></figure>`).join("")}</div>
          <button class="cert-nav prev" aria-label="Previous certificate">${icon("arrow")}</button>
          <button class="cert-nav next" aria-label="Next certificate">${icon("arrow")}</button>
        </div>
        <div class="cert-cap"><b></b><span class="meta"></span><span class="count"></span></div>
        <div class="cert-progress"><i></i></div>
      </div>`;
  }
  function startGallery() {
    clearInterval(galleryTimer);
    if (fbCleanup) { fbCleanup(); fbCleanup = null; }
    const g = $("#certGallery");
    if (!g) return;
    const list = S.credentials.certificates || [], imgs = g.querySelectorAll("img"), track = g.querySelector(".cert-track");
    let i = 0, paused = false;
    const go = (n) => {
      i = (n + list.length) % list.length;
      [i, i + 1, i + 2].forEach((k) => { const im = imgs[k % list.length]; if (im && !im.src) im.src = im.dataset.src; });
      track.style.transform = `translateX(${-100 * i}%)`;
      g.querySelector(".cert-cap b").textContent = list[i].title;
      g.querySelector(".cert-cap .meta").textContent = `${list[i].org} · ${list[i].date}`;
      g.querySelector(".cert-cap .count").textContent = `${i + 1} / ${list.length}`;
      g.querySelector(".cert-progress i").style.width = `${((i + 1) / list.length) * 100}%`;
    };
    go(0);
    galleryTimer = setInterval(() => { if (!paused) go(i + 1); }, 2800);
    g.addEventListener("mouseenter", () => (paused = true));
    g.addEventListener("mouseleave", () => (paused = false));
    g.querySelector(".prev").addEventListener("click", () => go(i - 1));
    g.querySelector(".next").addEventListener("click", () => go(i + 1));
    g.querySelector(".cert-track").addEventListener("click", () => window.open(imgs[i].src, "_blank", "noopener"));
  }
  function bindCredentials() {
    const list = $("#credList"), panel = $("#credDetail");
    if (!list) return;
    const show = (row) => {
      if (!row || row.classList.contains("active")) return;
      list.querySelectorAll(".tl").forEach((r) => r.classList.toggle("active", r === row));
      const item = S.credentials.items[+row.dataset.i];
      clearInterval(galleryTimer);
      panel.innerHTML = credDetail(item);
      panel.classList.toggle("has-gallery", !!item.gallery);
      panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
      if (item.gallery) startGallery();
    };
    ["mouseover", "focusin", "click"].forEach((ev) => list.addEventListener(ev, (e) => show(e.target.closest(".tl"))));
  }

  const BADGE_GLYPHS = {
    building: '<path d="M0 34h40M4 34V14L20 4l16 10v20M4 14h32M14 34V22h12v12"/>',
    // pipe with a gate valve, spout and a drop
    plumbing: '<path d="M0 10v10M0 15h22a7 7 0 0 1 7 7v3"/><path d="M12 15V7M7 7h10"/><path d="M29 29c-2.4 3.2-3.6 5-3.6 6.6a3.6 3.6 0 0 0 7.2 0c0-1.6-1.2-3.4-3.6-6.6Z"/>',
    // graduation cap
    membership: '<path d="M8 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0M22 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0"/><path d="M2 33c0-6 5-10 11-10s11 4 11 10M20 25c2-1.4 5-2 9-2 6 0 10 4 10 10"/>',
    education: '<path d="M0 14 20 6l20 8-20 8Z"/><path d="M8 18v9c0 3 5 6 12 6s12-3 12-6v-9"/><path d="M38 15v11"/>'
  };
  // logo (optional): an organisation seal shown inside the ring instead of the line glyph
  function badgeArt(glyph = "building", logo = "") {
    const ticks = Array.from({ length: 36 }, (_, i) => {
      const a = (i * 10 * Math.PI) / 180, r1 = 58, r2 = i % 3 ? 61 : 64;
      return `M${(66 + r1 * Math.cos(a)).toFixed(1)} ${(66 + r1 * Math.sin(a)).toFixed(1)}L${(66 + r2 * Math.cos(a)).toFixed(1)} ${(66 + r2 * Math.sin(a)).toFixed(1)}`;
    }).join("");
    return `<div class="badge"><svg viewBox="0 0 132 132">
      <g class="ring"><path d="${ticks}" stroke="var(--muted)" stroke-width="1.2"/></g>
      ${logo ? '<path d="M50 92l-6 18 10-4 6 8 6-18M82 92l6 18-10-4-6 8-6-18" fill="var(--accent)" opacity=".85"/>' : ""}
      <circle cx="66" cy="66" r="50" fill="${logo ? "#fff" : "var(--card-solid)"}" stroke="var(--line)" stroke-width="6"/>
      ${logo
        ? `<image href="${esc(logo)}" x="22" y="22" width="88" height="88" preserveAspectRatio="xMidYMid meet"/>`
        : `<circle cx="66" cy="66" r="40" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="2 4"/>
      <g transform="translate(46 44)" stroke="var(--ink)" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round">
        ${BADGE_GLYPHS[glyph] || BADGE_GLYPHS.building}
      </g>
      <path d="M50 92l-6 18 10-4 6 8 6-18M82 92l6 18-10-4-6 8-6-18" fill="var(--accent)" opacity=".85"/>`}
    </svg></div>`;
  }

  /* ---------- Home interactions ---------- */
  let slideTimer = null;
  function startSlideshow() {
    clearInterval(slideTimer);
    const box = $("#slideshow");
    if (!box) return;
    const slides = box.querySelectorAll(".slide"), dots = box.querySelectorAll(".dots i");
    let i = 0;
    slideTimer = setInterval(() => {
      slides[i].classList.remove("on"); dots[i].classList.remove("on");
      i = (i + 1) % slides.length;
      slides[i].classList.add("on"); dots[i].classList.add("on");
    }, 3200);
  }
  function countUp() {
    document.querySelectorAll("[data-count]").forEach((el) => {
      const end = +el.dataset.count, t0 = performance.now(), dur = 1400;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  /* ---------- Design Portfolio: flip book ---------- */
  const pfPage = (n) => `${S.portfolio.folder}page-${String(n).padStart(2, "0")}.webp`;
  let fbCleanup = null;

  function bindFlipbook() {
    const N = S.portfolio.pages;
    const wrap = $("#fbWrap"), stage = $("#fbStage"), book = $("#book");
    const pgL = $("#pgL"), pgR = $("#pgR"), leaf = $("#leaf");
    const front = leaf.querySelector(".front"), back = leaf.querySelector(".back");
    const label = $("#fbLabel"), prog = $("#fbProg"), prevB = $("#fbPrev"), nextB = $("#fbNext");
    let single = false, spread = 0, busy = false;

    // Spreads: [null, 1], [2, 3] … [N, null] on wide screens; one page each on narrow ones
    const spreads = () => {
      if (single) return Array.from({ length: N }, (_, i) => [null, i + 1]);
      const s = [[null, 1]];
      for (let n = 2; n <= N; n += 2) s.push([n, n + 1 <= N ? n + 1 : null]);
      return s;
    };
    let list = spreads();
    const img = (n) => (n ? `<img src="${pfPage(n)}" alt="Portfolio page ${n}" draggable="false">` : "");
    const fill = (el, n) => { el.innerHTML = img(n); el.classList.toggle("empty", !n); };
    const preload = (i) => [i - 1, i + 1].forEach((k) => list[k] && list[k].forEach((n) => n && (new Image().src = pfPage(n))));

    function show(i) {
      const [l, r] = list[i];
      fill(pgL, l); fill(pgR, r);
      // Center the cover and back cover when only one side has a page
      book.style.transform = single || (l && r) ? "" : `translateX(${l ? "25%" : "-25%"})`;
      label.textContent = single ? `Page ${r} of ${N}` : !l ? "Cover" : !r ? "Back cover" : `Pages ${l}–${r} of ${N}`;
      prog.style.width = `${((i + 1) / list.length) * 100}%`;
      prevB.disabled = i === 0; nextB.disabled = i === list.length - 1;
      preload(i);
    }

    function size() {
      // On phones the page scrolls, so the stage takes its height from the book instead of the board
      const flow = matchMedia("(max-width: 900px)").matches;
      const w = stage.clientWidth, h = flow ? Infinity : stage.clientHeight, a = 1600 / 1131;
      const nowSingle = w < 640;
      if (nowSingle !== single) {
        const firstPage = list[spread].find(Boolean);
        single = nowSingle; list = spreads();
        spread = single ? firstPage - 1 : Math.floor(firstPage / 2);
        book.classList.toggle("single", single);
      }
      const pw = Math.floor(Math.min(single ? w : w / 2, h * a));
      book.style.setProperty("--pw", pw + "px");
      book.style.setProperty("--ph", Math.floor(pw / a) + "px");
      stage.style.height = flow ? Math.floor(pw / a) + 24 + "px" : "";
      show(spread);
    }

    function turn(dir) {
      const to = spread + dir;
      if (busy || to < 0 || to >= list.length) return;
      busy = true;
      const [l0, r0] = list[spread], [l1, r1] = list[to];
      if (single) {
        // One page: the current page lifts away to the left, the next one waits underneath
        fill(front, dir > 0 ? r0 : r1); back.innerHTML = "";
        fill(pgR, dir > 0 ? r1 : r0);
      } else if (dir > 0) {
        fill(front, r0); fill(back, l1); fill(pgR, r1);
      } else {
        fill(front, r1); fill(back, l0); fill(pgL, l1);
      }
      leaf.className = `leaf on ${dir > 0 ? "fwd" : "rev"}`;
      if (!single) book.style.transform = l1 && r1 ? "" : `translateX(${l1 ? "25%" : "-25%"})`;
      void leaf.offsetWidth;
      leaf.classList.add("go");
      setTimeout(() => { leaf.className = "leaf"; spread = to; show(to); busy = false; }, 720);
    }

    prevB.addEventListener("click", () => turn(-1));
    nextB.addEventListener("click", () => turn(1));
    pgR.addEventListener("click", () => turn(1));
    pgL.addEventListener("click", () => turn(-1));
    $("#fbFull").addEventListener("click", () => (document.fullscreenElement ? document.exitFullscreen() : wrap.requestFullscreen?.()));
    const onKey = (e) => {
      if (e.target.closest?.("input, textarea, select")) return;
      if (e.key === "ArrowRight") turn(1); else if (e.key === "ArrowLeft") turn(-1);
    };
    let x0 = null;
    stage.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) turn(dx < 0 ? 1 : -1);
    });
    document.addEventListener("keydown", onKey);
    const ro = new ResizeObserver(size);
    ro.observe(stage);
    fbCleanup = () => { document.removeEventListener("keydown", onKey); ro.disconnect(); };
  }

  /* ---------- Contact form: posts to Formspree without leaving the page ---------- */
  function bindInquiry() {
    const form = $("#inquiry"), status = $("#fStatus"), send = $("#fSend");
    const say = (msg, kind) => { status.textContent = msg; status.className = "f-status" + (kind ? " " + kind : ""); };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const bad = [...form.querySelectorAll("[required]")].find((el) => !el.value.trim() || !el.checkValidity());
      if (bad) { say(bad.type === "email" && bad.value.trim() ? "Please enter a valid email address." : "Please fill in your name, email and project brief.", "err"); bad.focus(); return; }
      send.disabled = true;
      say("Sending…");
      try {
        const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (res.ok) { form.reset(); say("Inquiry sent. I'll reply within two business days.", "ok"); return; }
        const j = await res.json().catch(() => ({}));
        const why = (j.errors || []).map((x) => x.message.replace(/\.?$/, ".")).join(" ") || `Error ${res.status}.`;
        say(`Couldn't send: ${why} Please email ${S.profile.email} instead.`, "err");
      } catch (err) {
        say(`Couldn't reach the server. Please email ${S.profile.email} instead.`, "err");
      } finally { send.disabled = false; }
    });
  }

  /* ---------- Per-page title and description (search engines that run JavaScript read these) ---------- */
  const metaDesc = document.querySelector('meta[name="description"]');
  const home = { title: document.title, description: metaDesc ? metaDesc.content : "" };
  function setPageMeta(key) {
    const m = (S.pageMeta || {})[key];
    document.title = m ? `${m.title} · ${S.profile.name}` : home.title;
    if (metaDesc) metaDesc.content = m ? m.description : home.description;
  }

  /* ---------- Router ---------- */
  function route() {
    const r = location.hash.replace(/^#\/?/, "");
    const key = r in pages ? r : "";
    clearInterval(galleryTimer);
    const view = $("#view");
    view.classList.remove("enter");
    view.innerHTML = pages[key]();
    void view.offsetWidth;
    view.classList.add("enter");
    document.querySelectorAll(".nav a").forEach((a) => {
      const on = a.dataset.route === key;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    setPageMeta(key);
    setMenu(false);
    view.scrollTop = 0;
    if (key === "") startSlideshow(); else clearInterval(slideTimer);
    if (key === "about") countUp();
    if (key === "credentials") bindCredentials();
    if (key === "contact") bindInquiry();
    if (key === "portfolio") bindFlipbook();
    if (key === "projects") bindHoverList("#projList", "#projDetail", (i) => projDetail(S.projects[i]));
  }

  /* ---------- Theme ---------- */
  function currentTheme() {
    // White by default; dark only when the visitor picks it
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }
  function syncThemeUI() {
    const dark = currentTheme() === "dark";
    document.querySelectorAll(".theme-toggle").forEach((b) => (b.innerHTML = icon(dark ? "sun" : "moon")));
    document.querySelector('meta[name="theme-color"]').setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue("--bg").trim());
    document.dispatchEvent(new Event("themechange"));
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest(".theme-toggle")) {
      const next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (err) {}
      syncThemeUI();
    }
    const bg = e.target.closest("[data-bg]");
    if (bg && window.Background) {
      window.Background.setMode(bg.dataset.bg);
      syncBgUI();
    }
  });

  function syncBgUI() {
    const m = window.Background ? window.Background.mode : "mesh";
    document.querySelectorAll("[data-bg]").forEach((b) => b.classList.toggle("on", b.dataset.bg === m));
  }

  /* ---------- Mobile menu ---------- */
  const menuBtn = $("#menuBtn");
  function setMenu(open) {
    const was = document.body.classList.contains("menu-open");
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) (document.querySelector(".nav a.active") || document.querySelector(".nav a")).focus();
    else if (was && document.activeElement && $("#sidebar").contains(document.activeElement)) menuBtn.focus();
  }
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  $("#scrim").addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("menu-open")) setMenu(false); });

  /* ---------- Skip link: jump to the page content without changing the #/route ---------- */
  $(".skip-link").addEventListener("click", (e) => { e.preventDefault(); $("#main").focus(); });

  // Shrink the name's font until it fits on one line in the sidebar
  function fitName() {
    const el = $("#profileName"), box = el.parentElement;
    let size = 17;
    el.style.fontSize = size + "px";
    while (el.scrollWidth > box.clientWidth && size > 11) el.style.fontSize = (size -= 0.5) + "px";
  }

  renderSidebar();
  fitName();
  if (document.fonts) document.fonts.ready.then(fitName);
  renderHeader();
  syncThemeUI();
  syncBgUI();
  window.addEventListener("hashchange", route);
  route();
})();
