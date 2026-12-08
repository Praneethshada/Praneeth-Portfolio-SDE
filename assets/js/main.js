/* =============================================================================
   Builds the page from content.js and wires up the interactions.
   To change what the site says, edit assets/js/content.js, not this file.
   ============================================================================= */
(() => {
  "use strict";

  const data = window.PORTFOLIO;
  if (!data) {
    console.error("Portfolio content is missing: check assets/js/content.js for a syntax error.");
    return;
  }

  /* ---------------------------------------------------------------------------
     HTML helpers
     ------------------------------------------------------------------------- */

  const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ESCAPES[ch]);
  // Escapes text, then turns **bold** into <strong>bold</strong>.
  const fmt = (text) => esc(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const each = (items, render) => (items || []).map(render).join("");
  const has = (items) => Array.isArray(items) && items.length > 0;

  const isExternal = (url) => /^https?:\/\//i.test(url);
  const newTab = (url) => (isExternal(url) ? ' target="_blank" rel="noopener noreferrer"' : "");
  const icon = (cls) => `<i class="${esc(cls)}" aria-hidden="true"></i>`;

  const LINK_ICONS = [
    [/github\.com/i, "fa-brands fa-github"],
    [/linkedin\.com/i, "fa-brands fa-linkedin"],
    [/youtube\.com|youtu\.be/i, "fa-brands fa-youtube"],
    [/figma\.(com|site)/i, "fa-brands fa-figma"],
    [/notion\.(so|site)/i, "fa-solid fa-book-open"],
    [/^mailto:/i, "fa-solid fa-envelope"],
  ];
  const iconFor = (link) =>
    link.icon ||
    (LINK_ICONS.find(([pattern]) => pattern.test(link.url)) || [null, "fa-solid fa-arrow-up-right-from-square"])[1];

  // Cards cycle through four accent colours (--tone-1 … --tone-4 in styles.css).
  const tone = (i) => `--tone: var(--tone-${(i % 4) + 1})`;
  // Cards in the same row fade in one after another.
  const stagger = (i) => `--delay: ${(i % 3) * 90}ms`;

  const chips = (items) =>
    has(items) ? `<ul class="chips">${each(items, (t) => `<li class="chip">${esc(t)}</li>`)}</ul>` : "";

  const bullets = (items) =>
    has(items) ? `<ul class="bullets">${each(items, (t) => `<li>${fmt(t)}</li>`)}</ul>` : "";

  const linkPills = (links) =>
    has(links)
      ? `<div class="link-row">${each(
          links,
          (l) => `<a class="link-pill" href="${esc(l.url)}"${newTab(l.url)}>${icon(iconFor(l))}<span>${esc(l.label)}</span></a>`
        )}</div>`
      : "";

  const metrics = (items) =>
    has(items)
      ? `<dl class="metrics">${each(
          items,
          (m) => `<div class="metric"><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`
        )}</dl>`
      : "";

  const socialIcons = (withEmail) => {
    const { links = [], email } = data.profile;
    const all = withEmail && email ? [...links, { label: "Email", url: `mailto:${email}` }] : links;
    return `<div class="socials">${each(
      all,
      (l) => `<a href="${esc(l.url)}"${newTab(l.url)} aria-label="${esc(l.label)}" title="${esc(l.label)}">${icon(iconFor(l))}</a>`
    )}</div>`;
  };

  const titleWithSubtitle = (item) =>
    `<h3>${esc(item.title)}${item.subtitle ? `<span class="case-sub">${esc(item.subtitle)}</span>` : ""}</h3>`;

  /* ---------------------------------------------------------------------------
     Page pieces
     ------------------------------------------------------------------------- */

  const renderHero = (h) => `
    <section id="about" class="hero" aria-label="Introduction">
      <div class="container hero-grid">
        <div class="hero-text">
          ${h.eyebrow ? `<p class="eyebrow">${esc(h.eyebrow)}</p>` : ""}
          <h1>${esc(h.greeting)} <span class="gradient-text">${esc(h.name)}</span>.</h1>
          <p class="hero-bio">${fmt(h.bio)}</p>
          <div class="hero-actions">
            ${each(
              h.buttons,
              (b) => `<a class="btn ${b.primary ? "btn-primary" : "btn-ghost"}" href="${esc(b.href)}"${newTab(b.href)}>${esc(b.label)}</a>`
            )}
            ${socialIcons(true)}
          </div>
          ${has(h.stats)
            ? `<dl class="hero-stats">${each(h.stats, (s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`)}</dl>`
            : ""}
        </div>
        ${h.photo
          ? `<div class="hero-photo"><img src="${esc(h.photo)}" alt="${esc(h.photoAlt || data.profile.name)}" width="400" height="400" fetchpriority="high"></div>`
          : ""}
      </div>
    </section>`;

  const sectionHead = (id, s) => `
    <header class="section-head reveal">
      <p class="kicker">${esc(s.nav)}</p>
      <h2 id="${id}-title">${esc(s.title || s.nav)}</h2>
      ${s.intro ? `<p class="lead">${fmt(s.intro)}</p>` : ""}
    </header>`;

  const caseStudy = (p, i) => {
    const hasDetails = p.problem || has(p.approach) || p.outcome;
    return `
      <article class="card case reveal" style="${tone(i)}">
        <div class="case-main">
          ${p.context ? `<p class="case-context">${esc(p.context)}</p>` : ""}
          ${titleWithSubtitle(p)}
          <p class="summary">${fmt(p.summary)}</p>
          ${p.role ? `<p class="case-role"><strong>Role:</strong> ${esc(p.role)}</p>` : ""}
          ${chips(p.tags)}
          ${linkPills(p.links)}
        </div>
        ${has(p.metrics) ? `<div class="case-side">${metrics(p.metrics)}</div>` : ""}
        ${hasDetails
          ? `<details class="case-details">
              <summary>
                <span class="when-closed">Read the case study</span><span class="when-open">Hide the case study</span>
                ${icon("fa-solid fa-chevron-down")}
              </summary>
              <div class="case-body">
                ${p.problem ? `<div class="case-problem"><h4>Problem</h4><p>${fmt(p.problem)}</p></div>` : ""}
                ${has(p.approach) ? `<div class="case-approach"><h4>Approach</h4>${bullets(p.approach)}</div>` : ""}
                ${p.outcome ? `<div class="case-outcome"><h4>Outcome</h4><p>${fmt(p.outcome)}</p></div>` : ""}
              </div>
            </details>`
          : ""}
      </article>`;
  };

  const miniCase = (p, i) => `
    <article class="card lift mini-case reveal" style="${tone(i + 1)}; ${stagger(i)}">
      ${p.context ? `<p class="case-context">${esc(p.context)}</p>` : ""}
      ${titleWithSubtitle(p)}
      <p class="summary">${fmt(p.summary)}</p>
      <div class="card-foot">${chips(p.tags)}${linkPills(p.links)}</div>
    </article>`;

  // One renderer per section name used in `sectionOrder`.
  const SECTIONS = {
    experience: (s) => `
      <ol class="timeline">
        ${each(
          s.items,
          (job) => `
          <li class="timeline-item reveal">
            <article class="card exp-card">
              <header class="exp-head">
                <div>
                  <h3>${esc(job.role)}</h3>
                  <p class="org">${esc(job.org)}${job.location ? ` <span class="muted">· ${esc(job.location)}</span>` : ""}</p>
                </div>
                <span class="badge">${icon("fa-regular fa-calendar")} ${esc(job.period)}</span>
              </header>
              ${job.project ? `<p class="label">${esc(job.project)}</p>` : ""}
              ${bullets(job.points)}
              ${chips(job.tech)}
            </article>
          </li>`
        )}
      </ol>`,

    projects: (s) => {
      const categories = [...new Set(s.items.map((p) => p.category).filter(Boolean))];
      const count = (c) => s.items.filter((p) => p.category === c).length;
      const filters =
        categories.length > 1
          ? `<div class="filters reveal" role="group" aria-label="Filter projects by area" data-filters>
              <button type="button" class="filter" data-filter="all" aria-pressed="true">All <span class="count">${s.items.length}</span></button>
              ${each(
                categories,
                (c) => `<button type="button" class="filter" data-filter="${esc(c)}" aria-pressed="false">${esc(c)} <span class="count">${count(c)}</span></button>`
              )}
            </div>`
          : "";
      return `${filters}
        <div class="grid projects-grid">
          ${each(
            s.items,
            (p, i) => `
            <article class="card lift project-card reveal" data-category="${esc(p.category)}" style="${tone(Math.max(0, categories.indexOf(p.category)))}; ${stagger(i)}">
              ${p.category ? `<p class="project-cat">${esc(p.category)}</p>` : ""}
              <h3>${esc(p.title)}</h3>
              <p class="summary">${fmt(p.summary)}</p>
              ${bullets(p.highlights)}
              <div class="card-foot">${chips(p.tech)}${linkPills(p.links)}</div>
            </article>`
          )}
        </div>`;
    },

    product: (s) => {
      const featured = s.items.filter((p) => p.featured);
      const others = s.items.filter((p) => !p.featured);
      return `
        <div class="cases">${each(featured, caseStudy)}</div>
        ${others.length
          ? `<h3 class="subhead reveal">${esc(s.moreTitle || "More work")}</h3>
             <div class="grid mini-grid">${each(others, miniCase)}</div>`
          : ""}
        ${s.cta
          ? `<div class="section-cta reveal"><a class="btn btn-ghost" href="${esc(s.cta.url)}"${newTab(s.cta.url)}>${icon(iconFor(s.cta))} ${esc(s.cta.label)}</a></div>`
          : ""}`;
    },

    skills: (s) => `
      <div class="grid skills-grid">
        ${each(
          s.groups,
          (g, i) => `
          <article class="card lift skill-card reveal" style="${tone(i)}; ${stagger(i)}">
            <h3><span class="tile-icon">${icon(g.icon || "fa-solid fa-code")}</span>${esc(g.name)}</h3>
            ${chips(g.items)}
          </article>`
        )}
      </div>`,

    education: (s) => `
      <div class="grid two-grid">
        ${each(
          s.items,
          (e, i) => `
          <article class="card edu-card reveal" style="${tone(i)}; ${stagger(i)}">
            <div class="edu-top">
              <span class="badge">${icon("fa-regular fa-calendar")} ${esc(e.period)}</span>
              ${e.grade ? `<span class="grade">${esc(e.grade)}</span>` : ""}
            </div>
            <h3>${esc(e.degree)}</h3>
            <p class="org">${esc(e.school)}</p>
            ${has(e.coursework) ? `<p class="label">Key coursework</p>${chips(e.coursework)}` : ""}
          </article>`
        )}
      </div>`,

    achievements: (s) => `
      <div class="grid two-grid">
        ${each(
          s.items,
          (a, i) => `
          <article class="card lift ach-card reveal" style="${stagger(i)}">
            <span class="tile-icon tile-gold">${icon(a.icon || "fa-solid fa-trophy")}</span>
            <div>
              <h3>${esc(a.title)}</h3>
              ${a.org ? `<p class="ach-org">${esc(a.org)}</p>` : ""}
              ${a.text ? `<p class="ach-text">${fmt(a.text)}</p>` : ""}
            </div>
          </article>`
        )}
      </div>`,
  };

  const renderContact = (c) => {
    const email = data.profile.email;
    return `
      <div class="container reveal">
        <p class="kicker">${esc(c.nav || "Contact")}</p>
        <h2 id="contact-title">${esc(c.title || "Contact")}</h2>
        ${c.text ? `<p class="footer-text">${fmt(c.text)}</p>` : ""}
        ${email
          ? `<div class="contact-actions">
              <a class="btn btn-primary" href="mailto:${esc(email)}">${icon("fa-solid fa-envelope")} ${esc(email)}</a>
              <button type="button" class="btn btn-ghost" data-copy="${esc(email)}">${icon("fa-regular fa-copy")} Copy email</button>
            </div>`
          : ""}
        ${socialIcons(false)}
        <p class="copyright">© ${new Date().getFullYear()} ${esc(data.profile.name)}</p>
      </div>`;
  };

  const render = () => {
    const order = (data.sectionOrder || []).filter((id) => {
      const ok = Boolean(SECTIONS[id] && data[id]);
      if (!ok) console.warn(`sectionOrder: there is no section called "${id}". Check the spelling in content.js.`);
      return ok;
    });

    document.getElementById("main").innerHTML =
      renderHero(data.hero) +
      each(
        order,
        (id, i) => `
        <section id="${id}" class="section${i % 2 === 0 ? " section-alt" : ""}" aria-labelledby="${id}-title">
          <div class="container">${sectionHead(id, data[id])}${SECTIONS[id](data[id])}</div>
        </section>`
      );

    const contact = data.contact || {};
    document.getElementById("contact").innerHTML = renderContact(contact);

    const navItems = [...order.map((id) => ({ id, label: data[id].nav })), { id: "contact", label: contact.nav || "Contact" }];
    document.getElementById("nav-links").innerHTML = each(navItems, (n) => `<li><a href="#${n.id}">${esc(n.label)}</a></li>`);
    document.querySelector(".brand-name").textContent = data.profile.name;
  };

  /* ---------------------------------------------------------------------------
     Interactions
     ------------------------------------------------------------------------- */

  const setupTheme = () => {
    const root = document.documentElement;
    const button = document.getElementById("theme-toggle");
    const sync = () => button.setAttribute("aria-pressed", String(root.classList.contains("dark")));
    button.addEventListener("click", () => {
      const dark = root.classList.toggle("dark");
      try {
        localStorage.setItem("theme", dark ? "dark" : "light");
      } catch (_) {
        /* storage unavailable (private mode): the choice just won't persist */
      }
      sync();
    });
    sync();
  };

  const setupHeader = () => {
    const header = document.getElementById("site-header");
    const button = document.getElementById("menu-toggle");
    const setOpen = (open) => {
      header.classList.toggle("nav-open", open);
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      button.querySelector("i").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    };
    button.addEventListener("click", () => setOpen(!header.classList.contains("nav-open")));
    header.querySelectorAll(".nav-links a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));

    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  };

  const setupFilters = () => {
    const group = document.querySelector("[data-filters]");
    if (!group) return;
    const cards = document.querySelectorAll(".project-card");
    group.addEventListener("click", (e) => {
      const button = e.target.closest("button[data-filter]");
      if (!button) return;
      const value = button.dataset.filter;
      group.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      cards.forEach((card) => {
        card.hidden = value !== "all" && card.dataset.category !== value;
      });
    });
  };

  let toastTimer;
  const showToast = (message) => {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  };

  const setupCopy = () => {
    document.addEventListener("click", async (e) => {
      const button = e.target.closest("[data-copy]");
      if (!button) return;
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        showToast("Email copied to clipboard");
      } catch (_) {
        window.location.href = `mailto:${button.dataset.copy}`;
      }
    });
  };

  const setupReveal = () => {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -60px 0px" }
    );
    items.forEach((el) => observer.observe(el));
  };

  // Highlights the nav link of the section currently in the middle of the screen.
  const setupActiveNav = () => {
    if (!("IntersectionObserver" in window)) return;
    const links = [...document.querySelectorAll(".nav-links a")];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((a) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) observer.observe(target);
    });
  };

  render();
  setupTheme();
  setupHeader();
  setupFilters();
  setupCopy();
  setupReveal();
  setupActiveNav();

  // Sections are built by script, so jump to a #link in the URL once they exist.
  if (location.hash) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }
})();
