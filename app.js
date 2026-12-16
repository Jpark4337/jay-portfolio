/* Renders the page from window.SITE (content.js). You shouldn't need to edit this. */
(function () {
  const S = window.SITE;
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tags = (list = []) =>
    list.length ? `<ul class="tags">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "";
  const ext = (href = "") => /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "";

  // Sections in page order. A section shows only if it has content.
  const sections = [
    { id: "about", label: "About", show: S.about && S.about.length },
    { id: "experience", label: "Experience", show: S.experience && S.experience.length },
    { id: "research", label: "Research", show: S.research && S.research.length },
    { id: "projects", label: "Projects", show: S.projects && S.projects.length },
    { id: "education", label: "Education", show: S.education && S.education.length },
    { id: "contact", label: "Contact", show: !!S.email },
  ].filter((s) => s.show);

  /* ── Sidebar ─────────────────────────────────────────── */
  const sunIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>`;
  const moonIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>`;

  $("#side").innerHTML = `
    <div class="side-top">
      <a href="#top" class="name">${esc(S.name)}</a>
      <p class="role">${esc(S.role)}</p>
      <p class="blurb">${esc(S.blurb)}</p>
    </div>
    <nav class="nav" aria-label="Sections">
      <ol>
        ${sections.map((s, i) => `
          <li><a href="#${s.id}" data-id="${s.id}">
            <span class="num">${String(i + 1).padStart(2, "0")}</span>
            <span class="line"></span>
            <span class="label">${s.label}</span>
          </a></li>`).join("")}
      </ol>
    </nav>
    ${S.now && S.now.length ? `
    <div class="now">
      <p class="now-label"><span class="dot" aria-hidden="true"></span>Now</p>
      <ul>${S.now.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
    </div>` : ""}
    <div class="side-bottom">
      <div class="buttons">
        ${(S.buttons || []).filter((b) => b.href).map((b) => `<a class="pill" href="${esc(b.href)}"${ext(b.href)}>${esc(b.label)} <span aria-hidden="true">↗</span></a>`).join("")}
      </div>
      <div class="social">
        ${(S.links || []).map((l) => `<a href="${esc(l.href)}"${ext(l.href)}>${esc(l.label)}</a>`).join("")}
        <button class="theme" id="theme" type="button" aria-label="Toggle dark mode">
          <span class="i-sun">${sunIcon}</span><span class="i-moon">${moonIcon}</span>
        </button>
      </div>
    </div>`;

  /* ── Main ────────────────────────────────────────────── */
  const sec = (id, label, body) =>
    `<section id="${id}" class="section"><h2 class="eyebrow">${label}</h2>${body}</section>`;

  const otc = S.offTheClock;
  const gallery = otc && !otc.hidden && otc.photos && otc.photos.length
    ? `<div class="otc">
        <h3 class="sub">Off the clock</h3>
        ${otc.intro ? `<p>${otc.intro}</p>` : ""}
        <div class="gallery">
          ${otc.photos.map((p, i) => `
            <figure class="ph ${p.size ? "ph-" + p.size : ""} ${p.src ? "" : "ph-empty"}" ${p.src ? `data-i="${i}" tabindex="0" role="button" aria-label="Open photo: ${esc(p.caption)}"` : ""}>
              ${p.src
                ? `<img src="images/gallery/${esc(p.src)}" alt="${esc(p.caption)}" loading="lazy" />`
                : `<div class="ph-fill" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="2.5"/><circle cx="12" cy="12.5" r="3.3"/><path d="M8.5 6l1.4-2h4.2l1.4 2"/></svg></div>`}
              <figcaption>${esc(p.caption)}</figcaption>
            </figure>`).join("")}
        </div>
        ${otc.note ? `<p class="note">${otc.note}</p>` : ""}
      </div>`
    : "";

  const toolkit = S.toolkit && S.toolkit.length
    ? `<div class="toolkit">
        <h3 class="sub">Toolkit</h3>
        <dl>${S.toolkit.map((g) => `<div><dt>${esc(g.group)}</dt><dd>${tags(g.items)}</dd></div>`).join("")}</dl>
      </div>`
    : "";

  // Small company logo (LinkedIn-style). Falls back to initials if no image.
  const logo = (x) => {
    const initials = (x.org || "").split(/\s+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join("");
    return x.logo
      ? `<span class="logo${x.logoFill ? " logo-fill" : ""}"><img src="images/logos/${esc(x.logo)}" alt="" loading="lazy" /></span>`
      : `<span class="logo logo-text" aria-hidden="true">${esc(initials)}</span>`;
  };

  const timeline = (items, kind) => `
    <ol class="timeline">
      ${items.map((x) => `
        <li class="row"${x.field ? ` data-field="${esc(x.field)}"` : ""}>
          <div class="when">${esc(x.when).replace(" – ", " –<br/>")}</div>
          <div class="what">
            ${x.question ? `<p class="question">${esc(x.question)}</p>` : ""}
            <div class="job">
              ${kind === "experience" ? logo(x) : ""}
              <div>
                <h3>${esc(x.title)}</h3>
                <p class="org">${esc(x.org)}${x.detail ? ` <span class="detail">· ${esc(x.detail)}</span>` : ""}</p>
              </div>
            </div>
            ${x.text ? `<p class="text">${x.text}</p>` : ""}
            ${tags(x.tags)}
          </div>
        </li>`).join("")}
    </ol>`;

  const fields = (S.experienceFields || []).filter((f) => (S.experience || []).some((x) => x.field === f.id));
  const startField = (fields.find((f) => f.default) || fields[0] || {}).id;
  const fieldSwitch = fields.length > 1
    ? `<div class="switch-wrap">
        <div class="switch" role="radiogroup" aria-label="Filter experience">
          <span class="switch-thumb" aria-hidden="true"></span>
          ${fields.map((f) => {
            const n = S.experience.filter((x) => x.field === f.id).length;
            return `<label class="switch-opt">
              <input type="radio" name="field" id="field-${esc(f.id)}" value="${esc(f.id)}" ${f.id === startField ? "checked" : ""} />
              <span class="switch-dot" aria-hidden="true"></span>
              <span class="switch-label">${esc(f.label)}</span>
              <sup class="switch-count">${String(n).padStart(2, "0")}</sup>
            </label>`;
          }).join("")}
        </div>
        <p class="switch-note" aria-live="polite"></p>
      </div>`
    : "";
  const experienceBody = fieldSwitch + timeline(S.experience || [], "experience");

  const projects = `
    <div class="projects">
      ${(S.projects || []).map((p) => `
        <a class="card ${p.featured ? "card-featured" : ""}" ${p.slug ? `href="/projects/${esc(p.slug)}"` : ""}>
          <div class="card-head">
            <h3>${esc(p.name)}</h3>
            ${p.slug ? `<span class="arrow" aria-hidden="true">→</span>` : ""}
          </div>
          <p class="org">${esc(p.role)}</p>
          <p class="text">${p.text}</p>
          ${tags(p.tags)}
        </a>`).join("")}
    </div>`;

  const education = `
    <ol class="edu">
      ${(S.education || []).map((e) => `
        <li><span class="when">${esc(e.when)}</span><span><strong>${esc(e.title)}</strong><br/><span class="org">${esc(e.org)}</span></span></li>`).join("")}
    </ol>`;

  const c = S.contact || {};
  const contact = `
    <section id="contact" class="section contact">
      <h2 class="eyebrow">Contact</h2>
      <p class="contact-heading">${esc(c.heading || "Say hello.")}</p>
      ${c.text ? `<p class="text">${c.text}</p>` : ""}
      <a class="email" href="mailto:${esc(S.email)}">${esc(S.email)}<span class="arrow" aria-hidden="true">→</span></a>
      <button class="copy" type="button" data-copy="${esc(S.email)}">Copy address</button>
    </section>`;

  $("#main").innerHTML = `
    <header class="hero" id="top"><h1>${S.headline}</h1></header>
    ${sections.some((s) => s.id === "about") ? sec("about", "About", `${S.about.map((p) => `<p>${p}</p>`).join("")}${toolkit}${gallery}`) : ""}
    ${sections.some((s) => s.id === "experience") ? sec("experience", "Experience", experienceBody) : ""}
    ${sections.some((s) => s.id === "research") ? sec("research", "Research", timeline(S.research, "research")) : ""}
    ${sections.some((s) => s.id === "projects") ? sec("projects", "Projects", projects) : ""}
    ${sections.some((s) => s.id === "education") ? sec("education", "Education", education) : ""}
    ${S.email ? contact : ""}
    <footer class="foot">
      <p>${esc(S.name)} · ${esc(S.location)}</p>
      ${S.footer ? `<p>${esc(S.footer)}</p>` : ""}
    </footer>`;

  document.title = S.name;

  /* ── Theme toggle (light by default) ─────────────────── */
  const root = document.documentElement;
  $("#theme").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ── Active section in nav ───────────────────────────── */
  const links = [...document.querySelectorAll(".nav a")];
  const setActive = (id) => links.forEach((a) => a.classList.toggle("active", a.dataset.id === id));
  const onScroll = () => {
    const y = window.scrollY + window.innerHeight * 0.3;
    let current = sections[0] && sections[0].id;
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el && el.offsetTop <= y) current = s.id;
    }
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = sections[sections.length - 1].id;
    setActive(current);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ── Experience switch ───────────────────────────────── */
  const sw = $(".switch");
  if (sw) {
    const thumb = $(".switch-thumb", sw);
    const note = $(".switch-note");
    const rows = [...document.querySelectorAll("#experience .row[data-field]")];
    const apply = (animate) => {
      const input = $("input:checked", sw);
      const id = input.value;
      const opt = input.closest(".switch-opt");
      thumb.style.width = opt.offsetWidth + "px";
      thumb.style.transform = `translateX(${opt.offsetLeft}px)`;
      sw.querySelectorAll(".switch-opt").forEach((o) => o.classList.toggle("on", o === opt));
      const f = fields.find((x) => x.id === id);
      note.textContent = f && f.note ? f.note : "";
      rows.forEach((r) => {
        const show = r.dataset.field === id;
        r.hidden = !show;
        if (show && animate) { r.classList.remove("swap"); void r.offsetWidth; r.classList.add("swap"); }
      });
      const first = rows.find((r) => !r.hidden);
      rows.forEach((r) => r.classList.toggle("first", r === first));
    };
    // Link straight to a view: yoursite.com/#marketing
    const fromHash = () => {
      const h = location.hash.slice(1);
      const input = h && sw.querySelector(`input[value="${CSS.escape(h)}"]`);
      if (input) { input.checked = true; apply(false); document.getElementById("experience").scrollIntoView(); }
    };
    sw.addEventListener("change", () => {
      apply(true);
      try { history.replaceState(null, "", "#" + $("input:checked", sw).value); } catch (e) {}
    });
    window.addEventListener("hashchange", fromHash);
    window.addEventListener("resize", () => apply(false));
    apply(false);
    fromHash();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => apply(false));
  }

  /* ── Copy email ──────────────────────────────────────── */
  const copyBtn = $(".copy");
  if (copyBtn) copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.copy);
      copyBtn.textContent = "Copied ✓";
    } catch (e) {
      copyBtn.textContent = "Press ⌘C";
    }
    setTimeout(() => (copyBtn.textContent = "Copy address"), 1800);
  });

  /* ── Lightbox for photos ─────────────────────────────── */
  const lb = $("#lightbox");
  const open = (i) => {
    const p = otc.photos[i];
    $("img", lb).src = "images/gallery/" + p.src;
    $("img", lb).alt = p.caption;
    $("figcaption", lb).textContent = p.caption;
    lb.hidden = false;
    $(".lightbox-close", lb).focus();
  };
  const close = () => (lb.hidden = true);
  document.querySelectorAll(".ph[data-i]").forEach((f) => {
    f.addEventListener("click", () => open(+f.dataset.i));
    f.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open(+f.dataset.i)));
  });
  lb.addEventListener("click", (e) => e.target.tagName !== "IMG" && close());
  document.addEventListener("keydown", (e) => e.key === "Escape" && close());

})();
