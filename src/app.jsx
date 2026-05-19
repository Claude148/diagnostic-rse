// Main App — orchestrates state, navigation, persistence, tweaks panel

const { useState: useAppState, useEffect: useAppEffect, useMemo: useAppMemo } = React;

const STORAGE_KEY = "rse-iso26000-v1";

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "u",
  "density": "comfortable",
  "dark": false,
  "showBenchmark": true,
  "recoDetail": "standard",
  "demoData": true
}/*EDITMODE-END*/;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const [scores, setScores] = useAppState(() => {
    const saved = loadState();
    if (saved && saved.scores) return saved.scores;
    return tweaks.demoData ? { ...window.DEMO_DATA } : {};
  });

  const [orgName, setOrgName] = useAppState(() => {
    const saved = loadState();
    return saved?.orgName || "Mon organisation";
  });

  const [view, setView] = useAppState(() => {
    // hash-based deep links: #/theme/<id>, #/report
    const hash = window.location.hash.slice(2);
    if (hash.startsWith("theme/")) return { name: "theme", themeId: hash.slice(6) };
    if (hash === "report") return { name: "report" };
    return { name: "dashboard" };
  });

  // Apply tweaks to root
  useAppEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-palette", tweaks.palette);
    root.setAttribute("data-density", tweaks.density);
    root.setAttribute("data-theme", tweaks.dark ? "dark" : "light");
  }, [tweaks.palette, tweaks.density, tweaks.dark]);

  // Persist
  useAppEffect(() => {
    saveState({ scores, orgName });
  }, [scores, orgName]);

  // hash sync
  useAppEffect(() => {
    if (view.name === "dashboard") window.location.hash = "";
    else if (view.name === "theme") window.location.hash = `/theme/${view.themeId}`;
    else if (view.name === "report") window.location.hash = "/report";
  }, [view]);

  const setScore = (criterionId, value) => {
    setScores(prev => {
      const next = { ...prev };
      if (value === null || value === undefined) {
        delete next[criterionId];
      } else {
        next[criterionId] = value;
      }
      return next;
    });
  };

  const handleOpenTheme = (themeId) => setView({ name: "theme", themeId });
  const handleBack = () => setView({ name: "dashboard" });
  const handleReport = () => setView({ name: "report" });

  const handleNextTheme = () => {
    if (view.name !== "theme") return;
    const idx = window.ISO26000.findIndex(t => t.id === view.themeId);
    const next = window.ISO26000[(idx + 1) % window.ISO26000.length];
    setView({ name: "theme", themeId: next.id });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handlePrevTheme = () => {
    if (view.name !== "theme") return;
    const idx = window.ISO26000.findIndex(t => t.id === view.themeId);
    const prev = window.ISO26000[(idx - 1 + window.ISO26000.length) % window.ISO26000.length];
    setView({ name: "theme", themeId: prev.id });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    if (confirm("Réinitialiser toutes les cotations ?")) {
      setScores({});
    }
  };

  const handleLoadDemo = () => {
    setScores({ ...window.DEMO_DATA });
  };

  const global = computeGlobalScore(scores);
  const completion = global.completed / global.total;

  const currentTheme = view.name === "theme"
    ? window.ISO26000.find(t => t.id === view.themeId)
    : null;

  return (
    <div className="app">
      <Sidebar
        view={view}
        scores={scores}
        completion={completion}
        global={global}
        orgName={orgName}
        onSetOrgName={setOrgName}
        onSelectTheme={handleOpenTheme}
        onDashboard={() => setView({ name: "dashboard" })}
        onReport={handleReport}
        onReset={handleReset}
        onLoadDemo={handleLoadDemo}
      />
      <main className="main">
        {view.name === "dashboard" && (
          <DashboardView
            scores={scores}
            onOpenTheme={handleOpenTheme}
            onGoReport={handleReport}
          />
        )}
        {view.name === "theme" && currentTheme && (
          <ThemeDetailView
            theme={currentTheme}
            scores={scores}
            onBack={handleBack}
            onSetScore={setScore}
            onNextTheme={handleNextTheme}
            onPrevTheme={handlePrevTheme}
          />
        )}
        {view.name === "report" && (
          <ReportView
            scores={scores}
            recommendationsDetail={tweaks.recoDetail}
            orgName={orgName}
            onJumpToCriterion={(themeId) => setView({ name: "theme", themeId })}
          />
        )}
      </main>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Apparence" />
        <TweakRadio
          label="Palette"
          value={tweaks.palette}
          options={[
            { value: "u", label: "U" },
            { value: "sage", label: "Sauge" },
            { value: "slate", label: "Ardoise" },
            { value: "earth", label: "Terre" },
            { value: "mono", label: "Mono" }
          ]}
          onChange={(v) => setTweak("palette", v)}
        />
        <TweakRadio
          label="Densité"
          value={tweaks.density}
          options={[
            { value: "compact", label: "Compact" },
            { value: "comfortable", label: "Standard" },
            { value: "spacious", label: "Aéré" }
          ]}
          onChange={(v) => setTweak("density", v)}
        />
        <TweakToggle
          label="Mode sombre"
          value={tweaks.dark}
          onChange={(v) => setTweak("dark", v)}
        />

        <TweakSection label="Rapport" />
        <TweakToggle
          label="Afficher benchmark"
          value={tweaks.showBenchmark}
          onChange={(v) => setTweak("showBenchmark", v)}
        />
        <TweakSelect
          label="Détail recommandations"
          value={tweaks.recoDetail}
          options={[
            { value: "synthetic", label: "Synthétique (5 actions)" },
            { value: "standard", label: "Standard (10 actions)" },
            { value: "complete", label: "Complet (toutes)" }
          ]}
          onChange={(v) => setTweak("recoDetail", v)}
        />

        <TweakSection label="Données" />
        <TweakButton label="Charger données démo" onClick={handleLoadDemo} />
        <TweakButton label="Réinitialiser le diagnostic" onClick={handleReset} secondary />
      </TweaksPanel>
    </div>
  );
}

// =========================================================
// Sidebar
// =========================================================
function Sidebar({ view, scores, completion, global, orgName, onSetOrgName, onSelectTheme, onDashboard, onReport, onReset, onLoadDemo }) {
  const [editingName, setEditingName] = useAppState(false);

  return (
    <aside className="sidebar">
      <div className="brand">
        <img src="assets/u-log.png" alt="U LOG" className="brand-logo" />
      </div>
      <div>
        <div className="brand-tagline">Diagnostic RSE</div>
        <div className="brand-iso">ISO 26000 · 2010</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--ink-4)", letterSpacing: "0.12em", textTransform: "uppercase", padding: "12px 4px 4px" }}>
          Organisation
        </div>
        {editingName ? (
          <input
            autoFocus
            value={orgName}
            onChange={(e) => onSetOrgName(e.target.value)}
            onBlur={() => setEditingName(false)}
            onKeyDown={(e) => { if (e.key === "Enter") setEditingName(false); }}
            style={{
              background: "var(--bg-elev)",
              border: "1px solid var(--rule-strong)",
              borderRadius: "var(--radius-sm)",
              padding: "8px 10px",
              fontSize: 14,
              fontFamily: "var(--serif)",
              color: "var(--ink)",
              outline: "none"
            }}
          />
        ) : (
          <button
            onClick={() => setEditingName(true)}
            style={{
              fontFamily: "var(--serif)",
              fontSize: 18,
              padding: "6px 4px",
              textAlign: "left",
              color: "var(--ink)",
              borderRadius: "var(--radius-sm)"
            }}
            title="Cliquer pour renommer"
          >
            {orgName} <span style={{ fontSize: 11, color: "var(--ink-4)", marginLeft: 4 }}>✎</span>
          </button>
        )}
      </div>

      <nav className="nav">
        <div className="nav-section">Navigation</div>
        <button
          className={`nav-item ${view.name === "dashboard" ? "active" : ""}`}
          onClick={onDashboard}
        >
          <span className="nav-num">00</span>
          <span>Tableau de bord</span>
        </button>
        <div className="nav-section">Questions centrales</div>
        {window.ISO26000.map(theme => {
          const evaluated = theme.criteria.filter(c => scores[c.id]).length;
          const status = evaluated === 0 ? "" : evaluated < theme.criteria.length ? "partial" : "done";
          return (
            <button
              key={theme.id}
              className={`nav-item ${view.name === "theme" && view.themeId === theme.id ? "active" : ""}`}
              onClick={() => onSelectTheme(theme.id)}
              title={theme.title}
            >
              <span className="nav-num">{theme.code.slice(2).padStart(2, "0")}</span>
              <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {theme.short}
              </span>
              <span className={`nav-dot ${status}`}></span>
            </button>
          );
        })}
        <div className="nav-section">Restitution</div>
        <button
          className={`nav-item ${view.name === "report" ? "active" : ""}`}
          onClick={onReport}
        >
          <span className="nav-num">→</span>
          <span>Rapport & plan d'action</span>
        </button>
      </nav>

      <div className="progress-card">
        <div className="progress-card-label">Avancement</div>
        <div className="progress-card-value serif">
          {global.completed}<small>/{global.total}</small>
        </div>
        <div className="progress-bar">
          <div className="progress-bar-fill" style={{ width: `${completion * 100}%` }}></div>
        </div>
        <div style={{ marginTop: 12, fontFamily: "var(--mono)", fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.06em" }}>
          Score · {global.avg.toFixed(1)}/5 · {Math.round(completion * 100)}%
        </div>
      </div>
    </aside>
  );
}

// Mount
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
