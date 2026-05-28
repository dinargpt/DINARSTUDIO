/* Main app shell — wires up all sections + state machine + tweaks */

const { useState: uSA, useEffect: uEA, useRef: uRA, useMemo: uMA } = React;

const SAMPLE_PROMPTS = [
  "Un lion blanc majestueux marche dans une forêt brumeuse au lever du soleil, lumière dorée filtrant entre les arbres, plan en travelling avant",
  "Vue aérienne d'une ville futuriste la nuit, néons violets reflétés sur la pluie, ambiance cyberpunk, mouvement de caméra fluide vers le bas",
  "Une tasse de café fumant sur une table en bois, lumière matinale, fumée qui s'élève lentement, gros plan",
  "Une astronaute flotte au-dessus de la Terre, étoiles scintillantes, mouvement de rotation lent, plan large",
  "Anime girl with silver hair watching cherry blossoms fall, soft pastel sky, gentle wind through her hair"
];

const ACCENT_PALETTES = {
  violet:  { a: "#A855F7", b: "#E879F9", glow: "rgba(168,85,247,0.45)" },
  cyan:    { a: "#22D3EE", b: "#60A5FA", glow: "rgba(34,211,238,0.45)" },
  amber:   { a: "#F59E0B", b: "#F472B6", glow: "rgba(245,158,11,0.45)" },
  emerald: { a: "#10B981", b: "#34D399", glow: "rgba(16,185,129,0.45)" }
};

function App() {
  // tweaks (persisted via host)
  const [t, setTweak] = useTweaks(window.__TWEAK_DEFAULTS);
  const accent = t.accent;

  // apply accent theme variables
  uEA(() => {
    const c = ACCENT_PALETTES[accent] || ACCENT_PALETTES.violet;
    const r = document.documentElement;
    r.style.setProperty("--accent", c.a);
    r.style.setProperty("--accent-bright", c.b);
    r.style.setProperty("--accent-glow", c.glow);
  }, [accent]);

  // app state
  const [tab, setTab] = uSA("generate");
  const [mode, setMode] = uSA("ttv");
  const [historyCollapsed, setHistoryCollapsed] = uSA(false);
  const [activeId, setActiveId] = uSA(HISTORY[0].id);
  const activeVideo = HISTORY.find(v => v.id === activeId) || HISTORY[0];

  const [prompt, setPrompt] = uSA(activeVideo.prompt);
  uEA(() => { if (activeVideo) setPrompt(activeVideo.prompt); }, [activeId]);

  const [settings, setSettings] = uSA({
    duration: 10,
    quality: "pro",
    format: activeVideo.format,
    style: activeVideo.style,
    image: null,
    motion: "balanced"
  });

  uEA(() => {
    if (!activeVideo) return;
    setSettings(s => ({ ...s, format: activeVideo.format, style: activeVideo.style }));
  }, [activeId]);

  // Preview state: 'empty' | 'generating' | 'complete'
  const [state, setState] = uSA(t.previewState || "complete");
  const [progress, setProgress] = uSA(0);

  // sync preview state with tweak
  uEA(() => { if (t.previewState !== state) setState(t.previewState); }, [t.previewState]);

  // simulate generation progression
  uEA(() => {
    if (state !== "generating") return;
    setProgress(0);
    let raf;
    const start = performance.now();
    const dur = 8000; // 8s sim
    const tick = (ts) => {
      const elapsed = ts - start;
      const p = Math.min(100, (elapsed / dur) * 100);
      setProgress(p);
      if (p < 100) raf = requestAnimationFrame(tick);
      else {
        const newId = "g_" + Math.random().toString(36).slice(2, 7);
        const newV = makeNewVideo(newId, prompt, settings);
        HISTORY.unshift(newV);
        setActiveId(newId);
        setState("complete");
        setTweak("previewState", "complete");
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state]);

  // cost calc
  const totalCost = uMA(() => {
    const base = DURATIONS.find(d => d.id === settings.duration)?.cost || 2;
    const qMult = settings.quality === "pro" ? 1.5 : 1;
    const imgAdd = settings.image ? 1 : 0;
    return Math.ceil(base * qMult) + imgAdd;
  }, [settings.duration, settings.quality, settings.image]);

  const submit = () => {
    if (!prompt.trim() || state === "generating") return;
    setState("generating");
    setTweak("previewState", "generating");
  };
  const cancel = () => {
    setState("empty");
    setTweak("previewState", "empty");
  };
  const regen = () => {
    setState("generating");
    setTweak("previewState", "generating");
  };
  const random = () => {
    const next = SAMPLE_PROMPTS[Math.floor(Math.random() * SAMPLE_PROMPTS.length)];
    setPrompt(next);
  };

  const compact = t.density === "compact";

  return (
    <div style={{ ...appStyles.shell, fontSize: compact ? 12.5 : 13 }}>
      <Header credits={993 - totalCost} tab={tab} onTab={setTab} />
      <ModeTabs mode={mode} onMode={setMode} />

      <main style={appStyles.main}>
        <HistorySidebar
          items={HISTORY}
          activeId={activeId}
          onSelect={(id) => {
            setActiveId(id);
            setState("complete");
            setTweak("previewState", "complete");
          }}
          onRefresh={() => {}}
          showTimestamps={t.showThumbsTimestamps}
          collapsed={historyCollapsed}
          onToggleCollapsed={() => setHistoryCollapsed(v => !v)}
        />

        <PreviewZone
          state={state}
          video={activeVideo}
          format={settings.format}
          duration={settings.duration}
          progress={progress}
          prompt={prompt}
          onDownload={() => {}}
          onRegen={regen}
          onShare={() => {}}
          onCancel={cancel}
        />

        <ControlsPanel
          settings={settings}
          setSettings={setSettings}
          totalCost={totalCost}
          mode={mode}
        />
      </main>

      <PromptBar
        value={prompt}
        onChange={setPrompt}
        onSubmit={submit}
        onRandom={random}
        busy={state === "generating"}
      />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Accent" />
        <TweakColor
          label="Couleur"
          value={t.accent === "violet" ? ["#A855F7","#E879F9"]
               : t.accent === "cyan"   ? ["#22D3EE","#60A5FA"]
               : t.accent === "amber"  ? ["#F59E0B","#F472B6"]
               :                          ["#10B981","#34D399"]}
          options={[
            ["#A855F7","#E879F9"],
            ["#22D3EE","#60A5FA"],
            ["#F59E0B","#F472B6"],
            ["#10B981","#34D399"]
          ]}
          onChange={(v) => {
            const map = { "#A855F7":"violet", "#22D3EE":"cyan", "#F59E0B":"amber", "#10B981":"emerald" };
            const k = map[v[0]] || "violet";
            setTweak("accent", k);
          }}
        />

        <TweakSection label="État de l'aperçu" />
        <TweakRadio
          label="Preview"
          value={t.previewState}
          options={[
            { value: "empty", label: "Vide" },
            { value: "generating", label: "En cours" },
            { value: "complete", label: "Terminé" }
          ]}
          onChange={(v) => setTweak("previewState", v)}
        />

        <TweakSection label="Mise en page" />
        <TweakRadio
          label="Densité"
          value={t.density}
          options={[
            { value: "comfortable", label: "Confort" },
            { value: "compact", label: "Compact" }
          ]}
          onChange={(v) => setTweak("density", v)}
        />
        <TweakToggle
          label="Dates sous miniatures"
          value={t.showThumbsTimestamps}
          onChange={(v) => setTweak("showThumbsTimestamps", v)}
        />
      </TweaksPanel>
    </div>
  );
}

function makeNewVideo(id, prompt, settings) {
  const HUES = [38, 280, 28, 220, 340, 320, 240, 18, 200, 160];
  const hue = HUES[Math.floor(Math.random() * HUES.length)];
  const grad = `linear-gradient(${Math.floor(Math.random()*180)}deg, hsl(${hue}, 35%, 12%), hsl(${(hue+30)%360}, 55%, 30%), hsl(${(hue+60)%360}, 70%, 60%))`;
  return {
    id,
    prompt,
    title: prompt.slice(0, 38) + (prompt.length > 38 ? "…" : ""),
    ago: "à l'instant",
    format: settings.format,
    duration: settings.duration + "s",
    style: settings.style,
    status: "done",
    thumb: { hue, grad }
  };
}

const appStyles = {
  shell: {
    position: "relative",
    height: "100%",
    display: "flex", flexDirection: "column",
    minHeight: 0
  },
  main: {
    flex: 1,
    display: "flex",
    minHeight: 0,
    position: "relative"
  }
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
