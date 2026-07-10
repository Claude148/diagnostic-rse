// Onglet Parties prenantes — matrice de Mendelow (pouvoir × intérêt).
// Axe X : niveau d'intérêt de la partie prenante pour l'organisation.
// Axe Y : pouvoir / influence de la partie prenante sur l'organisation.
// Points déplaçables (drag + curseurs + clavier), stratégie relationnelle
// déduite du quadrant, ajout/suppression de parties prenantes.

import React from "react";

// Géométrie de la zone de tracé (unités viewBox), identique à la matérialité.
const PX = 20, PY = 8, PW = 96, PH = 96;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const toCx = (x) => PX + (x / 100) * PW;
const toCy = (y) => PY + (1 - y / 100) * PH;

export const CATEGORIES = [
  "Interne",
  "Marché",
  "Chaîne de valeur",
  "Financier",
  "Régulateur",
  "Territoire",
  "Société civile",
  "Autre",
];

// Stratégie relationnelle de Mendelow par quadrant.
export const MENDELOW = {
  gerer: {
    label: "Gérer de près",
    hint: "Fort pouvoir ET fort intérêt — partenaires clés : impliquer, associer aux décisions, co-construire.",
    color: "var(--accent)",
  },
  satisfait: {
    label: "Tenir satisfait",
    hint: "Fort pouvoir, intérêt limité — répondre à leurs attentes et sécuriser leur appui, sans les sursolliciter.",
    color: "#2a7fa0",
  },
  informer: {
    label: "Tenir informé",
    hint: "Fort intérêt, pouvoir limité — communiquer régulièrement, mobiliser comme relais et soutien.",
    color: "#6a8f4a",
  },
  surveiller: {
    label: "Surveiller",
    hint: "Faible pouvoir et faible intérêt — effort minimal, veille périodique de leur évolution.",
    color: "var(--ink-4)",
  },
};

export function mendelowQuadrant(power, interest) {
  const hi = 50;
  if (power >= hi && interest >= hi) return "gerer";
  if (power >= hi && interest < hi) return "satisfait";
  if (power < hi && interest >= hi) return "informer";
  return "surveiller";
}

export const SEED_STAKEHOLDERS = [
  { id: "clients", name: "Clients / donneurs d'ordre", category: "Marché", power: 85, interest: 80 },
  { id: "salaries", name: "Salariés", category: "Interne", power: 60, interest: 86 },
  { id: "chauffeurs", name: "Chauffeurs & sous-traitants transport", category: "Chaîne de valeur", power: 45, interest: 78 },
  { id: "direction", name: "Direction / actionnaires", category: "Interne", power: 92, interest: 66 },
  { id: "fournisseurs", name: "Fournisseurs & transporteurs partenaires", category: "Chaîne de valeur", power: 55, interest: 52 },
  { id: "regulateur", name: "Pouvoirs publics · DREAL / ADEME", category: "Régulateur", power: 82, interest: 44 },
  { id: "collectivites", name: "Collectivités locales", category: "Territoire", power: 60, interest: 40 },
  { id: "riverains", name: "Riverains", category: "Société civile", power: 34, interest: 64 },
  { id: "financeurs", name: "Banques & financeurs", category: "Financier", power: 74, interest: 42 },
  { id: "assureurs", name: "Assureurs", category: "Financier", power: 56, interest: 30 },
  { id: "cse", name: "Syndicats / CSE", category: "Interne", power: 50, interest: 82 },
  { id: "ong", name: "ONG environnementales", category: "Société civile", power: 30, interest: 58 },
];

export function seedStakeholders() {
  return SEED_STAKEHOLDERS.map((s) => ({ ...s }));
}

export function StakeholdersView({ items, onChange }) {
  const plotRef = React.useRef(null);
  const [selectedId, setSelectedId] = React.useState(null);
  const draggingRef = React.useRef(null);

  const selected = items.find((s) => s.id === selectedId) || null;

  const updateItem = (id, patch) =>
    onChange(items.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  const setPos = (id, interest, power) =>
    updateItem(id, {
      interest: clamp(Math.round(interest), 0, 100),
      power: clamp(Math.round(power), 0, 100),
    });

  const valueFromEvent = (e) => {
    const rect = plotRef.current.getBoundingClientRect();
    const interest = ((e.clientX - rect.left) / rect.width) * 100;
    const power = (1 - (e.clientY - rect.top) / rect.height) * 100;
    return { interest: clamp(interest, 0, 100), power: clamp(power, 0, 100) };
  };

  React.useEffect(() => {
    const onMove = (e) => {
      if (!draggingRef.current) return;
      const { interest, power } = valueFromEvent(e);
      setPos(draggingRef.current, interest, power);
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

  const onPointKeyDown = (e, item) => {
    const step = e.shiftKey ? 10 : 2;
    let di = 0, dp = 0;
    if (e.key === "ArrowLeft") di = -step;
    else if (e.key === "ArrowRight") di = step;
    else if (e.key === "ArrowUp") dp = step;
    else if (e.key === "ArrowDown") dp = -step;
    else return;
    e.preventDefault();
    setPos(item.id, item.interest + di, item.power + dp);
  };

  const handleSeed = () => {
    if (items.length === 0) {
      onChange(seedStakeholders());
    } else {
      const known = new Set(items.map((s) => s.id));
      onChange([...items, ...seedStakeholders().filter((s) => !known.has(s.id))]);
    }
  };
  const handleReset = () => {
    if (confirm("Réinitialiser la liste des parties prenantes ?")) {
      onChange(seedStakeholders());
      setSelectedId(null);
    }
  };
  const handleRemove = (id) => {
    onChange(items.filter((s) => s.id !== id));
    if (selectedId === id) setSelectedId(null);
  };
  const handleAdd = () => {
    const id = `pp-${Date.now().toString(36)}`;
    onChange([...items, { id, name: "Nouvelle partie prenante", category: "Autre", power: 50, interest: 50 }]);
    setSelectedId(id);
  };

  if (items.length === 0) {
    return (
      <div data-screen-label="parties-prenantes">
        <div className="toolbar">
          <div className="crumbs">Démarche RSE <span className="sep">/</span> Parties prenantes</div>
        </div>
        <div className="mat-empty">
          <div className="mat-empty-icon serif">03</div>
          <h1 className="serif mat-empty-title">Cartographie des parties prenantes</h1>
          <p className="mat-empty-desc">
            Positionnez vos parties prenantes selon leur <strong>pouvoir</strong> (influence sur
            l'organisation) et leur <strong>intérêt</strong> pour vos activités. La matrice de
            <strong> Mendelow</strong> en déduit la stratégie relationnelle à adopter pour chacune.
          </p>
          <button className="btn btn-accent" onClick={handleSeed}>
            Pré-remplir (parties prenantes types)
          </button>
        </div>
      </div>
    );
  }

  const counts = items.reduce((acc, s) => {
    const q = mendelowQuadrant(s.power, s.interest);
    acc[q] = (acc[q] || 0) + 1;
    return acc;
  }, {});

  return (
    <div data-screen-label="parties-prenantes">
      <div className="toolbar">
        <div className="crumbs">Démarche RSE <span className="sep">/</span> Parties prenantes</div>
        <div className="actions-row">
          <button className="btn btn-ghost" onClick={handleSeed} title="Ajouter les parties prenantes types manquantes">+ Types</button>
          <button className="btn btn-ghost" onClick={handleReset}>Réinitialiser</button>
        </div>
      </div>

      <header className="mat-header">
        <div>
          <div className="detail-eyebrow">Analyse des parties prenantes · matrice de Mendelow</div>
          <h1 className="detail-title serif">Pouvoir & intérêt des parties prenantes</h1>
          <p className="detail-desc">
            Chaque point est une partie prenante. Faites-la glisser (ou utilisez les curseurs / les
            flèches du clavier) pour ajuster son <em>pouvoir</em> (axe vertical) et son <em>intérêt</em>
            {" "}(axe horizontal). La <strong>stratégie relationnelle</strong> se déduit du quadrant.
          </p>
        </div>
      </header>

      <div className="mat-layout">
        <div className="mat-plot-card">
          <svg viewBox="0 0 124 124" className="mat-svg" role="img" aria-label="Matrice de Mendelow">
            <rect x={PX} y={PY} width={PW / 2} height={PH / 2} className="q q-satisfait" />
            <rect x={PX + PW / 2} y={PY} width={PW / 2} height={PH / 2} className="q q-gerer" />
            <rect x={PX} y={PY + PH / 2} width={PW / 2} height={PH / 2} className="q q-surveiller" />
            <rect x={PX + PW / 2} y={PY + PH / 2} width={PW / 2} height={PH / 2} className="q q-informer" />

            <rect ref={plotRef} x={PX} y={PY} width={PW} height={PH} className="mat-frame" />
            <line x1={PX + PW / 2} y1={PY} x2={PX + PW / 2} y2={PY + PH} className="mat-mid" />
            <line x1={PX} y1={PY + PH / 2} x2={PX + PW} y2={PY + PH / 2} className="mat-mid" />

            <text x={PX + PW * 0.75} y={PY + 6} className="q-label">Gérer de près</text>
            <text x={PX + PW * 0.25} y={PY + 6} className="q-label">Tenir satisfait</text>
            <text x={PX + PW * 0.75} y={PY + PH - 3} className="q-label">Tenir informé</text>
            <text x={PX + PW * 0.25} y={PY + PH - 3} className="q-label">Surveiller</text>

            {items.map((s, i) => {
              const q = mendelowQuadrant(s.power, s.interest);
              const isSel = s.id === selectedId;
              return (
                <g key={s.id} className={`mat-point ${isSel ? "sel" : ""}`}
                   tabIndex={0} role="button"
                   aria-label={`${s.name}. Pouvoir ${s.power}, intérêt ${s.interest}. Flèches pour déplacer.`}
                   onKeyDown={(ev) => onPointKeyDown(ev, s)}
                   onFocus={() => setSelectedId(s.id)}
                   onPointerDown={(ev) => onPointDown(ev, s.id)}>
                  <circle cx={toCx(s.interest)} cy={toCy(s.power)} r={isSel ? 4.4 : 3.6}
                          fill={MENDELOW[q].color} className="mat-dot" />
                  <text x={toCx(s.interest)} y={toCy(s.power) - 5} className="mat-dot-label" textAnchor="middle">
                    {i + 1}
                  </text>
                </g>
              );
            })}

            <text x={PX + PW / 2} y={122} className="axis-title" textAnchor="middle">
              Intérêt de la partie prenante →
            </text>
            <text x={6} y={PY + PH / 2} className="axis-title" textAnchor="middle"
                  transform={`rotate(-90 6 ${PY + PH / 2})`}>
              Pouvoir / influence →
            </text>
          </svg>
        </div>

        <div className="mat-side">
          {selected ? (
            <div className="mat-detail">
              <div className="mat-detail-head">
                <span className="mat-index" style={{ background: MENDELOW[mendelowQuadrant(selected.power, selected.interest)].color }}>
                  {items.findIndex((s) => s.id === selected.id) + 1}
                </span>
                <input
                  className="mat-label-input"
                  value={selected.name}
                  onChange={(ev) => updateItem(selected.id, { name: ev.target.value })}
                />
              </div>

              <div className="mat-tags">
                <span className="mat-tag" style={{ background: "var(--bg-elev)" }}>{selected.category}</span>
                <span className="mat-tag esrs">{MENDELOW[mendelowQuadrant(selected.power, selected.interest)].label}</span>
              </div>

              <div className="mat-strategy">
                {MENDELOW[mendelowQuadrant(selected.power, selected.interest)].hint}
              </div>

              <label className="mat-slider-row">
                <span>Pouvoir / influence <b>{selected.power}</b></span>
                <input type="range" min="0" max="100" value={selected.power}
                       onChange={(ev) => setPos(selected.id, selected.interest, Number(ev.target.value))} />
              </label>
              <label className="mat-slider-row">
                <span>Intérêt <b>{selected.interest}</b></span>
                <input type="range" min="0" max="100" value={selected.interest}
                       onChange={(ev) => setPos(selected.id, Number(ev.target.value), selected.power)} />
              </label>

              <label className="mat-slider-row">
                <span>Catégorie</span>
                <select className="sector-select" value={selected.category}
                        onChange={(ev) => updateItem(selected.id, { category: ev.target.value })}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>

              <button className="btn btn-ghost mat-remove" onClick={() => handleRemove(selected.id)}>
                Retirer cette partie prenante
              </button>
            </div>
          ) : (
            <div className="mat-side-empty">
              <div className="mat-quadrant-counts">
                {Object.entries(MENDELOW).map(([key, q]) => (
                  <div key={key} className="mat-qc" style={{ borderLeft: `3px solid ${q.color}` }}>
                    <div className="mat-qc-num serif">{counts[key] || 0}</div>
                    <div className="mat-qc-label">{q.label}</div>
                  </div>
                ))}
              </div>
              <p className="mat-side-hint">
                Sélectionnez une partie prenante (dans la matrice ou la liste) pour ajuster sa
                position, sa catégorie et lire sa stratégie relationnelle, ou la retirer.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mat-list">
        <div className="mat-list-head">
          <h2 className="serif">Parties prenantes ({items.length})</h2>
          <button className="btn btn-ghost" onClick={handleAdd}>+ Ajouter une partie prenante</button>
        </div>
        <div className="mat-table" role="table">
          <div className="mat-tr mat-th mat-tr-pp" role="row">
            <span>#</span>
            <span>Partie prenante</span>
            <span>Catégorie</span>
            <span>Pouvoir</span>
            <span>Stratégie</span>
          </div>
          {items.map((s, i) => {
            const q = mendelowQuadrant(s.power, s.interest);
            return (
              <button
                key={s.id}
                className={`mat-tr mat-tr-pp mat-row ${s.id === selectedId ? "sel" : ""}`}
                role="row"
                onClick={() => setSelectedId(s.id)}
              >
                <span className="mat-row-num" style={{ "--dot": MENDELOW[q].color }}>{i + 1}</span>
                <span className="mat-row-label">{s.name}</span>
                <span className="mat-row-refs">{s.category}</span>
                <span className="mat-row-refs">{s.power}/100</span>
                <span className="mat-row-q" style={{ color: MENDELOW[q].color }}>{MENDELOW[q].label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
