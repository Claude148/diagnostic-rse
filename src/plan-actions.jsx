// Onglet Plan d'actions — fiches actions de la démarche RSE.
// Champs : intitulé, question centrale ISO 26000 liée, objectif + indicateur
// (suggestions ESRS), pilote, échéance, statut, ressources TOHE (Temps,
// Organisation, Humain, Équipement), et impact/effort (alimentent la Priorisation).

import React from "react";
import { ISO26000 } from "./data.js";
import { generateRecommendations } from "./components.jsx";
import { esrsIndicatorsForTheme, quadrantOf } from "./referentiel.js";

export const STATUTS = [
  { id: "a-faire", label: "À faire", color: "var(--ink-4)" },
  { id: "en-cours", label: "En cours", color: "var(--accent)" },
  { id: "en-attente", label: "En attente", color: "var(--warn)" },
  { id: "termine", label: "Terminé", color: "#3f9c6a" },
];
const statutMeta = (id) => STATUTS.find((s) => s.id === id) || STATUTS[0];

const TOHE = [
  { key: "temps", label: "Temps", ph: "ex. 3 j/mois pendant 6 mois" },
  { key: "organisation", label: "Organisation", ph: "ex. pilotage service QSE + CODIR" },
  { key: "humain", label: "Humain", ph: "ex. 1 référent + appui externe" },
  { key: "equipement", label: "Équipement", ph: "ex. logiciel bilan carbone" },
];

function themeById(id) {
  return ISO26000.find((t) => t.id === id);
}

let uid = 0;
export function createAction(partial = {}) {
  uid += 1;
  return {
    id: `act-${Date.now().toString(36)}-${uid}`,
    title: "",
    isoThemeId: "environnement",
    materialityId: null,
    objectif: "",
    indicateur: "",
    pilote: "",
    echeance: "",
    statut: "a-faire",
    impact: 50,
    effort: 50,
    tohe: { temps: "", organisation: "", humain: "", equipement: "" },
    ...partial,
  };
}

// Pont : génère des actions à partir des faiblesses du diagnostic.
export function actionsFromWeaknesses(scores) {
  return generateRecommendations(scores, "synthetic").map((r) =>
    createAction({
      title: r.title,
      isoThemeId: r.themeId,
      objectif: r.body,
      indicateur: esrsIndicatorsForTheme(r.themeId)[0] || "",
      statut: "a-faire",
      impact: r.priority === "high" ? 82 : r.priority === "med" ? 62 : 42,
      effort: 45,
      echeance: "",
    })
  );
}

// Pont : génère des actions à partir des enjeux matériels prioritaires.
export function actionsFromMateriality(materiality) {
  return (materiality || [])
    .filter((e) => e.enabled !== false && quadrantOf(e.x, e.y) === "prioritaire")
    .map((e) =>
      createAction({
        title: `Feuille de route — ${e.label}`,
        isoThemeId: e.isoThemeId,
        materialityId: e.id,
        indicateur: e.indicator || esrsIndicatorsForTheme(e.isoThemeId)[0] || "",
        impact: 78,
        effort: 50,
      })
    );
}

export function PlanActionsView({ actions, onChange, scores, materiality }) {
  const [selectedId, setSelectedId] = React.useState(null);
  const selected = actions.find((a) => a.id === selectedId) || null;

  const update = (id, patch) =>
    onChange(actions.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  const updateTohe = (id, key, val) => {
    const a = actions.find((x) => x.id === id);
    update(id, { tohe: { ...a.tohe, [key]: val } });
  };
  const add = (partial) => {
    const a = createAction(partial);
    onChange([...actions, a]);
    setSelectedId(a.id);
  };
  const remove = (id) => {
    onChange(actions.filter((a) => a.id !== id));
    if (selectedId === id) setSelectedId(null);
  };
  const appendMany = (list) => {
    if (!list.length) return;
    const existing = new Set(actions.map((a) => a.title));
    const fresh = list.filter((a) => !existing.has(a.title));
    onChange([...actions, ...fresh]);
  };

  const hasScores = scores && Object.keys(scores).length > 0;
  const prioCount = (materiality || []).filter(
    (e) => e.enabled !== false && quadrantOf(e.x, e.y) === "prioritaire"
  ).length;

  if (actions.length === 0) {
    return (
      <div data-screen-label="plan-actions">
        <div className="toolbar">
          <div className="crumbs">Démarche RSE <span className="sep">/</span> Plan d'actions</div>
        </div>
        <div className="mat-empty">
          <div className="mat-empty-icon serif">04</div>
          <h1 className="serif mat-empty-title">Plan d'actions RSE</h1>
          <p className="mat-empty-desc">
            Formalisez vos actions : objectif, indicateur <strong>ESRS</strong>, pilote, échéance,
            statut et ressources <strong>TOHE</strong>. Elles alimenteront ensuite la matrice de
            priorisation (impact × effort).
          </p>
          <div className="pa-empty-actions">
            <button className="btn btn-accent" onClick={() => add({})}>+ Nouvelle action</button>
            {hasScores && (
              <button className="btn" onClick={() => appendMany(actionsFromWeaknesses(scores))}>
                Générer depuis les faiblesses du diagnostic
              </button>
            )}
            {prioCount > 0 && (
              <button className="btn" onClick={() => appendMany(actionsFromMateriality(materiality))}>
                Générer depuis les enjeux prioritaires ({prioCount})
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const counts = actions.reduce((acc, a) => {
    acc[a.statut] = (acc[a.statut] || 0) + 1;
    return acc;
  }, {});

  return (
    <div data-screen-label="plan-actions">
      <div className="toolbar">
        <div className="crumbs">Démarche RSE <span className="sep">/</span> Plan d'actions</div>
        <div className="actions-row">
          {hasScores && (
            <button className="btn btn-ghost" onClick={() => appendMany(actionsFromWeaknesses(scores))}>+ Diagnostic</button>
          )}
          {prioCount > 0 && (
            <button className="btn btn-ghost" onClick={() => appendMany(actionsFromMateriality(materiality))}>+ Matérialité</button>
          )}
          <button className="btn btn-accent" onClick={() => add({})}>+ Nouvelle action</button>
        </div>
      </div>

      <header className="mat-header">
        <div>
          <div className="detail-eyebrow">Plan d'actions · pilotage de la démarche</div>
          <h1 className="detail-title serif">Fiches actions</h1>
          <p className="detail-desc">
            Chaque action est reliée à une question centrale ISO 26000 et cadrée par ses ressources
            TOHE. Renseignez l'impact et l'effort : ils positionnent l'action dans la matrice de
            <em> priorisation</em>.
          </p>
        </div>
        <div className="pa-status-summary">
          {STATUTS.map((s) => (
            <div key={s.id} className="pa-status-count">
              <span className="pa-status-dot" style={{ background: s.color }} />
              <b>{counts[s.id] || 0}</b> {s.label}
            </div>
          ))}
        </div>
      </header>

      <div className="pa-layout">
        {/* Liste des actions */}
        <div className="pa-list">
          {actions.map((a, i) => {
            const theme = themeById(a.isoThemeId);
            const st = statutMeta(a.statut);
            return (
              <button
                key={a.id}
                className={`pa-card ${a.id === selectedId ? "sel" : ""}`}
                onClick={() => setSelectedId(a.id)}
                style={{ "--theme-color": theme ? theme.color : "var(--accent)" }}
              >
                <div className="pa-card-top">
                  <span className="pa-card-num serif">{String(i + 1).padStart(2, "0")}</span>
                  <span className="pa-card-statut" style={{ "--st": st.color }}>{st.label}</span>
                </div>
                <div className="pa-card-title">{a.title || "Action sans titre"}</div>
                <div className="pa-card-meta">
                  {theme && <span className="pa-card-iso">{theme.code}</span>}
                  {a.pilote && <span>· {a.pilote}</span>}
                  {a.echeance && <span>· {a.echeance}</span>}
                </div>
              </button>
            );
          })}
        </div>

        {/* Éditeur */}
        <div className="pa-editor">
          {selected ? (
            <ActionEditor
              action={selected}
              onField={(patch) => update(selected.id, patch)}
              onTohe={(k, v) => updateTohe(selected.id, k, v)}
              onRemove={() => remove(selected.id)}
            />
          ) : (
            <div className="mat-side-empty">
              <p className="mat-side-hint">
                Sélectionnez une action pour l'éditer, ou créez-en une nouvelle. Les champs
                <em> impact</em> et <em>effort</em> alimentent la matrice de priorisation.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ActionEditor({ action, onField, onTohe, onRemove }) {
  const theme = themeById(action.isoThemeId);
  const suggestions = esrsIndicatorsForTheme(action.isoThemeId);
  const listId = `esrs-${action.id}`;

  return (
    <div className="pa-form">
      <input
        className="pa-title-input serif"
        value={action.title}
        placeholder="Intitulé de l'action"
        onChange={(e) => onField({ title: e.target.value })}
      />

      <div className="pa-grid-2">
        <label className="pa-field">
          <span>Question centrale ISO 26000</span>
          <select className="sector-select" value={action.isoThemeId}
                  onChange={(e) => onField({ isoThemeId: e.target.value })}>
            {ISO26000.map((t) => <option key={t.id} value={t.id}>{t.code} · {t.short}</option>)}
          </select>
        </label>
        <label className="pa-field">
          <span>Statut</span>
          <select className="sector-select" value={action.statut}
                  onChange={(e) => onField({ statut: e.target.value })}>
            {STATUTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </label>
      </div>

      <label className="pa-field">
        <span>Objectif</span>
        <textarea className="pa-textarea" rows={2} value={action.objectif}
                  placeholder="Résultat visé, cible mesurable…"
                  onChange={(e) => onField({ objectif: e.target.value })} />
      </label>

      <label className="pa-field">
        <span>Indicateur de suivi {theme && <em className="pa-hint">— suggestions ESRS {theme.code}</em>}</span>
        <input className="pa-input" list={listId} value={action.indicateur}
               placeholder="ex. E1-6 · GES scopes 1-2-3"
               onChange={(e) => onField({ indicateur: e.target.value })} />
        <datalist id={listId}>
          {suggestions.map((s) => <option key={s} value={s} />)}
        </datalist>
      </label>

      <div className="pa-grid-2">
        <label className="pa-field">
          <span>Pilote</span>
          <input className="pa-input" value={action.pilote} placeholder="Responsable / service"
                 onChange={(e) => onField({ pilote: e.target.value })} />
        </label>
        <label className="pa-field">
          <span>Échéance</span>
          <input className="pa-input" type="month" value={action.echeance}
                 onChange={(e) => onField({ echeance: e.target.value })} />
        </label>
      </div>

      <div className="pa-sliders">
        <label className="mat-slider-row">
          <span>Impact <b>{action.impact}</b></span>
          <input type="range" min="0" max="100" value={action.impact}
                 onChange={(e) => onField({ impact: Number(e.target.value) })} />
        </label>
        <label className="mat-slider-row">
          <span>Effort <b>{action.effort}</b></span>
          <input type="range" min="0" max="100" value={action.effort}
                 onChange={(e) => onField({ effort: Number(e.target.value) })} />
        </label>
      </div>

      <div className="pa-tohe">
        <div className="pa-tohe-head">Ressources · TOHE</div>
        <div className="pa-grid-2">
          {TOHE.map((f) => (
            <label className="pa-field" key={f.key}>
              <span>{f.label}</span>
              <input className="pa-input" value={action.tohe[f.key]} placeholder={f.ph}
                     onChange={(e) => onTohe(f.key, e.target.value)} />
            </label>
          ))}
        </div>
      </div>

      <button className="btn btn-ghost mat-remove" onClick={onRemove}>Supprimer cette action</button>
    </div>
  );
}
