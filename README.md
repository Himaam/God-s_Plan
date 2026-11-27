# H'S DIGITAL BUSINESS — Site web officiel

> « Le monde change, évoluons ensemble ! »

Site web institutionnel et commercial, moderne, responsive et évolutif, conçu pour accompagner l'entreprise pendant de nombreuses années.

---

## 1. Choix techniques (et pourquoi)

| Choix | Détail | Avantage | Limite |
|---|---|---|---|
| **Site statique** (HTML + CSS + JavaScript vanilla, sans framework ni build) | Aucune compilation, aucun serveur applicatif requis | Ultra-rapide, sécurisé (pas de base de données exposée), hébergement gratuit ou quasi gratuit, maintenance simple | Pas de back-office serveur : l'administration fonctionne dans le navigateur (voir § 4) |
| **Données centralisées** (`assets/js/data.js`) | Services, formations, produits, actualités et coordonnées en tableaux JavaScript | Ajouter une catégorie = ajouter un objet, sans toucher à l'architecture | Les modifications navigateur doivent être reportées dans ce fichier pour le déploiement (export JSON prévu) |
| **Composants dynamiques** (`assets/js/main.js`) | Header, footer, cartes, filtres et formulaires générés par JavaScript | Un seul endroit pour le design ; cohérence parfaite entre les pages | Nécessite JavaScript pour l'affichage des sections dynamiques |
| **Formulaire sans backend** | Validation complète côté client, enregistrement local, envoi réel par e-mail (`mailto:`) et WhatsApp (`wa.me`) | 100 % fonctionnel dès le premier jour, zéro coût | L'envoi automatique vers une boîte de réception dédiée nécessitera plus tard un service externe (Formspree, Netlify Forms…) |
| **Aucune image lourde** | Illustrations par icônes et CSS, logo en SVG | Chargement instantané, SEO et accessibilité optimisés | Les photos produits pourront être ajoutées plus tard dans les cartes produits |
| **SEO natif** | Balises méta, Open Graph, données structurées JSON-LD, `sitemap.xml`, `robots.txt`, HTML sémantique | Référencement sur les services informatiques, formations bureautiques, impression/photocopie, équipements technologiques | Le référencement progresse avec le contenu publié régulièrement |

**Identité visuelle respectée :** bleu profond `#092B68`, bleu électrique `#0878E8`, orange `#FF7900`, blanc `#FFFFFF`, gris clair `#F1F4F8` ; Montserrat (titres) et Roboto (textes). Le logo officiel doit être déposé dans `assets/img/logo.svg` (un logo SVG de remplacement est fourni en attendant — **ne pas modifier le logo officiel**).

---

## 2. Architecture du projet

```
God-s_Plan/
├── index.html            Accueil (hero, services, valeurs, formations, actualités, CTA)
├── a-propos.html         Qui sommes-nous, histoire, mission, vision, valeurs
├── services.html         4 pôles : bureautique, proximité, formation, matériel
├── formations.html       Programmes Word, Excel, Windows, Linux (extensible)
├── produits.html         Catalogue filtrable par catégorie, sans paiement en ligne
├── actualites.html       Actualités & conseils, filtrables, lecture en fenêtre
├── contact.html          Coordonnées, carte, formulaire validé et fonctionnel
├── mentions-legales.html Mentions légales
├── confidentialite.html  Politique de confidentialité
├── admin.html            Administration (voir § 4)
├── 404.html              Page d'erreur personnalisée
├── robots.txt / sitemap.xml / _headers
└── assets/
    ├── css/style.css     Design system complet (responsive, accessible)
    ├── js/data.js        Contenus : coordonnées, services, formations, produits, actualités
    ├── js/main.js        Header/footer, rendus, filtres, formulaire, animations
    ├── js/admin.js       Logique d'administration
    └── img/              Logo SVG, icône
```

**Principes :** séparation contenus / présentation / fonctionnalités ; structure prête à accueillir de nouveaux secteurs sans refonte ; animations discrètes (`IntersectionObserver`, respect de `prefers-reduced-motion`) ; navigation au clavier, contrastes vérifiés, lien d'évitement.

---

## 3. Mise en route

Aucune installation. Ouvrez `index.html` dans un navigateur, ou servez le dossier avec n'importe quel serveur statique :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

**Déploiement :** déposez les fichiers chez tout hébergeur statique (Netlify, Vercel, GitHub Pages, hébergeur mutualisé…). Remplacez `https://VOTRE-DOMAINE.com` par votre domaine réel dans `sitemap.xml` et `robots.txt` (aucun domaine n'a été inventé : c'est un marqueur à compléter).

---

## 4. Administration

Accès : **`https://votre-domaine/admin.html`** (le lien n'est volontairement pas publié dans le pied de page). Tout y est fonctionnel, sans mot de passe, car les données sont stockées dans le navigateur (`localStorage`) : **protégez cette page par un mot de passe HTTP chez votre hébergeur**, ou retirez-la du déploiement public si vous ne l'utilisez pas.

- **Produits** : ajouter / modifier / supprimer (prix vide = « Prix sur demande »).
- **Actualités** : publier des articles (titre, catégorie, date, résumé, corps).
- **Formations** : ajouter de nouvelles formations (objectifs, compétences, niveau, modalités).
- **Services** : ajouter de nouvelles catégories d'activités.
- **Messages** : consulter les demandes du formulaire de contact et répondre par e-mail.
- **Coordonnées** : renseigner téléphone, WhatsApp, e-mail, adresse, horaires, carte et réseaux sociaux — les mentions « À compléter » disparaissent automatiquement.
- **Sauvegarde** : exporter/importer toutes les données en JSON ; réinitialiser si besoin.

> ⚠️ Les modifications navigateur sont visibles immédiatement sur cet appareil. Pour les rendre permanentes pour tous les visiteurs, exportez le JSON puis reportez les contenus dans `assets/js/data.js` (ou contactez votre développeur).

---

## 5. À compléter par l'entreprise (aucune donnée inventée)

Le site n'invente **aucune** coordonnée, tarif, certification, partenariat ou témoignage. Restent à renseigner via l'administration :

1. Téléphone, WhatsApp Business, adresse physique, e-mail, horaires d'ouverture.
2. URL d'intégration de la carte de localisation.
3. Liens des réseaux sociaux (Facebook, Instagram, LinkedIn, TikTok, YouTube).
4. Prix et disponibilités réels des produits ; photos des produits (optionnel).
5. Dates et contenus réels des actualités (les articles fournis sont des exemples de mise en forme).
6. Dates clés et fondateur dans la section « Notre histoire » (`a-propos.html`).
7. Domaine réel dans `sitemap.xml` / `robots.txt` (marqueur `VOTRE-DOMAINE.com`).
8. Logo officiel définitif dans `assets/img/logo.svg`.

---

## 6. Contrôles effectués (qualité)

| Contrôle | Résultat |
|---|---|
| Validation HTML stricte (`html-validate`, règles recommandées) sur les 11 pages | ✅ 0 erreur |
| Syntaxe JavaScript (`node --check`) sur les 3 fichiers | ✅ valide |
| Parsing CSS complet | ✅ 267 règles, aucune erreur |
| Liens internes et ancres (`services.html#bureautique`, etc.) | ✅ aucun lien cassé |
| Rendu de toutes les sections sur chaque page (tests DOM automatisés) | ✅ services, formations, produits, actualités, valeurs, coordonnées |
| Formulaire : envoi vide, e-mail invalide, consentement manquant, envoi valide | ✅ messages d'erreur, enregistrement, confirmation, réinitialisation |
| Pré-remplissage `?sujet=` depuis les boutons « Renseignements » | ✅ sujet + message pré-remplis |
| Administration : ajout, modification, suppression produit / article / formation / catégorie, sauvegarde JSON | ✅ sans erreur JS |
| Ouverture/fermeture des fenêtres d'article (clic, Échap, focus) et menu mobile (Échap, `aria-expanded`) | ✅ accessible au clavier |
| Accessibilité : contrastes AA sur fonds clairs, lien d'évitement, `aria-live`, focus visible, `prefers-reduced-motion` | ✅ |
| `sitemap.xml`, `robots.txt`, `_headers` (CSP, HSTS, cache), page `404.html` | ✅ prêts pour le déploiement |

---

## 7. Évolutions prévues

- **Boutique électronique** : le catalogue produits est structuré pour accueillir un panier et un paiement en ligne.
- **Envoi d'e-mails automatique** : brancher le formulaire sur un service dédié (Formspree, Netlify Forms, backend léger).
- **Photos et vidéos** : emplacements prévus dans les cartes produits et actualités.
- **Multilingue** : la structure des données permet d'ajouter une seconde langue.
- **Back-office serveur** : si le volume de contenus croît, l'administration navigateur peut migrer vers un CMS (Strapi, WordPress headless…).

---

## 8. Pages et fonctionnalités livrées

- ✅ Accueil avec slogan, texte d'accroche, aperçu des services et actualités, boutons d'action
- ✅ À propos complet (mission, vision, 5 valeurs fondamentales)
- ✅ Services structurés avec boutons « Renseignements » pré-remplis
- ✅ Formations détaillées (objectifs, compétences, niveau, inscription)
- ✅ Catalogue produits filtrable, prix facultatifs, disponibilité, demande de renseignements
- ✅ Actualités filtrables avec lecture intégrale
- ✅ Contact avec formulaire validé (nom, e-mail, sujet, message, consentement), envoi e-mail/WhatsApp réel
- ✅ Administration complète et fonctionnelle
- ✅ Responsive (ordinateur, tablette, smartphone), SEO, accessibilité, performances
- ✅ Pied de page complet (logo, slogan, navigation, services, coordonnées, réseaux, mentions légales, confidentialité)

*H'S DIGITAL BUSINESS — « Le monde change, évoluons ensemble ! »*
