/* Preview area + controls panel + prompt bar */

const { useState: uS2, useEffect: uE2, useRef: uR2 } = React;

/* ------------------------------------------------------------------ */
/* PREVIEW ZONE                                                       */
/* ------------------------------------------------------------------ */

function PreviewZone({ state, video, format, duration, progress, prompt, onDownload, onRegen, onShare, onCancel }) {
  const fmt = FORMATS.find(f => f.id === format) || FORMATS[0];
  const aspect = `${fmt.w} / ${fmt.h}`;

  return (
    <section style={pvStyles.zone}>
      <div style={pvStyles.headRow}>
        <div style={pvStyles.crumbs}>
          <span style={pvStyles.crumbDim}>Studio</span>
          <I.chevron size={11} stroke={2} />
          <span style={pvStyles.crumb}>Nouvelle vidéo</span>
        </div>
        <div style={pvStyles.headChips}>
          <span style={pvStyles.headChip}>{format}</span>
          <span style={pvStyles.headChip}>{duration}s</span>
          <span style={pvStyles.headChip}>Kling 3.0</span>
        </div>
      </div>

      <div style={pvStyles.stage}>
        <div style={{ ...pvStyles.frameWrap, aspectRatio: aspect }}>
          <div style={pvStyles.frame}>
            <div style={pvStyles.glow} />
            <div style={pvStyles.bevel}>
              {state === "empty" && <EmptyState />}
              {state === "generating" && <GeneratingState progress={progress} onCancel={onCancel} />}
              {state === "complete" && <CompleteState video={video} format={format} duration={duration} />}
            </div>
          </div>
        </div>
      </div>

      <div style={pvStyles.actionsRow}>
        {state === "complete" ? (
          <>
            <button style={pvStyles.actionPrimary} onClick={onDownload}>
              <I.download size={15} stroke={2} />
              Télécharger
              <span style={pvStyles.kbd}>D</span>
            </button>
            <button style={pvStyles.actionSecondary} onClick={onRegen}>
              <I.refresh size={14} stroke={2} />
              Régénérer
            </button>
            <button style={pvStyles.actionGhost} onClick={onShare} title="Partager">
              <I.share size={14} stroke={2} />
            </button>
            <button style={pvStyles.actionGhost} title="Copier URL">
              <I.link size={14} stroke={2} />
            </button>
            <div style={{ flex: 1 }} />
            <button style={pvStyles.actionGhost} title="Plus">
              <I.more size={14} stroke={2} />
            </button>
          </>
        ) : state === "generating" ? (
          <>
            <button style={pvStyles.actionPrimaryDisabled} disabled>
              <span style={pvStyles.spinner} />
              Génération en cours…
            </button>
            <button style={pvStyles.actionSecondary} onClick={onCancel}>
              <I.close size={14} stroke={2} />
              Annuler
            </button>
            <div style={{ flex: 1 }} />
            <span style={pvStyles.queueNote}>Position dans la file : 1/1</span>
          </>
        ) : (
          <>
            <button style={pvStyles.actionPrimaryDisabled} disabled>
              <I.download size={15} stroke={2} />
              Télécharger
            </button>
            <button style={pvStyles.actionSecondaryDisabled} disabled>
              <I.refresh size={14} stroke={2} />
              Régénérer
            </button>
            <div style={{ flex: 1 }} />
            <span style={pvStyles.queueNote}>Décrivez une scène pour commencer</span>
          </>
        )}
      </div>

      {prompt && state !== "empty" && (
        <div style={pvStyles.promptRow}>
          <div style={pvStyles.promptLabel}>
            <I.sparkle size={11} stroke={2} />
            Prompt utilisé
          </div>
          <div style={pvStyles.promptText}>“{prompt}”</div>
          <button style={pvStyles.promptCopy} title="Copier">
            <I.copy size={12} />
          </button>
        </div>
      )}
    </section>
  );
}

/* --- empty placeholder --- */
function EmptyState() {
  return (
    <div style={emptyStyles.wrap}>
      <div style={emptyStyles.rings}>
        <span style={{ ...emptyStyles.ring, animationDelay: "0s" }} />
        <span style={{ ...emptyStyles.ring, animationDelay: "0.6s" }} />
        <span style={{ ...emptyStyles.ring, animationDelay: "1.2s" }} />
        <span style={emptyStyles.core}>
          <I.wand size={26} stroke={1.8} />
        </span>
        <span style={{ ...emptyStyles.orbitDot, animationDelay: "0s" }} />
        <span style={{ ...emptyStyles.orbitDot, animationDelay: "-1.5s" }} />
      </div>
      <div style={emptyStyles.title}>Votre vidéo apparaîtra ici</div>
      <div style={emptyStyles.sub}>Décrivez une scène dans la barre du bas, ou choisissez un préréglage à droite.</div>
      <div style={emptyStyles.suggestRow}>
        <span style={emptyStyles.suggestLbl}>Essayer :</span>
        <span style={emptyStyles.suggest}>“Lion blanc · forêt brumeuse”</span>
        <span style={emptyStyles.suggest}>“Vue aérienne · cyberville”</span>
        <span style={emptyStyles.suggest}>“Parfum · marbre rose”</span>
      </div>
    </div>
  );
}

const emptyStyles = {
  wrap: {
    width: "100%", height: "100%",
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    gap: 14,
    padding: 24,
    position: "relative"
  },
  rings: {
    position: "relative",
    width: 180, height: 180,
    display: "grid", placeItems: "center",
    marginBottom: 6
  },
  ring: {
    position: "absolute",
    width: 80, height: 80,
    borderRadius: "50%",
    border: "1.5px solid rgba(168,85,247,0.55)",
    animation: "pulseRing 2.4s ease-out infinite"
  },
  core: {
    position: "relative",
    width: 64, height: 64,
    borderRadius: "50%",
    display: "grid", placeItems: "center",
    background: "linear-gradient(135deg, rgba(168,85,247,0.35), rgba(232,121,249,0.20))",
    border: "1.5px solid rgba(232,121,249,0.55)",
    color: "#fff",
    boxShadow: "0 0 30px rgba(168,85,247,0.55), inset 0 0 20px rgba(232,121,249,0.20)",
    animation: "float 3s ease-in-out infinite"
  },
  orbitDot: {
    position: "absolute",
    width: 6, height: 6,
    borderRadius: "50%",
    background: "var(--accent-bright)",
    boxShadow: "0 0 12px var(--accent-bright)",
    animation: "orbit 6s linear infinite"
  },
  title: { fontSize: 16, fontWeight: 600, letterSpacing: "-0.01em" },
  sub: {
    fontSize: 12.5, color: "var(--text-dim)",
    textAlign: "center", maxWidth: 360, lineHeight: 1.5
  },
  suggestRow: {
    display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 6,
    marginTop: 6
  },
  suggestLbl: { fontSize: 10.5, color: "var(--text-muted)", padding: "4px 0" },
  suggest: {
    fontSize: 11,
    padding: "4px 10px",
    borderRadius: 999,
    background: "rgba(255,255,255,0.03)",
    border: "1px solid var(--line)",
    color: "var(--text-dim)",
    cursor: "pointer"
  }
};

/* --- generating progress state --- */
function GeneratingState({ progress }) {
  const stage = progress < 15
    ? "Analyse du prompt"
    : progress < 50
    ? "Génération des frames"
    : progress < 85
    ? "Animation temporelle"
    : "Encodage de la vidéo";

  return (
    <div style={genStyles.wrap}>
      <div style={genStyles.scanline}>
        <span style={genStyles.scanlineBar} />
      </div>

      <div style={genStyles.center}>
        <div style={genStyles.ringWrap}>
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
            <circle
              cx="60" cy="60" r="52"
              fill="none"
              stroke="url(#progGrad)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 52}
              strokeDashoffset={2 * Math.PI * 52 * (1 - progress / 100)}
              transform="rotate(-90 60 60)"
              style={{ transition: "stroke-dashoffset 400ms cubic-bezier(.3,.6,.3,1)" }}
            />
            <defs>
              <linearGradient id="progGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#A855F7" />
                <stop offset="100%" stopColor="#E879F9" />
              </linearGradient>
            </defs>
          </svg>
          <div style={genStyles.pct}>
            <span style={genStyles.pctNum}>{Math.round(progress)}</span>
            <span style={genStyles.pctSym}>%</span>
          </div>
        </div>

        <div style={genStyles.stage}>
          <span style={genStyles.stageDot} />
          {stage}
        </div>
        <div style={genStyles.eta}>
          ETA · {Math.max(0, Math.round((100 - progress) * 1.8))}s restantes
        </div>
      </div>

      <div style={genStyles.stagesRow}>
        {["Analyse", "Frames", "Animation", "Encodage"].map((s, idx) => {
          const reached = progress > idx * 25;
          return (
            <div key={s} style={genStyles.stageItem}>
              <span style={{
                ...genStyles.stageBullet,
                background: reached ? "var(--accent)" : "var(--bg-card)",
                color: reached ? "#fff" : "var(--text-muted)",
                borderColor: reached ? "var(--accent)" : "var(--line)"
              }}>
                {reached ? <I.check size={10} stroke={2.6} /> : idx + 1}
              </span>
              <span style={{ ...genStyles.stageLbl, color: reached ? "var(--text)" : "var(--text-muted)" }}>{s}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const genStyles = {
  wrap: {
    position: "relative",
    width: "100%", height: "100%",
    display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
    gap: 24,
    padding: "32px 24px",
    overflow: "hidden"
  },
  scanline: {
    position: "absolute", inset: 0,
    overflow: "hidden",
    pointerEvents: "none"
  },
  scanlineBar: {
    position: "absolute", left: 0, right: 0, top: 0,
    height: 80,
    background: "linear-gradient(180deg, transparent, rgba(168,85,247,0.10), transparent)",
    animation: "scanline 3.5s linear infinite"
  },
  center: { display: "flex", flexDirection: "column", alignItems: "center", gap: 12 },
  ringWrap: { position: "relative", width: 120, height: 120 },
  pct: {
    position: "absolute", inset: 0,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: 600
  },
  pctNum: { fontSize: 32, color: "var(--text)" },
  pctSym: { fontSize: 14, color: "var(--text-dim)", marginLeft: 2 },
  stage: {
    display: "flex", alignItems: "center", gap: 8,
    fontSize: 13, fontWeight: 500, color: "var(--text)"
  },
  stageDot: {
    width: 8, height: 8, borderRadius: "50%",
    background: "var(--accent-bright)",
    boxShadow: "0 0 10px var(--accent-bright)",
    animation: "float 1.2s ease-in-out infinite"
  },
  eta: { fontSize: 11.5, color: "var(--text-muted)", fontFamily: "'JetBrains Mono', monospace" },
  stagesRow: {
    display: "flex", gap: 28,
    padding: "12px 18px",
    borderRadius: 10,
    background: "rgba(0,0,0,0.25)",
    border: "1px solid var(--line)"
  },
  stageItem: { display: "flex", alignItems: "center", gap: 7 },
  stageBullet: {
    width: 18, height: 18, borderRadius: "50%",
    display: "grid", placeItems: "center",
    fontSize: 10, fontWeight: 700,
    border: "1px solid",
    transition: "all 200ms"
  },
  stageLbl: { fontSize: 11.5, fontWeight: 500, transition: "color 200ms" }
};

/* --- complete state (video player mock) --- */
function CompleteState({ video, format, duration }) {
  const [playing, setPlaying] = uS2(true);
  const [muted, setMuted] = uS2(false);
  const [t, setT] = uS2(2.4);

  uE2(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setT(prev => {
        const next = prev + 0.1;
        return next > duration ? 0 : next;
      });
    }, 100);
    return () => clearInterval(id);
  }, [playing, duration]);

  uE2(() => { setT(0); setPlaying(true); }, [video && video.id]);

  if (!video) return null;
  const pct = (t / duration) * 100;

  return (
    <div style={cpStyles.wrap}>
      {/* Mock video frame using the gradient */}
      <div style={{ ...cpStyles.frame, background: video.thumb.grad }}>
        <div style={cpStyles.grain} />
        <div style={cpStyles.vignette} />
        {/* Subtle motion blur sweep */}
        <div style={{
          ...cpStyles.motionSweep,
          transform: `translateX(${-100 + pct * 2}%)`
        }} />
      </div>

      {/* Controls bar */}
      <div style={cpStyles.controls}>
        <button style={cpStyles.ctrlPlay} onClick={() => setPlaying(p => !p)}>
          {playing ? <I.pause size={16} stroke={2} /> : <I.play size={16} stroke={2} />}
        </button>

        <div style={cpStyles.timeline}>
          <div style={cpStyles.tBar}>
            <div style={{ ...cpStyles.tFill, width: `${pct}%` }} />
            <div style={{ ...cpStyles.tHead, left: `${pct}%` }} />
          </div>
        </div>

        <span style={cpStyles.time}>{fmtT(t)} / {fmtT(duration)}</span>

        <button style={cpStyles.ctrlIcon} onClick={() => setMuted(m => !m)} title="Son">
          <I.volume size={14} stroke={2} style={{ opacity: muted ? 0.4 : 1 }} />
        </button>
        <button style={cpStyles.ctrlIcon} title="Plein écran">
          <I.fullscreen size={14} stroke={2} />
        </button>
      </div>
    </div>
  );
}

function fmtT(s) {
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `0:${String(r).padStart(2, "0")}`;
}

const cpStyles = {
  wrap: {
    position: "relative",
    width: "100%", height: "100%",
    overflow: "hidden"
  },
  frame: {
    position: "absolute", inset: 0
  },
  grain: {
    position: "absolute", inset: 0,
    backgroundImage:
      "radial-gradient(circle at 30% 40%, rgba(255,255,255,0.05) 0 1px, transparent 2px), radial-gradient(circle at 70% 60%, rgba(0,0,0,0.08) 0 1px, transparent 2px)",
    backgroundSize: "4px 4px, 6px 6px",
    mixBlendMode: "overlay",
    opacity: 0.8
  },
  vignette: {
    position: "absolute", inset: 0,
    background: "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 40%, rgba(0,0,0,0.55) 100%)",
    pointerEvents: "none"
  },
  motionSweep: {
    position: "absolute", top: 0, bottom: 0,
    width: "30%",
    background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)",
    pointerEvents: "none",
    transition: "transform 100ms linear"
  },
  controls: {
    position: "absolute", left: 12, right: 12, bottom: 12,
    display: "flex", alignItems: "center", gap: 10,
    padding: "8px 10px",
    borderRadius: 10,
    background: "rgba(15,15,20,0.7)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.08)"
  },
  ctrlPlay: {
    width: 30, height: 30, borderRadius: 8,
    display: "grid", placeItems: "center",
    background: "linear-gradient(135deg, #A855F7, #E879F9)",
    color: "#fff"
  },
  ctrlIcon: {
    width: 28, height: 28, borderRadius: 7,
    display: "grid", placeItems: "center",
    color: "var(--text)"
  },
  timeline: { flex: 1, height: 28, display: "flex", alignItems: "center" },
  tBar: {
    position: "relative",
    width: "100%", height: 4,
    borderRadius: 2,
    background: "rgba(255,255,255,0.10)",
    overflow: "visible"
  },
  tFill: {
    position: "absolute", left: 0, top: 0, bottom: 0,
    background: "linear-gradient(90deg, #A855F7, #E879F9)",
    borderRadius: 2,
    transition: "width 100ms linear"
  },
  tHead: {
    position: "absolute", top: "50%",
    width: 10, height: 10, borderRadius: "50%",
    background: "#fff",
    boxShadow: "0 0 0 3px rgba(168,85,247,0.35)",
    transform: "translate(-50%, -50%)",
    transition: "left 100ms linear"
  },
  time: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11, color: "var(--text-dim)",
    minWidth: 72, textAlign: "center"
  }
};

const pvStyles = {
  zone: {
    flex: 1, minWidth: 0,
    display: "flex", flexDirection: "column",
    padding: "16px 22px 20px",
    minHeight: 0
  },
  headRow: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    marginBottom: 12
  },
  crumbs: {
    display: "flex", alignItems: "center", gap: 6,
    fontSize: 11.5, color: "var(--text-dim)"
  },
  crumbDim: { color: "var(--text-muted)" },
  crumb: { color: "var(--text)" },
  headChips: { display: "flex", gap: 5 },
  headChip: {
    fontSize: 10, fontWeight: 600, letterSpacing: "0.04em",
    padding: "3px 8px",
    borderRadius: 5,
    background: "var(--bg-panel)",
    border: "1px solid var(--line)",
    color: "var(--text-dim)",
    fontFamily: "'JetBrains Mono', monospace"
  },
  stage: {
    flex: 1, minHeight: 0,
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: "4px 0"
  },
  frameWrap: {
    height: "100%",
    maxHeight: "100%",
    maxWidth: "100%",
    display: "flex"
  },
  frame: {
    position: "relative",
    width: "100%", height: "100%",
    borderRadius: 14
  },
  glow: {
    position: "absolute", inset: -1,
    borderRadius: 15,
    animation: "glow 4.5s ease-in-out infinite",
    pointerEvents: "none"
  },
  bevel: {
    position: "relative",
    width: "100%", height: "100%",
    borderRadius: 14,
    background: "var(--bg-card)",
    overflow: "hidden",
    border: "1px solid rgba(168,85,247,0.18)"
  },
  actionsRow: {
    display: "flex", alignItems: "center", gap: 8,
    marginTop: 14
  },
  actionPrimary: {
    display: "flex", alignItems: "center", gap: 8,
    padding: "10px 16px 10px 14px",
    borderRadius: 9,
    fontSize: 13, fontWeight: 600,
    color: "#fff",
    background: "linear-gradient(135deg, #A855F7, #E879F9)",
    boxShadow: "0 6px 18px -6px rgba(168,85,247,0.55), inset 0 1px 0 rgba(255,255,255,0.15)",
    transition: "transform 120ms"
  },
  actionPrimaryDisabled: {
    display: "flex", alignItems: "center", gap: 8,
    padding: "10px 16px",
    borderRadius: 9,
    fontSize: 13, fontWeight: 600,
    color: "var(--text-muted)",
    background: "var(--bg-card)",
    border: "1px solid var(--line)",
    cursor: "not-allowed"
  },
  actionSecondary: {
    display: "flex", alignItems: "center", gap: 7,
    padding: "10px 14px",
    borderRadius: 9,
    fontSize: 12.5, fontWeight: 500,
    color: "var(--text)",
    background: "var(--bg-card)",
    border: "1px solid var(--line-strong)"
  },
  actionSecondaryDisabled: {
    display: "flex", alignItems: "center", gap: 7,
    padding: "10px 14px",
    borderRadius: 9,
    fontSize: 12.5, fontWeight: 500,
    color: "var(--text-muted)",
    background: "var(--bg-panel)",
    border: "1px solid var(--line)",
    cursor: "not-allowed"
  },
  actionGhost: {
    width: 36, height: 36,
    display: "grid", placeItems: "center",
    borderRadius: 9,
    color: "var(--text-dim)",
    background: "var(--bg-card)",
    border: "1px solid var(--line)"
  },
  kbd: {
    fontSize: 10, fontWeight: 600,
    padding: "2px 5px",
    borderRadius: 4,
    background: "rgba(255,255,255,0.18)",
    fontFamily: "'JetBrains Mono', monospace",
    marginLeft: 2
  },
  queueNote: { fontSize: 11.5, color: "var(--text-muted)" },
  spinner: {
    width: 14, height: 14, borderRadius: "50%",
    border: "2px solid rgba(255,255,255,0.15)",
    borderTopColor: "var(--accent-bright)",
    animation: "spin 0.8s linear infinite"
  },
  promptRow: {
    marginTop: 12,
    display: "flex", alignItems: "center", gap: 10,
    padding: "10px 12px",
    background: "var(--bg-panel)",
    border: "1px solid var(--line)",
    borderRadius: 9
  },
  promptLabel: {
    display: "flex", alignItems: "center", gap: 5,
    fontSize: 10, fontWeight: 700, letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "var(--text-muted)",
    flexShrink: 0
  },
  promptText: {
    flex: 1, minWidth: 0,
    fontSize: 12.5, color: "var(--text)",
    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
    fontStyle: "italic"
  },
  promptCopy: {
    width: 26, height: 26, borderRadius: 6,
    display: "grid", placeItems: "center",
    color: "var(--text-dim)"
  }
};

window.PreviewZone = PreviewZone;
