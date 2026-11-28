/* =========================================================
   Agence Immobilière Marrakech — scripts communs
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Icônes (SVG en ligne) ---------- */
  const I = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/></svg>',
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18V6M3 13h18v5M21 13a4 4 0 0 0-4-4h-6v4"/><circle cx="7" cy="10.5" r="1.5"/></svg>',
    bath: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M6 12V6a2 2 0 0 1 4 0"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  window.ICONS = I;

  const page = document.body.dataset.page || "";
  const wa = (msg) => "https://wa.me/" + AGENCE.whatsapp + (msg ? "?text=" + encodeURIComponent(msg) : "");
  window.waLink = wa;
  const prixTxt = (p) => (p ? p.toLocaleString("fr-FR").replace(/ /g, " ") + " MAD" : "Prix sur demande");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Header ---------- */
  const links = [
    ["index.html", "Accueil", "accueil"],
    ["logements.html", "Logements", "logements"],
    ["services.html", "Services", "services"],
    ["apropos.html", "À propos", "apropos"],
    ["contact.html", "Contact", "contact"]
  ];
  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <a class="skip" href="#main">Aller au contenu</a>
      <div class="topbar"><div class="container">
        <div class="topbar__group">
          <a href="tel:${AGENCE.tel}">Tél : ${AGENCE.telAffiche}</a>
          <a href="${wa()}" target="_blank" rel="noopener">WhatsApp : ${AGENCE.whatsappAffiche}</a>
        </div>
        <div class="topbar__group topbar__group--right">
          <span>Location courte & moyenne durée à Marrakech</span>
          <span class="ar" lang="ar" dir="rtl">مرحبا بالجميع</span>
        </div>
      </div></div>
      <header class="header" id="header">
        <div class="container header__inner">
          <a class="logo" href="index.html" aria-label="${AGENCE.nom} — accueil">
            <span class="logo__mark">${I.home}</span>
            <span class="logo__text"><span class="logo__name">Agence Immobilière</span><span class="logo__city">Marrakech</span></span>
          </a>
          <nav class="nav" id="nav" aria-label="Navigation principale">
            ${links.map(([h, l, k]) => `<a href="${h}"${k === page ? ' aria-current="page"' : ""}>${l}</a>`).join("")}
          </nav>
          <div class="header__cta">
            <a class="btn btn--ink" href="reservation.html">Réserver</a>
            <button class="burger" id="burger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="nav"><span></span></button>
          </div>
        </div>
      </header>`;
    const burger = document.getElementById("burger");
    const nav = document.getElementById("nav");
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open);
      burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    });
    const h = document.getElementById("header");
    const onScroll = () => h.classList.toggle("is-scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Footer ---------- */
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer__grid">
            <div>
              <a class="logo" href="index.html"><span class="logo__mark">${I.home}</span>
                <span class="logo__text"><span class="logo__name">Agence Immobilière</span><span class="logo__city">Marrakech</span></span></a>
              <p class="footer__about">Appartements, studios et villas à louer à la nuit ou au mois à Marrakech. Accueil personnalisé et réponse rapide 7j/7.</p>
              <p class="ar" lang="ar" dir="rtl" style="text-align:left">شقق للكراء اليومي في مدينة مراكش</p>
            </div>
            <div><h4>Navigation</h4><ul>
              ${links.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}
              <li><a href="reservation.html">Réservation</a></li>
            </ul></div>
            <div><h4>Logements</h4><ul>
              ${LOGEMENTS.map((l) => `<li><a href="logement.html?id=${l.id}">${esc(l.nom)}</a></li>`).join("")}
            </ul></div>
            <div><h4>Contact</h4><ul>
              <li><a href="tel:${AGENCE.tel}">${AGENCE.telAffiche}</a></li>
              <li><a href="${wa()}" target="_blank" rel="noopener">WhatsApp ${AGENCE.whatsappAffiche}</a></li>
              <li><a href="mailto:${AGENCE.email}">${AGENCE.email}</a></li>
              <li>${AGENCE.adresse}</li>
            </ul>
            <div class="socials" style="margin-top:18px">
              <a href="${AGENCE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a>
              <a href="${wa()}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.wa}</a>
              <a href="mailto:${AGENCE.email}" aria-label="E-mail">${I.mail}</a>
            </div></div>
          </div>
          <div class="footer__bottom">
            <span>© ${new Date().getFullYear()} ${AGENCE.nom}. Tous droits réservés.</span>
            <span>Guéliz · Route de l'Ourika · Marrakech</span>
          </div>
        </div>
      </footer>
      <a class="wa-float" href="${wa("Bonjour, je souhaite des informations sur vos logements.")}" target="_blank" rel="noopener" aria-label="Nous écrire sur WhatsApp">${I.wa}</a>`;
  }

  /* ---------- Carte logement ---------- */
  function card(l) {
    return `
      <a class="card reveal" href="logement.html?id=${l.id}">
        <div class="card__media">
          <img src="${l.images[0]}" alt="${esc(l.nom)}" loading="lazy">
          ${l.badge ? `<span class="badge${l.type === "villa" ? " badge--blue" : ""}">${esc(l.badge)}</span>` : ""}
        </div>
        <div class="card__body">
          <span class="card__place">${I.pin}${esc(l.lieu)}</span>
          <h3 class="card__title">${esc(l.nom)}</h3>
          <p class="card__desc">${esc(l.resume)}</p>
          <div class="card__meta">
            <span>${I.users}${l.voyageurs} pers.</span>
            <span>${I.bed}${l.chambres} ch.</span>
            <span>${I.bath}${l.sdb} sdb</span>
          </div>
          <div class="card__foot">
            <span class="price">${prixTxt(l.prix)}${l.prix ? " <small>/ nuit</small>" : ""}</span>
            <span class="card__link">Voir →</span>
          </div>
        </div>
      </a>`;
  }
  window.renderCard = card;

  /* Accueil : logements à la une */
  const featured = document.getElementById("featured");
  if (featured) featured.innerHTML = LOGEMENTS.slice(0, 3).map(card).join("");

  /* ---------- Page Logements : filtres ---------- */
  const list = document.getElementById("listings");
  if (list) {
    const chips = document.querySelectorAll("[data-filter]");
    const count = document.getElementById("count");
    const params = new URLSearchParams(location.search);
    let current = params.get("type") || "tous";
    const draw = () => {
      const items = LOGEMENTS.filter((l) => current === "tous" || l.type === current || l.zone === current);
      list.innerHTML = items.length ? items.map(card).join("") : '<div class="empty">Aucun logement pour ce filtre.</div>';
      count.textContent = items.length + (items.length > 1 ? " logements" : " logement");
      chips.forEach((c) => c.classList.toggle("is-active", c.dataset.filter === current));
      observeReveal();
    };
    chips.forEach((c) => c.addEventListener("click", () => { current = c.dataset.filter; draw(); }));
    draw();
  }

  /* ---------- Page Détail logement ---------- */
  const detail = document.getElementById("detail");
  if (detail) {
    const id = new URLSearchParams(location.search).get("id");
    const l = LOGEMENTS.find((x) => x.id === id) || LOGEMENTS[0];
    document.title = l.nom + " — " + AGENCE.nom;
    const imgs = l.images;
    const extra = imgs.length - 5;
    detail.innerHTML = `
      <nav class="crumbs" aria-label="Fil d'Ariane" style="color:var(--muted)"><a href="index.html" style="color:var(--muted)">Accueil</a> / <a href="logements.html" style="color:var(--muted)">Logements</a> / <span>${esc(l.nom)}</span></nav>
      <div class="gallery">
        ${imgs.slice(0, 5).map((src, i) => `<button type="button" data-index="${i}" aria-label="Agrandir la photo ${i + 1}"><img src="${src}" alt="${esc(l.nom)} — photo ${i + 1}">${i === 4 && extra > 0 ? `<span class="gallery__more">+${extra} photos</span>` : ""}</button>`).join("")}
      </div>
      <div class="detail">
        <div>
          ${l.badge ? `<span class="eyebrow">${esc(l.badge)}</span>` : ""}
          <h1>${esc(l.nom)}</h1>
          <p class="detail__place">${I.pin}${esc(l.lieu)}</p>
          <div class="detail__facts">
            <span class="fact">${I.users}${l.voyageurs} voyageurs</span>
            <span class="fact">${I.bed}${l.chambres} chambre${l.chambres > 1 ? "s" : ""}</span>
            <span class="fact">${I.bath}${l.sdb} salle${l.sdb > 1 ? "s" : ""} de bain</span>
            <span class="fact">${I.check}${esc(l.surface)}</span>
          </div>
          ${l.description.map((p) => `<p style="font-size:17px;color:#3D3934;margin-bottom:14px">${esc(p)}</p>`).join("")}
          <h2>Équipements</h2>
          <ul class="amenities">${l.equipements.map((e) => `<li>${I.check}${esc(e)}</li>`).join("")}</ul>
          <h2>Bon à savoir</h2>
          <ul class="amenities">
            <li>${I.check}Arrivée à partir de 14h</li>
            <li>${I.check}Départ avant 12h</li>
            <li>${I.check}Ménage fait avant chaque arrivée</li>
            <li>${I.check}Pièce d'identité demandée à l'arrivée</li>
          </ul>
          <h2>Emplacement</h2>
          <iframe class="map" title="Carte : ${esc(l.lieu)}" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(l.lieu)}&output=embed"></iframe>
        </div>
        <aside class="booking" aria-label="Réserver ce logement">
          <div class="booking__price">${prixTxt(l.prix)} ${l.prix ? "<small>/ nuit</small>" : ""}</div>
          <form id="book-form" class="form-grid" style="grid-template-columns:minmax(0,1fr)" novalidate>
            <div class="booking__row">
              <label class="field">Arrivée<input type="date" name="arrivee" required></label>
              <label class="field">Départ<input type="date" name="depart" required></label>
            </div>
            <label class="field">Voyageurs
              <select name="voyageurs">${Array.from({ length: l.voyageurs }, (_, i) => `<option>${i + 1}</option>`).join("")}</select>
            </label>
            <label class="field">Votre nom<input type="text" name="nom" placeholder="Nom complet" required></label>
            <div class="booking__total" id="book-total"><span>Total estimé</span><span>—</span></div>
            <button class="btn btn--wa" type="submit">${I.wa}Réserver sur WhatsApp</button>
          </form>
          <a class="btn btn--ghost" href="tel:${AGENCE.tel}">${I.phone}Appeler ${AGENCE.telAffiche}</a>
          <p class="booking__note">Réponse rapide · Aucun paiement en ligne</p>
        </aside>
      </div>`;

    /* calcul du total + envoi WhatsApp */
    const f = document.getElementById("book-form");
    const totalEl = document.getElementById("book-total").lastElementChild;
    const today = new Date().toISOString().slice(0, 10);
    f.arrivee.min = today; f.depart.min = today;
    const nights = () => {
      const a = new Date(f.arrivee.value), d = new Date(f.depart.value);
      const n = Math.round((d - a) / 86400000);
      return n > 0 ? n : 0;
    };
    const upd = () => {
      if (f.arrivee.value) f.depart.min = f.arrivee.value;
      const n = nights();
      totalEl.textContent = n ? (l.prix ? prixTxt(l.prix * n) + " · " : "") + n + " nuit" + (n > 1 ? "s" : "") : "—";
    };
    f.addEventListener("change", upd);
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const n = nights();
      const msg = `Bonjour, je souhaite réserver : ${l.nom}\nArrivée : ${f.arrivee.value || "?"}\nDépart : ${f.depart.value || "?"} (${n} nuit(s))\nVoyageurs : ${f.voyageurs.value}\nNom : ${f.nom.value || "?"}`;
      window.open(wa(msg), "_blank", "noopener");
    });
    initLightbox(imgs, detail.querySelectorAll(".gallery button"));

    const others = document.getElementById("others");
    if (others) others.innerHTML = LOGEMENTS.filter((x) => x.id !== l.id).slice(0, 3).map(card).join("");
  }

  /* ---------- Lightbox ---------- */
  function initLightbox(images, triggers) {
    const box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Galerie photos");
    box.innerHTML = `<img alt=""><button class="lightbox__close" aria-label="Fermer">×</button><button class="lightbox__prev" aria-label="Photo précédente">‹</button><button class="lightbox__next" aria-label="Photo suivante">›</button><span class="lightbox__count"></span>`;
    document.body.appendChild(box);
    const img = box.querySelector("img"), cnt = box.querySelector(".lightbox__count");
    let i = 0;
    const show = (n) => { i = (n + images.length) % images.length; img.src = images[i]; cnt.textContent = i + 1 + " / " + images.length; };
    const open = (n) => { show(n); box.classList.add("is-open"); document.body.style.overflow = "hidden"; box.querySelector(".lightbox__close").focus(); };
    const close = () => { box.classList.remove("is-open"); document.body.style.overflow = ""; };
    triggers.forEach((t) => t.addEventListener("click", () => open(+t.dataset.index)));
    box.querySelector(".lightbox__close").onclick = close;
    box.querySelector(".lightbox__prev").onclick = () => show(i - 1);
    box.querySelector(".lightbox__next").onclick = () => show(i + 1);
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    box.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(i - 1);
      if (e.key === "ArrowRight") show(i + 1);
    });
  }
  window.initLightbox = initLightbox;

  /* galerie mosaïque (accueil) */
  const mosaic = document.querySelector(".mosaic");
  if (mosaic) {
    const as = mosaic.querySelectorAll("a");
    const srcs = [...as].map((a) => a.getAttribute("href"));
    as.forEach((a, n) => { a.dataset.index = n; a.addEventListener("click", (e) => e.preventDefault()); });
    initLightbox(srcs, as);
  }

  /* ---------- Recherche rapide (accueil) ---------- */
  const quick = document.getElementById("quick-search");
  if (quick) {
    quick.addEventListener("submit", (e) => {
      e.preventDefault();
      const t = quick.type.value;
      location.href = "logements.html" + (t !== "tous" ? "?type=" + t : "");
    });
  }

  /* ---------- Formulaires -> WhatsApp ---------- */
  document.querySelectorAll("form[data-wa]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const lines = [form.dataset.wa];
      new FormData(form).forEach((v, k) => { if (v) lines.push(k.charAt(0).toUpperCase() + k.slice(1) + " : " + v); });
      const ok = form.querySelector(".form-msg");
      if (ok) ok.classList.add("is-visible");
      window.open(wa(lines.join("\n")), "_blank", "noopener");
    });
  });

  /* Pré-remplir le logement dans la page réservation */
  const sel = document.getElementById("res-logement");
  if (sel) {
    sel.innerHTML = '<option value="">Peu importe</option>' + LOGEMENTS.map((l) => `<option value="${esc(l.nom)}">${esc(l.nom)}</option>`).join("");
    const id = new URLSearchParams(location.search).get("id");
    const l = LOGEMENTS.find((x) => x.id === id);
    if (l) sel.value = l.nom;
  }

  /* ---------- Apparition au scroll ---------- */
  let io;
  const SHOT = /[?&]shot\b/.test(location.search); // mode capture d'écran
  if (SHOT) document.documentElement.classList.add("no-anim");
  function observeReveal() {
    const els = document.querySelectorAll(".reveal:not(.is-visible)");
    if (SHOT || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-visible")); return; }
    io = io || new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    }), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  }
  observeReveal();

  /* compteurs animés */
  document.querySelectorAll("[data-count]").forEach((el) => {
    const end = +el.dataset.count, suf = el.dataset.suffix || "";
    let started = false;
    const run = () => {
      if (started) return; started = true;
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / 1400, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString("fr-FR").replace(/ /g, " ") + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (SHOT) { el.textContent = end.toLocaleString("fr-FR").replace(/\u202f/g, " ") + suf; return; }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { run(); o.disconnect(); } }).observe(el);
    } else run();
  });
})();
