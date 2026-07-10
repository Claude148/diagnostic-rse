// Onglet Priorisation — matrice impact × effort des actions.
// Axe X : effort (charge / difficulté de mise en œuvre).
// Axe Y : impact (bénéfice RSE attendu).
// Les points sont les actions du plan (Phase 3). Les déplacer (drag + curseurs
// + clavier) réécrit l'impact et l'effort de la fiche action correspondante
// (synchronisation bidirectionnelle avec l'onglet Plan d'actions).

import React from "react";
import { ISO26000 } from "./data.js";
import { STATUTS } from "./plan-actions.jsx";

const PX = 20, PY = 8, PW = 96, PH = 96;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const toCx = (x) => PX + (x / 100) * PW;
const toCy = (y) => PY + (1 - y / 100) * PH;

const themeById = (id) => ISO26000.find((t) => t.id === id);
const statutMeta = (id) => STATUTS.find((s) => s.id === id) || STATUTS[0];

export const PRIO_QUADRANTS = {
  "quick-wins": {
    label: "Quick wins",
    hint: "Fort impact, faible effort — à lancer en priorité pour des résultats rapides.",
    color: "#3f9c6a",
  },
  "projets-fond": {
    label: "Projets de fond",
    hint: "Fort impact, effort élevé — à planifier et sécuriser (ressources, jalons).",
    color: "var(--accent)",
  },
  "a-planifier": {
    label: "À planifier",
    hint: "Faible impact, faible effort — gains secondaires, à traiter quand le temps le permet.",
    color: "#2a7fa0",
  },
  "a-eviter": {
    label: "À éviter / différer",
    hint: "Faible impact, effort élevé — peu rentable : reconsidérer, réduire ou différer.",
    color: "var(--ink-4)",
  },
};

export function prioQuadrant(impact, effort) {
  const hi = 50;
  if (impact >= hi && effort < hi) return "quick-wins";
  if (impact >= hi && effort >= hi) return "projets-fond";
  if (impact < hi && effort < hi) return "a-planifier";
  return "a-eviter";
}

export function PrioritizationView({ actions, onChange, onGoTo }) {
  const plotRef = React.useRef(null);
  const [selectedId, setSelectedId] = React.useState(null);
  const draggingRef = React.useRef(null);

  const selected = actions.find((a) => a.id === selectedId) || null;

  const setPos = (id, effort, impact) =>
    onChange(
      actions.map((a) =>
        a.id === id
          ? { ...a, effort: clamp(Math.round(effort), 0, 100), impact: clamp(Math.round(impact), 0, 100) }
          : a
      )
    );

  const valueFromEvent = (e) => {
    const rect = plotRef.current.getBoundingClientRect();
    const effort = ((e.clientX - rect.left) / rect.width) * 100;
    const impact = (1 - (e.clientY - rect.top) / rect.height) * 100;
    return { effort: clamp(effort, 0, 100), impact: clamp(impact, 0, 100) };
  };

  React.useEffect(() => {
    const onMove = (e) => {
      if (!draggingRef.current) return;
      const { effort, impact } = valueFromEvent(e);
      setPos(draggingRef.current, effort, impact);
    };
    const onUp = () => { draggingRef.current = null; };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [actions]);

  const onPointDown = (e, id) => {
    e.preventDefault();
    setSelectedId(id);
    draggingRef.current = id;
  };
  const onPointKeyDown = (e, a) => {
    const step = e.shiftKey ? 10 : 2;
    let de = 0, di = 0;
    if (e.key === "ArrowLeft") de = -step;
    else if (e.key === "ArrowRight") de = step;
    else if (e.key === "ArrowUp") di = step;
    else if (e.key === "ArrowDown") di = -step;
    else return;
    e.preventDefault();
    setPos(a.id, a.effort + de, a.impact + di);
  };

  if (actions.length === 0) {
    return (
      <div data-screen-label="priorisation">
        <div className="toolbar">
          <div className="crumbs">Démarche RSE <span className="sep">/</span> Priorisation</div>
        </div>
        <div className="mat-empty">
          <div className="mat-empty-icon serif">05</div>
          <h1 className="serif mat-empty-title">Priorisation des actions</h1>
          <p className="mat-empty-desc">
            La matrice <strong>impact × effort</strong> se construit à partir de vos actions.
            Commencez par créer des fiches dans le plan d'actions, puis revenez ici pour les
            positionner et repérer vos <strong>quick wins</strong>.
          </p>
          {onGoTo && (
            <button className="btn btn-accent" onClick={() => onGoTo("plan-actions")}>
              Aller au plan d'actions
            </button>
          )}
        </div>
      </div>
    );
  }

  const counts = actions.reduce((acc, a) => {
    const q = prioQuadrant(a.impact, a.effort);
    acc[q] = (acc[q] || 0) + 1;
    return acc;
  }, {});

  return (
    <div data-screen-label="priorisation">
      <div className="toolbar">
        <div className="crumbs">Démarche RSE <span className="sep">/</span> Priorisation</div>
        {onGoTo && (
          <div className="actions-row">
            <button className="btn btn-ghost" onClick={() => onGoTo("plan-actions")}>Voir les fiches</button>
          </div>
        )}
      </div>

      <header className="mat-header">
        <div>
          <div className="detail-eyebrow">Priorisation · matrice impact × effort</div>
          <h1 className="detail-title serif">Où concentrer les efforts</h1>
          <p className="detail-desc">
            Chaque point est une action du plan. Faites-la glisser (ou utilisez les curseurs / les
            flèches) pour ajuster son <em>impact</em> (axe vertical) et son <em>effort</em> (axe
            horizontal). <strong>Ces réglages mettent à jour la fiche action</strong> correspondante.
          </p>
        </div>
      </header>

      <div className="mat-layout">
        <div className="mat-plot-card">
          <svg viewBox="0 0 124 124" className="mat-svg" role="img" aria-label="Matrice impact-effort">
            <rect x={PX} y={PY} width={PW / 2} height={PH / 2} className="q q-quick-wins" />
            <rect x={PX + PW / 2} y={PY} width={PW / 2} height={PH / 2} className="q q-projets-fond" />
            <rect x={PX} y={PY + PH / 2} width={PW / 2} height={PH / 2} className="q q-a-planifier" />
            <rect x={PX + PW / 2} y={PY + PH / 2} width={PW / 2} height={PH / 2} className="q q-a-eviter" />

            <rect ref={plotRef} x={PX} y={PY} width={PW} height={PH} className="mat-frame" />
            <line x1={PX + PW / 2} y1={PY} x2={PX + PW / 2} y2={PY + PH} className="mat-mid" />
            <line x1={PX} y1={PY + PH / 2} x2={PX + PW} y2={PY + PH / 2} className="mat-mid" />

            <text x={PX + PW * 0.25} y={PY + 6} className="q-label">Quick wins</text>
            <text x={PX + PW * 0.75} y={PY + 6} className="q-label">Projets de fond</text>
            <text x={PX + PW * 0.25} y={PY + PH - 3} className="q-label">À planifier</text>
            <text x={PX + PW * 0.75} y={PY + PH - 3} className="q-label">À éviter</text>

            {actions.map((a, i) => {
              const q = prioQuadrant(a.impact, a.effort);
              const isSel = a.id === selectedId;
              return (
                <g key={a.id} className={`mat-point ${isSel ? "sel" : ""}`}
                   tabIndex={0} role="button"
                   aria-label={`${a.title || "Action"}. Impact ${a.impact}, effort ${a.effort}. Flèches pour déplacer.`}
                   onKeyDown={(ev) => onPointKeyDown(ev, a)}
                   onFocus={() => setSelectedId(a.id)}
                   onPointerDown={(ev) => onPointDown(ev, a.id)}>
                  <circle cx={toCx(a.effort)} cy={toCy(a.impact)} r={isSel ? 4.4 : 3.6}
                          fill={PRIO_QUADRANTS[q].color} className="mat-dot" />
                  <text x={toCx(a.effort)} y={toCy(a.impact) - 5} className="mat-dot-label" textAnchor="middle">
                    {i + 1}
                  </text>
                </g>
              );
            })}

            <text x={PX + PW / 2} y={122} className="axis-title" textAnchor="middle">
              Effort de mise en œuvre →
            </text>
            <text x={6} y={PY + PH / 2} className="axis-title" textAnchor="middle"
                  transform={`rotate(-90 6 ${PY + PH / 2})`}>
              Impact RSE →
            </text>
          </svg>
        </div>

        <div className="mat-side">
          {selected ? (
            <div className="mat-detail">
              <div className="mat-detail-head">
                <span className="mat-index" style={{ background: PRIO_QUADRANTS[prioQuadrant(selected.impact, selected.effort)].color }}>
                  {actions.findIndex((a) => a.id === selected.id) + 1}
                </span>
                <div className="mat-detail-title serif">{selected.title || "Action sans titre"}</div>
              </div>

              <div className="mat-tags">
                {themeById(selected.isoThemeId) && (
                  <span className="mat-tag iso" style={{ "--tag": themeById(selected.isoThemeId).color }}>
                    {themeById(selected.isoThemeId).code} · {themeById(selected.isoThemeId).short}
                  </span>
                )}
                <span className="mat-tag" style={{ background: "var(--bg-elev)" }}>{statutMeta(selected.statut).label}</span>
                <span className="mat-tag esrs">{PRIO_QUADRANTS[prioQuadrant(selected.impact, selected.effort)].label}</span>
              </div>

              <div className="mat-strategy">
                {PRIO_QUADRANTS[prioQuadrant(selected.impact, selected.effort)].hint}
              </div>

              <label className="mat-slider-row">
                <span>Impact <b>{selected.impact}</b></span>
                <input type="range" min="0" max="100" value={selected.impact}
                       onChange={(e) => setPos(selected.id, selected.effort, Number(e.target.value))} />
              </label>
              <label className="mat-slider-row">
                <span>Effort <b>{selected.effort}</b></span>
                <input type="range" min="0" max="100" value={selected.effort}
                       onChange={(e) => setPos(selected.id, Number(e.target.value), selected.impact)} />
              </label>

              {onGoTo && (
                <button className="btn btn-ghost mat-remove" onClick={() => onGoTo("plan-actions")}
                        style={{ color: "var(--ink-2)" }}>
                  Ouvrir la fiche dans le plan d'actions
                </button>
              )}
            </div>
          ) : (
            <div className="mat-side-empty">
              <div className="mat-quadrant-counts">
                {Object.entries(PRIO_QUADRANTS).map(([key, q]) => (
                  <div key={key} className="mat-qc" style={{ borderLeft: `3px solid ${q.color}` }}>
                    <div className="mat-qc-num serif">{counts[key] || 0}</div>
                    <div className="mat-qc-label">{q.label}</div>
                  </div>
                ))}
              </div>
              <p className="mat-side-hint">
                Sélectionnez une action pour ajuster son impact et son effort. Les modifications
                sont répercutées sur la fiche du plan d'actions.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mat-list">
        <div className="mat-list-head">
          <h2 className="serif">Actions ({actions.length})</h2>
        </div>
        <div className="mat-table" role="table">
          <div className="mat-tr mat-th mat-tr-pp" role="row">
            <span>#</span>
            <span>Action</span>
            <span>Impact</span>
            <span>Effort</span>
            <span>Priorité</span>
          </div>
          {actions.map((a, i) => {
            const q = prioQuadrant(a.impact, a.effort);
            return (
              <button
                key={a.id}
                className={`mat-tr mat-tr-pp mat-row ${a.id === selectedId ? "sel" : ""}`}
                role="row"
                onClick={() => setSelectedId(a.id)}
              >
                <span className="mat-row-num" style={{ "--dot": PRIO_QUADRANTS[q].color }}>{i + 1}</span>
                <span className="mat-row-label">{a.title || "Action sans titre"}</span>
                <span className="mat-row-refs">{a.impact}</span>
                <span className="mat-row-refs">{a.effort}</span>
                <span className="mat-row-q" style={{ color: PRIO_QUADRANTS[q].color }}>{PRIO_QUADRANTS[q].label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
