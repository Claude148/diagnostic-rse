// Onglet Synthèse — consolidation de toute la démarche pour la soutenance.
// Score global + radar, enjeux matériels prioritaires, parties prenantes clés,
// couverture CSRD/ESRS, feuille de route triée par priorité, impression PDF.

import React from "react";
import { ISO26000 } from "./data.js";
import {
  computeGlobalScore,
  computeThemeAvg,
  RadarChart,
  maturityColor,
  maturityLabel,
} from "./components.jsx";
import { quadrantOf } from "./referentiel.js";
import { mendelowQuadrant, MENDELOW } from "./stakeholders.jsx";
import { prioQuadrant, PRIO_QUADRANTS } from "./prioritization.jsx";
import { STATUTS } from "./plan-actions.jsx";

const themeById = (id) => ISO26000.find((t) => t.id === id);
const statutMeta = (id) => STATUTS.find((s) => s.id === id) || STATUTS[0];

// Normes ESRS (CSRD) pour la lecture de couverture.
const ESRS_STANDARDS = [
  { id: "E1", label: "Climat", group: "Environnement" },
  { id: "E2", label: "Pollution", group: "Environnement" },
  { id: "E3", label: "Eau", group: "Environnement" },
  { id: "E4", label: "Biodiversité", group: "Environnement" },
  { id: "E5", label: "Économie circulaire", group: "Environnement" },
  { id: "S1", label: "Personnel", group: "Social" },
  { id: "S2", label: "Chaîne de valeur", group: "Social" },
  { id: "S3", label: "Communautés", group: "Social" },
  { id: "S4", label: "Consommateurs", group: "Social" },
  { id: "G1", label: "Conduite des affaires", group: "Gouvernance" },
];

const PRIO_ORDER = { "quick-wins": 0, "projets-fond": 1, "a-planifier": 2, "a-eviter": 3 };

export function SynthesisView({ scores, orgName, sectorLabel, modules }) {
  const materiality = (modules.materiality || []).filter((e) => e.enabled !== false);
  const stakeholders = modules.stakeholders || [];
  const actions = modules.actions || [];

  const global = computeGlobalScore(scores);
  const radarData = ISO26000.map((t) => ({
    id: t.id,
    label: t.short.toUpperCase(),
    score: computeThemeAvg(t, scores),
    color: t.color,
  }));

  const prioEnjeux = materiality
    .filter((e) => quadrantOf(e.x, e.y) === "prioritaire")
    .sort((a, b) => b.x + b.y - (a.x + a.y));

  const keyStakeholders = stakeholders
    .filter((s) => mendelowQuadrant(s.power, s.interest) === "gerer")
    .sort((a, b) => b.power + b.interest - (a.power + a.interest));

  const esrsCovered = new Set(materiality.map((e) => e.esrs).filter(Boolean));

  const roadmap = [...actions].sort(
    (a, b) =>
      PRIO_ORDER[prioQuadrant(a.impact, a.effort)] - PRIO_ORDER[prioQuadrant(b.impact, b.effort)] ||
      b.impact - a.impact
  );
  const quickWins = actions.filter((a) => prioQuadrant(a.impact, a.effort) === "quick-wins").length;

  const today = new Date().toLocaleDateString("fr-FR", { year: "numeric", month: "long", day: "numeric" });

  const kpis = [
    { value: global.avg.toFixed(1), unit: "/5", label: "Score global de maturité" },
    { value: global.completed, unit: `/${global.total}`, label: "Critères évalués" },
    { value: prioEnjeux.length, label: "Enjeux matériels prioritaires" },
    { value: keyStakeholders.length, label: "Parties prenantes clés" },
    { value: actions.length, label: "Actions au plan" },
    { value: quickWins, label: "Quick wins identifiés" },
  ];

  return (
    <div data-screen-label="synthese">
      <div className="toolbar">
        <div className="crumbs">Démarche RSE <span className="sep">/</span> Synthèse</div>
        <div className="actions-row">
          <button className="btn btn-accent" onClick={() => window.print()}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="3" y="6" width="8" height="6" stroke="currentColor" strokeWidth="1.4" />
              <path d="M4 6V2h6v4M4 9h6" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            Imprimer / PDF
          </button>
        </div>
      </div>

      <div className="report-hero">
        <div>
          <div className="report-hero-eyebrow">Synthèse de la démarche RSE · {today}</div>
          <h1 className="report-hero-title serif">
            Synthèse <em style={{ color: "var(--accent)" }}>responsabilité sociétale</em>
          </h1>
          <div className="report-hero-meta">
            <span>{orgName}</span>
            <span>·</span>
            <span>ISO 26000</span>
            {sectorLabel && (<><span>·</span><span>{sectorLabel}</span></>)}
          </div>
        </div>
        <div>
          <div className="report-hero-score-big serif">{global.avg.toFixed(1)}<small>/5</small></div>
          <div className="report-hero-score-label">Maturité globale</div>
        </div>
      </div>

      {/* Chiffres clés */}
      <div className="syn-kpis">
        {kpis.map((k, i) => (
          <div className="syn-kpi" key={i}>
            <div className="syn-kpi-val serif">{k.value}{k.unit && <small>{k.unit}</small>}</div>
            <div className="syn-kpi-label">{k.label}</div>
          </div>
        ))}
      </div>

      <div className="report-grid">
        {/* Radar */}
        <div className="report-block">
          <div className="block-eyebrow">01 · Diagnostic</div>
          <div className="block-title serif">Maturité par question centrale</div>
          <div className="radar-wrap">
            <RadarChart data={radarData} size={380} />
          </div>
        </div>

        {/* Parties prenantes clés */}
        <div className="report-block">
          <div className="block-eyebrow">02 · Parties prenantes</div>
          <div className="block-title serif">Parties prenantes clés — à gérer de près</div>
          {keyStakeholders.length > 0 ? (
            <div className="findings-list">
              {keyStakeholders.map((s) => (
                <div className="finding" key={s.id}>
                  <div className="finding-dot" style={{ background: MENDELOW.gerer.color }}></div>
                  <div className="finding-text">
                    <small>{s.category}</small><br />{s.name}
                  </div>
                  <div className="syn-pp-scores">P {s.power} · I {s.interest}</div>
                </div>
              ))}
            </div>
          ) : (
            <p className="syn-empty">Aucune partie prenante en « gérer de près ». Renseignez l'onglet Parties prenantes.</p>
          )}
        </div>
      </div>

      {/* Enjeux matériels prioritaires */}
      <div className="report-block syn-block">
        <div className="block-eyebrow">03 · Matérialité</div>
        <div className="block-title serif">Enjeux matériels prioritaires</div>
        {prioEnjeux.length > 0 ? (
          <div className="syn-enjeux">
            {prioEnjeux.map((e) => {
              const theme = themeById(e.isoThemeId);
              const avg = theme ? computeThemeAvg(theme, scores) : 0;
              return (
                <div className="syn-enjeu" key={e.id} style={{ "--theme-color": theme ? theme.color : "var(--accent)" }}>
                  <div className="syn-enjeu-main">
                    <div className="syn-enjeu-label">
                      {e.sasb && <span className="syn-star" title="Matériel SASB">★</span>}
                      {e.label}
                    </div>
                    <div className="syn-enjeu-refs">
                      {theme && <span className="syn-enjeu-iso">{theme.code} · {theme.short}</span>}
                      {e.esrs && <span className="syn-badge esrs">ESRS {e.esrs}</span>}
                    </div>
                  </div>
                  <div className="syn-enjeu-maturity" title="Maturité issue du diagnostic">
                    <span className="syn-mat-dot" style={{ background: avg ? maturityColor(Math.round(avg)) : "var(--rule-strong)" }} />
                    {avg ? `${avg.toFixed(1)}/5 · ${maturityLabel(Math.round(avg))}` : "Non évalué"}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="syn-empty">Aucun enjeu en quadrant « prioritaire ». Positionnez vos enjeux dans l'onglet Matérialité.</p>
        )}
      </div>

      {/* Couverture ESRS */}
      <div className="report-block syn-block">
        <div className="block-eyebrow">04 · Reporting CSRD</div>
        <div className="block-title serif">Couverture des normes ESRS</div>
        <p className="syn-lead">
          Normes européennes de reporting durable touchées par vos enjeux matériels
          {esrsCovered.size > 0 ? ` (${esrsCovered.size}/10)` : ""}.
        </p>
        <div className="syn-esrs">
          {ESRS_STANDARDS.map((s) => (
            <div key={s.id} className={`syn-esrs-badge ${esrsCovered.has(s.id) ? "on" : ""}`}>
              <span className="syn-esrs-id">{s.id}</span>
              <span className="syn-esrs-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Feuille de route */}
      <div className="report-block syn-block">
        <div className="block-eyebrow">05 · Plan d'actions</div>
        <div className="block-title serif">Feuille de route priorisée</div>
        {roadmap.length > 0 ? (
          <div className="syn-roadmap">
            {roadmap.map((a, i) => {
              const theme = themeById(a.isoThemeId);
              const q = prioQuadrant(a.impact, a.effort);
              const st = statutMeta(a.statut);
              return (
                <div className="syn-road" key={a.id} style={{ "--theme-color": theme ? theme.color : "var(--accent)" }}>
                  <div className="syn-road-rank serif">{String(i + 1).padStart(2, "0")}</div>
                  <div className="syn-road-body">
                    <div className="syn-road-title">{a.title || "Action sans titre"}</div>
                    <div className="syn-road-meta">
                      {theme && <span className="syn-road-iso">{theme.code}</span>}
                      {a.indicateur && <span>· {a.indicateur}</span>}
                      {a.pilote && <span>· {a.pilote}</span>}
                      {a.echeance && <span>· {a.echeance}</span>}
                    </div>
                  </div>
                  <div className="syn-road-tags">
                    <span className="syn-badge" style={{ color: PRIO_QUADRANTS[q].color, borderColor: PRIO_QUADRANTS[q].color }}>
                      {PRIO_QUADRANTS[q].label}
                    </span>
                    <span className="syn-badge" style={{ color: st.color, borderColor: st.color }}>{st.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="syn-empty">Aucune action au plan. Renseignez l'onglet Plan d'actions.</p>
        )}
      </div>

      <div className="syn-footer">
        <span>Synthèse générée le {today}</span>
        <span>{orgName} · Diagnostic RSE · ISO 26000 · ESRS / CSRD</span>
      </div>
    </div>
  );
}
