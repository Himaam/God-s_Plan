/* ============================================================
   H'S DIGITAL BUSINESS — Données du site
   ------------------------------------------------------------
   Fichier central : modifier ici les coordonnées, services,
   formations, produits et actualités.
   L'interface d'administration (admin.html) permet aussi de
   modifier ces données sans toucher au code (stockage local).
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Configuration générale ----------
     IMPORTANT : ne renseigner que des informations réelles.
     Les champs vides s'affichent comme « À compléter » sur le site. */
  var CONFIG = {
    name: "H'S DIGITAL BUSINESS",
    slogan: "Le monde change, évoluons ensemble !",
    email: "",            // ex. : contact@hsdigitalbusiness.com
    phone: "",            // ex. : +227 XX XX XX XX
    whatsapp: "",         // ex. : 227XXXXXXXX (format international, sans +)
    address: "",          // ex. : Quartier ..., Niamey, Niger
    hours: "",            // ex. : Lun – Sam : 08h00 – 18h00
    mapEmbed: "",         // URL d'intégration de carte (Google Maps / OSM)
    social: {
      facebook: "",
      instagram: "",
      linkedin: "",
      tiktok: "",
      youtube: ""
    }
  };

  /* ---------- Services (extensible : ajouter une catégorie
     = ajouter un objet dans ce tableau) ---------- */
  var SERVICES = [
    {
      id: "bureautique",
      icon: "🖨️",
      title: "Services bureautiques",
      subtitle: "Impression, photocopie et traitement de documents",
      items: [
        { name: "Photocopie", desc: "Reproduction de documents, noir & blanc et couleur." },
        { name: "Impression", desc: "Impression de documents, photos et supports variés." },
        { name: "Services documentaires", desc: "Saisie, mise en forme, reliure et gestion documentaire." }
      ]
    },
    {
      id: "proximite",
      icon: "💡",
      title: "Services de proximité",
      subtitle: "Paiement de factures et démarches du quotidien",
      items: [
        { name: "Paiement des factures NIGELEC", desc: "Règlement rapide et sécurisé de vos factures d'électricité." },
        { name: "Paiement des factures NDE", desc: "Règlement de vos factures d'eau en toute simplicité." }
      ]
    },
    {
      id: "formation",
      icon: "🎓",
      title: "Formation informatique",
      subtitle: "Apprenez les outils essentiels du numérique",
      items: [
        { name: "Microsoft Word", desc: "Traitement de texte : documents professionnels et personnels." },
        { name: "Microsoft Excel", desc: "Tableur : calculs, tableaux de bord et gestion de données." },
        { name: "Système d'exploitation Windows", desc: "Maîtrise de l'environnement Windows au quotidien." },
        { name: "Système d'exploitation Linux", desc: "Découverte et utilisation de Linux, système libre et puissant." }
      ]
    },
    {
      id: "materiel",
      icon: "💻",
      title: "Vente de matériel informatique",
      subtitle: "Équipements et accessoires technologiques",
      items: [
        { name: "Ordinateurs", desc: "Ordinateurs de bureau et portables adaptés à vos besoins." },
        { name: "Accessoires informatiques", desc: "Souris, claviers, écrans, câbles et périphériques." },
        { name: "Fournitures et équipements technologiques", desc: "Consommables et équipements pour votre poste de travail." }
      ]
    }
  ];

  /* ---------- Formations (extensible) ---------- */
  var FORMATIONS = [
    {
      id: "word",
      icon: "📝",
      title: "Microsoft Word",
      level: "Débutant",
      duration: "À définir",
      objective: "Créer et mettre en forme des documents professionnels avec aisance : courriers, rapports, CV et documents structurés.",
      skills: ["Mise en page", "Styles & modèles", "Tableaux", "Publipostage", "Enregistrement & partage"],
      modalities: "Inscription en boutique ou via le formulaire de contact. Sessions en présentiel."
    },
    {
      id: "excel",
      icon: "📊",
      title: "Microsoft Excel",
      level: "Débutant / Intermédiaire",
      duration: "À définir",
      objective: "Exploiter un tableur pour calculer, analyser et présenter des données : budgets, suivis et tableaux de bord.",
      skills: ["Formules de base", "Tableaux croisés", "Graphiques", "Mise en forme conditionnelle", "Tri & filtres"],
      modalities: "Inscription en boutique ou via le formulaire de contact. Sessions en présentiel."
    },
    {
      id: "windows",
      icon: "🪟",
      title: "Système d'exploitation Windows",
      level: "Débutant",
      duration: "À définir",
      objective: "Maîtriser l'environnement Windows : bureau, fichiers, paramètres, logiciels et bonnes pratiques de sécurité.",
      skills: ["Navigation du bureau", "Gestion des fichiers", "Paramètres système", "Installation de logiciels", "Sécurité de base"],
      modalities: "Inscription en boutique ou via le formulaire de contact. Sessions en présentiel."
    },
    {
      id: "linux",
      icon: "🐧",
      title: "Système d'exploitation Linux",
      level: "Débutant / Intermédiaire",
      duration: "À définir",
      objective: "Découvrir Linux, système libre et robuste : interface, ligne de commande essentielle et usages quotidiens.",
      skills: ["Interface graphique", "Gestion des fichiers", "Ligne de commande de base", "Logiciels libres", "Personnalisation"],
      modalities: "Inscription en boutique ou via le formulaire de contact. Sessions en présentiel."
    }
  ];

  /* ---------- Produits (catalogue évolutif, sans paiement en ligne)
     price : null = « Prix sur demande » · available : true/false ---------- */
  var PRODUITS = [
    { id: "pc-bureau", icon: "🖥️", name: "Ordinateur de bureau", category: "Ordinateurs", desc: "Ordinateur de bureau adapté aux usages bureautiques, à la formation et aux tâches quotidiennes.", price: null, available: true },
    { id: "pc-portable", icon: "💻", name: "Ordinateur portable", category: "Ordinateurs", desc: "Ordinateur portable pour travailler et apprendre où que vous soyez. Modèles selon disponibilité.", price: null, available: true },
    { id: "souris", icon: "🖱️", name: "Souris sans fil", category: "Accessoires", desc: "Souris sans fil confortable et précise pour une utilisation quotidienne.", price: null, available: true },
    { id: "clavier", icon: "⌨️", name: "Clavier", category: "Accessoires", desc: "Clavier filaire ou sans fil, adapté à la saisie et à la bureautique.", price: null, available: true },
    { id: "ecran", icon: "🖥️", name: "Écran", category: "Accessoires", desc: "Écrans de différentes tailles pour améliorer votre confort de travail.", price: null, available: true },
    { id: "fournitures", icon: "📦", name: "Fournitures technologiques", category: "Fournitures", desc: "Câbles, adaptateurs, consommables et petits équipements technologiques.", price: null, available: true }
  ];

  /* ---------- Actualités & conseils (articles d'exemple :
     à remplacer via l'administration par vos publications) ---------- */
  var ACTUS = [
    {
      id: "astuces-word",
      icon: "💡",
      category: "Conseils informatiques",
      date: "À dater",
      title: "5 astuces pour travailler plus vite sur Word",
      excerpt: "Raccourcis clavier, styles et modèles : des réflexes simples pour produire des documents impeccables en moins de temps.",
      body: "Microsoft Word regorge de fonctions qui font gagner un temps précieux. Voici cinq réflexes à adopter dès aujourd'hui.\n\n1. Utilisez les styles pour structurer vos titres : la navigation et la table des matières deviennent automatiques.\n2. Maîtrisez les raccourcis essentiels (Ctrl+B pour gras, Ctrl+I pour italique, Ctrl+Z pour annuler).\n3. Exploitez les modèles de documents pour ne pas repartir de zéro à chaque nouveau fichier.\n4. Pensez à enregistrer régulièrement et à utiliser l'enregistrement automatique.\n5. Vérifiez l'orthographe et la mise en page avant toute impression.\n\nCes bonnes pratiques sont enseignées dans notre formation Microsoft Word, ouverte à tous les niveaux."
    },
    {
      id: "choisir-pc",
      icon: "🖥️",
      category: "Conseils informatiques",
      date: "À dater",
      title: "Bien choisir son ordinateur : les critères essentiels",
      excerpt: "Processeur, mémoire, stockage, écran : ce qu'il faut regarder avant d'acheter, selon votre usage.",
      body: "Choisir un ordinateur peut vite devenir compliqué face à la multitude de modèles. Voici les critères à privilégier.\n\nLa mémoire vive (RAM) influence la fluidité : 8 Go minimum pour un usage bureautique confortable.\nLe stockage : privilégiez un disque SSD, beaucoup plus rapide qu'un disque classique.\nLe processeur détermine la puissance globale : un modèle récent suffit pour la bureautique et la formation.\nL'écran : la taille et la résolution impactent le confort de lecture au quotidien.\n\nNotre équipe peut vous conseiller en boutique selon votre budget et vos besoins."
    },
    {
      id: "securite",
      icon: "🔒",
      category: "Astuces bureautiques",
      date: "À dater",
      title: "Protéger ses fichiers : les bons réflexes numériques",
      excerpt: "Sauvegarde, mots de passe et mises à jour : trois habitudes simples pour garder vos documents en sécurité.",
      body: "Vos documents sont précieux : photos, dossiers, travail. Quelques réflexes simples permettent de les protéger efficacement.\n\nSauvegardez régulièrement vos fichiers importants sur un support externe ou un espace de stockage sécurisé.\nChoisissez des mots de passe forts et uniques pour chaque compte, et activez la double authentification quand c'est possible.\nMaintenez votre système et vos logiciels à jour pour corriger les failles de sécurité.\n\nEn cas de doute, n'hésitez pas à demander conseil : la prévention est le meilleur des remèdes numériques."
    },
    {
      id: "formations-ouvertes",
      icon: "🎓",
      category: "Formations",
      date: "À dater",
      title: "Nos formations Word, Excel, Windows et Linux",
      excerpt: "Découvrez nos programmes de formation informatique, adaptés aux débutants comme aux utilisateurs confirmés.",
      body: "H'S DIGITAL BUSINESS propose des formations pratiques aux outils essentiels du numérique.\n\nMicrosoft Word pour maîtriser le traitement de texte.\nMicrosoft Excel pour calculer, analyser et présenter des données.\nWindows pour maîtriser l'environnement le plus répandu.\nLinux pour découvrir un système libre, puissant et gratuit.\n\nChaque formation combine théorie et pratique, avec des objectifs pédagogiques clairs et des compétences concrètes à l'issue du parcours.\n\nConsultez la page Formations pour le détail des programmes et les modalités d'inscription."
    }
  ];

  /* ---------- Valeurs ---------- */
  var VALEURS = [
    { icon: "🚀", title: "Innovation", desc: "Adopter les outils et les idées qui font avancer." },
    { icon: "⭐", title: "Excellence", desc: "Viser la qualité dans chaque service rendu." },
    { icon: "🤝", title: "Accessibilité", desc: "Rendre le numérique accessible à toutes et tous." },
    { icon: "🔄", title: "Évolution continue", desc: "Apprendre, s'adapter et progresser chaque jour." },
    { icon: "❤️", title: "Engagement", desc: "S'investir pleinement aux côtés de nos clients." }
  ];

  /* ---------- Navigation ---------- */
  var NAV = [
    { href: "index.html", label: "Accueil" },
    { href: "a-propos.html", label: "À propos" },
    { href: "services.html", label: "Services" },
    { href: "formations.html", label: "Formations" },
    { href: "produits.html", label: "Produits" },
    { href: "actualites.html", label: "Actualités" },
    { href: "contact.html", label: "Contact" }
  ];

  /* ---------- Fusion avec les données locales (administration) ---------- */
  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (raw) {
        var parsed = JSON.parse(raw);
        // Un tableau vide est une donnée valide (ex. : catalogue vidé depuis l'administration)
        if (Array.isArray(parsed)) return parsed;
        if (parsed && typeof parsed === "object") return parsed;
      }
    } catch (e) { /* stockage indisponible : on garde les valeurs par défaut */ }
    return fallback;
  }

  var data = {
    config: load("hsdb_config", CONFIG),
    services: load("hsdb_services", SERVICES),
    formations: load("hsdb_formations", FORMATIONS),
    produits: load("hsdb_produits", PRODUITS),
    actus: load("hsdb_actus", ACTUS),
    valeurs: VALEURS,
    nav: NAV
  };

  window.HSDB = data;
})();
