// Views: Dashboard, ThemeDetail, Report

import React, { useState, useEffect, useMemo } from 'react';
import { ISO26000, BENCHMARK, MATURITY_LABELS } from './data.js';
import {
  computeGlobalScore,
  computeThemeAvg,
  RadarChart,
  ThemeCard,
  maturityColor,
  maturityLabel,
  generateRecommendations,
  LevelCard
} from './components.jsx';

// =========================================================
// Dashboard — diagnostic overview
// =========================================================
export function DashboardView({ scores, onOpenTheme, onGoReport }) {
  const global = computeGlobalScore(scores);
  const radarData = ISO26000.map(t => ({
    id: t.id,
    label: t.short.toUpperCase(),
    score: computeThemeAvg(t, scores),
    color: t.color
  }));

  return (
    <div data-screen-label="dashboard">
      <div className="toolbar">
        <div className="crumbs">
          Diagnostic <span className="sep">/</span> Tableau de bord
        </div>
        <div className="actions-row">
          <button className="btn btn-ghost" onClick={onGoReport}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 2h7l3 3v7H2V2z" stroke="currentColor" strokeWidth="1.4" />
              <path d="M9 2v3h3" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            Voir le rapport
          </button>
        </div>
      </div>

      <div className="hero">
        <div>
          <div className="hero-eyebrow"><span className="dot"></span>Diagnostic en cours · ISO 26000</div>
          <h1 className="hero-title serif">
            Mesurer la <em>maturité RSE</em> <br />de l'organisation
          </h1>
          <p className="hero-sub">
            {ISO26000.reduce((n, t) => n + t.criteria.length, 0)} critères répartis sur les 7 questions centrales de la norme. Chaque critère est coté de 1 (Initial) à 5 (Optimisé) selon des descripteurs objectifs.
          </p>
        </div>
        <div>
          <div className="score-display">
            <div>
              <div className="score-num serif">{global.avg.toFixed(1)}</div>
              <div className="score-meta">Score global · {global.completed}/{global.total} critères évalués</div>
            </div>
            <div className="score-unit">/ 5.0</div>
          </div>
        </div>
      </div>

      <section className="themes-section">
        <div className="themes-header">
          <h2 className="serif">Les 7 questions centrales</h2>
          <div className="h-meta">Cliquer pour évaluer</div>
        </div>
        <div className="themes-grid">
          {ISO26000.map((theme, i) => (
            <ThemeCard key={theme.id} theme={theme} scores={scores} onOpen={onOpenTheme} idx={i} />
          ))}
        </div>
      </section>
    </div>
  );
}

// =========================================================
// Theme detail — evaluate criteria
// =========================================================
export function ThemeDetailView({ theme, scores, onBack, onSetScore, onNextTheme, onPrevTheme }) {
  const themeAvg = computeThemeAvg(theme, scores);
  const evaluated = theme.criteria.filter(c => scores[c.id]).length;

  return (
    <div data-screen-label={`theme-detail-${theme.code}`} style={{ "--theme-color": theme.color }}>
      <div className="toolbar">
        <div className="crumbs">
          Diagnostic <span className="sep">/</span> {theme.code} · {theme.short}
        </div>
        <div className="actions-row">
          <button className="btn btn-ghost" onClick={onPrevTheme} title="Question précédente">
            ←
          </button>
          <button className="btn btn-ghost" onClick={onNextTheme} title="Question suivante">
            →
          </button>
          <button className="btn" onClick={onBack}>Retour</button>
        </div>
      </div>

      <button className="back-link" onClick={onBack}>
        ← Tableau de bord
      </button>

      <header className="detail-header">
        <div>
          <div className="detail-eyebrow">{theme.code} · Question centrale</div>
          <h1 className="detail-title serif">{theme.title}</h1>
          <p className="detail-desc">{theme.description}</p>
        </div>
        <div className="score-display">
          <div>
            <div className="score-num serif" style={{ color: theme.color }}>{themeAvg.toFixed(1)}</div>
            <div className="score-meta">{evaluated}/{theme.criteria.length} évalués</div>
          </div>
          <div className="score-unit">/ 5</div>
        </div>
      </header>

      <div className="criteria-list">
        {theme.criteria.map((c, i) => (
          <CriterionPanel
            key={c.id}
            criterion={c}
            index={i + 1}
            score={scores[c.id]}
            onSet={(val) => onSetScore(c.id, val)}
            themeColor={theme.color}
          />
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 32, paddingTop: 24, borderTop: "1px solid var(--rule)" }}>
        <button className="btn btn-ghost" onClick={onPrevTheme}>← Question précédente</button>
        <button className="btn btn-accent" onClick={onNextTheme}>Question suivante →</button>
      </div>
    </div>
  );
}

export function CriterionPanel({ criterion, index, score, onSet, themeColor }) {
  const [showEvidence, setShowEvidence] = useState(false);
  return (
    <div className="criterion fade-in" style={{ "--theme-color": themeColor }}>
      <div className="criterion-head">
        <div className="criterion-num serif">{String(index).padStart(2, "0")}</div>
        <div>
          <div className="criterion-title serif">{criterion.title}</div>
          <p className="criterion-question">{criterion.question}</p>
        </div>
        <div className="criterion-current">
          <div className="criterion-current-num serif" style={{ color: score ? maturityColor(score) : "var(--ink-4)" }}>
            {score || "—"}
          </div>
          <div className="criterion-current-label">{score ? maturityLabel(score) : "Non évalué"}</div>
        </div>
      </div>

      {criterion.evidence && criterion.evidence.length > 0 && (
        <div className="evidence-block">
          <button
            className="evidence-toggle"
            onClick={() => setShowEvidence(s => !s)}
            aria-expanded={showEvidence}
          >
            <span className="evidence-toggle-label">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ marginRight: 6, verticalAlign: "-2px" }}>
                <path d="M3 1.5h5l3 3v8H3v-11z" stroke="currentColor" strokeWidth="1.2" />
                <path d="M8 1.5v3h3M5 7.5h4M5 9.5h4M5 11.5h2.5" stroke="currentColor" strokeWidth="1.2" />
              </svg>
              Preuves à rechercher · {criterion.evidence.length} items
            </span>
            <span className="evidence-toggle-arrow">{showEvidence ? "−" : "+"}</span>
          </button>
          {showEvidence && (
            <ul className="evidence-list">
              {criterion.evidence.map((ev, i) => (
                <li key={i} className="evidence-item">
                  <span className="evidence-bullet">·</span>
                  <span>{ev}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="levels">
        {MATURITY_LABELS.map(m => (
          <LevelCard
            key={m.score}
            score={m.score}
            label={m.label}
            descriptor={criterion.levels[m.score - 1]}
            selected={score === m.score}
            onSelect={() => onSet(score === m.score ? null : m.score)}
          />
        ))}
      </div>
      <div className="criterion-actions">
        <span>Cliquez pour sélectionner le niveau correspondant aux pratiques actuelles</span>
        {score && (
          <button className="clear-btn" onClick={() => onSet(null)}>
            Effacer la cotation
          </button>
        )}
      </div>
    </div>
  );
}

// =========================================================
// Report view
// =========================================================
export function ReportView({ scores, recommendationsDetail, orgName, sectorBenchmark, sectorCount, sectorLabel, onJumpToCriterion }) {
  const global = computeGlobalScore(scores);
  const radarData = ISO26000.map(t => ({
    id: t.id,
    label: t.short.toUpperCase(),
    score: computeThemeAvg(t, scores),
    color: t.color
  }));
  // Only show benchmark when there are at least 2 diagnostics in the sector (comparing to yourself alone isn't useful)
  const hasBenchmark = sectorBenchmark && Object.keys(sectorBenchmark).length > 0 && sectorCount >= 2;
  const benchmark = hasBenchmark ? sectorBenchmark : null;

  // strengths and weaknesses by criterion
  const allCriteria = ISO26000.flatMap(t =>
    t.criteria.map(c => ({
      ...c,
      themeShort: t.short,
      themeCode: t.code,
      themeColor: t.color,
      themeId: t.id,
      score: scores[c.id]
    }))
  ).filter(c => c.score);
  const strengths = [...allCriteria].sort((a, b) => b.score - a.score).slice(0, 5);
  const weaknesses = [...allCriteria].sort((a, b) => a.score - b.score).slice(0, 5);

  const recos = generateRecommendations(scores, recommendationsDetail);

  // Action plan grouped by timeframe
  const plan = {
    "0-3 mois": recos.filter(r => r.timeframe === "0-3 mois"),
    "3-9 mois": recos.filter(r => r.timeframe === "3-9 mois"),
    "9-18 mois": recos.filter(r => r.timeframe === "9-18 mois")
  };

  const today = new Date().toLocaleDateString("fr-FR", { year: "numeric", month: "long", day: "numeric" });

  const handlePrint = () => window.print();

  return (
    <div data-screen-label="report">
      <div className="toolbar">
        <div className="crumbs">
          Rapport <span className="sep">/</span> Synthèse du diagnostic
        </div>
        <div className="actions-row">
          <button className="btn btn-ghost" onClick={handlePrint}>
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
          <div className="report-hero-eyebrow">Rapport ISO 26000 · {today}</div>
          <h1 className="report-hero-title serif">Diagnostic de maturité <em style={{ color: "var(--accent)" }}>responsabilité sociétale</em></h1>
          <div className="report-hero-meta">
            <span>{orgName}</span>
            <span>·</span>
            <span>{global.completed}/{global.total} critères</span>
            <span>·</span>
            <span>7 questions centrales</span>
          </div>
        </div>
        <div>
          <div className="report-hero-score-big serif">
            {global.avg.toFixed(1)}<small>/5</small>
          </div>
          <div className="report-hero-score-label">Score global de maturité</div>
        </div>
      </div>

      <div className="report-grid">
        <div className="report-block">
          <div className="block-eyebrow">01 · Vue d'ensemble</div>
          <div className="block-title serif">Maturité par question centrale</div>
          <div className="radar-wrap">
            <RadarChart data={radarData} benchmark={benchmark} size={400} />
          </div>
          {!hasBenchmark && (
            <div style={{ marginTop: 8, fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.06em", color: "var(--ink-4)", textAlign: "center", lineHeight: 1.6 }}>
              {sectorLabel
                ? `Benchmark indisponible — pas encore assez de données pour le secteur « ${sectorLabel} ».`
                : "Benchmark indisponible — sélectionnez un secteur d'activité pour l'activer."}
            </div>
          )}
        </div>

        <div className="report-block">
          <div className="block-eyebrow">02 · Benchmark sectoriel</div>
          <div className="block-title serif">
            {hasBenchmark
              ? `Votre organisation face au secteur ${sectorLabel}`
              : "Votre organisation face au marché"}
          </div>
          {ISO26000.map(theme => {
            const yours = computeThemeAvg(theme, scores);
            const bench = benchmark ? benchmark[theme.id] : null;
            const pct = (yours / 5) * 100;
            const benchPct = bench ? (bench / 5) * 100 : 0;
            return (
              <div className="benchmark-row" key={theme.id}>
                <div className="benchmark-name">{theme.short}</div>
                <div className="benchmark-track">
                  <div
                    className="benchmark-bar"
                    style={{
                      width: `${pct}%`,
                      background: theme.color
                    }}
                  >
                    {yours.toFixed(1)}
                  </div>
                  {bench != null && (
                    <div className="benchmark-bench" style={{ left: `${benchPct}%` }} title={`Benchmark ${bench}`}></div>
                  )}
                </div>
                {bench != null ? (
                  <div className="benchmark-score">
                    {yours >= bench ? "+" : ""}{(yours - bench).toFixed(1)}
                  </div>
                ) : (
                  <div className="benchmark-score" style={{ color: "var(--ink-4)" }}>—</div>
                )}
              </div>
            );
          })}
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px dashed var(--rule)", fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.08em", color: "var(--ink-3)", textTransform: "uppercase" }}>
            {hasBenchmark ? (
              <>
                <span style={{ display: "inline-block", width: 12, height: 2, background: "var(--ink-2)", verticalAlign: "middle", marginRight: 6 }}></span>
                {`Moyenne sectorielle · ${sectorLabel} · ${sectorCount} diagnostic${sectorCount > 1 ? "s" : ""}`}
              </>
            ) : (
              <>
                {sectorLabel
                  ? `Pas encore assez de données pour le secteur « ${sectorLabel} ». Le benchmark apparaîtra dès qu'un autre diagnostic sera réalisé dans ce secteur.`
                  : "Sélectionnez un secteur d'activité dans la barre latérale pour activer le benchmark sectoriel."}
              </>
            )}
          </div>
        </div>

        <div className="report-block">
          <div className="block-eyebrow">03 · Forces</div>
          <div className="block-title serif">Les pratiques les mieux maîtrisées</div>
          <div className="findings-list">
            {strengths.map((c, i) => (
              <div className="finding" key={c.id}>
                <div className="finding-dot" style={{ background: maturityColor(c.score) }}></div>
                <div className="finding-text">
                  <small>{c.themeCode} · {c.themeShort}</small><br />
                  {c.title}
                </div>
                <div className="finding-score serif">{c.score}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="report-block">
          <div className="block-eyebrow">04 · Faiblesses</div>
          <div className="block-title serif">Les axes prioritaires d'amélioration</div>
          <div className="findings-list">
            {weaknesses.map((c, i) => (
              <div className="finding" key={c.id}>
                <div className="finding-dot" style={{ background: maturityColor(c.score) }}></div>
                <div className="finding-text">
                  <small>{c.themeCode} · {c.themeShort}</small><br />
                  {c.title}
                </div>
                <div className="finding-score serif" style={{ color: maturityColor(c.score) }}>{c.score}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="report-block" style={{ marginTop: "calc(var(--space-unit) * 4)" }}>
        <div className="block-eyebrow">05 · Recommandations personnalisées</div>
        <div className="block-title serif">Actions prioritaires pour progresser</div>
        <p style={{ color: "var(--ink-3)", fontSize: 14, marginBottom: 20, maxWidth: "70ch" }}>
          Recommandations générées automatiquement à partir de votre niveau actuel sur chaque critère. Priorisées selon la maturité (1-2 : urgent, 3 : court terme, 4 : moyen terme).
        </p>
        <div className="reco-list">
          {recos.map((r, i) => (
            <div className="reco-item" key={i} style={{ "--theme-color": r.themeColor }}>
              <div className={`reco-priority ${r.priority}`}>{i + 1}</div>
              <div className="reco-content">
                <div className="reco-title serif">{r.title}</div>
                <div className="reco-meta">
                  <span style={{ color: r.themeColor }}>{r.themeCode} · {r.themeTitle}</span>
                  <span className="sep">/</span>
                  <span>{r.criterionTitle}</span>
                  <span className="sep">/</span>
                  <span>Niveau {r.currentScore} → {r.targetScore}</span>
                  <span className="sep">/</span>
                  <span>{r.timeframe}</span>
                </div>
                <div className="reco-body">{r.body}</div>
              </div>
              <button className="reco-jump" onClick={() => onJumpToCriterion(r.themeId)}>
                Ouvrir →
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="report-block" style={{ marginTop: "calc(var(--space-unit) * 4)" }}>
        <div className="block-eyebrow">06 · Plan d'action</div>
        <div className="block-title serif">Feuille de route 18 mois</div>
        <div className="action-plan">
          {Object.entries(plan).map(([period, items]) => (
            <div className="action-col" key={period}>
              <div className="action-col-head">
                <h4 className="serif">{period}</h4>
                <span className="action-col-meta">{items.length} actions</span>
              </div>
              {items.slice(0, 6).map((r, i) => (
                <div className="action-pill" key={i} style={{ "--theme-color": r.themeColor }}>
                  <div className="action-pill-theme">{r.themeCode} · {r.themeTitle}</div>
                  <div>{r.title}</div>
                </div>
              ))}
              {items.length === 0 && (
                <div style={{ color: "var(--ink-4)", fontSize: 13, fontStyle: "italic" }}>
                  Aucune action sur cette échéance.
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 40, padding: "24px 0", borderTop: "1px solid var(--rule)", display: "flex", justifyContent: "space-between", fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.06em" }}>
        <span>Rapport généré le {today}</span>
        <span>Diagnostic RSE · ISO 26000:2010 — Lignes directrices</span>
      </div>
    </div>
  );
}

window.DashboardView = DashboardView;
window.ThemeDetailView = ThemeDetailView;
window.ReportView = ReportView;
