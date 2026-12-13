(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const escapeHtml = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- Nav ---------------- */
  const nav = $("#nav");
  const navToggle = $("#navToggle");
  const navLinks = $("#navLinks");

  const onScroll = () => nav.classList.toggle("nav--scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("nav--open");
    navToggle.setAttribute("aria-expanded", open);
  });
  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      nav.classList.remove("nav--open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------------- Smooth anchor scrolling ---------------- */
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let scrollFrame = null;

  const stopScroll = () => {
    cancelAnimationFrame(scrollFrame);
    scrollFrame = null;
  };

  const smoothScrollTo = (targetY) => {
    stopScroll();
    const startY = window.scrollY;
    const distance = targetY - startY;
    if (reduceMotion || Math.abs(distance) < 2) {
      window.scrollTo(0, targetY);
      return;
    }
    const duration = Math.min(1400, Math.max(800, Math.abs(distance) * 0.6));
    let startTime = null;
    const step = (now) => {
      if (startTime === null) startTime = now;
      const t = Math.min((now - startTime) / duration, 1);
      window.scrollTo(0, startY + distance * easeInOutCubic(t));
      scrollFrame = t < 1 ? requestAnimationFrame(step) : null;
    };
    scrollFrame = requestAnimationFrame(step);
  };

  // Let the user take over mid-animation instead of fighting their scroll.
  ["wheel", "touchstart", "keydown"].forEach((evt) =>
    window.addEventListener(evt, () => scrollFrame && stopScroll(), { passive: true })
  );

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute("href");
    const target = hash.length > 1 && document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - nav.offsetHeight;
    smoothScrollTo(Math.max(0, y));
    history.pushState(null, "", hash);
  });

  /* ---------------- Hero code typing ---------------- */
  const codeTokens = [
    ["p", "{\n"],
    ["k", '  "name"'], ["p", ": "], ["s", '"nafis"'], ["p", ",\n"],
    ["k", '  "occupation"'], ["p", ": "], ["s", '"computer engineer"'], ["p", ",\n"],
    ["k", '  "schools"'], ["p", ": ["], ["s", '"dartmouth"'], ["p", ", "], ["s", '"colby"'], ["p", "],\n"],
    ["k", '  "builds"'], ["p", ": ["], ["s", '"robots"'], ["p", ", "], ["s", '"kernels"'], ["p", ", "], ["s", '"race cars"'], ["p", "],\n"],
    ["k", '  "open_to_work"'], ["p", ": "], ["b", "true"], ["p", "\n}"],
  ];
  const codeEl = $("#heroCode");

  const renderCode = (charsShown) => {
    let remaining = charsShown;
    let html = "";
    for (const [type, text] of codeTokens) {
      if (remaining <= 0) break;
      const part = text.slice(0, remaining);
      remaining -= part.length;
      html += `<span class="tok-${type}">${escapeHtml(part)}</span>`;
    }
    codeEl.innerHTML = html;
  };

  const totalChars = codeTokens.reduce((n, [, t]) => n + t.length, 0);
  if (reduceMotion) {
    renderCode(totalChars);
  } else {
    let shown = 0;
    setTimeout(function type() {
      shown += 1;
      renderCode(shown);
      if (shown < totalChars) setTimeout(type, 18 + Math.random() * 30);
    }, 600);
  }

  /* ---------------- Images & placeholders ---------------- */
  const placeholder = (project) => {
    const div = document.createElement("div");
    div.className = `ph ph--${project.category}`;
    div.innerHTML = `
      <span class="ph__grid"></span>
      <span class="ph__label">${escapeHtml(CATEGORIES[project.category] || "")}</span>
      <span class="ph__title">${escapeHtml(project.title)}</span>`;
    return div;
  };

  const mediaFor = (project) => {
    const wrap = document.createElement("div");
    wrap.className = "media";
    const src = project.images && project.images[0];
    const ph = placeholder(project);
    wrap.appendChild(ph);

    if (src) {
      const img = new Image();
      img.alt = project.title;
      img.loading = "lazy";
      img.onerror = () => img.remove();
      img.onload = () => {
        ph.remove();
        wrap.classList.add("media--has-img");
        const count = project.images.length;
        if (count > 1) {
          const badge = document.createElement("span");
          badge.className = "media__badge";
          badge.textContent = `+${count - 1} photo${count > 2 ? "s" : ""}`;
          wrap.appendChild(badge);
        }
        wrap.addEventListener("click", () => openLightbox(project, 0));
      };
      img.src = src;
      wrap.prepend(img);
    }
    return wrap;
  };

  const tagsHtml = (tags = []) => `<ul class="tags">${tags.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>`;
  const linksHtml = (links = []) =>
    links.length
      ? `<div class="links">${links
          .map((l) => `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)} ↗</a>`)
          .join("")}</div>`
      : "";

  /* ---------------- Featured projects ---------------- */
  const featuredEl = $("#featuredProjects");
  PROJECTS.filter((p) => p.featured).forEach((p, i) => {
    const row = document.createElement("article");
    row.className = `feature reveal ${i % 2 ? "feature--flip" : ""}`;
    row.innerHTML = `
      <div class="feature__media"></div>
      <div class="feature__body">
        <p class="feature__meta"><span>${escapeHtml(p.context)}</span>${p.period ? `<span>${escapeHtml(p.period)}</span>` : ""}</p>
        <h3 class="feature__title">${escapeHtml(p.title)}</h3>
        <p class="feature__desc">${escapeHtml(p.description)}</p>
        ${p.highlights ? `<ul class="feature__hl">${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>` : ""}
        ${tagsHtml(p.tags)}
        ${linksHtml(p.links)}
      </div>`;
    $(".feature__media", row).appendChild(mediaFor(p));
    featuredEl.appendChild(row);
  });

  /* ---------------- Project grid + filters ---------------- */
  const gridEl = $("#projectGrid");
  const filtersEl = $("#filters");
  const others = PROJECTS.filter((p) => !p.featured);

  others.forEach((p) => {
    const card = document.createElement("article");
    card.className = "card reveal";
    card.dataset.category = p.category;
    card.innerHTML = `
      <div class="card__media"></div>
      <div class="card__body">
        <p class="card__context">${escapeHtml(p.context)}</p>
        <h4 class="card__title">${escapeHtml(p.title)}</h4>
        <p class="card__desc">${escapeHtml(p.description)}</p>
        ${tagsHtml(p.tags)}
        ${linksHtml(p.links)}
      </div>`;
    $(".card__media", card).appendChild(mediaFor(p));
    gridEl.appendChild(card);
  });

  const usedCats = ["all", ...new Set(others.map((p) => p.category))];
  usedCats.forEach((cat, i) => {
    const btn = document.createElement("button");
    btn.className = `filter${i === 0 ? " is-active" : ""}`;
    btn.textContent = CATEGORIES[cat] || cat;
    btn.setAttribute("role", "tab");
    btn.addEventListener("click", () => {
      filtersEl.querySelectorAll(".filter").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      gridEl.querySelectorAll(".card").forEach((card) => {
        const show = cat === "all" || card.dataset.category === cat;
        card.classList.toggle("is-hidden", !show);
      });
    });
    filtersEl.appendChild(btn);
  });

  /* ---------------- Experience tabs ---------------- */
  const tabsEl = $("#expTabs");
  const listEl = $("#expList");

  const renderExp = (group) => {
    listEl.innerHTML = EXPERIENCE[group]
      .map(
        (e) => `
        <article class="job">
          <div class="job__head">
            <h3>${escapeHtml(e.role)} <span>@ ${escapeHtml(e.org)}</span></h3>
            <p class="job__when">${escapeHtml(e.period)} · ${escapeHtml(e.place)}</p>
          </div>
          <ul>${e.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}</ul>
        </article>`
      )
      .join("");
    listEl.classList.remove("fade-in");
    void listEl.offsetWidth;
    listEl.classList.add("fade-in");
  };

  Object.keys(EXPERIENCE).forEach((group, i) => {
    const btn = document.createElement("button");
    btn.className = `exp__tab${i === 0 ? " is-active" : ""}`;
    btn.textContent = group;
    btn.setAttribute("role", "tab");
    btn.addEventListener("click", () => {
      tabsEl.querySelectorAll(".exp__tab").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderExp(group);
    });
    tabsEl.appendChild(btn);
  });
  renderExp(Object.keys(EXPERIENCE)[0]);

  /* ---------------- Profile photo fallback ---------------- */
  document.querySelectorAll('img[data-fallback="initials"]').forEach((img) => {
    const swap = () => {
      const div = document.createElement("div");
      div.className = "initials";
      div.textContent = "NB";
      img.replaceWith(div);
    };
    if (img.complete && img.naturalWidth === 0) swap();
    else img.addEventListener("error", swap);
  });

  /* ---------------- Lightbox ---------------- */
  const lb = $("#lightbox");
  const lbImg = $("#lightboxImg");
  const lbCap = $("#lightboxCaption");
  let lbProject = null;
  let lbIndex = 0;

  const showLb = () => {
    lbImg.src = lbProject.images[lbIndex];
    lbImg.alt = lbProject.title;
    const n = lbProject.images.length;
    lbCap.textContent = n > 1 ? `${lbProject.title} — ${lbIndex + 1} / ${n}` : lbProject.title;
    lb.classList.toggle("lightbox--single", n < 2);
  };
  function openLightbox(project, index) {
    lbProject = project;
    lbIndex = index;
    showLb();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  const closeLb = () => {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  const step = (d) => {
    const n = lbProject.images.length;
    lbIndex = (lbIndex + d + n) % n;
    showLb();
  };
  $(".lightbox__close", lb).addEventListener("click", closeLb);
  $(".lightbox__nav--prev", lb).addEventListener("click", () => step(-1));
  $(".lightbox__nav--next", lb).addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => e.target === lb && closeLb());
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });

  /* ---------------- Reveal on scroll ---------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  $("#year").textContent = new Date().getFullYear();
})();
