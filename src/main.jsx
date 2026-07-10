import React from "react";
import ReactDOM from "react-dom/client";
import { ISO26000, MATURITY_LABELS, DEMO_DATA, BENCHMARK, BENCHMARK_DEFAULT, SECTORS } from "./data.js";
import {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRadio,
  TweakToggle,
  TweakSelect,
  TweakButton,
} from "./tweaks-panel.jsx";
import {
  RadarChart,
  ThemeCard,
  LevelCard,
  computeThemeAvg,
  computeGlobalScore,
  generateRecommendations,
  maturityColor,
  maturityLabel,
} from "./components.jsx";
import { DashboardView, ThemeDetailView, ReportView } from "./views.jsx";
import { MaterialityView } from "./materiality.jsx";
import { StakeholdersView } from "./stakeholders.jsx";
import { PlanActionsView } from "./plan-actions.jsx";
import { PrioritizationView } from "./prioritization.jsx";
import { SynthesisView } from "./synthesis.jsx";
import {
  TABS,
  TAB_IDS,
  EMPTY_MODULES,
  normalizeModules,
  downloadExport,
  parseImport,
  PlaceholderTab,
} from "./tabs.jsx";
import {
  supabase,
  signUp,
  signIn,
  signOut,
  getSession,
  loadDiagnostic,
  saveDiagnostic,
  loadSectorBenchmark,
  getSectorCount,
} from "./supabase.js";
import "./styles.css";

// Expose on window for cross-module compat
window.ISO26000 = ISO26000;
window.MATURITY_LABELS = MATURITY_LABELS;
window.DEMO_DATA = DEMO_DATA;
window.BENCHMARK = BENCHMARK;
window.RadarChart = RadarChart;
window.ThemeCard = ThemeCard;
window.LevelCard = LevelCard;
window.computeThemeAvg = computeThemeAvg;
window.computeGlobalScore = computeGlobalScore;
window.generateRecommendations = generateRecommendations;
window.maturityColor = maturityColor;
window.maturityLabel = maturityLabel;
window.DashboardView = DashboardView;
window.ThemeDetailView = ThemeDetailView;
window.ReportView = ReportView;
window.useTweaks = useTweaks;
window.TweaksPanel = TweaksPanel;
window.TweakSection = TweakSection;
window.TweakRadio = TweakRadio;
window.TweakToggle = TweakToggle;
window.TweakSelect = TweakSelect;
window.TweakButton = TweakButton;

const STORAGE_KEY = "rse-iso26000-v1";

const TWEAK_DEFAULTS = {
  palette: "u",
  density: "comfortable",
  dark: false,
  showBenchmark: true,
  recoDetail: "standard",
  demoData: true,
};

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

// Routing par hash : #/<onglet> pour les modules, sous-vues du diagnostic incluses.
function parseHash() {
  const hash = window.location.hash.slice(2);
  if (hash.startsWith("theme/"))
    return { tab: "diagnostic", view: { name: "theme", themeId: hash.slice(6) } };
  if (hash === "report")
    return { tab: "diagnostic", view: { name: "report" } };
  if (TAB_IDS.includes(hash) && hash !== "diagnostic")
    return { tab: hash, view: { name: "dashboard" } };
  return { tab: "diagnostic", view: { name: "dashboard" } };
}

function AuthScreen({ onAuth }) {
  const [mode, setMode] = React.useState("login"); // "login" | "register"
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !password) return;
    setLoading(true);
    setError(null);
    try {
      if (mode === "register") {
        if (password.length < 6) {
          setError("Le mot de passe doit contenir au moins 6 caractères.");
          setLoading(false);
          return;
        }
        const signUpData = await signUp(trimmed, password);
        if (signUpData.session) {
          onAuth(signUpData.session);
          return;
        }
        const { session } = await signIn(trimmed, password);
        onAuth(session);
      } else {
        const { session } = await signIn(trimmed, password);
        onAuth(session);
      }
    } catch (err) {
      if (mode === "login") {
        setError("Email ou mot de passe incorrect.");
      } else {
        setError(err.message || "Erreur lors de l'inscription.");
      }
      setLoading(false);
    }
  };

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="brand-tagline" style={{ textAlign: "center", fontSize: 32 }}>Diagnostic RSE</div>
        <div className="brand-iso" style={{ textAlign: "center", marginBottom: 24 }}>ISO 26000 · 2010</div>
        <p style={{ color: "var(--ink-3)", fontSize: 14, textAlign: "center", maxWidth: "36ch", margin: "0 auto 24px" }}>
          {mode === "login"
            ? "Connectez-vous pour accéder à votre diagnostic."
            : "Créez un compte pour sauvegarder votre diagnostic."}
        </p>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input
            type="email"
            required
            placeholder="votre@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="login-input"
            autoFocus
          />
          <input
            type="password"
            required
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input"
            minLength={6}
          />
          <button type="submit" className="btn btn-accent" style={{ width: "100%", justifyContent: "center", padding: "12px 18px" }} disabled={loading}>
            {loading ? "Chargement..." : mode === "login" ? "Se connecter" : "Créer un compte"}
          </button>
          {error && <div style={{ color: "var(--danger)", fontSize: 13, textAlign: "center" }}>{error}</div>}
        </form>
        <div style={{ marginTop: 16, textAlign: "center" }}>
          <button
            onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(null); }}
            style={{ fontSize: 13, color: "var(--accent)", textDecoration: "underline", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--sans)" }}
          >
            {mode === "login" ? "Pas encore de compte ? S'inscrire" : "Déjà un compte ? Se connecter"}
          </button>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [session, setSession] = React.useState(null);
  const [authLoading, setAuthLoading] = React.useState(true);
  // Hydratation : passe à true seulement une fois les données cloud chargées.
  // Tant que c'est false, on n'auto-sauvegarde pas — sinon l'état initial (vide)
  // écraserait le diagnostic enregistré avant même que le chargement n'arrive.
  const [hydrated, setHydrated] = React.useState(false);
  const [scores, setScores] = React.useState(() => {
    const saved = loadState();
    if (saved && saved.scores) return saved.scores;
    return {};
  });
  const [orgName, setOrgName] = React.useState(() => {
    const saved = loadState();
    return saved?.orgName || "Mon organisation";
  });
  const [sector, setSector] = React.useState(() => {
    const saved = loadState();
    return saved?.sector || "";
  });
  const [modules, setModules] = React.useState(() => {
    const saved = loadState();
    return normalizeModules(saved?.modules);
  });
  const [sectorBenchmark, setSectorBenchmark] = React.useState(null);
  const [sectorCount, setSectorCount] = React.useState(0);
  const [saving, setSaving] = React.useState(false);
  const [lastSaved, setLastSaved] = React.useState(null);

  const [activeTab, setActiveTab] = React.useState(() => parseHash().tab);
  const [view, setView] = React.useState(() => parseHash().view);

  // Restore session on mount
  React.useEffect(() => {
    getSession().then(async (s) => {
      if (s) {
        setSession(s);
        try {
          const existing = await loadDiagnostic(s.user.id);
          if (existing) {
            setScores(existing.scores || {});
            setOrgName(existing.org_name || "Mon organisation");
            setSector(existing.sector || "");
            setModules(normalizeModules(existing.modules));
            saveState({ scores: existing.scores || {}, orgName: existing.org_name || "Mon organisation", sector: existing.sector || "", modules: normalizeModules(existing.modules) });
          }
        } catch {}
        setHydrated(true);
      }
      setAuthLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, s) => {
      // Ne remplace la session que si l'utilisateur change réellement : évite
      // que les rafraîchissements de token relancent inutilement les effets
      // (auto-save, benchmark) et créent une boucle de sauvegardes.
      setSession((prev) => (prev?.user?.id === s?.user?.id ? prev : s));
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleAuth = async (s) => {
    setSession(s);
    try {
      const existing = await loadDiagnostic(s.user.id);
      if (existing) {
        setScores(existing.scores || {});
        setOrgName(existing.org_name || "Mon organisation");
        setSector(existing.sector || "");
        setModules(normalizeModules(existing.modules));
        saveState({ scores: existing.scores || {}, orgName: existing.org_name || "Mon organisation", sector: existing.sector || "", modules: normalizeModules(existing.modules) });
      }
    } catch {}
    setHydrated(true);
  };

  const handleLogout = async () => {
    await signOut();
    setHydrated(false);
    setSession(null);
    setScores({});
    setOrgName("Mon organisation");
    setSector("");
    setModules(EMPTY_MODULES);
    saveState({ scores: {}, orgName: "Mon organisation", sector: "", modules: EMPTY_MODULES });
  };

  React.useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-palette", tweaks.palette);
    root.setAttribute("data-density", tweaks.density);
    root.setAttribute("data-theme", tweaks.dark ? "dark" : "light");
  }, [tweaks.palette, tweaks.density, tweaks.dark]);

  React.useEffect(() => {
    saveState({ scores, orgName, sector, modules });
  }, [scores, orgName, sector, modules]);

  // Load sector benchmark when sector changes
  React.useEffect(() => {
    if (!sector) {
      setSectorBenchmark(null);
      setSectorCount(0);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const [bench, count] = await Promise.all([
          loadSectorBenchmark(sector),
          getSectorCount(sector),
        ]);
        if (!cancelled) {
          setSectorBenchmark(bench && Object.keys(bench).length > 0 ? bench : null);
          setSectorCount(count);
        }
      } catch (err) {
        console.error("Benchmark load error:", err);
      }
    })();
    return () => { cancelled = true; };
    // Volontairement découplé de l'auto-save : le benchmark sectoriel se
    // recharge quand le secteur ou l'utilisateur change, pas à chaque
    // sauvegarde (ce qui provoquait une boucle save → lastSaved → benchmark).
  }, [sector, session]);

  // Auto-save to Supabase with debounce.
  // Un garde-fou "une seule sauvegarde en vol" évite deux upserts concurrents
  // (course au premier INSERT d'un nouvel utilisateur → 409).
  const saveTimerRef = React.useRef(null);
  const savingRef = React.useRef(false);
  React.useEffect(() => {
    if (!session || !hydrated) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    const run = async () => {
      if (savingRef.current) {
        // Une sauvegarde est déjà en cours : on réessaie peu après avec les
        // valeurs à jour, sans lancer d'upsert concurrent.
        saveTimerRef.current = setTimeout(run, 500);
        return;
      }
      savingRef.current = true;
      setSaving(true);
      try {
        await saveDiagnostic(session.user.id, session.user.email, orgName, scores, sector, modules);
        setLastSaved(new Date());
      } catch (err) {
        console.error("Save error:", err);
      }
      savingRef.current = false;
      setSaving(false);
    };
    saveTimerRef.current = setTimeout(run, 1500);
    return () => { if (saveTimerRef.current) clearTimeout(saveTimerRef.current); };
  }, [scores, orgName, sector, modules, session, hydrated]);

  React.useEffect(() => {
    if (activeTab !== "diagnostic") {
      window.location.hash = `/${activeTab}`;
    } else if (view.name === "dashboard") {
      window.location.hash = "";
    } else if (view.name === "theme") {
      window.location.hash = `/theme/${view.themeId}`;
    } else if (view.name === "report") {
      window.location.hash = "/report";
    }
  }, [view, activeTab]);

  // Sélection d'un onglet de premier niveau.
  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    if (tabId === "diagnostic" && view.name !== "dashboard" && view.name !== "theme" && view.name !== "report") {
      setView({ name: "dashboard" });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Export/import JSON de l'avancement complet.
  const handleExport = () => {
    downloadExport({ orgName, sector, scores, modules });
  };
  const fileInputRef = React.useRef(null);
  const handleImportClick = () => fileInputRef.current && fileInputRef.current.click();
  const handleImportFile = async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const data = parseImport(text);
      if (data.orgName !== undefined) setOrgName(data.orgName);
      if (data.sector !== undefined) setSector(data.sector);
      setScores(data.scores);
      setModules(data.modules);
      setActiveTab("diagnostic");
      setView({ name: "dashboard" });
    } catch (err) {
      alert("Import impossible : " + (err.message || "fichier invalide."));
    }
  };

  const setScore = (criterionId, value) => {
    setScores((prev) => {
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
    const idx = ISO26000.findIndex((t) => t.id === view.themeId);
    const next = ISO26000[(idx + 1) % ISO26000.length];
    setView({ name: "theme", themeId: next.id });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handlePrevTheme = () => {
    if (view.name !== "theme") return;
    const idx = ISO26000.findIndex((t) => t.id === view.themeId);
    const prev = ISO26000[(idx - 1 + ISO26000.length) % ISO26000.length];
    setView({ name: "theme", themeId: prev.id });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    if (confirm("Réinitialiser toutes les cotations ?")) {
      setScores({});
    }
  };

  const handleLoadDemo = () => {
    setScores({ ...DEMO_DATA });
  };

  if (authLoading) return (
    <div className="login-screen">
      <div style={{ fontFamily: "var(--mono)", color: "var(--ink-3)", fontSize: 13 }}>Chargement...</div>
    </div>
  );
  if (!session) return <AuthScreen onAuth={handleAuth} />;

  const global = computeGlobalScore(scores);
  const completion = global.completed / global.total;

  const currentTheme =
    view.name === "theme" ? ISO26000.find((t) => t.id === view.themeId) : null;
  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <div className="app">
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        style={{ display: "none" }}
        onChange={handleImportFile}
      />
      <Sidebar
        view={view}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        scores={scores}
        completion={completion}
        global={global}
        orgName={orgName}
        onSetOrgName={setOrgName}
        sector={sector}
        onSetSector={setSector}
        onSelectTheme={handleOpenTheme}
        onDashboard={() => setView({ name: "dashboard" })}
        onReport={handleReport}
        onReset={handleReset}
        onLoadDemo={handleLoadDemo}
        onExport={handleExport}
        onImport={handleImportClick}
        email={session.user.email}
        saving={saving}
        lastSaved={lastSaved}
        onLogout={handleLogout}
      />
      <main className="main">
        {activeTab === "diagnostic" ? (
          <>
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
                sectorBenchmark={sectorBenchmark}
                sectorCount={sectorCount}
                sectorLabel={sector ? (SECTORS.find(s => s.value === sector)?.label || sector) : null}
                onJumpToCriterion={(themeId) => setView({ name: "theme", themeId })}
              />
            )}
          </>
        ) : activeTab === "materialite" ? (
          <MaterialityView
            items={modules.materiality}
            onChange={(next) => setModules((m) => ({ ...m, materiality: next }))}
            scores={scores}
            sectorLabel={sector ? (SECTORS.find((s) => s.value === sector)?.label || sector) : null}
          />
        ) : activeTab === "parties-prenantes" ? (
          <StakeholdersView
            items={modules.stakeholders}
            onChange={(next) => setModules((m) => ({ ...m, stakeholders: next }))}
          />
        ) : activeTab === "plan-actions" ? (
          <PlanActionsView
            actions={modules.actions}
            onChange={(next) => setModules((m) => ({ ...m, actions: next }))}
            scores={scores}
            materiality={modules.materiality}
          />
        ) : activeTab === "priorisation" ? (
          <PrioritizationView
            actions={modules.actions}
            onChange={(next) => setModules((m) => ({ ...m, actions: next }))}
            onGoTo={handleSelectTab}
          />
        ) : activeTab === "synthese" ? (
          <SynthesisView
            scores={scores}
            orgName={orgName}
            sectorLabel={sector ? (SECTORS.find((s) => s.value === sector)?.label || sector) : null}
            modules={modules}
          />
        ) : (
          <PlaceholderTab tab={currentTab} />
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
            { value: "mono", label: "Mono" },
          ]}
          onChange={(v) => setTweak("palette", v)}
        />
        <TweakRadio
          label="Densité"
          value={tweaks.density}
          options={[
            { value: "compact", label: "Compact" },
            { value: "comfortable", label: "Standard" },
            { value: "spacious", label: "Aéré" },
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
            { value: "complete", label: "Complet (toutes)" },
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

function NavDropdown({ view, scores, onSelectTheme }) {
  const [open, setOpen] = React.useState(false);
  const activeTheme = view.name === "theme"
    ? ISO26000.find((t) => t.id === view.themeId)
    : null;

  return (
    <div className="nav-dropdown">
      <button
        className="nav-dropdown-toggle"
        onClick={() => setOpen((o) => !o)}
      >
        <div className="nav-section" style={{ padding: 0 }}>Questions centrales</div>
        <div className="nav-dropdown-current">
          <span>{activeTheme ? `${activeTheme.code} · ${activeTheme.short}` : "Sélectionner"}</span>
          <span className={`nav-dropdown-arrow ${open ? "open" : ""}`}>▾</span>
        </div>
      </button>
      {open && (
        <div className="nav-dropdown-list">
          {ISO26000.map((theme) => {
            const evaluated = theme.criteria.filter((c) => scores[c.id]).length;
            const status =
              evaluated === 0
                ? ""
                : evaluated < theme.criteria.length
                  ? "partial"
                  : "done";
            return (
              <button
                key={theme.id}
                className={`nav-item ${view.name === "theme" && view.themeId === theme.id ? "active" : ""}`}
                onClick={() => { onSelectTheme(theme.id); setOpen(false); }}
                title={theme.title}
              >
                <span className="nav-num">
                  {theme.code.slice(2).padStart(2, "0")}
                </span>
                <span
                  style={{
                    flex: 1,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {theme.short}
                </span>
                <span className={`nav-dot ${status}`}></span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Sidebar({
  view,
  activeTab,
  onSelectTab,
  scores,
  completion,
  global,
  orgName,
  onSetOrgName,
  sector,
  onSetSector,
  onSelectTheme,
  onDashboard,
  onReport,
  onReset,
  onLoadDemo,
  onExport,
  onImport,
  email,
  saving,
  lastSaved,
  onLogout,
}) {
  const [editingName, setEditingName] = React.useState(false);

  return (
    <aside className="sidebar">
      <div className="brand">
      </div>
      <div>
        <div className="brand-tagline">Diagnostic RSE</div>
        <div className="brand-iso">ISO 26000 · 2010</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div
          style={{
            fontFamily: "var(--mono)",
            fontSize: 10,
            color: "var(--ink-4)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            padding: "12px 4px 4px",
          }}
        >
          Organisation
        </div>
        {editingName ? (
          <input
            autoFocus
            value={orgName}
            onChange={(e) => onSetOrgName(e.target.value)}
            onBlur={() => setEditingName(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter") setEditingName(false);
            }}
            style={{
              background: "var(--bg-elev)",
              border: "1px solid var(--rule-strong)",
              borderRadius: "var(--radius-sm)",
              padding: "8px 10px",
              fontSize: 14,
              fontFamily: "var(--serif)",
              color: "var(--ink)",
              outline: "none",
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
              borderRadius: "var(--radius-sm)",
            }}
            title="Cliquer pour renommer"
          >
            {orgName}{" "}
            <span style={{ fontSize: 11, color: "var(--ink-4)", marginLeft: 4 }}>
              ✎
            </span>
          </button>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div
          style={{
            fontFamily: "var(--mono)",
            fontSize: 10,
            color: "var(--ink-4)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            padding: "4px 4px 4px",
          }}
        >
          Secteur d'activité
        </div>
        <select
          value={sector}
          onChange={(e) => onSetSector(e.target.value)}
          className="sector-select"
        >
          <option value="">— Sélectionner —</option>
          {SECTORS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>

      <nav className="nav">
        <div className="nav-section">Démarche</div>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`nav-item ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => onSelectTab(tab.id)}
            title={tab.label}
          >
            <span className="nav-num">{tab.num}</span>
            <span style={{ flex: 1 }}>{tab.label}</span>
          </button>
        ))}

        {activeTab === "diagnostic" && (
          <>
            <div className="nav-section">Diagnostic</div>
            <button
              className={`nav-item ${view.name === "dashboard" ? "active" : ""}`}
              onClick={onDashboard}
            >
              <span className="nav-num">00</span>
              <span>Tableau de bord</span>
            </button>
            <NavDropdown
              view={view}
              scores={scores}
              onSelectTheme={onSelectTheme}
            />
            <button
              className={`nav-item ${view.name === "report" ? "active" : ""}`}
              onClick={onReport}
            >
              <span className="nav-num">→</span>
              <span>Rapport & plan d'action</span>
            </button>
          </>
        )}
      </nav>

      <div className="progress-card">
        <div className="progress-card-label">Avancement</div>
        <div className="progress-card-value serif">
          {global.completed}
          <small>/{global.total}</small>
        </div>
        <div className="progress-bar">
          <div
            className="progress-bar-fill"
            style={{ width: `${completion * 100}%` }}
          ></div>
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: "var(--mono)",
            fontSize: 10,
            color: "var(--ink-3)",
            letterSpacing: "0.06em",
          }}
        >
          Score · {global.avg.toFixed(1)}/5 · {Math.round(completion * 100)}%
        </div>
        <button
          className="btn btn-ghost"
          style={{ width: "100%", justifyContent: "center", marginTop: 12 }}
          onClick={onReset}
        >
          Réinitialiser
        </button>
      </div>

      <div className="sidebar-io">
        <div className="nav-section" style={{ padding: "0 0 2px" }}>Avancement · fichier</div>
        <div className="sidebar-io-row">
          <button className="btn btn-ghost sidebar-io-btn" onClick={onExport} title="Télécharger l'avancement au format JSON">
            ↓ Exporter
          </button>
          <button className="btn btn-ghost sidebar-io-btn" onClick={onImport} title="Importer un avancement au format JSON">
            ↑ Importer
          </button>
        </div>
      </div>

      <div className="sidebar-user">
        <div className="sidebar-user-email" title={email}>{email}</div>
        <div className="sidebar-user-status">
          {saving ? "Sauvegarde…" : lastSaved ? `Sauvegardé à ${lastSaved.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}` : ""}
        </div>
        <button className="sidebar-logout" onClick={onLogout}>Déconnexion</button>
      </div>
    </aside>
  );
}

// Mount idempotent : réutilise la même racine à travers les hot-reloads Vite
// (évite les avertissements "createRoot appelé deux fois" et les doubles montages).
const container = document.getElementById("root");
if (!window.__rseRoot) {
  window.__rseRoot = ReactDOM.createRoot(container);
}
window.__rseRoot.render(<App />);
