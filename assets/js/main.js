/* ============================================================
   H'S DIGITAL BUSINESS — Scripts principaux
   Header/Footer dynamiques, rendus des sections, filtres,
   formulaire de contact, animations discrètes.
   ============================================================ */
(function () {
  "use strict";
  var D = window.HSDB;
  var cfg = D.config;

  /* ---------- Utilitaires ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function el(id) { return document.getElementById(id); }
  function announce(msg) {
    var live = el("hsdb-live");
    if (!live) {
      live = document.createElement("div");
      live.id = "hsdb-live";
      live.setAttribute("role", "status");
      live.setAttribute("aria-live", "polite");
      live.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap";
      document.body.appendChild(live);
    }
    live.textContent = msg;
  }
  function contactLink(subject) {
    var q = subject ? "?sujet=" + encodeURIComponent(subject) : "";
    return "contact.html" + q;
  }
  function waLink(msg) {
    if (!cfg.whatsapp) return null;
    var num = String(cfg.whatsapp).replace(/[^0-9]/g, "");
    return "https://wa.me/" + num + (msg ? "?text=" + encodeURIComponent(msg) : "");
  }

  /* ---------- Header ---------- */
  function renderHeader() {
    var current = location.pathname.split("/").pop() || "index.html";
    var links = D.nav.map(function (n) {
      var active = n.href === current ? ' class="active" aria-current="page"' : "";
      return '<a href="' + n.href + '"' + active + ">" + esc(n.label) + "</a>";
    }).join("");
    var wa = waLink("Bonjour H'S DIGITAL BUSINESS, je souhaite un renseignement.");
    var header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML =
      '<div class="container header-inner">' +
        '<a class="logo" href="index.html" aria-label="H\'S Digital Business — Accueil">' +
          '<img src="assets/img/logo.svg" alt="Logo H\'S Digital Business" width="170" height="36">' +
        "</a>" +
        '<nav class="main-nav" id="mainNav" aria-label="Navigation principale">' + links + "</nav>" +
        '<div class="header-cta">' +
          (wa ? '<a class="btn btn--outline btn--sm" href="' + wa + '" target="_blank" rel="noopener">💬 WhatsApp</a>' : "") +
          '<a class="btn btn--primary btn--sm" href="contact.html">Nous contacter</a>' +
          '<button class="burger" id="burger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mainNav"><span></span><span></span><span></span></button>' +
        "</div>" +
      "</div>";
    var skip = document.querySelector(".skip-link");
    if (skip && skip.parentNode === document.body) {
      document.body.insertBefore(header, skip.nextSibling);
    } else {
      document.body.insertBefore(header, document.body.firstChild);
    }
    window.addEventListener("scroll", function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }, { passive: true });

    var burger = el("burger"), nav = el("mainNav");
    function setOpen(open) {
      nav.classList.toggle("open", open);
      burger.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    }
    burger.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setOpen(false); burger.focus(); }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768 && nav.classList.contains("open")) setOpen(false);
    });
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    var servicesLinks = D.services.map(function (s) {
      return '<li><a href="services.html#' + esc(s.id) + '">' + esc(s.title) + "</a></li>";
    }).join("");
    var navLinks = D.nav.map(function (n) {
      return '<li><a href="' + n.href + '">' + esc(n.label) + "</a></li>";
    }).join("");
    var socialDefs = [
      ["facebook", "f", "Facebook"], ["instagram", "◎", "Instagram"],
      ["linkedin", "in", "LinkedIn"], ["tiktok", "♪", "TikTok"], ["youtube", "▶", "YouTube"]
    ];
    var socials = socialDefs.filter(function (s) {
      return cfg.social && cfg.social[s[0]];
    }).map(function (s) {
      return '<a href="' + esc(cfg.social[s[0]]) + '" aria-label="' + s[2] + ' de H\'S Digital Business" target="_blank" rel="noopener">' + s[1] + "</a>";
    }).join("");
    var contactLines = [];
    if (cfg.phone) contactLines.push("<li>📞 " + esc(cfg.phone) + "</li>");
    if (cfg.email) contactLines.push('<li>✉️ <a href="mailto:' + esc(cfg.email) + '">' + esc(cfg.email) + "</a></li>");
    if (cfg.address) contactLines.push("<li>📍 " + esc(cfg.address) + "</li>");
    if (cfg.hours) contactLines.push("<li>🕐 " + esc(cfg.hours) + "</li>");
    if (!contactLines.length) contactLines.push("<li>Coordonnées à compléter — voir page Contact.</li>");

    var footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<img src="assets/img/logo.svg" alt="Logo H\'S Digital Business" width="190" height="40">' +
            "<p>" + esc(cfg.name) + " accompagne les particuliers, les professionnels et les organisations dans un monde en constante évolution.</p>" +
            '<p class="footer-slogan">« ' + esc(cfg.slogan) + " »</p>" +
            (socials ? '<div class="social-row">' + socials + "</div>" : '<p class="footer-social-note">Suivez bientôt nos actualités sur les réseaux sociaux.</p>') +
          "</div>" +
          "<div><h4>Navigation</h4><ul class=\"footer-links\">" + navLinks + "</ul></div>" +
          "<div><h4>Nos services</h4><ul class=\"footer-links\">" + servicesLinks + "</ul></div>" +
          "<div><h4>Contact</h4><ul class=\"footer-links\">" + contactLines.join("") + "</ul></div>" +
        "</div>" +
        '<div class="footer-bottom">' +
          "<span>© " + new Date().getFullYear() + " " + esc(cfg.name) + " — Tous droits réservés.</span>" +
          '<span><a href="mentions-legales.html">Mentions légales</a> · <a href="confidentialite.html">Politique de confidentialité</a> · <a href="contact.html">Contact</a></span>' +
        "</div>" +
      "</div>";
    document.body.appendChild(footer);
  }

  /* ---------- Rendu : Services ---------- */
  function renderServices(target, compact) {
    if (!target) return;
    target.innerHTML = D.services.map(function (s) {
      var items = s.items.map(function (it) {
        return '<div class="service-item"><div><strong>' + esc(it.name) + "</strong><span>" + esc(it.desc) + "</span></div>" +
          '<a class="btn btn--outline btn--sm" href="' + contactLink("Renseignement — " + it.name) + '">Renseignements</a></div>';
      }).join("");
      return '<article class="service-cat reveal" id="' + esc(s.id) + '">' +
        '<div class="service-cat__head"><div class="sc-icon" aria-hidden="true">' + esc(s.icon || "•") + "</div>" +
        "<div><h3>" + esc(s.title) + "</h3><p>" + esc(s.subtitle) + "</p></div></div>" +
        '<div class="service-cat__body">' + items + "</div></article>";
    }).join("");
  }

  /* ---------- Rendu : Formations ---------- */
  function renderFormations(target) {
    if (!target) return;
    var limit = parseInt(target.getAttribute("data-limit"), 10);
    var list = limit ? D.formations.slice(0, limit) : D.formations;
    var compact = target.hasAttribute("data-compact");
    if (compact) {
      target.innerHTML = list.map(function (f) {
        return '<a class="formation-tile reveal" href="' + contactLink("Renseignement — Formation " + f.title) + '">' +
          '<span class="ft-icon" aria-hidden="true">' + esc(f.icon || "🎓") + "</span>" +
          '<span class="ft-body"><strong>' + esc(f.title) + "</strong>" +
          '<span>' + esc(f.level || "Tous niveaux") + " · " + esc(f.duration || "Durée à définir") + "</span></span>" +
          '<span class="ft-arrow" aria-hidden="true">→</span></a>';
      }).join("");
      return;
    }
    target.innerHTML = list.map(function (f) {
      var skills = (f.skills || []).map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("");
      return '<article class="card formation-card reveal">' +
        '<div class="formation-meta"><span class="tag tag--orange">' + esc(f.icon || "🎓") + " " + esc(f.title) + "</span>" +
        '<span class="tag tag--blue">Niveau : ' + esc(f.level || "À définir") + "</span>" +
        '<span class="tag">Durée : ' + esc(f.duration || "À définir") + "</span></div>" +
        "<h3>" + esc(f.title) + "</h3>" +
        '<p class="obj"><strong>Objectif :</strong> ' + esc(f.objective) + "</p>" +
        '<div class="skills" aria-label="Compétences acquises">' + skills + "</div>" +
        '<p style="font-size:.88rem"><strong>Modalités :</strong> ' + esc(f.modalities) + "</p>" +
        '<div class="card-foot"><a class="btn btn--primary btn--sm" href="' + contactLink("Inscription — Formation " + f.title) + '">S\'inscrire</a>' +
        '<a class="btn btn--outline btn--sm" href="' + contactLink("Renseignement — Formation " + f.title) + '">Programme détaillé</a></div></article>';
    }).join("");
  }

  /* ---------- Rendu : Produits ---------- */
  function productCard(p) {
    var price = p.price ? esc(p.price) : "Prix sur demande";
    var avail = p.available
      ? '<span class="avail">Disponible</span>'
      : '<span class="avail avail--off">À confirmer</span>';
    return '<article class="card product-card reveal" data-category="' + esc(p.category) + '">' +
      '<div class="product-media" aria-hidden="true">' + esc(p.icon || "📦") + avail + "</div>" +
      '<div class="product-body"><span class="tag tag--blue">' + esc(p.category) + "</span>" +
      "<h3>" + esc(p.name) + "</h3><p>" + esc(p.desc) + "</p>" +
      '<p class="product-price">' + price + "</p>" +
      '<a class="btn btn--primary btn--sm btn--block" href="' + contactLink("Renseignement — Produit : " + p.name) + '">Demander des renseignements</a></div></article>';
  }
  function renderProducts(target, filtersTarget) {
    if (!target) return;
    var cats = ["Tous"];
    D.produits.forEach(function (p) { if (cats.indexOf(p.category) === -1) cats.push(p.category); });
    if (filtersTarget) {
      filtersTarget.innerHTML = cats.map(function (c, i) {
        return '<button class="filter-btn' + (i === 0 ? " active" : "") + '" aria-pressed="' + (i === 0 ? "true" : "false") + '" data-filter="' + esc(c) + '">' + esc(c) + "</button>";
      }).join("");
      filtersTarget.addEventListener("click", function (e) {
        var btn = e.target.closest(".filter-btn");
        if (!btn) return;
        filtersTarget.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        var f = btn.getAttribute("data-filter");
        var shown = 0;
        target.querySelectorAll(".product-card").forEach(function (card) {
          var show = f === "Tous" || card.getAttribute("data-category") === f;
          card.style.display = show ? "" : "none";
          if (show) shown++;
        });
        announce(shown + " produit" + (shown > 1 ? "s" : "") + " affiché" + (shown > 1 ? "s" : ""));
      });
    }
    target.innerHTML = D.produits.length
      ? D.produits.map(productCard).join("")
      : '<div class="empty-state" style="grid-column:1/-1">Aucun produit n\'est disponible pour le moment.</div>';
  }

  /* ---------- Rendu : Actualités ---------- */
  function newsCard(a) {
    var firstPara = String(a.body || a.excerpt || "").split("\n")[0];
    return '<article class="card news-card reveal" data-category="' + esc(a.category) + '">' +
      '<div class="news-media" aria-hidden="true">' + esc(a.icon || "📰") + "</div>" +
      '<div class="news-body"><span class="tag tag--orange">' + esc(a.category) + "</span>" +
      (a.date && a.date !== "À dater" ? '<p class="news-date">📅 ' + esc(a.date) + "</p>" : "") +
      "<h3>" + esc(a.title) + "</h3><p>" + esc(firstPara) + "</p>" +
      '<button class="btn btn--outline btn--sm" data-article="' + esc(a.id) + '">Lire l\'article</button></div></article>';
  }
  function renderNews(target, filtersTarget, limit) {
    if (!target) return;
    var list = limit ? D.actus.slice(0, limit) : D.actus;
    var cats = ["Toutes"];
    D.actus.forEach(function (a) { if (cats.indexOf(a.category) === -1) cats.push(a.category); });
    if (filtersTarget) {
      filtersTarget.innerHTML = cats.map(function (c, i) {
        return '<button class="filter-btn' + (i === 0 ? " active" : "") + '" aria-pressed="' + (i === 0 ? "true" : "false") + '" data-filter="' + esc(c) + '">' + esc(c) + "</button>";
      }).join("");
      filtersTarget.addEventListener("click", function (e) {
        var btn = e.target.closest(".filter-btn");
        if (!btn) return;
        filtersTarget.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        var f = btn.getAttribute("data-filter");
        var shown = 0;
        target.querySelectorAll(".news-card").forEach(function (card) {
          var show = (f === "Toutes" || card.getAttribute("data-category") === f);
          card.style.display = show ? "" : "none";
          if (show) shown++;
        });
        announce(shown + " article" + (shown > 1 ? "s" : "") + " affiché" + (shown > 1 ? "s" : ""));
      });
    }
    target.innerHTML = list.length
      ? list.map(newsCard).join("")
      : '<div class="empty-state" style="grid-column:1/-1">Aucune actualité pour le moment.</div>';
    target.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-article]");
      if (!btn) return;
      var art = D.actus.find(function (a) { return a.id === btn.getAttribute("data-article"); });
      if (!art) return;
      var paras = String(art.body || "").split("\n\n").map(function (p) {
        return "<p>" + esc(p).replace(/\n/g, "<br>") + "</p>";
      }).join("");
      var modal = document.createElement("div");
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-labelledby", "articleTitle");
      modal.style.cssText = "position:fixed;inset:0;background:rgba(9,43,104,.65);z-index:200;display:flex;align-items:center;justify-content:center;padding:20px";
      var lastFocus = document.activeElement;
      modal.innerHTML = '<div role="document" style="background:#fff;border-radius:20px;max-width:680px;width:100%;max-height:85vh;overflow:auto;padding:36px">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px">' +
        '<span class="tag tag--orange">' + esc(art.category) + "</span>" +
        '<button class="mini-btn" id="closeArticle">✕ Fermer</button></div>' +
        (art.date && art.date !== "À dater" ? '<p class="news-date" style="margin-top:10px">📅 ' + esc(art.date) + "</p>" : "") +
        '<h2 id="articleTitle" style="margin:8px 0 16px">' + esc(art.title) + "</h2>" + paras +
        '<p style="margin-top:24px"><a class="btn btn--primary btn--sm" href="' + contactLink("Renseignement — Article : " + art.title) + '">Demander un renseignement</a></p></div>';
      document.body.appendChild(modal);
      document.body.style.overflow = "hidden";
      var closeBtn = el("closeArticle");
      closeBtn.focus();
      function close() {
        document.removeEventListener("keydown", onKey);
        modal.remove();
        document.body.style.overflow = "";
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      }
      function onKey(ev) {
        if (ev.key === "Escape") close();
        if (ev.key === "Tab") {
          var focusables = modal.querySelectorAll("a[href], button");
          if (!focusables.length) return;
          var first = focusables[0], last = focusables[focusables.length - 1];
          if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
          else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
        }
      }
      document.addEventListener("keydown", onKey);
      modal.addEventListener("click", function (ev) { if (ev.target === modal) close(); });
      closeBtn.addEventListener("click", close);
    });
  }

  /* ---------- Rendu : Valeurs ---------- */
  function renderValeurs(target) {
    if (!target) return;
    target.innerHTML = D.valeurs.map(function (v) {
      return '<div class="value-item reveal"><div class="v-icon" aria-hidden="true">' + esc(v.icon) + "</div><strong>" + esc(v.title) + "</strong><span>" + esc(v.desc) + "</span></div>";
    }).join("");
  }

  /* ---------- Rendu : Coordonnées (contact + footer déjà fait) ---------- */
  function renderContactInfo() {
    var box = el("contactInfo");
    if (!box) return;
    function row(icon, label, value, action) {
      var val = value
        ? "<p>" + esc(value) + "</p>" + (action || "")
        : '<p>Information à compléter.</p><span class="todo-badge">⚠ À compléter</span>';
      return '<div class="contact-info-card"><div class="ci-icon" aria-hidden="true">' + icon + "</div><div><strong>" + label + "</strong>" + val + "</div></div>";
    }
    var wa = waLink("Bonjour H'S DIGITAL BUSINESS, je souhaite un renseignement.");
    box.innerHTML =
      row("📞", "Téléphone", cfg.phone, cfg.phone ? '<p><a href="tel:' + esc(cfg.phone.replace(/\s/g, "")) + '">Appeler</a></p>' : "") +
      row("💬", "WhatsApp Business", cfg.whatsapp ? "+" + esc(cfg.whatsapp) : "", wa ? '<p><a href="' + wa + '" target="_blank" rel="noopener">Discuter sur WhatsApp</a></p>' : "") +
      row("📍", "Adresse physique", cfg.address) +
      row("✉️", "Adresse électronique", cfg.email, cfg.email ? '<p><a href="mailto:' + esc(cfg.email) + '">Écrire un e-mail</a></p>' : "") +
      row("🕐", "Horaires d'ouverture", cfg.hours);
    var map = el("mapBox");
    if (map) {
      map.innerHTML = cfg.mapEmbed
        ? '<iframe src="' + esc(cfg.mapEmbed) + '" title="Carte de localisation" loading="lazy"></iframe>'
        : '<div style="font-size:2.4rem" aria-hidden="true">🗺️</div><strong style="font-family:var(--font-title);color:var(--blue-deep)">Carte de localisation</strong><p>La carte s\'affichera ici dès que l\'adresse et le code d\'intégration seront renseignés dans l\'administration.</p><span class="todo-badge">⚠ À compléter</span>';
    }
  }

  /* ---------- Formulaire de contact (validation + envoi réel) ---------- */
  function initContactForm() {
    var form = el("contactForm");
    if (!form) return;
    // Pré-remplissage via ?sujet=
    var params = new URLSearchParams(location.search);
    var sujet = params.get("sujet");
    if (sujet) {
      var sel = el("f-sujet");
      if (sel) {
        var opt = document.createElement("option");
        opt.value = sujet; opt.textContent = sujet; opt.selected = true;
        sel.appendChild(opt);
      }
      var msg = el("f-message");
      if (msg && !msg.value) msg.value = "Bonjour, je souhaite des renseignements concernant : " + sujet + ".";
    }
    function setInvalid(id, invalid) {
      var g = el(id).closest(".form-group");
      if (g) g.classList.toggle("invalid", !!invalid);
      return !invalid;
    }
    ["f-nom", "f-email", "f-sujet", "f-message"].forEach(function (id) {
      var f = el(id);
      if (f) f.addEventListener("input", function () { setInvalid(id, false); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nom = el("f-nom").value.trim();
      var email = el("f-email").value.trim();
      var tel = el("f-tel").value.trim();
      var sujetVal = el("f-sujet").value;
      var message = el("f-message").value.trim();
      var consent = el("f-consent").checked;
      var ok = true;
      ok = setInvalid("f-nom", nom.length < 2) && ok;
      ok = setInvalid("f-email", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) && ok;
      ok = setInvalid("f-sujet", !sujetVal) && ok;
      ok = setInvalid("f-message", message.length < 10) && ok;
      if (!consent) {
        el("f-consent").closest(".form-group").classList.add("invalid");
        ok = false;
      } else {
        el("f-consent").closest(".form-group").classList.remove("invalid");
      }
      if (!ok) {
        var firstInvalid = form.querySelector(".form-group.invalid input, .form-group.invalid select, .form-group.invalid textarea");
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      // Enregistrement local (consultable dans l'administration)
      var record = { date: new Date().toISOString(), nom: nom, email: email, tel: tel, sujet: sujetVal, message: message };
      try {
        var msgs = JSON.parse(localStorage.getItem("hsdb_messages") || "[]");
        msgs.push(record);
        localStorage.setItem("hsdb_messages", JSON.stringify(msgs));
      } catch (err) { /* stockage indisponible */ }
      // Affichage du succès + actions d'envoi réelles
      var success = el("formSuccess");
      var mailto = cfg.email
        ? "mailto:" + encodeURIComponent(cfg.email) + "?subject=" + encodeURIComponent("[Site web] " + sujetVal) + "&body=" + encodeURIComponent("Nom : " + nom + "\nE-mail : " + email + "\nTéléphone : " + (tel || "—") + "\n\n" + message)
        : null;
      var wa = waLink("Bonjour, je suis " + nom + ". " + message);
      var plain = "Nom : " + nom + "\nE-mail : " + email + "\nTéléphone : " + (tel || "—") + "\nSujet : " + sujetVal + "\n\n" + message;
      success.innerHTML = "<strong>✓ Merci " + esc(nom) + " !</strong><br>Votre demande a bien été enregistrée." +
        (mailto ? '<br><a href="' + mailto + '">📧 Envoyer mon message par e-mail</a>' : "") +
        (wa ? '<br><a href="' + wa + '" target="_blank" rel="noopener">💬 Envoyer mon message via WhatsApp</a>' : "") +
        '<br><button type="button" class="mini-btn" id="copyMsg" style="margin-top:10px">📋 Copier mon message</button>' +
        (!mailto && !wa ? '<br><small style="display:block;margin-top:10px">⚠️ Aucun e-mail ni numéro WhatsApp n\'est encore renseigné pour ce site : votre message est enregistré, mais il n\'a pas encore été transmis à l\'entreprise. Utilisez « Copier mon message » pour nous l\'envoyer par le canal de votre choix, ou demandez-nous d\'activer l\'envoi automatique.</small>' : "");
      setTimeout(function () {
        var copyBtn = el("copyMsg");
        if (!copyBtn) return;
        copyBtn.addEventListener("click", function () {
          var done = function () { copyBtn.textContent = "✓ Message copié"; };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(plain).then(done, function () { copyBtn.textContent = "⚠ Copie impossible"; });
          } else {
            var ta = document.createElement("textarea");
            ta.value = plain;
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand("copy"); done(); } catch (e) { copyBtn.textContent = "⚠ Copie impossible"; }
            ta.remove();
          }
        });
      }, 0);
      success.classList.add("show");
      success.scrollIntoView({ behavior: "smooth", block: "center" });
      form.reset();
    });
  }

  /* ---------- Animations discrètes au défilement ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (i) { i.classList.add("visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (i) { io.observe(i); });
  }

  /* ---------- Initialisation ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderFooter();
    renderServices(el("servicesGrid"));
    renderFormations(el("formationsGrid"));
    renderProducts(el("productsGrid"), el("productFilters"));
    renderNews(el("newsGrid"), el("newsFilters"), el("newsGrid") && el("newsGrid").getAttribute("data-limit") ? parseInt(el("newsGrid").getAttribute("data-limit"), 10) : null);
    renderValeurs(el("valuesGrid"));
    renderContactInfo();
    initContactForm();
    initReveal();
  });

  // Exposition pour l'administration
  window.HSDB_ESC = esc;
})();
