/* Renders one project page (/projects/<slug>) from window.SITE.projects in content.js. */
(function () {
  const S = window.SITE;
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ext = (href = "") => /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "";

  // Slug from /projects/<slug>, or ?p=<slug> when opened locally.
  const fromPath = location.pathname.replace(/\/+$/, "").split("/").pop();
  const slug = new URLSearchParams(location.search).get("p") || fromPath;
  const list = S.projects || [];
  const i = list.findIndex((p) => p.slug === slug);
  const p = list[i];

  $("#pj-home").textContent = S.name;

  /* Theme toggle (same behaviour as the home page) */
  const sun = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>`;
  const moon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>`;
  const themeBtn = $("#theme");
  themeBtn.innerHTML = `<span class="i-sun">${sun}</span><span class="i-moon">${moon}</span>`;
  themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  if (!p) {
    document.title = `Not found · ${S.name}`;
    $("#main").innerHTML = `
      <p class="pj-role">404</p>
      <h1 class="pj-title">Project not found</h1>
      <p class="pj-lead"><a href="/#projects">Back to all projects</a></p>`;
    return;
  }

  document.title = `${p.name} · ${S.name}`;
  const desc = document.createElement("meta");
  desc.name = "description";
  desc.content = p.text ? p.text.replace(/<[^>]+>/g, "") : p.name;
  document.head.appendChild(desc);

  const paras = (arr) => (arr || []).map((t) => `<p>${t}</p>`).join("");
  const block = (label, body) => body ? `<section class="pj-sec"><h2 class="eyebrow">${label}</h2>${body}</section>` : "";
  const shots = (p.shots || []).filter((s) => s.src);
  const dir = `/images/projects/${encodeURIComponent(p.slug)}/`;
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];

  $("#main").innerHTML = `
    <p class="pj-role">${esc(p.role)}</p>
    <h1 class="pj-title">${esc(p.name)}</h1>
    ${p.text ? `<p class="pj-lead">${p.text}</p>` : ""}
    <div class="pj-meta">
      ${p.tags && p.tags.length ? `<ul class="tags" aria-label="Tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
      ${p.links && p.links.length ? `<div class="pj-links">${p.links.map((l) => `<a href="${esc(l.href)}"${ext(l.href)}>${esc(l.label)} <span aria-hidden="true">↗</span></a>`).join("")}</div>` : ""}
    </div>
    ${shots.length ? `
      <section class="pj-shots" aria-label="Screenshots">
        ${shots.map((s, k) => `
          <figure${s.wide ? ' class="wide"' : ""}>
            <button type="button" data-k="${k}" aria-label="Enlarge: ${esc(s.caption || p.name)}">
              <img src="${dir}${esc(s.src)}" alt="${esc(s.caption || p.name)}" loading="lazy" />
            </button>
            ${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ""}
          </figure>`).join("")}
      </section>` : ""}
    ${block(p.whyLabel || "Why I built it", paras(p.why))}
    ${block("About", paras(p.about))}
    ${block("Highlights", p.highlights && p.highlights.length ? `<ul class="pj-list">${p.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>` : "")}
    ${list.length > 1 ? `
      <nav class="pj-next" aria-label="More projects">
        <a href="/projects/${esc(prev.slug)}"><span class="pj-dir">← Previous</span><span>${esc(prev.name)}</span></a>
        <a href="/projects/${esc(next.slug)}"><span class="pj-dir">Next →</span><span>${esc(next.name)}</span></a>
      </nav>` : ""}
    <footer class="foot"><p>${esc(S.name)} · ${esc(S.location || "")}</p><p><a href="/#projects">All projects</a></p></footer>`;

  /* Lightbox for screenshots */
  const lb = $("#lightbox");
  const close = () => (lb.hidden = true);
  document.querySelectorAll(".pj-shots button").forEach((b) => b.addEventListener("click", () => {
    const s = shots[+b.dataset.k];
    $("img", lb).src = dir + s.src;
    $("img", lb).alt = s.caption || p.name;
    $("figcaption", lb).textContent = s.caption || "";
    lb.hidden = false;
    $(".lightbox-close", lb).focus();
  }));
  lb.addEventListener("click", (e) => e.target.tagName !== "IMG" && close());
  document.addEventListener("keydown", (e) => e.key === "Escape" && close());
})();
