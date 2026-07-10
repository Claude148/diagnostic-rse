// Onglet Matérialité — matrice de double matérialité interactive.
// Axe X : importance pour l'entreprise (risques/opportunités — matérialité financière).
// Axe Y : importance pour les parties prenantes (impact sociétal/environnemental).
// Points déplaçables (drag + curseurs + clavier), classification par quadrant,
// maturité issue du diagnostic affichée à côté de chaque enjeu.

import React from "react";
import { ISO26000 } from "./data.js";
import { computeThemeAvg, maturityColor, maturityLabel } from "./components.jsx";
import { QUADRANTS, quadrantOf, seedMateriality } from "./referentiel.js";

// Géométrie de la zone de tracé (unités viewBox).
const PX = 20, PY = 8, PW = 96, PH = 96;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const toCx = (x) => PX + (x / 100) * PW;
const toCy = (y) => PY + (1 - y / 100) * PH;

function themeById(id) {
  return ISO26000.find((t) => t.id === id);
}

function MaturityChip({ isoThemeId, scores }) {
  const theme = themeById(isoThemeId);
  const avg = theme ? computeThemeAvg(theme, scores) : 0;
  const rounded = Math.round(avg);
  return (
    <span
      className="mat-maturity"
      title={theme ? `Maturité ISO 26000 — ${theme.short}` : ""}
      style={{ "--chip": avg ? maturityColor(rounded) : "var(--rule-strong)" }}
    >
      <span className="mat-maturity-dot" />
      {avg ? `${avg.toFixed(1)}/5` : "n/e"}
    </span>
  );
}

export function MaterialityView({ items, onChange, scores, sectorLabel }) {
  const plotRef = React.useRef(null);
  const [selectedId, setSelectedId] = React.useState(null);
  const draggingRef = React.useRef(null);

  const active = items.filter((e) => e.enabled !== false);
  const selected = items.find((e) => e.id === selectedId) || null;

  const updateItem = (id, patch) => {
    onChange(items.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  };
  const setPos = (id, x, y) =>
    updateItem(id, { x: clamp(Math.round(x), 0, 100), y: clamp(Math.round(y), 0, 100) });

  // --- Drag ------------------------------------------------------------------
  const valueFromEvent = (e) => {
    const rect = plotRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = (1 - (e.clientY - rect.top) / rect.height) * 100;
    return { x: clamp(x, 0, 100), y: clamp(y, 0, 100) };
  };

  React.useEffect(() => {
    const onMove = (e) => {
      if (!draggingRef.current) return;
      const { x, y } = valueFromEvent(e);
      setPos(draggingRef.current, x, y);
    };
    const onUp = () => { draggingRef.current = null; };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [items]);

  const onPointDown = (e, id) => {
    e.preventDefault();
    setSelectedId(id);
    draggingRef.current = id;
  };

  // Déplacement au clavier sur un point sélectionné.
  const onPointKeyDown = (e, item) => {
    const step = e.shiftKey ? 10 : 2;
    let dx = 0, dy = 0;
    if (e.key === "ArrowLeft") dx = -step;
    else if (e.key === "ArrowRight") dx = step;
    else if (e.key === "ArrowUp") dy = step;
    else if (e.key === "ArrowDown") dy = -step;
    else return;
    e.preventDefault();
    setPos(item.id, item.x + dx, item.y + dy);
  };

  // --- Actions liste ---------------------------------------------------------
  const handleSeed = () => {
    // Ne réinitialise que si vide, sinon fusionne les enjeux manquants.
    if (items.length === 0) {
      onChange(seedMateriality());
    } else {
      const known = new Set(items.map((e) => e.id));
      const missing = seedMateriality().filter((e) => !known.has(e.id));
      onChange([...items, ...missing]);
    }
  };
  const handleReset = () => {
    if (confirm("Réinitialiser les enjeux et leurs positions depuis le référentiel ISO / ESRS / SASB ?")) {
      onChange(seedMateriality());
      setSelectedId(null);
    }
  };
  const handleRemove = (id) => {
    onChange(items.filter((e) => e.id !== id));
    if (selectedId === id) setSelectedId(null);
  };
  const handleAddCustom = () => {
    const id = `custom-${Date.now().toString(36)}`;
    const item = {
      id,
      label: "Nouvel enjeu",
      isoThemeId: "gouvernance",
      esrs: "",
      esrsLabel: "",
      indicator: "",
      sasb: false,
      custom: true,
      x: 50,
      y: 50,
      enabled: true,
    };
    onChange([...items, item]);
    setSelectedId(id);
  };

  // --- État vide -------------------------------------------------------------
  if (items.length === 0) {
    return (
      <div data-screen-label="materialite">
        <div className="toolbar">
          <div className="crumbs">Démarche RSE <span className="sep">/</span> Matérialité</div>
        </div>
        <div className="mat-empty">
          <div className="mat-empty-icon serif">02</div>
          <h1 className="serif mat-empty-title">Matrice de double matérialité</h1>
          <p className="mat-empty-desc">
            Positionnez vos enjeux RSE selon leur importance pour l'entreprise (matérialité
            financière) et pour les parties prenantes (matérialité d'impact), conformément à
            l'approche ESRS / CSRD. Démarrez avec les enjeux pré-identifiés par le croisement
            <strong> ISO 26000 · ESRS · SASB</strong>
            {sectorLabel ? <> pour le secteur « {sectorLabel} »</> : null}.
          </p>
          <button className="btn btn-accent" onClick={handleSeed}>
            Pré-remplir depuis le référentiel
          </button>
        </div>
      </div>
    );
  }

  // --- Rendu principal -------------------------------------------------------
  const counts = active.reduce((acc, e) => {
    const q = quadrantOf(e.x, e.y);
    acc[q] = (acc[q] || 0) + 1;
    return acc;
  }, {});

  return (
    <div data-screen-label="materialite">
      <div className="toolbar">
        <div className="crumbs">Démarche RSE <span className="sep">/</span> Matérialité</div>
        <div className="actions-row">
          <button className="btn btn-ghost" onClick={handleSeed} title="Ajouter les enjeux du référentiel manquants">+ Référentiel</button>
          <button className="btn btn-ghost" onClick={handleReset}>Réinitialiser</button>
        </div>
      </div>

      <header className="mat-header">
        <div>
          <div className="detail-eyebrow">Analyse de matérialité · double matérialité ESRS</div>
          <h1 className="detail-title serif">Hiérarchiser les enjeux RSE</h1>
          <p className="detail-desc">
            Chaque point est un enjeu. Faites-le glisser (ou utilisez les curseurs / les flèches
            du clavier) pour ajuster son importance <em>financière</em> (axe horizontal) et
            d'<em>impact</em> pour les parties prenantes (axe vertical). Les enjeux <strong>matériels SASB</strong>
            {" "}du secteur fret & logistique sont marqués d'une étoile.
          </p>
        </div>
      </header>

      <div className="mat-layout">
        {/* Matrice */}
        <div className="mat-plot-card">
          <svg viewBox="0 0 124 124" className="mat-svg" role="img"
               aria-label="Matrice de double matérialité">
            {/* Fonds de quadrants */}
            <rect x={PX} y={PY} width={PW / 2} height={PH / 2} className="q q-attentes" />
            <rect x={PX + PW / 2} y={PY} width={PW / 2} height={PH / 2} className="q q-prioritaire" />
            <rect x={PX} y={PY + PH / 2} width={PW / 2} height={PH / 2} className="q q-veille" />
            <rect x={PX + PW / 2} y={PY + PH / 2} width={PW / 2} height={PH / 2} className="q q-gestion" />

            {/* Cadre + médianes */}
            <rect ref={plotRef} x={PX} y={PY} width={PW} height={PH} className="mat-frame" />
            <line x1={PX + PW / 2} y1={PY} x2={PX + PW / 2} y2={PY + PH} className="mat-mid" />
            <line x1={PX} y1={PY + PH / 2} x2={PX + PW} y2={PY + PH / 2} className="mat-mid" />

            {/* Libellés de quadrants */}
            <text x={PX + PW * 0.75} y={PY + 6} className="q-label">Prioritaires</text>
            <text x={PX + PW * 0.25} y={PY + 6} className="q-label">Attentes PP</text>
            <text x={PX + PW * 0.75} y={PY + PH - 3} className="q-label">Gestion interne</text>
            <text x={PX + PW * 0.25} y={PY + PH - 3} className="q-label">À surveiller</text>

            {/* Points */}
            {active.map((e, i) => {
              const theme = themeById(e.isoThemeId);
              const color = theme ? theme.color : "var(--accent)";
              const isSel = e.id === selectedId;
              return (
                <g key={e.id} className={`mat-point ${isSel ? "sel" : ""}`}
                   tabIndex={0}
                   role="button"
                   aria-label={`${e.label}. Entreprise ${e.x}, parties prenantes ${e.y}. Flèches pour déplacer.`}
                   onKeyDown={(ev) => onPointKeyDown(ev, e)}
                   onFocus={() => setSelectedId(e.id)}
                   onPointerDown={(ev) => onPointDown(ev, e.id)}>
                  <circle cx={toCx(e.x)} cy={toCy(e.y)} r={isSel ? 4.4 : 3.6}
                          fill={color} className="mat-dot" />
                  {e.sasb && (
                    <text x={toCx(e.x)} y={toCy(e.y) + 1.3} className="mat-star" textAnchor="middle">★</text>
                  )}
                  <text x={toCx(e.x)} y={toCy(e.y) - 5} className="mat-dot-label" textAnchor="middle">
                    {i + 1}
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <text x={PX + PW / 2} y={122} className="axis-title" textAnchor="middle">
              Importance pour l'entreprise (matérialité financière) →
            </text>
            <text x={6} y={PY + PH / 2} className="axis-title" textAnchor="middle"
                  transform={`rotate(-90 6 ${PY + PH / 2})`}>
              Importance pour les parties prenantes (impact) →
            </text>
          </svg>
        </div>

        {/* Panneau de l'enjeu sélectionné */}
        <div className="mat-side">
          {selected ? (
            <div className="mat-detail">
              <div className="mat-detail-head">
                <span className="mat-index">{active.findIndex((e) => e.id === selected.id) + 1}</span>
                {selected.custom ? (
                  <input
                    className="mat-label-input"
                    value={selected.label}
                    onChange={(ev) => updateItem(selected.id, { label: ev.target.value })}
                  />
                ) : (
                  <div className="mat-detail-title serif">{selected.label}</div>
                )}
              </div>

              <div className="mat-tags">
                {selected.sasb && <span className="mat-tag sasb">★ Matériel SASB</span>}
                {selected.esrs && <span className="mat-tag esrs">ESRS {selected.esrs}</span>}
                {themeById(selected.isoThemeId) && (
                  <span className="mat-tag iso" style={{ "--tag": themeById(selected.isoThemeId).color }}>
                    {themeById(selected.isoThemeId).code} · {themeById(selected.isoThemeId).short}
                  </span>
                )}
                <MaturityChip isoThemeId={selected.isoThemeId} scores={scores} />
              </div>

              {selected.esrsLabel && (
                <div className="mat-detail-line"><b>Norme</b> {selected.esrsLabel}</div>
              )}
              {selected.indicator && (
                <div className="mat-detail-line"><b>Indicateur</b> {selected.indicator}</div>
              )}
              <div className="mat-detail-line">
                <b>Quadrant</b> {QUADRANTS[quadrantOf(selected.x, selected.y)].label}
              </div>

              <label className="mat-slider-row">
                <span>Importance entreprise <b>{selected.x}</b></span>
                <input type="range" min="0" max="100" value={selected.x}
                       onChange={(ev) => setPos(selected.id, Number(ev.target.value), selected.y)} />
              </label>
              <label className="mat-slider-row">
                <span>Importance parties prenantes <b>{selected.y}</b></span>
                <input type="range" min="0" max="100" value={selected.y}
                       onChange={(ev) => setPos(selected.id, selected.x, Number(ev.target.value))} />
              </label>

              {selected.custom && (
                <label className="mat-slider-row">
                  <span>Question centrale ISO liée</span>
                  <select className="sector-select" value={selected.isoThemeId}
                          onChange={(ev) => updateItem(selected.id, { isoThemeId: ev.target.value })}>
                    {ISO26000.map((t) => (
                      <option key={t.id} value={t.id}>{t.code} · {t.short}</option>
                    ))}
                  </select>
                </label>
              )}

              <button className="btn btn-ghost mat-remove" onClick={() => handleRemove(selected.id)}>
                Retirer cet enjeu
              </button>
            </div>
          ) : (
            <div className="mat-side-empty">
              <div className="mat-quadrant-counts">
                {Object.entries(QUADRANTS).map(([key, q]) => (
                  <div key={key} className={`mat-qc mat-qc-${key}`}>
                    <div className="mat-qc-num serif">{counts[key] || 0}</div>
                    <div className="mat-qc-label">{q.label}</div>
                  </div>
                ))}
              </div>
              <p className="mat-side-hint">
                Sélectionnez un enjeu (dans la matrice ou la liste) pour ajuster sa position,
                consulter sa norme ESRS et sa maturité, ou le retirer.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Liste des enjeux */}
      <div className="mat-list">
        <div className="mat-list-head">
          <h2 className="serif">Enjeux ({active.length})</h2>
          <button className="btn btn-ghost" onClick={handleAddCustom}>+ Ajouter un enjeu</button>
        </div>
        <div className="mat-table" role="table">
          <div className="mat-tr mat-th" role="row">
            <span>#</span>
            <span>Enjeu</span>
            <span>ISO / ESRS</span>
            <span>Maturité</span>
            <span>Quadrant</span>
          </div>
          {active.map((e, i) => {
            const theme = themeById(e.isoThemeId);
            const q = quadrantOf(e.x, e.y);
            return (
              <button
                key={e.id}
                className={`mat-tr mat-row ${e.id === selectedId ? "sel" : ""}`}
                role="row"
                onClick={() => setSelectedId(e.id)}
              >
                <span className="mat-row-num" style={{ "--dot": theme ? theme.color : "var(--accent)" }}>
                  {i + 1}
                </span>
                <span className="mat-row-label">
                  {e.sasb && <span className="mat-row-star" title="Matériel SASB">★</span>}
                  {e.label}
                </span>
                <span className="mat-row-refs">
                  {theme ? theme.code : "—"}{e.esrs ? ` · ESRS ${e.esrs}` : ""}
                </span>
                <span><MaturityChip isoThemeId={e.isoThemeId} scores={scores} /></span>
                <span className={`mat-row-q q-${q}`}>{QUADRANTS[q].label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
