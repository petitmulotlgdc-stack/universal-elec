// ─── DATA ────────────────────────────────────────────────────────────────
const COMPANY = {
  name: "Universal Elec",
  tagline: "Électricité · Réseaux & Fluides · Plomberie",
  address: "Quartier M'tsagani, Rue Fassigny, Angoidra 97630, Mayotte",
  phone: "+262 693 41 51 14",
  phoneDisplay: "+262 693 41 51 14",
  email: "contact@universal-elec.yt",
  hours: [
    { d: "Lundi — Vendredi", h: "07:30 — 12:00 · 14:00 — 17:00" },
    { d: "Samedi", h: "07:30 — 12:00" },
    { d: "Dimanche", h: "Fermé" },
  ],
  founded: "2014",
  siret: "812 504 339 00018",
  rge: "QUALIFELEC E2-C2-V2",
};

const SERVICES = [
  {
    id: "electricite",
    short: "Électricité",
    title: "Électricité générale & courants forts/faibles",
    sub: "Installation, mise aux normes, dépannage 24/7",
    code: "01",
    icon: "bolt",
    intro: "Câblage, tableaux divisionnaires, automatismes, éclairage industriel et tertiaire. Habilitations B2V/BR/BC à jour. Conformité NF C 15-100 et Consuel.",
    prestations: [
      { n: "01", t: "Tableaux & disjoncteurs", d: "Conception et réalisation de TGBT, sous-tableaux, mise en sécurité, sélectivité." },
      { n: "02", t: "Câblage & chemins de câbles", d: "Tirage cuivre/alu, dalles marines, gaines IRL, repérage et étiquetage normalisé." },
      { n: "03", t: "Éclairage technique", d: "LED industrielle IP65, éclairage de sécurité BAES, gestion DALI/KNX." },
      { n: "04", t: "Courants faibles", d: "VDI, fibre optique, contrôle d'accès, vidéosurveillance, alarmes incendie." },
      { n: "05", t: "Photovoltaïque & GE", d: "Panneaux solaires, onduleurs, groupes électrogènes, inverseurs de source." },
      { n: "06", t: "Dépannage & astreinte", d: "Intervention 24/7 sur tout Mayotte, diagnostic, recherche de défaut." },
    ],
    keypoints: ["Habilitations à jour", "Garantie 2 ans", "Devis sous 48 h", "Astreinte 24/7"],
    stat: { n: "1 240", l: "chantiers livrés depuis 2014" },
  },
  {
    id: "reseaux-fluides",
    short: "Réseaux & Fluides",
    title: "Réseaux & fluides industriels",
    sub: "Air comprimé, eau process, fluides spéciaux",
    code: "02",
    icon: "circuit",
    intro: "Études, fabrication et pose de réseaux pour l'industrie, le tertiaire et les collectivités. Tuyauteries inox, cuivre, PER, multicouche, PE-HD. Soudure TIG certifiée.",
    prestations: [
      { n: "01", t: "Air comprimé", d: "Réseaux galva/aluminium, compresseurs, sécheurs, filtration ISO 8573." },
      { n: "02", t: "Eau process & osmose", d: "Boucles inox 316L, surpresseurs, traitement, métrologie." },
      { n: "03", t: "Fluides frigorifiques", d: "Habilitation manipulation des fluides, brasure, climatisation industrielle." },
      { n: "04", t: "Réseaux extérieurs", d: "Adduction PE-HD, regards, vannes de sectionnement, génie civil léger." },
      { n: "05", t: "Désenfumage & VMC", d: "Gaines, ventilateurs, clapets coupe-feu, équilibrage et PV." },
      { n: "06", t: "Maintenance préventive", d: "Contrats annuels, contrôles d'étanchéité, journal de bord." },
    ],
    keypoints: ["Soudure TIG certifiée", "Plans DOE fournis", "Conformité ICPE", "Équipe dédiée BTP"],
    stat: { n: "62 km", l: "de réseaux posés sur l'île" },
  },
  {
    id: "plomberie",
    short: "Plomberie",
    title: "Plomberie sanitaire & chauffage",
    sub: "Eau froide, eau chaude, évacuations, sanitaires",
    code: "03",
    icon: "drop",
    intro: "Conception et pose pour villas, collectifs, hôtels et établissements recevant du public. Du dépannage de fuite à l'équipement complet de salles de bain et locaux techniques.",
    prestations: [
      { n: "01", t: "Distribution sanitaire", d: "Multicouche, PER, cuivre. Alimentation EF/ECS, bouclage, équilibrage." },
      { n: "02", t: "Évacuations & EU/EV", d: "PVC, fonte, regards, ventilation primaire, raccordement assainissement." },
      { n: "03", t: "Chauffe-eau solaires", d: "CESI individuels et collectifs, ballons inox, anti-retour, suivi rendement." },
      { n: "04", t: "Sanitaires PMR", d: "Équipement complet ERP, robinetterie temporisée, conformité accessibilité." },
      { n: "05", t: "Recherche de fuite", d: "Caméra thermique, gaz traceur, détection sans casse, rapport d'expertise." },
      { n: "06", t: "Cuisines pro", d: "Réseaux gaz, bacs dégraisseurs, équipements collectivités." },
    ],
    keypoints: ["Recherche sans casse", "Devis pièce par pièce", "Garantie décennale", "PMR & ERP"],
    stat: { n: "98 %", l: "de fuites localisées sans démolition" },
  },
];

const CATEGORIES = [
  { id: "all", label: "Tout voir" },
  { id: "electricite", label: "Électricité" },
  { id: "eclairage", label: "Éclairage" },
  { id: "plomberie", label: "Plomberie" },
  { id: "outillage", label: "Outillage" },
  { id: "securite", label: "Sécurité" },
  { id: "fluides", label: "Fluides" },
];

const PRODUCTS = [
  { id: "P-001", ref: "DJ-C16-2P", name: "Disjoncteur différentiel 2P 16A 30mA", brand: "Schneider", cat: "electricite", price: 38.90, stockState: "stock", stockQty: 42, delay: "Sous 24 h — retrait Angoidra", blurb: "Protection courbe C, 6kA, conforme NF C 15-100.", swatch: ["#0A1628","#FF6B2B"] },
  { id: "P-002", ref: "CABLE-RO2V-3G2.5", name: "Câble R2V 3G2.5 mm² · couronne 100 m", brand: "Nexans", cat: "electricite", price: 142.00, stockState: "stock", stockQty: 18, delay: "Sous 24 h — retrait Angoidra", blurb: "Câble rigide cuivre, U-1000 R2V, gaine PVC noir.", swatch: ["#0A1628","#142848"] },
  { id: "P-003", ref: "LED-HB-150W", name: "Projecteur LED industriel 150 W IP65", brand: "Sylvania", cat: "eclairage", price: 189.00, stockState: "rupture-fournisseur", stockQty: 0, supplierMarkup: 12, delay: "Réappro fournisseur — 8 à 12 jours ouvrés", blurb: "5000 K, 19 500 lm, lentille 90°. Pour atelier et entrepôt.", swatch: ["#F8F7F4","#0A1628"] },
  { id: "P-004", ref: "PER-16-25M", name: "Tube PER Ø16 mm · couronne 25 m", brand: "Comap", cat: "plomberie", price: 32.50, stockState: "stock", stockQty: 56, delay: "Sous 24 h — retrait Angoidra", blurb: "Tube polyéthylène réticulé pour eau froide et ECS.", swatch: ["#FF6B2B","#DEDAD0"] },
  { id: "P-005", ref: "CESI-200L", name: "Chauffe-eau solaire individuel 200 L", brand: "Giordano", cat: "plomberie", price: 1490.00, stockState: "stock", stockQty: 4, delay: "Livraison sur chantier — 3 jours", blurb: "Système monobloc thermosiphon, capteur 2 m², résistance d'appoint 1500 W.", swatch: ["#142848","#F8F7F4"] },
  { id: "P-006", ref: "PERC-18V", name: "Perceuse-visseuse 18V · coffret 2 batteries", brand: "Bosch Pro", cat: "outillage", price: 289.00, stockState: "stock", stockQty: 9, delay: "Sous 24 h — retrait Angoidra", blurb: "Couple 60 Nm, mandrin auto-serrant, batteries 4.0 Ah.", swatch: ["#0A1628","#FF6B2B"] },
  { id: "P-007", ref: "EPI-CASQ-A", name: "Casque de chantier ventilé · jugulaire", brand: "Petzl", cat: "securite", price: 64.90, stockState: "stock", stockQty: 31, delay: "Sous 24 h — retrait Angoidra", blurb: "EN 397, jugulaire 4 points, mousse confort.", swatch: ["#FF6B2B","#0A1628"] },
  { id: "P-008", ref: "TGBT-12M-IP65", name: "Coffret modulaire 4×12 modules IP65", brand: "Legrand", cat: "electricite", price: 215.00, stockState: "rupture-fournisseur", stockQty: 0, supplierMarkup: 8, delay: "Réappro fournisseur — 7 à 10 jours ouvrés", blurb: "Coffret étanche, porte transparente, fixation murale.", swatch: ["#F8F7F4","#142848"] },
  { id: "P-009", ref: "COMP-200L", name: "Compresseur d'atelier 200 L · 3 CV", brand: "Atlas Copco", cat: "fluides", price: 949.00, stockState: "rupture", stockQty: 0, delay: "Indisponible — nous contacter", blurb: "Cuve 200 L, débit 380 l/min, 10 bar.", swatch: ["#0A1628","#6B7689"] },
  { id: "P-010", ref: "RUBAN-LED-5M", name: "Ruban LED 24V 5 m · IP67", brand: "Philips", cat: "eclairage", price: 78.00, stockState: "stock", stockQty: 22, delay: "Sous 24 h — retrait Angoidra", blurb: "Blanc neutre 4000 K, 14.4 W/m, alimentation incluse.", swatch: ["#F8F7F4","#FF6B2B"] },
  { id: "P-011", ref: "DETECT-FUITE", name: "Détecteur de fuite à gaz traceur", brand: "Sewerin", cat: "outillage", price: 1290.00, stockState: "rupture-fournisseur", stockQty: 0, supplierMarkup: 10, delay: "Réappro fournisseur — 10 à 14 jours ouvrés", blurb: "Détection sans casse, sensibilité 1 ppm hydrogène.", swatch: ["#142848","#FF6B2B"] },
  { id: "P-012", ref: "VANNE-DN50", name: "Vanne papillon DN50 · corps fonte", brand: "Comap", cat: "fluides", price: 86.00, stockState: "stock", stockQty: 14, delay: "Sous 24 h — retrait Angoidra", blurb: "PN16, manette aluminium, pour eau froide et air.", swatch: ["#0A1628","#F8F7F4"] },
];

const TESTIMONIALS = [
  { who: "Mairie de Pamandzi", role: "Marché public · éclairage scolaire", q: "Livraison du marché en avance sur le planning. Dossiers DOE impeccables, réception sans réserve.", code: "MP-2024-091" },
  { who: "Hôtel Sakouli", role: "Rénovation complète plomberie", q: "Coordination exemplaire avec les autres corps d'état. Aucune fermeture supplémentaire de l'établissement.", code: "HS-2025-014" },
  { who: "Bouygues Bâtiment OI", role: "Lot CFO/CFA · résidence collective", q: "Sérieux, qualité d'exécution et respect des phases. Notre référence Universal Elec sur Mayotte.", code: "BB-2025-007" },
];

const STATS = [
  { n: "12", u: "ans", l: "implantés à Mayotte" },
  { n: "1 240", u: "+", l: "chantiers livrés" },
  { n: "24/7", u: "", l: "astreinte continue" },
  { n: "48 h", u: "", l: "devis chiffré" },
];

const PROCESS = [
  { n: "01", t: "Visite & relevé", d: "Métré sur site, identification des contraintes techniques et réglementaires.", icon: "compass" },
  { n: "02", t: "Étude & devis", d: "Note de calcul, schéma unifilaire, chiffrage poste par poste sous 48 h.", icon: "ruler" },
  { n: "03", t: "Réalisation", d: "Pose par équipes habilitées, suivi de chantier hebdomadaire, coordination.", icon: "wrench" },
  { n: "04", t: "Réception & SAV", d: "Essais, PV de mise en service, dossier DOE numérique, garantie 2 ans + décennale.", icon: "shield-check" },
];

window.UE_DATA = { COMPANY, SERVICES, CATEGORIES, PRODUCTS, TESTIMONIALS, STATS, PROCESS };
