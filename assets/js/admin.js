/* ============================================================
   H'S DIGITAL BUSINESS — Administration (100 % fonctionnelle)
   CRUD produits / actualités / formations / services,
   coordonnées, messages du formulaire, export/import JSON.
   Données stockées dans le navigateur (localStorage).
   ============================================================ */
(function () {
  "use strict";
  var panel = document.getElementById("adminPanel");
  var toastEl = document.getElementById("toast");
  var esc = window.HSDB_ESC || function (s) { return String(s == null ? "" : s); };

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    setTimeout(function () { toastEl.classList.remove("show"); }, 2600);
  }
  function get(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return fallback;
  }
  function set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch (e) { toast("⚠ Stockage indisponible dans ce navigateur."); return false; }
  }
  function uid(prefix) { return prefix + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function field(label, id, value, type, extra) {
    return '<div class="form-group"><label for="' + id + '">' + label + "</label>" +
      (type === "textarea"
        ? '<textarea id="' + id + '"' + (extra || "") + ">" + esc(value || "") + "</textarea>"
        : '<input type="' + (type || "text") + '" id="' + id + '" value="' + esc(value || "") + '"' + (extra || "") + ">") + "</div>";
  }

  /* ---------- Panneau Produits ---------- */
  function renderProduits() {
    var list = get("hsdb_produits", window.HSDB.produits);
    var rows = list.map(function (p, i) {
      return "<tr><td>" + esc(p.icon || "📦") + " <strong>" + esc(p.name) + "</strong><br><small>" + esc(p.category) + "</small></td>" +
        "<td>" + (p.price ? esc(p.price) : "Sur demande") + "</td>" +
        "<td>" + (p.available ? "✅ Disponible" : "⏳ À confirmer") + "</td>" +
        '<td><div class="admin-actions"><button class="mini-btn" data-edit="' + i + '">Modifier</button>' +
        '<button class="mini-btn mini-btn--danger" data-del="' + i + '">Supprimer</button></div></td></tr>';
    }).join("");
    panel.innerHTML = "<h2>📦 Produits</h2><p style=\"margin:8px 0 20px\">Ajoutez, modifiez ou supprimez vos produits. Laissez le prix vide pour afficher « Prix sur demande ».</p>" +
      '<button class="btn btn--primary btn--sm" id="addBtn" style="margin-bottom:18px">＋ Ajouter un produit</button>' +
      '<div id="editZone"></div>' +
      '<table class="admin-table"><thead><tr><th>Produit</th><th>Prix</th><th>Disponibilité</th><th>Actions</th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="4">Aucun produit.</td></tr>') + "</tbody></table>";

    function form(p, idx) {
      p = p || { icon: "📦", name: "", category: "Ordinateurs", desc: "", price: "", available: true };
      document.getElementById("editZone").innerHTML =
        '<div class="form-card" style="margin-bottom:20px"><h3 style="margin-bottom:14px">' + (idx == null ? "Nouveau produit" : "Modifier le produit") + "</h3>" +
        '<div class="admin-form-grid">' +
        field("Nom du produit *", "p-name", p.name) +
        field("Catégorie", "p-cat", p.category) +
        field("Icône (emoji)", "p-icon", p.icon) +
        field("Prix (vide = sur demande)", "p-price", p.price || "") +
        "</div>" + field("Description", "p-desc", p.desc, "textarea") +
        '<label class="checkbox-group" style="margin-bottom:16px"><input type="checkbox" id="p-avail"' + (p.available ? " checked" : "") + "> <span>Produit disponible</span></label>" +
        '<div class="admin-actions"><button class="btn btn--primary btn--sm" id="saveBtn">💾 Enregistrer</button>' +
        '<button class="btn btn--outline btn--sm" id="cancelBtn">Annuler</button></div></div>';
      document.getElementById("saveBtn").addEventListener("click", function () {
        var name = document.getElementById("p-name").value.trim();
        if (!name) { toast("⚠ Le nom du produit est requis."); return; }
        var item = {
          id: idx == null ? uid("prod") : list[idx].id,
          icon: document.getElementById("p-icon").value.trim() || "📦",
          name: name,
          category: document.getElementById("p-cat").value.trim() || "Divers",
          desc: document.getElementById("p-desc").value.trim(),
          price: document.getElementById("p-price").value.trim() || null,
          available: document.getElementById("p-avail").checked
        };
        if (idx == null) list.push(item); else list[idx] = item;
        if (set("hsdb_produits", list)) { toast("✓ Produit enregistré."); renderProduits(); }
      });
      document.getElementById("cancelBtn").addEventListener("click", renderProduits);
    }
    document.getElementById("addBtn").addEventListener("click", function () { form(null, null); });
    panel.querySelectorAll("[data-edit]").forEach(function (b) {
      b.addEventListener("click", function () { form(list[+b.getAttribute("data-edit")], +b.getAttribute("data-edit")); });
    });
    panel.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!confirm("Supprimer ce produit ?")) return;
        list.splice(+b.getAttribute("data-del"), 1);
        if (set("hsdb_produits", list)) { toast("✓ Produit supprimé."); renderProduits(); }
      });
    });
  }

  /* ---------- Panneau Actualités ---------- */
  function renderActus() {
    var list = get("hsdb_actus", window.HSDB.actus);
    var rows = list.map(function (a, i) {
      return "<tr><td>" + esc(a.icon || "📰") + " <strong>" + esc(a.title) + "</strong><br><small>" + esc(a.category) + " · " + esc(a.date || "") + "</small></td>" +
        '<td><div class="admin-actions"><button class="mini-btn" data-edit="' + i + '">Modifier</button>' +
        '<button class="mini-btn mini-btn--danger" data-del="' + i + '">Supprimer</button></div></td></tr>';
    }).join("");
    panel.innerHTML = "<h2>📰 Actualités &amp; conseils</h2><p style=\"margin:8px 0 20px\">Publiez vos actualités, promotions et conseils. Le texte complet s'affiche dans la fenêtre de lecture.</p>" +
      '<button class="btn btn--primary btn--sm" id="addBtn" style="margin-bottom:18px">＋ Nouvel article</button>' +
      '<div id="editZone"></div>' +
      '<table class="admin-table"><thead><tr><th>Article</th><th>Actions</th></tr></thead><tbody>' +
      (rows || '<tr><td>Aucun article.</td></tr>') + "</tbody></table>";

    function form(a, idx) {
      a = a || { icon: "📰", title: "", category: "Conseils informatiques", date: "", excerpt: "", body: "" };
      document.getElementById("editZone").innerHTML =
        '<div class="form-card" style="margin-bottom:20px"><h3 style="margin-bottom:14px">' + (idx == null ? "Nouvel article" : "Modifier l'article") + "</h3>" +
        '<div class="admin-form-grid">' +
        field("Titre *", "a-title", a.title) +
        field("Catégorie", "a-cat", a.category) +
        field("Date d'affichage", "a-date", a.date) +
        field("Icône (emoji)", "a-icon", a.icon) +
        "</div>" + field("Résumé (aperçu)", "a-excerpt", a.excerpt) +
        field("Corps de l'article (paragraphes séparés par une ligne vide)", "a-body", a.body, "textarea", ' style="min-height:160px"') +
        '<div class="admin-actions"><button class="btn btn--primary btn--sm" id="saveBtn">💾 Publier</button>' +
        '<button class="btn btn--outline btn--sm" id="cancelBtn">Annuler</button></div></div>';
      document.getElementById("saveBtn").addEventListener("click", function () {
        var title = document.getElementById("a-title").value.trim();
        if (!title) { toast("⚠ Le titre est requis."); return; }
        var item = {
          id: idx == null ? uid("actu") : list[idx].id,
          icon: document.getElementById("a-icon").value.trim() || "📰",
          title: title,
          category: document.getElementById("a-cat").value.trim() || "Actualités",
          date: document.getElementById("a-date").value.trim(),
          excerpt: document.getElementById("a-excerpt").value.trim(),
          body: document.getElementById("a-body").value.trim()
        };
        if (idx == null) list.unshift(item); else list[idx] = item;
        if (set("hsdb_actus", list)) { toast("✓ Article publié."); renderActus(); }
      });
      document.getElementById("cancelBtn").addEventListener("click", renderActus);
    }
    document.getElementById("addBtn").addEventListener("click", function () { form(null, null); });
    panel.querySelectorAll("[data-edit]").forEach(function (b) {
      b.addEventListener("click", function () { form(list[+b.getAttribute("data-edit")], +b.getAttribute("data-edit")); });
    });
    panel.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!confirm("Supprimer cet article ?")) return;
        list.splice(+b.getAttribute("data-del"), 1);
        if (set("hsdb_actus", list)) { toast("✓ Article supprimé."); renderActus(); }
      });
    });
  }

  /* ---------- Panneau Formations ---------- */
  function renderFormations() {
    var list = get("hsdb_formations", window.HSDB.formations);
    var rows = list.map(function (f, i) {
      return "<tr><td>" + esc(f.icon || "🎓") + " <strong>" + esc(f.title) + "</strong><br><small>Niveau : " + esc(f.level || "") + "</small></td>" +
        '<td><div class="admin-actions"><button class="mini-btn" data-edit="' + i + '">Modifier</button>' +
        '<button class="mini-btn mini-btn--danger" data-del="' + i + '">Supprimer</button></div></td></tr>';
    }).join("");
    panel.innerHTML = "<h2>🎓 Formations</h2><p style=\"margin:8px 0 20px\">Ajoutez de nouvelles formations sans toucher au code : elles apparaissent automatiquement sur le site.</p>" +
      '<button class="btn btn--primary btn--sm" id="addBtn" style="margin-bottom:18px">＋ Ajouter une formation</button>' +
      '<div id="editZone"></div>' +
      '<table class="admin-table"><thead><tr><th>Formation</th><th>Actions</th></tr></thead><tbody>' +
      (rows || '<tr><td>Aucune formation.</td></tr>') + "</tbody></table>";

    function form(f, idx) {
      f = f || { icon: "🎓", title: "", level: "Débutant", duration: "À définir", objective: "", skills: [], modalities: "" };
      document.getElementById("editZone").innerHTML =
        '<div class="form-card" style="margin-bottom:20px"><h3 style="margin-bottom:14px">' + (idx == null ? "Nouvelle formation" : "Modifier la formation") + "</h3>" +
        '<div class="admin-form-grid">' +
        field("Titre *", "f-title", f.title) +
        field("Niveau", "f-level", f.level) +
        field("Durée", "f-duration", f.duration) +
        field("Icône (emoji)", "f-icon", f.icon) +
        "</div>" + field("Objectif pédagogique", "f-obj", f.objective, "textarea") +
        field("Compétences (séparées par des virgules)", "f-skills", (f.skills || []).join(", ")) +
        field("Modalités d'inscription", "f-mod", f.modalities) +
        '<div class="admin-actions"><button class="btn btn--primary btn--sm" id="saveBtn">💾 Enregistrer</button>' +
        '<button class="btn btn--outline btn--sm" id="cancelBtn">Annuler</button></div></div>';
      document.getElementById("saveBtn").addEventListener("click", function () {
        var title = document.getElementById("f-title").value.trim();
        if (!title) { toast("⚠ Le titre est requis."); return; }
        var item = {
          id: idx == null ? uid("form") : list[idx].id,
          icon: document.getElementById("f-icon").value.trim() || "🎓",
          title: title,
          level: document.getElementById("f-level").value.trim(),
          duration: document.getElementById("f-duration").value.trim(),
          objective: document.getElementById("f-obj").value.trim(),
          skills: document.getElementById("f-skills").value.split(",").map(function (s) { return s.trim(); }).filter(Boolean),
          modalities: document.getElementById("f-mod").value.trim()
        };
        if (idx == null) list.push(item); else list[idx] = item;
        if (set("hsdb_formations", list)) { toast("✓ Formation enregistrée."); renderFormations(); }
      });
      document.getElementById("cancelBtn").addEventListener("click", renderFormations);
    }
    document.getElementById("addBtn").addEventListener("click", function () { form(null, null); });
    panel.querySelectorAll("[data-edit]").forEach(function (b) {
      b.addEventListener("click", function () { form(list[+b.getAttribute("data-edit")], +b.getAttribute("data-edit")); });
    });
    panel.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!confirm("Supprimer cette formation ?")) return;
        list.splice(+b.getAttribute("data-del"), 1);
        if (set("hsdb_formations", list)) { toast("✓ Formation supprimée."); renderFormations(); }
      });
    });
  }

  /* ---------- Panneau Services (lecture + ajout de catégorie) ---------- */
  function renderServices() {
    var list = get("hsdb_services", window.HSDB.services);
    var rows = list.map(function (s, i) {
      return "<tr><td>" + esc(s.icon || "🛠️") + " <strong>" + esc(s.title) + "</strong><br><small>" + (s.items || []).length + " service(s)</small></td>" +
        '<td><div class="admin-actions"><button class="mini-btn" data-edit="' + i + '">Modifier</button>' +
        '<button class="mini-btn mini-btn--danger" data-del="' + i + '">Supprimer</button></div></td></tr>';
    }).join("");
    panel.innerHTML = "<h2>🛠️ Services</h2><p style=\"margin:8px 0 20px\">Gérez vos catégories de services. Pour modifier le détail d'une catégorie, éditez le fichier <code>assets/js/data.js</code> ou utilisez la sauvegarde JSON.</p>" +
      '<button class="btn btn--primary btn--sm" id="addBtn" style="margin-bottom:18px">＋ Nouvelle catégorie</button>' +
      '<div id="editZone"></div>' +
      '<table class="admin-table"><thead><tr><th>Catégorie</th><th>Actions</th></tr></thead><tbody>' +
      (rows || '<tr><td>Aucune catégorie.</td></tr>') + "</tbody></table>";

    function form(s, idx) {
      s = s || { icon: "✨", title: "", subtitle: "", items: [] };
      var itemsText = (s.items || []).map(function (it) { return it.name + " | " + it.desc; }).join("\n");
      document.getElementById("editZone").innerHTML =
        '<div class="form-card" style="margin-bottom:20px"><h3 style="margin-bottom:14px">' + (idx == null ? "Nouvelle catégorie" : "Modifier la catégorie") + "</h3>" +
        '<div class="admin-form-grid">' +
        field("Titre de la catégorie *", "s-title", s.title) +
        field("Icône (emoji)", "s-icon", s.icon) +
        "</div>" + field("Sous-titre", "s-sub", s.subtitle) +
        field("Services (un par ligne, format : Nom | Description)", "s-items", itemsText, "textarea", ' style="min-height:140px"') +
        '<div class="admin-actions"><button class="btn btn--primary btn--sm" id="saveBtn">💾 Enregistrer</button>' +
        '<button class="btn btn--outline btn--sm" id="cancelBtn">Annuler</button></div></div>';
      document.getElementById("saveBtn").addEventListener("click", function () {
        var title = document.getElementById("s-title").value.trim();
        if (!title) { toast("⚠ Le titre est requis."); return; }
        var items = document.getElementById("s-items").value.split("\n").map(function (l) {
          var parts = l.split("|");
          return { name: (parts[0] || "").trim(), desc: (parts[1] || "").trim() };
        }).filter(function (it) { return it.name; });
        var item = {
          id: idx == null ? uid("svc") : list[idx].id,
          icon: document.getElementById("s-icon").value.trim() || "✨",
          title: title,
          subtitle: document.getElementById("s-sub").value.trim(),
          items: items
        };
        if (idx == null) list.push(item); else list[idx] = item;
        if (set("hsdb_services", list)) { toast("✓ Catégorie enregistrée."); renderServices(); }
      });
      document.getElementById("cancelBtn").addEventListener("click", renderServices);
    }
    document.getElementById("addBtn").addEventListener("click", function () { form(null, null); });
    panel.querySelectorAll("[data-edit]").forEach(function (b) {
      b.addEventListener("click", function () { form(list[+b.getAttribute("data-edit")], +b.getAttribute("data-edit")); });
    });
    panel.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!confirm("Supprimer cette catégorie ?")) return;
        list.splice(+b.getAttribute("data-del"), 1);
        if (set("hsdb_services", list)) { toast("✓ Catégorie supprimée."); renderServices(); }
      });
    });
  }

  /* ---------- Panneau Messages ---------- */
  function renderMessages() {
    var list = get("hsdb_messages", []);
    var rows = list.slice().reverse().map(function (m, ri) {
      var i = list.length - 1 - ri;
      var date = m.date ? new Date(m.date).toLocaleString("fr-FR") : "";
      return "<tr><td><strong>" + esc(m.nom) + "</strong> (" + esc(m.email) + (m.tel ? " · " + esc(m.tel) : "") + ")<br>" +
        "<small>" + esc(m.sujet) + " · " + esc(date) + "</small><br>" + esc(m.message) + "</td>" +
        '<td><div class="admin-actions"><a class="mini-btn" href="mailto:' + encodeURIComponent(m.email) + '?subject=' + encodeURIComponent("Re : " + m.sujet) + '">Répondre</a>' +
        '<button class="mini-btn mini-btn--danger" data-del="' + i + '">Supprimer</button></div></td></tr>';
    }).join("");
    panel.innerHTML = "<h2>✉️ Messages reçus</h2><p style=\"margin:8px 0 20px\">Messages envoyés via le formulaire de contact (enregistrés dans ce navigateur).</p>" +
      (list.length
        ? '<table class="admin-table"><thead><tr><th>Message</th><th>Actions</th></tr></thead><tbody>' + rows + "</tbody></table>"
        : '<div class="empty-state">Aucun message pour le moment.</div>');
    panel.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!confirm("Supprimer ce message ?")) return;
        list.splice(+b.getAttribute("data-del"), 1);
        set("hsdb_messages", list);
        toast("✓ Message supprimé.");
        renderMessages();
      });
    });
  }

  /* ---------- Panneau Paramètres (coordonnées) ---------- */
  function renderParametres() {
    var c = get("hsdb_config", window.HSDB.config);
    c.social = c.social || {};
    panel.innerHTML = "<h2>⚙️ Coordonnées &amp; liens</h2><p style=\"margin:8px 0 20px\">Renseignez vos informations réelles : elles remplacent automatiquement les mentions « À compléter » sur tout le site. Laissez un champ vide si l'information n'est pas encore disponible.</p>" +
      '<div class="admin-form-grid">' +
      field("Téléphone", "c-phone", c.phone) +
      field("WhatsApp (format international, ex. 227XXXXXXXX)", "c-wa", c.whatsapp) +
      field("Adresse e-mail", "c-email", c.email) +
      field("Adresse physique", "c-addr", c.address) +
      field("Horaires d'ouverture", "c-hours", c.hours) +
      field("URL d'intégration de la carte", "c-map", c.mapEmbed) +
      field("Facebook (URL)", "c-fb", c.social.facebook) +
      field("Instagram (URL)", "c-ig", c.social.instagram) +
      field("LinkedIn (URL)", "c-li", c.social.linkedin) +
      field("TikTok (URL)", "c-tt", c.social.tiktok) +
      field("YouTube (URL)", "c-yt", c.social.youtube) +
      "</div>" +
      '<div class="admin-actions" style="margin-top:8px"><button class="btn btn--primary btn--sm" id="saveBtn">💾 Enregistrer les coordonnées</button></div>';
    document.getElementById("saveBtn").addEventListener("click", function () {
      var nc = {
        name: c.name || "H'S DIGITAL BUSINESS",
        slogan: c.slogan || "Le monde change, évoluons ensemble !",
        phone: document.getElementById("c-phone").value.trim(),
        whatsapp: document.getElementById("c-wa").value.trim(),
        email: document.getElementById("c-email").value.trim(),
        address: document.getElementById("c-addr").value.trim(),
        hours: document.getElementById("c-hours").value.trim(),
        mapEmbed: document.getElementById("c-map").value.trim(),
        social: {
          facebook: document.getElementById("c-fb").value.trim(),
          instagram: document.getElementById("c-ig").value.trim(),
          linkedin: document.getElementById("c-li").value.trim(),
          tiktok: document.getElementById("c-tt").value.trim(),
          youtube: document.getElementById("c-yt").value.trim()
        }
      };
      if (set("hsdb_config", nc)) toast("✓ Coordonnées enregistrées. Rechargez le site pour voir le résultat.");
    });
  }

  /* ---------- Panneau Sauvegarde ---------- */
  function renderSauvegarde() {
    panel.innerHTML = "<h2>💾 Sauvegarde &amp; transfert</h2><p style=\"margin:8px 0 20px\">Exportez toutes vos données (produits, actualités, formations, services, coordonnées, messages) en fichier JSON, puis réimportez-les sur un autre appareil ou navigateur.</p>" +
      '<div class="admin-actions" style="margin-bottom:20px"><button class="btn btn--primary btn--sm" id="exportBtn">⬇️ Exporter les données (JSON)</button>' +
      '<label class="btn btn--outline btn--sm" style="cursor:pointer">⬆️ Importer un fichier<input type="file" id="importFile" accept=".json,application/json" hidden></label></div>' +
      '<div class="note-box"><strong>Important :</strong> les données sont stockées dans le navigateur de cet appareil. Exportez régulièrement une sauvegarde, et pensez à reporter vos modifications définitives dans <code>assets/js/data.js</code> pour le déploiement.</div>' +
      '<div class="admin-actions" style="margin-top:20px"><button class="btn btn--outline btn--sm" id="resetBtn">↺ Réinitialiser (revenir aux données par défaut)</button></div>';
    document.getElementById("exportBtn").addEventListener("click", function () {
      var data = {
        produits: get("hsdb_produits", window.HSDB.produits),
        actus: get("hsdb_actus", window.HSDB.actus),
        formations: get("hsdb_formations", window.HSDB.formations),
        services: get("hsdb_services", window.HSDB.services),
        config: get("hsdb_config", window.HSDB.config),
        messages: get("hsdb_messages", [])
      };
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "hsdb-sauvegarde.json";
      a.click();
      URL.revokeObjectURL(a.href);
      toast("✓ Sauvegarde téléchargée.");
    });
    document.getElementById("importFile").addEventListener("change", function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(reader.result);
          ["produits", "actus", "formations", "services", "config", "messages"].forEach(function (k) {
            if (data[k] != null) set("hsdb_" + k, data[k]);
          });
          toast("✓ Données importées. Rechargez le site.");
        } catch (err) { toast("⚠ Fichier invalide."); }
      };
      reader.readAsText(file);
    });
    document.getElementById("resetBtn").addEventListener("click", function () {
      if (!confirm("Réinitialiser toutes les données ? Cette action est irréversible.")) return;
      ["produits", "actus", "formations", "services", "config", "messages"].forEach(function (k) {
        localStorage.removeItem("hsdb_" + k);
      });
      toast("✓ Données réinitialisées.");
      renderProduits();
    });
  }

  /* ---------- Navigation ---------- */
  var renderers = {
    produits: renderProduits, actus: renderActus, formations: renderFormations,
    services: renderServices, messages: renderMessages, parametres: renderParametres,
    sauvegarde: renderSauvegarde
  };
  document.querySelectorAll(".admin-nav button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".admin-nav button").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      renderers[btn.getAttribute("data-panel")]();
    });
  });
  renderProduits();
})();
