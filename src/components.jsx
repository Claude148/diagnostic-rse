// Reusable components for the RSE Diagnostic app
// Radar chart, theme card, scoring badges, etc.

import React, { useState, useEffect, useMemo, useRef } from "react";
import { ISO26000, MATURITY_LABELS } from "./data.js";

// =========================================================
// Maturity color helper
// =========================================================
export function maturityColor(score) {
  if (!score) return "var(--rule-strong)";
  return `var(--mat-${score})`;
}
export function maturityLabel(score) {
  const m = MATURITY_LABELS.find(x => x.score === score);
  return m ? m.label : "Non évalué";
}

// =========================================================
// Radar Chart — 7-axis SVG radar for ISO 26000 themes
// =========================================================
export function RadarChart({ data, benchmark, size = 360 }) {
  // data: [{ id, label, score (0-5), color }]
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.34;
  const n = data.length;
  const angleStep = (Math.PI * 2) / n;
  // Horizontal padding so axis labels don't get clipped
  const padX = size * 0.28;
  const padBottom = 60;

  // grid rings
  const rings = [1, 2, 3, 4, 5];
  
  // axis endpoints
  const axes = data.map((_, i) => {
    const a = i * angleStep - Math.PI / 2;
    return {
      x: cx + Math.cos(a) * radius,
      y: cy + Math.sin(a) * radius,
      angle: a
    };
  });

  // polygon point for a given score per index
  const pointFor = (i, score) => {
    const a = i * angleStep - Math.PI / 2;
    const r = (score / 5) * radius;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  };

  const polygonPoints = data
    .map((d, i) => pointFor(i, d.score || 0).join(","))
    .join(" ");

  const benchmarkPoints = benchmark
    ? data.map((d, i) => pointFor(i, benchmark[d.id] || 0).join(",")).join(" ")
    : null;

  return (
    <svg viewBox={`${-padX} 0 ${size + padX * 2} ${size + padBottom}`} className="radar-svg" width="100%" preserveAspectRatio="xMidYMid meet">
      {/* concentric rings */}
      {rings.map(r => (
        <polygon
          key={r}
          points={data
            .map((_, i) => {
              const a = i * angleStep - Math.PI / 2;
              const rr = (r / 5) * radius;
              return `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`;
            })
            .join(" ")}
          fill="none"
          stroke="var(--rule)"
          strokeWidth={r === 5 ? 1 : 0.5}
          strokeDasharray={r === 5 ? "" : "2 3"}
        />
      ))}
      {/* axes */}
      {axes.map((p, i) => (
        <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="var(--rule)" strokeWidth="0.5" />
      ))}
      {/* benchmark polygon (dashed) */}
      {benchmarkPoints && (
        <polygon
          points={benchmarkPoints}
          fill="none"
          stroke="var(--ink-3)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      )}
      {/* data polygon */}
      <polygon
        points={polygonPoints}
        fill="var(--accent)"
        fillOpacity="0.18"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* data points */}
      {data.map((d, i) => {
        const [x, y] = pointFor(i, d.score || 0);
        return (
          <circle key={d.id} cx={x} cy={y} r="4" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="2" />
        );
      })}
      {/* axis labels */}
      {data.map((d, i) => {
        const a = i * angleStep - Math.PI / 2;
        const labelRadius = radius + 22;
        const lx = cx + Math.cos(a) * labelRadius;
        const ly = cy + Math.sin(a) * labelRadius;
        const anchor =
          Math.abs(Math.cos(a)) < 0.2 ? "middle" : Math.cos(a) > 0 ? "start" : "end";
        return (
          <g key={d.id}>
            <text
              x={lx}
              y={ly}
              textAnchor={anchor}
              dominantBaseline="middle"
              fontSize="11"
              fontFamily="var(--mono)"
              fill="var(--ink-2)"
              letterSpacing="0.04em"
              style={{ textTransform: "uppercase" }}
            >
              {d.label}
            </text>
            <text
              x={lx}
              y={ly + 15}
              textAnchor={anchor}
              dominantBaseline="middle"
              fontSize="13"
              fontFamily="var(--serif)"
              fill="var(--accent)"
              fontWeight="600"
            >
              {(d.score || 0).toFixed(1)}
            </text>
          </g>
        );
      })}
      {/* center mark */}
      <circle cx={cx} cy={cy} r="2" fill="var(--ink-3)" />
      {/* legend at bottom */}
      <g transform={`translate(0, ${size + 35})`}>
        <rect x={cx - 100} y={0} width="14" height="10" fill="var(--accent)" fillOpacity="0.18" stroke="var(--accent)" strokeWidth="1.5" />
        <text x={cx - 80} y={9} fontSize="11" fontFamily="var(--mono)" fill="var(--ink-2)">Votre score</text>
        {benchmark ? (
          <>
            <line x1={cx + 10} y1={5} x2={cx + 24} y2={5} stroke="var(--ink-3)" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x={cx + 30} y={9} fontSize="11" fontFamily="var(--mono)" fill="var(--ink-2)">Benchmark sectoriel</text>
          </>
        ) : (
          <text x={cx + 10} y={9} fontSize="10" fontFamily="var(--mono)" fill="var(--ink-4)" letterSpacing="0.04em">Benchmark non disponible</text>
        )}
      </g>
    </svg>
  );
}

// =========================================================
// Theme card on dashboard
// =========================================================
export function ThemeCard({ theme, scores, onOpen, idx }) {
  const criteriaScores = theme.criteria
    .map(c => scores[c.id])
    .filter(Boolean);
  const avg = criteriaScores.length
    ? criteriaScores.reduce((a, b) => a + b, 0) / criteriaScores.length
    : 0;
  const completion = criteriaScores.length / theme.criteria.length;

  return (
    <button
      className="theme-card fade-in"
      style={{ "--theme-color": theme.color }}
      onClick={() => onOpen(theme.id)}
      data-screen-label={`theme-card-${theme.code}`}
    >
      <div className="theme-card-top">
        <div>
          <div className="theme-card-code">{theme.code} · ISO 26000</div>
          <div className="theme-card-title serif">{theme.title}</div>
        </div>
        <div className="theme-card-score">
          <div className="theme-card-score-num serif">
            {avg ? avg.toFixed(1) : "—"}
            <small>/5</small>
          </div>
          <div className="theme-card-score-label">{avg ? maturityLabel(Math.round(avg)) : "À évaluer"}</div>
        </div>
      </div>
      <div className="theme-card-desc">{theme.description}</div>
      <div className="theme-card-bottom">
        <div className="theme-progress-mini">
          {theme.criteria.map((c, i) => (
            <div key={c.id} className={`pip ${scores[c.id] ? "filled" : ""}`} />
          ))}
          <span style={{ marginLeft: 10, fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-3)" }}>
            {criteriaScores.length}/{theme.criteria.length}
          </span>
        </div>
        <span className="theme-card-cta">Évaluer →</span>
      </div>
    </button>
  );
}

// =========================================================
// Level selector card
// =========================================================
export function LevelCard({ score, label, descriptor, selected, onSelect }) {
  const color = maturityColor(score);
  return (
    <button
      className={`level ${selected ? "selected" : ""}`}
      style={{ "--mat-color": color, "--mat-color-shadow": `${color}33` }}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <div className="level-top">
        <div className="level-num">{score}</div>
        <div className="level-tag">Niveau {score}</div>
      </div>
      <div className="level-label serif">{label}</div>
      <div className="level-desc">{descriptor}</div>
    </button>
  );
}

// =========================================================
// Compute helpers
// =========================================================
export function computeThemeAvg(theme, scores) {
  const arr = theme.criteria.map(c => scores[c.id]).filter(Boolean);
  return arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
}

export function computeGlobalScore(scores) {
  const all = ISO26000.flatMap(t => t.criteria).map(c => scores[c.id]).filter(Boolean);
  if (!all.length) return { avg: 0, completed: 0, total: 28 };
  const total = ISO26000.flatMap(t => t.criteria).length;
  return {
    avg: all.reduce((a, b) => a + b, 0) / all.length,
    completed: all.length,
    total
  };
}

export function generateRecommendations(scores, detailLevel = "standard") {
  const recos = [];
  ISO26000.forEach(theme => {
    theme.criteria.forEach(c => {
      const score = scores[c.id];
      if (!score || score >= 5) return;
      const reco = c.reco[score];
      if (!reco) return;
      // Priority: low score = high priority
      const priority = score <= 2 ? "high" : score === 3 ? "med" : "low";
      const timeframe = score <= 2 ? "0-3 mois" : score === 3 ? "3-9 mois" : "9-18 mois";
      recos.push({
        themeId: theme.id,
        themeTitle: theme.short,
        themeCode: theme.code,
        themeColor: theme.color,
        criterionId: c.id,
        criterionTitle: c.title,
        currentScore: score,
        targetScore: score + 1,
        priority,
        timeframe,
        title: reco,
        body: `Passer du niveau ${score} (${maturityLabel(score)}) au niveau ${score + 1} (${maturityLabel(score + 1)}).`
      });
    });
  });
  // sort by priority then score asc
  const priOrder = { high: 0, med: 1, low: 2 };
  recos.sort((a, b) => priOrder[a.priority] - priOrder[b.priority] || a.currentScore - b.currentScore);
  if (detailLevel === "synthetic") return recos.slice(0, 5);
  if (detailLevel === "complete") return recos;
  return recos.slice(0, 10);
}

// expose
window.RadarChart = RadarChart;
window.ThemeCard = ThemeCard;
window.LevelCard = LevelCard;
window.computeThemeAvg = computeThemeAvg;
window.computeGlobalScore = computeGlobalScore;
window.generateRecommendations = generateRecommendations;
window.maturityColor = maturityColor;
window.maturityLabel = maturityLabel;
