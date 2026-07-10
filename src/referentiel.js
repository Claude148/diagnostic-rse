// Référentiel métier : croisement ISO 26000 ↔ ESRS (CSRD) ↔ SASB.
// Sert de base aux enjeux pré-remplis de la matrice de double matérialité.
//
// - isoThemeId : rattachement à une question centrale ISO 26000 (pour lire la
//   maturité issue du diagnostic à côté de chaque enjeu).
// - esrs / esrsLabel : norme européenne de reporting durable correspondante.
// - indicator : indicateur ESRS suggéré (repris dans le plan d'actions).
// - sasb : enjeu jugé MATÉRIEL par le SASB pour le secteur « Fret aérien et
//   logistique » (6 enjeux sur 26). Pré-positionnés « fort » dans la matrice.
// - x : importance pour l'entreprise (risques/opportunités — matérialité financière) 0-100
// - y : importance pour les parties prenantes (impact sociétal/environnemental) 0-100

export const SEED_ENJEUX = [
  {
    id: "ges-climat",
    label: "Émissions de GES & climat",
    isoThemeId: "environnement",
    esrs: "E1",
    esrsLabel: "Changement climatique",
    indicator: "E1-6 · GES scopes 1, 2 & 3",
    sasb: true,
    x: 78,
    y: 85,
  },
  {
    id: "qualite-air",
    label: "Qualité de l'air (NOx, SOx, particules)",
    isoThemeId: "environnement",
    esrs: "E2",
    esrsLabel: "Pollution",
    indicator: "E2-4 · pollution de l'air",
    sasb: true,
    x: 58,
    y: 72,
  },
  {
    id: "sante-securite",
    label: "Santé & sécurité au travail",
    isoThemeId: "travail",
    esrs: "S1",
    esrsLabel: "Personnel de l'entreprise",
    indicator: "S1-14 · santé & sécurité",
    sasb: true,
    x: 82,
    y: 75,
  },
  {
    id: "pratiques-emploi",
    label: "Conditions & pratiques d'emploi (chauffeurs, sous-traitance)",
    isoThemeId: "travail",
    esrs: "S1",
    esrsLabel: "Personnel de l'entreprise",
    indicator: "S1-6/7 · effectifs & non-salariés",
    sasb: true,
    x: 66,
    y: 64,
  },
  {
    id: "chaine-appro",
    label: "Chaîne d'approvisionnement & achats responsables",
    isoThemeId: "loyaute",
    esrs: "S2",
    esrsLabel: "Travailleurs de la chaîne de valeur",
    indicator: "S2-5 · cibles chaîne de valeur",
    sasb: true,
    x: 72,
    y: 57,
  },
  {
    id: "incidents-critiques",
    label: "Sécurité & gestion des incidents critiques (transport)",
    isoThemeId: "communautes",
    esrs: "S3",
    esrsLabel: "Communautés affectées",
    indicator: "Taux d'accidents / incidents graves",
    sasb: true,
    x: 69,
    y: 49,
  },
  {
    id: "energie",
    label: "Énergie & sobriété",
    isoThemeId: "environnement",
    esrs: "E1",
    esrsLabel: "Changement climatique",
    indicator: "E1-5 · consommation & mix énergétique",
    sasb: false,
    x: 54,
    y: 45,
  },
  {
    id: "economie-circulaire",
    label: "Économie circulaire & déchets",
    isoThemeId: "environnement",
    esrs: "E5",
    esrsLabel: "Utilisation des ressources & économie circulaire",
    indicator: "E5-5 · ressources sortantes",
    sasb: false,
    x: 47,
    y: 53,
  },
  {
    id: "eau",
    label: "Eau & ressources marines",
    isoThemeId: "environnement",
    esrs: "E3",
    esrsLabel: "Eau et ressources marines",
    indicator: "E3-4 · consommation d'eau",
    sasb: false,
    x: 29,
    y: 32,
  },
  {
    id: "biodiversite",
    label: "Biodiversité & artificialisation des sols",
    isoThemeId: "environnement",
    esrs: "E4",
    esrsLabel: "Biodiversité et écosystèmes",
    indicator: "E4-5 · état des écosystèmes",
    sasb: false,
    x: 33,
    y: 44,
  },
  {
    id: "ethique-anticorruption",
    label: "Éthique des affaires & anti-corruption",
    isoThemeId: "gouvernance",
    esrs: "G1",
    esrsLabel: "Conduite des affaires",
    indicator: "G1-4 · corruption & pots-de-vin",
    sasb: false,
    x: 51,
    y: 39,
  },
  {
    id: "donnees-clients",
    label: "Protection des données & vie privée clients",
    isoThemeId: "consommateurs",
    esrs: "S4",
    esrsLabel: "Consommateurs et utilisateurs finaux",
    indicator: "S4 · protection de la vie privée",
    sasb: false,
    x: 44,
    y: 35,
  },
];

// Métadonnées des 4 quadrants de la matrice de double matérialité.
export const QUADRANTS = {
  prioritaire: {
    label: "Enjeux prioritaires",
    hint: "Fort pour l'entreprise ET les parties prenantes — cœur de la stratégie RSE / du reporting CSRD.",
  },
  "attentes-pp": {
    label: "Attentes des parties prenantes",
    hint: "Fort impact attendu par les parties prenantes, enjeu financier plus limité — à surveiller et dialoguer.",
  },
  gestion: {
    label: "Enjeux de gestion interne",
    hint: "Fort enjeu pour l'entreprise, moindre attente sociétale — à piloter en interne.",
  },
  veille: {
    label: "À surveiller",
    hint: "Faible des deux côtés aujourd'hui — veille et réévaluation périodique.",
  },
};

// Classe un enjeu dans un quadrant selon ses coordonnées (seuil à 50).
export function quadrantOf(x, y) {
  const hi = 50;
  if (x >= hi && y >= hi) return "prioritaire";
  if (x < hi && y >= hi) return "attentes-pp";
  if (x >= hi && y < hi) return "gestion";
  return "veille";
}

// Copie fraîche des enjeux du référentiel (pour initialiser l'état).
export function seedMateriality() {
  return SEED_ENJEUX.map((e) => ({ ...e, enabled: true }));
}

// Indicateurs ESRS suggérés par question centrale ISO 26000 (plan d'actions).
export const ESRS_INDICATORS = {
  gouvernance: [
    "G1-4 · corruption & pots-de-vin",
    "G1-5 · influence politique & lobbying",
    "G1-6 · pratiques de paiement fournisseurs",
    "Part de la rémunération dirigeants indexée RSE",
  ],
  "droits-homme": [
    "S1-17 · cas & plaintes droits humains",
    "S1-9 · métriques de diversité",
    "S1-12 · emploi des personnes handicapées",
    "S2-5 · cibles chaîne de valeur",
  ],
  travail: [
    "S1-14 · santé & sécurité (TF / TG)",
    "S1-6/7 · effectifs & non-salariés",
    "S1-13 · formation & compétences",
    "S1-16 · écart de rémunération F/H",
    "S1-8 · dialogue social & négociation collective",
  ],
  environnement: [
    "E1-6 · GES scopes 1, 2 & 3",
    "E1-5 · consommation & mix énergétique",
    "E2-4 · pollution de l'air / eau / sol",
    "E3-4 · consommation d'eau",
    "E4-5 · état des écosystèmes",
    "E5-5 · ressources sortantes & déchets",
  ],
  loyaute: [
    "S2-5 · travailleurs de la chaîne de valeur",
    "G1-6 · pratiques de paiement",
    "G1-4 · anti-corruption",
    "% d'achats évalués sur critères RSE",
  ],
  consommateurs: [
    "S4-5 · cibles consommateurs & utilisateurs",
    "S4 · protection de la vie privée",
    "S4 · santé & sécurité des produits/services",
    "NPS / taux de réclamations traitées",
  ],
  communautes: [
    "S3-5 · cibles communautés affectées",
    "Taux d'accidents / incidents graves",
    "Part d'achats & d'emplois locaux (< 100 km)",
    "Budget mécénat / jours de mécénat de compétences",
  ],
};

export function esrsIndicatorsForTheme(isoThemeId) {
  return ESRS_INDICATORS[isoThemeId] || [];
}
