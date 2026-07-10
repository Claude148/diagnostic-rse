// Onglets de la démarche RSE + état des modules + import/export JSON
// La démarche se déroule de gauche à droite : état des lieux → plan d'actions.

import React from "react";

// Onglets de premier niveau. Le diagnostic existant devient l'onglet 01.
export const TABS = [
  { id: "diagnostic", num: "01", label: "Diagnostic", short: "Diagnostic" },
  {
    id: "materialite",
    num: "02",
    label: "Matérialité",
    short: "Matérialité",
    phase: "Phase 1",
    desc: "Matrice de double matérialité (impact sociétal × importance financière). Enjeux pré-remplis à partir du croisement ISO 26000 / ESRS (CSRD) / SASB, avec la maturité issue du diagnostic affichée à côté de chaque enjeu.",
  },
  {
    id: "parties-prenantes",
    num: "03",
    label: "Parties prenantes",
    short: "Parties prenantes",
    phase: "Phase 2",
    desc: "Matrice de Mendelow (pouvoir × intérêt). Ajout/suppression de parties prenantes et stratégie relationnelle déduite du quadrant.",
  },
  {
    id: "plan-actions",
    num: "04",
    label: "Plan d'actions",
    short: "Plan d'actions",
    phase: "Phase 3",
    desc: "Fiches actions : question centrale ISO 26000 liée, objectif + indicateur (suggestions ESRS), pilote, échéance, statut et cadrage des ressources TOHE (Temps, Organisation, Humain, Équipement).",
  },
  {
    id: "priorisation",
    num: "05",
    label: "Priorisation",
    short: "Priorisation",
    phase: "Phase 4",
    desc: "Matrice impact × effort alimentée par vos actions : quick wins, projets de fond, à planifier, à éviter.",
  },
  {
    id: "synthese",
    num: "06",
    label: "Synthèse",
    short: "Synthèse",
    phase: "Phase 5",
    desc: "Consolidation : score global, enjeux matériels prioritaires, parties prenantes clés, feuille de route triée par priorité. Prête pour la soutenance, avec impression PDF.",
  },
];

export const TAB_IDS = TABS.map((t) => t.id);

// État par défaut des modules complémentaires au diagnostic.
export const EMPTY_MODULES = {
  materiality: [],
  stakeholders: [],
  actions: [],
};

// Fusionne un objet modules partiel (issu du stockage) avec la forme complète.
export function normalizeModules(modules) {
  return { ...EMPTY_MODULES, ...(modules || {}) };
}

const EXPORT_VERSION = 2;

// Sérialise l'intégralité de l'avancement en objet JSON portable.
export function buildExport({ orgName, sector, scores, modules }) {
  return {
    app: "diagnostic-rse",
    version: EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    orgName,
    sector,
    scores: scores || {},
    modules: normalizeModules(modules),
  };
}

// Déclenche le téléchargement d'un fichier JSON dans le navigateur.
export function downloadExport(data) {
  const payload = buildExport(data);
  const stamp = new Date().toISOString().slice(0, 10);
  const slug = (payload.orgName || "organisation")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `diagnostic-rse-${slug || "organisation"}-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Parse et valide un export JSON. Renvoie { orgName, sector, scores, modules }.
export function parseImport(text) {
  const raw = JSON.parse(text);
  if (!raw || typeof raw !== "object") throw new Error("Fichier illisible.");
  if (raw.app && raw.app !== "diagnostic-rse") {
    throw new Error("Ce fichier ne provient pas du Diagnostic RSE.");
  }
  return {
    orgName: typeof raw.orgName === "string" ? raw.orgName : undefined,
    sector: typeof raw.sector === "string" ? raw.sector : undefined,
    scores: raw.scores && typeof raw.scores === "object" ? raw.scores : {},
    modules: normalizeModules(raw.modules),
  };
}

// Panneau affiché pour les onglets pas encore implémentés (roadmap in-app).
export function PlaceholderTab({ tab }) {
  return (
    <div data-screen-label={`placeholder-${tab.id}`}>
      <div className="toolbar">
        <div className="crumbs">
          Démarche RSE <span className="sep">/</span> {tab.label}
        </div>
      </div>
      <div className="placeholder-tab">
        <div className="placeholder-num serif">{tab.num}</div>
        <h1 className="placeholder-title serif">{tab.label}</h1>
        <p className="placeholder-desc">{tab.desc}</p>
        <div className="placeholder-badge">
          <span className="dot"></span>
          Module à venir · {tab.phase}
        </div>
      </div>
    </div>
  );
}
