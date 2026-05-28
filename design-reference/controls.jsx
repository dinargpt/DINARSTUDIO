/* Right controls panel + bottom prompt bar */

const { useState: uS3, useRef: uR3 } = React;

/* ------------------------------------------------------------------ */
/* CONTROLS PANEL (right)                                             */
/* ------------------------------------------------------------------ */

function ControlsPanel({ settings, setSettings, totalCost, mode }) {
  const set = (k, v) => setSettings(s => ({ ...s, [k]: v }));

  return (
    <aside style={cpaStyles.aside}>
      <div style={cpaStyles.head}>
        <div style={cpaStyles.headTitle}>
          <span style={cpaStyles.headDot} />
          Contrôles
        </div>
        <button style={cpaStyles.headBtn} title="Réinitialiser">
          <I.refresh size={12} />
        </button>
      </div>

      <div style={cpaStyles.scroll}>

        {/* COST CARD */}
        <div style={cpaStyles.costCard}>
          <div style={cpaStyles.costRow}>
            <span style={cpaStyles.costLabel}>Coût estimé</span>
            <div style={cpaStyles.costNum}>
              <span style={cpaStyles.costDot}><I.bolt size={11} stroke={2.4} /></span>
              <strong>{totalCost}</strong>
              <span style={cpaStyles.costUnit}>crédits</span>
            </div>
          </div>
          <div style={cpaStyles.costBreak}>
            <span>{settings.duration}s × Kling {settings.quality === "pro" ? "Pro" : "Std"}</span>
            <span>·</span>
            <span>{settings.image ? "+ image départ" : "sans image"}</span>
          </div>
          <div style={cpaStyles.balanceBar}>
            <div style={{ ...cpaStyles.balanceFill, width: `${Math.min(100, (totalCost / 993) * 100 * 30)}%` }} />
          </div>
          <div style={cpaStyles.balanceText}>
            <span>Solde après génération</span>
            <span style={cpaStyles.balanceNum}>{(993 - totalCost).toLocaleString("fr-FR")} crédits</span>
          </div>
        </div>

        {/* DURATION */}
        <Section title="Durée" sub={`${settings.duration} secondes`}>
          <div style={cpaStyles.pillRow}>
            {DURATIONS.map(d => {
              const active = settings.duration === d.id;
              return (
                <button key={d.id} onClick={() => set("duration", d.id)}
                  style={{ ...cpaStyles.pill, ...(active ? cpaStyles.pillActive : {}) }}>
                  <span style={cpaStyles.pillNum}>{d.id}s</span>
                  <span style={{ ...cpaStyles.pillCost, color: active ? "rgba(255,255,255,0.7)" : "var(--text-muted)" }}>
                    {d.cost}c
                  </span>
                </button>
              );
            })}
          </div>
        </Section>

        {/* QUALITY */}
        <Section title="Qualité">
          <div style={cpaStyles.segRow}>
            {[
              { id: "std", label: "Standard", desc: "720p · plus rapide" },
              { id: "pro", label: "Pro", desc: "1080p · meilleure cohérence" }
            ].map(q => {
              const active = settings.quality === q.id;
              return (
                <button key={q.id} onClick={() => set("quality", q.id)}
                  style={{ ...cpaStyles.seg, ...(active ? cpaStyles.segActive : {}) }}>
                  <div style={cpaStyles.segLabel}>
                    {q.label}
                    {q.id === "pro" && <span style={cpaStyles.proTag}>×1.5</span>}
                  </div>
                  <div style={cpaStyles.segDesc}>{q.desc}</div>
                </button>
              );
            })}
          </div>
        </Section>

        {/* FORMAT */}
        <Section title="Format" sub={`${settings.format}`}>
          <div style={cpaStyles.fmtRow}>
            {FORMATS.map(f => {
              const active = settings.format === f.id;
              const ratio = f.w / f.h;
              const w = ratio >= 1 ? 38 : 22;
              const h = ratio >= 1 ? 22 : 38;
              return (
                <button key={f.id} onClick={() => set("format", f.id)}
                  style={{ ...cpaStyles.fmt, ...(active ? cpaStyles.fmtActive : {}) }}>
                  <span style={{
                    ...cpaStyles.fmtIcon,
                    width: w, height: h,
                    borderColor: active ? "var(--accent-bright)" : "var(--text-muted)"
                  }} />
                  <span style={cpaStyles.fmtLbl}>{f.label}</span>
                  <span style={cpaStyles.fmtDesc}>{f.desc}</span>
                </button>
              );
            })}
          </div>
        </Section>

        {/* IMAGE DE DÉPART */}
        <Section title="Image de départ" sub="Optionnel · +1c">
          <UploadSlot value={settings.image} onChange={(v) => set("image", v)} />
          <button style={cpaStyles.linkBtn}>
            <I.link size={11} />
            Coller une URL d'image
          </button>
        </Section>

        {/* STYLE CHIPS */}
        <Section title="Style">
          <div style={cpaStyles.chipsWrap}>
            {STYLES.map(s => {
              const active = settings.style === s;
              return (
                <button key={s} onClick={() => set("style", s)}
                  style={{ ...cpaStyles.chip, ...(active ? cpaStyles.chipActive : {}) }}>
                  {s}
                </button>
              );
            })}
          </div>
        </Section>

        {/* MOTION INTENSITY (extra) */}
        <Section title="Intensité du mouvement" sub={`${settings.motion}`}>
          <SliderControl value={settings.motion} onChange={(v) => set("motion", v)} />
          <div style={cpaStyles.sliderLabels}>
            <span>Subtil</span><span>Standard</span><span>Dynamique</span>
          </div>
        </Section>

      </div>
    </aside>
  );
}

function Section({ title, sub, children }) {
  return (
    <div style={cpaStyles.section}>
      <div style={cpaStyles.sectionHead}>
        <span style={cpaStyles.sectionTitle}>{title}</span>
        {sub && <span style={cpaStyles.sectionSub}>{sub}</span>}
      </div>
      {children}
    </div>
  );
}

function UploadSlot({ value, onChange }) {
  const [hover, setHover] = uS3(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => onChange(value ? null : "preview.jpg")}
      style={{
        ...cpaStyles.upload,
        borderColor: hover ? "rgba(168,85,247,0.5)" : "var(--line-strong)",
        background: value ? "var(--bg-card)" : "var(--bg-input)"
      }}>
      {value ? (
        <div style={cpaStyles.uploadFilled}>
          <div style={cpaStyles.uploadThumb}>
            <span style={cpaStyles.uploadThumbInner} />
          </div>
          <div style={cpaStyles.uploadInfo}>
            <div style={cpaStyles.uploadName}>{value}</div>
            <div style={cpaStyles.uploadMeta}>1284 × 1920 · 1.4 Mo</div>
          </div>
          <button style={cpaStyles.uploadRemove} onClick={(e) => { e.stopPropagation(); onChange(null); }}>
            <I.close size={11} />
          </button>
        </div>
      ) : (
        <>
          <span style={cpaStyles.uploadIcon}>
            <I.upload size={16} stroke={1.8} />
          </span>
          <div style={cpaStyles.uploadTitle}>Glisser une image</div>
          <div style={cpaStyles.uploadSub}>JPG, PNG, WebP · max 5 Mo</div>
        </>
      )}
    </div>
  );
}

function SliderControl({ value, onChange }) {
  const ref = uR3(null);
  const stops = ["subtle", "balanced", "dynamic"];
  const idx = stops.indexOf(value);
  return (
    <div style={cpaStyles.sliderTrack} ref={ref}>
      <div style={cpaStyles.sliderRail} />
      <div style={{ ...cpaStyles.sliderFill, width: `${(idx / 2) * 100}%` }} />
      {stops.map((s, i) => (
        <button key={s} onClick={() => onChange(s)}
          style={{
            ...cpaStyles.sliderStop,
            left: `${(i / 2) * 100}%`,
            background: i <= idx ? "var(--accent-bright)" : "var(--bg-elevated)",
            boxShadow: i === idx ? "0 0 0 4px rgba(232,121,249,0.20)" : "none"
          }}
        />
      ))}
    </div>
  );
}

const cpaStyles = {
  aside: {
    width: 280,
    flexShrink: 0,
    display: "flex", flexDirection: "column",
    background: "var(--bg-panel)",
    borderLeft: "1px solid var(--line)",
    minHeight: 0
  },
  head: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "14px 16px 12px",
    borderBottom: "1px solid var(--line)"
  },
  headTitle: {
    display: "flex", alignItems: "center", gap: 8,
    fontSize: 10.5, fontWeight: 700, letterSpacing: "0.10em",
    textTransform: "uppercase",
    color: "var(--text-dim)"
  },
  headDot: {
    width: 6, height: 6, borderRadius: "50%",
    background: "var(--accent-bright)",
    boxShadow: "0 0 8px var(--accent-bright)"
  },
  headBtn: {
    width: 24, height: 24, borderRadius: 6,
    display: "grid", placeItems: "center",
    color: "var(--text-dim)",
    background: "var(--bg-card)",
    border: "1px solid var(--line)"
  },
  scroll: {
    flex: 1, minHeight: 0,
    overflowY: "auto",
    padding: "14px 14px 80px",
    display: "flex", flexDirection: "column", gap: 18
  },

  costCard: {
    padding: "12px 14px",
    borderRadius: 10,
    background: "linear-gradient(180deg, rgba(168,85,247,0.10), rgba(168,85,247,0.04))",
    border: "1px solid rgba(168,85,247,0.25)"
  },
  costRow: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  costLabel: { fontSize: 11, color: "var(--text-dim)", fontWeight: 500 },
  costNum: { display: "flex", alignItems: "center", gap: 5, fontSize: 15, fontWeight: 700 },
  costDot: {
    width: 18, height: 18, borderRadius: "50%",
    display: "grid", placeItems: "center",
    background: "linear-gradient(135deg, #A855F7, #E879F9)",
    color: "#fff"
  },
  costUnit: { fontSize: 10, fontWeight: 500, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" },
  costBreak: { fontSize: 10.5, color: "var(--text-muted)", display: "flex", gap: 5, marginTop: 4, marginBottom: 10 },
  balanceBar: {
    height: 3,
    borderRadius: 2,
    background: "rgba(255,255,255,0.06)",
    overflow: "hidden"
  },
  balanceFill: {
    height: "100%",
    background: "linear-gradient(90deg, #A855F7, #E879F9)"
  },
  balanceText: {
    display: "flex", justifyContent: "space-between",
    marginTop: 6,
    fontSize: 10, color: "var(--text-muted)"
  },
  balanceNum: { color: "var(--text)", fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" },

  section: { display: "flex", flexDirection: "column", gap: 9 },
  sectionHead: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  sectionTitle: {
    fontSize: 10.5, fontWeight: 700, letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "var(--text-dim)"
  },
  sectionSub: {
    fontSize: 10, color: "var(--text-muted)",
    fontFamily: "'JetBrains Mono', monospace"
  },

  pillRow: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 },
  pill: {
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    gap: 1,
    padding: "8px 6px",
    borderRadius: 8,
    background: "var(--bg-card)",
    border: "1px solid var(--line)",
    transition: "all 140ms"
  },
  pillActive: {
    background: "linear-gradient(180deg, rgba(168,85,247,0.30), rgba(168,85,247,0.15))",
    border: "1px solid rgba(168,85,247,0.55)",
    color: "#fff"
  },
  pillNum: { fontSize: 13, fontWeight: 700 },
  pillCost: { fontSize: 9, fontWeight: 500, marginTop: 1, fontFamily: "'JetBrains Mono', monospace" },

  segRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 },
  seg: {
    display: "flex", flexDirection: "column", alignItems: "flex-start",
    gap: 3,
    padding: "9px 11px",
    borderRadius: 8,
    background: "var(--bg-card)",
    border: "1px solid var(--line)",
    textAlign: "left",
    transition: "all 140ms"
  },
  segActive: {
    background: "linear-gradient(180deg, rgba(168,85,247,0.22), rgba(168,85,247,0.10))",
    border: "1px solid rgba(168,85,247,0.55)"
  },
  segLabel: {
    fontSize: 12, fontWeight: 600,
    display: "flex", alignItems: "center", gap: 5
  },
  proTag: {
    fontSize: 9, fontWeight: 700, padding: "1px 4px",
    borderRadius: 3,
    background: "rgba(232,121,249,0.18)",
    color: "var(--accent-bright)",
    fontFamily: "'JetBrains Mono', monospace"
  },
  segDesc: { fontSize: 10, color: "var(--text-muted)" },

  fmtRow: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 },
  fmt: {
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end",
    gap: 4,
    padding: "12px 6px 9px",
    height: 92,
    borderRadius: 8,
    background: "var(--bg-card)",
    border: "1px solid var(--line)",
    transition: "all 140ms"
  },
  fmtActive: {
    background: "linear-gradient(180deg, rgba(168,85,247,0.22), rgba(168,85,247,0.10))",
    border: "1px solid rgba(168,85,247,0.55)"
  },
  fmtIcon: {
    border: "1.5px solid",
    borderRadius: 3,
    background: "rgba(255,255,255,0.04)",
    flexShrink: 0,
    transition: "border-color 140ms"
  },
  fmtLbl: { fontSize: 11.5, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" },
  fmtDesc: { fontSize: 9.5, color: "var(--text-muted)" },

  upload: {
    padding: "16px 12px",
    borderRadius: 9,
    border: "1.5px dashed",
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    gap: 6,
    cursor: "pointer",
    transition: "border-color 140ms, background 140ms",
    textAlign: "center"
  },
  uploadIcon: {
    width: 32, height: 32, borderRadius: "50%",
    display: "grid", placeItems: "center",
    background: "var(--bg-card)",
    border: "1px solid var(--line)",
    color: "var(--accent-bright)"
  },
  uploadTitle: { fontSize: 12, fontWeight: 600, color: "var(--text)" },
  uploadSub: { fontSize: 10, color: "var(--text-muted)" },
  uploadFilled: {
    display: "flex", alignItems: "center", gap: 10,
    width: "100%"
  },
  uploadThumb: {
    width: 42, height: 42,
    borderRadius: 7,
    background: "linear-gradient(135deg, #6b2bb8, #d048d8)",
    overflow: "hidden", position: "relative",
    flexShrink: 0
  },
  uploadThumbInner: {
    position: "absolute", inset: 0,
    backgroundImage: "radial-gradient(circle at 40% 60%, rgba(255,255,255,0.4), transparent 50%)"
  },
  uploadInfo: { flex: 1, minWidth: 0, textAlign: "left" },
  uploadName: {
    fontSize: 11.5, fontWeight: 500,
    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap"
  },
  uploadMeta: { fontSize: 10, color: "var(--text-muted)", fontFamily: "'JetBrains Mono', monospace" },
  uploadRemove: {
    width: 22, height: 22, borderRadius: 5,
    display: "grid", placeItems: "center",
    color: "var(--text-dim)",
    background: "var(--bg-elevated)"
  },

  linkBtn: {
    display: "inline-flex", alignItems: "center", gap: 5,
    marginTop: 6,
    fontSize: 11, color: "var(--accent-bright)",
    textDecoration: "underline",
    textDecorationStyle: "dotted",
    textUnderlineOffset: 3
  },

  chipsWrap: { display: "flex", flexWrap: "wrap", gap: 5 },
  chip: {
    fontSize: 11, fontWeight: 500,
    padding: "5px 10px",
    borderRadius: 999,
    background: "var(--bg-card)",
    border: "1px solid var(--line)",
    color: "var(--text-dim)",
    transition: "all 140ms"
  },
  chipActive: {
    background: "linear-gradient(135deg, rgba(168,85,247,0.30), rgba(232,121,249,0.20))",
    border: "1px solid rgba(168,85,247,0.55)",
    color: "#fff"
  },

  sliderTrack: {
    position: "relative",
    height: 24,
    display: "flex", alignItems: "center"
  },
  sliderRail: {
    position: "absolute", left: 6, right: 6, height: 3,
    borderRadius: 2,
    background: "var(--bg-card)"
  },
  sliderFill: {
    position: "absolute", left: 6, height: 3,
    borderRadius: 2,
    background: "linear-gradient(90deg, #A855F7, #E879F9)"
  },
  sliderStop: {
    position: "absolute",
    width: 12, height: 12, borderRadius: "50%",
    transform: "translateX(-50%)",
    border: "2px solid var(--bg-panel)",
    cursor: "pointer",
    transition: "box-shadow 200ms"
  },
  sliderLabels: {
    display: "flex", justifyContent: "space-between",
    fontSize: 10, color: "var(--text-muted)",
    padding: "0 2px",
    marginTop: 2
  }
};

/* ------------------------------------------------------------------ */
/* BOTTOM PROMPT BAR                                                  */
/* ------------------------------------------------------------------ */

function PromptBar({ value, onChange, onSubmit, onRandom, busy }) {
  const taRef = uR3(null);

  // Auto-resize textarea: grows with content, shrinks when text is deleted.
  React.useEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    const next = Math.min(Math.max(ta.scrollHeight, 52), 200);
    ta.style.height = next + "px";
  }, [value]);

  return (
    <div style={pbStyles.dock}>
      <div style={pbStyles.bar}>
        <span style={pbStyles.sparkle}>
          <I.sparkle size={15} stroke={2} />
        </span>
        <textarea
          ref={taRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
              e.preventDefault(); onSubmit();
            }
          }}
          rows={2}
          placeholder="Décrivez votre vidéo en détail… (un lion blanc qui marche dans une forêt brumeuse au lever du soleil)"
          style={pbStyles.input}
        />

        <div style={pbStyles.tools}>
          <button style={pbStyles.tool} title="Inspiration aléatoire" onClick={onRandom}>
            <I.dice size={14} stroke={2} />
          </button>
          <span style={pbStyles.divider} />
          <button
            onClick={onSubmit}
            disabled={busy || !value.trim()}
            style={{
              ...pbStyles.generate,
              opacity: busy || !value.trim() ? 0.55 : 1,
              cursor: busy || !value.trim() ? "not-allowed" : "pointer"
            }}>
            {busy ? (
              <>
                <span style={pbStyles.spinner} />
                En cours…
              </>
            ) : (
              <>
                <I.bolt size={14} stroke={2.4} />
                Générer
                <span style={pbStyles.kbd}>⌘↵</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div style={pbStyles.hint}>
        <span style={pbStyles.hintItem}><I.command size={10} /> + Entrée pour générer</span>
        <span style={pbStyles.hintItem}>{value.length} car.</span>
        <span style={pbStyles.hintItem}>Tip : précisez sujet, action, ambiance et angle de caméra</span>
      </div>
    </div>
  );
}

const pbStyles = {
  dock: {
    flexShrink: 0,
    padding: "10px 22px 14px",
    background: "linear-gradient(180deg, rgba(15,15,20,0) 0%, rgba(15,15,20,0.85) 30%, rgba(15,15,20,1) 100%)",
    borderTop: "1px solid var(--line)",
    backdropFilter: "blur(10px)"
  },
  bar: {
    display: "flex", alignItems: "flex-end", gap: 10,
    padding: "10px 10px 10px 14px",
    background: "var(--bg-panel)",
    borderRadius: 12,
    border: "1px solid var(--line-strong)",
    boxShadow: "0 4px 24px -8px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)",
    transition: "border-color 160ms"
  },
  sparkle: {
    width: 28, height: 28, borderRadius: 7,
    display: "grid", placeItems: "center",
    background: "linear-gradient(135deg, rgba(168,85,247,0.25), rgba(232,121,249,0.12))",
    color: "var(--accent-bright)",
    flexShrink: 0,
    marginBottom: 4
  },
  input: {
    flex: 1,
    minHeight: 52,
    maxHeight: 200,
    background: "transparent",
    border: 0,
    resize: "none",
    fontSize: 14,
    lineHeight: 1.5,
    color: "var(--text)",
    padding: "8px 4px",
    overflow: "hidden",
    transition: "height 140ms ease-out"
  },
  tools: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 },
  tool: {
    width: 34, height: 34,
    display: "grid", placeItems: "center",
    borderRadius: 8,
    color: "var(--text-dim)",
    background: "var(--bg-card)",
    border: "1px solid var(--line)",
    transition: "transform 200ms"
  },
  divider: { width: 1, height: 22, background: "var(--line)" },
  generate: {
    display: "flex", alignItems: "center", gap: 7,
    padding: "9px 16px",
    borderRadius: 9,
    fontSize: 13, fontWeight: 600,
    color: "#fff",
    background: "linear-gradient(135deg, #A855F7, #E879F9)",
    boxShadow: "0 6px 18px -6px rgba(168,85,247,0.55), inset 0 1px 0 rgba(255,255,255,0.18)",
    transition: "transform 120ms"
  },
  kbd: {
    fontSize: 10, fontWeight: 600,
    padding: "2px 5px",
    borderRadius: 4,
    background: "rgba(255,255,255,0.18)",
    fontFamily: "'JetBrains Mono', monospace"
  },
  spinner: {
    width: 13, height: 13, borderRadius: "50%",
    border: "2px solid rgba(255,255,255,0.25)",
    borderTopColor: "#fff",
    animation: "spin 0.8s linear infinite"
  },
  hint: {
    display: "flex", gap: 14, justifyContent: "flex-end",
    padding: "8px 4px 0",
    fontSize: 10.5, color: "var(--text-muted)"
  },
  hintItem: { display: "inline-flex", alignItems: "center", gap: 4 }
};

window.ControlsPanel = ControlsPanel;
window.PromptBar = PromptBar;
