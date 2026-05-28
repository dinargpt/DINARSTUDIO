/* Studio shell + section components */

const { useState, useEffect, useRef, useMemo } = React;

/* ------------------------------------------------------------------ */
/* HEADER                                                             */
/* ------------------------------------------------------------------ */

function Header({ credits, tab, onTab }) {
  return (
    <header style={hStyles.header}>
      <div style={hStyles.left}>
        <div style={hStyles.logo}>
          <span style={hStyles.logoMark}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M4 4 L20 12 L4 20 L8 12 Z" fill="url(#lg1)" />
              <defs>
                <linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#E879F9" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span style={hStyles.logoText}>
            Dinar<span style={{ color: "var(--accent-bright)" }}>Studio</span>
          </span>
        </div>

        <nav style={hStyles.mainTabs}>
          <button
            onClick={() => onTab("generate")}
            style={{ ...hStyles.mainTab, ...(tab === "generate" ? hStyles.mainTabActive : {}) }}>
            <I.bolt size={14} stroke={2} />
            Générer
          </button>
          <button
            onClick={() => onTab("gallery")}
            style={{ ...hStyles.mainTab, ...(tab === "gallery" ? hStyles.mainTabActive : {}) }}>
            <I.grid size={14} stroke={2} />
            Galerie
          </button>
        </nav>
      </div>

      <div style={hStyles.right}>
        <button style={hStyles.iconBtn} title="Rechercher">
          <I.search size={15} />
        </button>
        <button style={hStyles.iconBtn} title="Paramètres">
          <I.settings size={15} />
        </button>
        <div style={hStyles.credits}>
          <span style={hStyles.creditDot}>
            <I.bolt size={12} stroke={2.4} />
          </span>
          <div style={hStyles.creditCol}>
            <span style={hStyles.creditNum}>{credits.toLocaleString("fr-FR")}</span>
            <span style={hStyles.creditLbl}>crédits</span>
          </div>
        </div>
        <button style={hStyles.avatar} title="Compte">AD</button>
      </div>
    </header>);

}

const hStyles = {
  header: {
    height: 56,
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 16px 0 14px",
    background: "rgba(15,15,20,0.65)",
    backdropFilter: "blur(14px)",
    borderBottom: "1px solid var(--line)",
    position: "relative",
    zIndex: 5
  },
  left: { display: "flex", alignItems: "center", gap: 22 },
  logo: { display: "flex", alignItems: "center", gap: 9 },
  logoMark: {
    width: 30, height: 30,
    borderRadius: 8,
    display: "grid", placeItems: "center",
    background: "linear-gradient(135deg, rgba(168,85,247,0.18), rgba(232,121,249,0.10))",
    border: "1px solid rgba(168,85,247,0.25)"
  },
  logoText: { fontWeight: 700, fontSize: 15, letterSpacing: "-0.02em" },
  mainTabs: { display: "flex", gap: 4, padding: 3, background: "var(--bg-sidebar)", borderRadius: 10, border: "1px solid var(--line)" },
  mainTab: {
    display: "flex", alignItems: "center", gap: 7,
    padding: "7px 14px",
    color: "var(--text-dim)",
    fontWeight: 500, fontSize: 12.5,
    borderRadius: 7,
    transition: "background 120ms, color 120ms"
  },
  mainTabActive: {
    background: "linear-gradient(180deg, rgba(168,85,247,0.18), rgba(168,85,247,0.10))",
    color: "var(--text)",
    boxShadow: "inset 0 0 0 1px rgba(168,85,247,0.25)"
  },
  right: { display: "flex", alignItems: "center", gap: 10 },
  iconBtn: {
    width: 32, height: 32,
    display: "grid", placeItems: "center",
    color: "var(--text-dim)",
    borderRadius: 8,
    transition: "background 120ms"
  },
  credits: {
    display: "flex", alignItems: "center", gap: 8,
    padding: "5px 10px 5px 6px",
    borderRadius: 999,
    background: "var(--bg-panel)",
    border: "1px solid var(--line)"
  },
  creditDot: {
    width: 22, height: 22, borderRadius: "50%",
    display: "grid", placeItems: "center",
    background: "linear-gradient(135deg, #A855F7, #E879F9)",
    color: "#fff"
  },
  creditCol: { display: "flex", flexDirection: "column", lineHeight: 1.1 },
  creditNum: { fontWeight: 700, fontSize: 12.5, fontVariantNumeric: "tabular-nums" },
  creditLbl: { fontSize: 9, color: "var(--text-muted)", letterSpacing: "0.06em", textTransform: "uppercase" },
  avatar: {
    width: 32, height: 32, borderRadius: "50%",
    background: "linear-gradient(135deg, #3a3a52, #1f1f2e)",
    color: "var(--text)",
    fontWeight: 600, fontSize: 11,
    border: "1px solid var(--line-strong)"
  }
};

/* ------------------------------------------------------------------ */
/* MODE TABS (sub-tabs row)                                           */
/* ------------------------------------------------------------------ */

function ModeTabs({ mode, onMode }) {
  const tabs = [
  { id: "ttv", label: "Text-to-Video", icon: <I.text size={14} /> },
  { id: "product", label: "Product Shot", icon: <I.box size={14} />, badge: "NEW" },
  { id: "history", label: "Historique", icon: <I.history size={14} />, count: HISTORY.length }];

  return (
    <div style={mtStyles.row}>
      {tabs.map((t) => {
        const active = mode === t.id;
        return (
          <button key={t.id} onClick={() => onMode(t.id)}
          style={{ ...mtStyles.tab, ...(active ? mtStyles.active : {}) }}>
            <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
              {t.icon}
              {t.label}
            </span>
            {t.badge && <span style={mtStyles.badge}>{t.badge}</span>}
            {t.count != null && <span style={mtStyles.count}>{t.count}</span>}
            {active && <span style={mtStyles.underline} />}
          </button>);

      })}
    </div>);

}

const mtStyles = {
  row: {
    display: "flex",
    gap: 4,
    padding: "10px 18px 0",
    borderBottom: "1px solid var(--line)",
    background: "rgba(15,15,20,0.45)"
  },
  tab: {
    position: "relative",
    display: "flex", alignItems: "center", gap: 8,
    padding: "10px 14px 14px",
    color: "var(--text-muted)",
    fontWeight: 500, fontSize: 12.5,
    transition: "color 120ms"
  },
  active: { color: "var(--text)" },
  underline: {
    position: "absolute", left: 10, right: 10, bottom: -1,
    height: 2,
    background: "linear-gradient(90deg, transparent, var(--accent) 30%, var(--accent-bright) 70%, transparent)",
    borderRadius: 2
  },
  badge: {
    fontSize: 9, fontWeight: 700, letterSpacing: "0.06em",
    padding: "2px 6px",
    borderRadius: 4,
    background: "linear-gradient(135deg, #A855F7, #E879F9)",
    color: "#fff"
  },
  count: {
    fontSize: 10, fontWeight: 600,
    padding: "2px 7px",
    borderRadius: 999,
    background: "var(--bg-card)",
    color: "var(--text-dim)",
    border: "1px solid var(--line)"
  }
};

/* ------------------------------------------------------------------ */
/* HISTORY SIDEBAR                                                    */
/* ------------------------------------------------------------------ */

function HistorySidebar({ items, activeId, onSelect, onRefresh, showTimestamps, collapsed, onToggleCollapsed }) {
  const [hover, setHover] = useState(null);

  if (collapsed) {
    return (
      <aside style={hsStyles.asideCollapsed}>
        <button
          style={hsStyles.expandBtn}
          onClick={onToggleCollapsed}
          title="Afficher l'historique">
          <I.chevron size={14} stroke={2.2} />
          <span style={hsStyles.expandLabel}>Vidéos</span>
          <span style={hsStyles.expandCount}>{items.length}</span>
        </button>

        <div style={hsStyles.miniList}>
          {items.slice(0, 12).map((v) => {
            const active = v.id === activeId;
            return (
              <button
                key={v.id}
                onClick={() => onSelect(v.id)}
                title={v.title}
                style={{
                  ...hsStyles.miniThumb,
                  background: v.thumb.grad,
                  boxShadow: active
                    ? "0 0 0 2px var(--accent-bright), 0 0 12px var(--accent-glow)"
                    : "inset 0 0 0 1px rgba(255,255,255,0.06)"
                }}>
                {active && <span style={hsStyles.miniDot} />}
              </button>
            );
          })}
        </div>
      </aside>
    );
  }

  return (
    <aside style={hsStyles.aside}>
      <div style={hsStyles.head}>
        <div style={hsStyles.headTitle}>
          <span style={hsStyles.headDot} />
          Vos vidéos
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          <button style={hsStyles.refresh} onClick={onRefresh} title="Rafraîchir">
            <I.refresh size={13} />
          </button>
          <button
            style={hsStyles.refresh}
            onClick={onToggleCollapsed}
            title="Masquer le panneau">
            <I.chevron size={13} stroke={2.2} style={{ transform: "rotate(180deg)" }} />
          </button>
        </div>
      </div>

      <div style={hsStyles.filterRow}>
        <span style={hsStyles.filterPill}>Tout · {items.length}</span>
        <span style={{ ...hsStyles.filterPill, ...hsStyles.filterMute }}>9:16</span>
        <span style={{ ...hsStyles.filterPill, ...hsStyles.filterMute }}>16:9</span>
      </div>

      <div style={hsStyles.list}>
        {items.map((v, idx) => {
          const active = v.id === activeId;
          const isHover = hover === v.id;
          return (
            <button
              key={v.id}
              onClick={() => onSelect(v.id)}
              onMouseEnter={() => setHover(v.id)}
              onMouseLeave={() => setHover(null)}
              style={{ ...hsStyles.item, ...(active ? hsStyles.itemActive : isHover ? hsStyles.itemHover : {}) }}>
              
              <div style={{ ...hsStyles.thumb, background: v.thumb.grad }}>
                <span style={{ ...hsStyles.thumbGrain, opacity: active ? 0.4 : 0.7 }} />
                <span style={hsStyles.thumbBadge}>{v.duration}</span>
                <span style={hsStyles.thumbFmt}>{v.format}</span>
                {active &&
                <span style={hsStyles.thumbPlaying}>
                    <span style={hsStyles.thumbPlayDot} />
                    En lecture
                  </span>
                }
              </div>
              <div style={hsStyles.meta}>
                <div style={hsStyles.metaTitle}>{v.title}</div>
                {showTimestamps &&
                <div style={hsStyles.metaSub}>
                    <span>{v.ago}</span>
                    <span style={hsStyles.metaDot}>·</span>
                    <span style={hsStyles.metaStyle}>{v.style}</span>
                  </div>
                }
              </div>
            </button>);

        })}

        <div style={hsStyles.endCap}>
          Fin de l'historique
        </div>
      </div>
    </aside>);

}

const hsStyles = {
  aside: {
    width: 224,
    flexShrink: 0,
    display: "flex", flexDirection: "column",
    background: "var(--bg-sidebar)",
    borderRight: "1px solid var(--line)",
    minHeight: 0,
    transition: "width 240ms cubic-bezier(.4,.0,.2,1)"
  },
  asideCollapsed: {
    width: 52,
    flexShrink: 0,
    display: "flex", flexDirection: "column",
    background: "var(--bg-sidebar)",
    borderRight: "1px solid var(--line)",
    minHeight: 0,
    transition: "width 240ms cubic-bezier(.4,.0,.2,1)"
  },
  expandBtn: {
    display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
    padding: "14px 6px 12px",
    color: "var(--text-dim)",
    borderBottom: "1px solid var(--line)",
    transition: "background 140ms, color 140ms"
  },
  expandLabel: {
    fontSize: 9, fontWeight: 700, letterSpacing: "0.10em",
    textTransform: "uppercase",
    writingMode: "vertical-rl",
    transform: "rotate(180deg)",
    color: "var(--text-dim)"
  },
  expandCount: {
    fontSize: 10, fontWeight: 700,
    padding: "1px 6px",
    borderRadius: 999,
    background: "rgba(168,85,247,0.18)",
    color: "var(--accent-bright)",
    border: "1px solid rgba(168,85,247,0.30)",
    fontFamily: "'JetBrains Mono', monospace"
  },
  miniList: {
    flex: 1, minHeight: 0,
    overflowY: "auto",
    padding: "10px 8px",
    display: "flex", flexDirection: "column", gap: 6
  },
  miniThumb: {
    position: "relative",
    width: 36, height: 36,
    borderRadius: 7,
    overflow: "hidden",
    transition: "transform 140ms, box-shadow 140ms",
    cursor: "pointer"
  },
  miniDot: {
    position: "absolute", top: 3, right: 3,
    width: 6, height: 6, borderRadius: "50%",
    background: "var(--accent-bright)",
    boxShadow: "0 0 6px var(--accent-bright)"
  },
  head: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "14px 14px 10px",
    borderBottom: "1px solid var(--line)"
  },
  headTitle: {
    display: "flex", alignItems: "center", gap: 8,
    fontSize: 10.5, fontWeight: 600, letterSpacing: "0.10em",
    textTransform: "uppercase",
    color: "var(--text-dim)"
  },
  headDot: {
    width: 6, height: 6, borderRadius: "50%",
    background: "var(--accent-bright)",
    boxShadow: "0 0 8px var(--accent-bright)"
  },
  refresh: {
    width: 26, height: 26, borderRadius: 7,
    display: "grid", placeItems: "center",
    color: "var(--text-dim)",
    background: "var(--bg-card)",
    border: "1px solid var(--line)",
    transition: "transform 200ms, color 120ms"
  },
  filterRow: {
    display: "flex", gap: 5,
    padding: "10px 14px"
  },
  filterPill: {
    fontSize: 10, fontWeight: 600,
    padding: "3px 8px",
    borderRadius: 999,
    background: "rgba(168,85,247,0.14)",
    color: "var(--text)",
    border: "1px solid rgba(168,85,247,0.25)"
  },
  filterMute: {
    background: "transparent",
    color: "var(--text-muted)",
    border: "1px solid var(--line)"
  },
  list: {
    flex: 1, minHeight: 0,
    overflowY: "auto",
    padding: "2px 10px 14px",
    display: "flex", flexDirection: "column", gap: 6
  },
  item: {
    display: "flex", flexDirection: "column", gap: 7,
    padding: 8,
    borderRadius: 10,
    textAlign: "left",
    background: "transparent",
    border: "1px solid transparent",
    transition: "background 140ms, border-color 140ms, transform 140ms"
  },
  itemHover: {
    background: "rgba(255,255,255,0.025)",
    transform: "translateY(-1px)"
  },
  itemActive: {
    background: "linear-gradient(180deg, rgba(168,85,247,0.16), rgba(168,85,247,0.06))",
    border: "1px solid rgba(168,85,247,0.45)"
  },
  thumb: {
    position: "relative",
    width: "100%",
    aspectRatio: "16 / 10",
    borderRadius: 7,
    overflow: "hidden",
    boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05)"
  },
  thumbGrain: {
    position: "absolute", inset: 0,
    backgroundImage:
    "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.18) 0 1px, transparent 2px), radial-gradient(circle at 70% 80%, rgba(255,255,255,0.12) 0 1px, transparent 2px)",
    backgroundSize: "8px 8px, 11px 11px",
    mixBlendMode: "overlay"
  },
  thumbBadge: {
    position: "absolute", left: 6, bottom: 6,
    fontSize: 9, fontWeight: 700,
    padding: "2px 6px",
    borderRadius: 4,
    background: "rgba(0,0,0,0.55)",
    backdropFilter: "blur(4px)",
    color: "#fff"
  },
  thumbFmt: {
    position: "absolute", right: 6, bottom: 6,
    fontSize: 9, fontWeight: 600,
    padding: "2px 6px",
    borderRadius: 4,
    background: "rgba(0,0,0,0.55)",
    backdropFilter: "blur(4px)",
    color: "#fff",
    fontFamily: "'JetBrains Mono', monospace"
  },
  thumbPlaying: {
    position: "absolute", left: 6, top: 6,
    display: "flex", alignItems: "center", gap: 5,
    fontSize: 9, fontWeight: 700,
    padding: "3px 7px",
    borderRadius: 4,
    background: "rgba(168,85,247,0.85)",
    color: "#fff"
  },
  thumbPlayDot: {
    width: 5, height: 5, borderRadius: "50%",
    background: "#fff",
    animation: "float 1.6s ease-in-out infinite"
  },
  meta: { display: "flex", flexDirection: "column", gap: 3 },
  metaTitle: {
    fontSize: 11.5, fontWeight: 500,
    color: "var(--text)",
    overflow: "hidden",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    lineHeight: 1.35
  },
  metaSub: {
    display: "flex", alignItems: "center", gap: 5,
    fontSize: 10,
    color: "var(--text-muted)"
  },
  metaDot: { opacity: 0.5 },
  metaStyle: { color: "var(--text-dim)" },
  endCap: {
    fontSize: 10,
    textAlign: "center",
    color: "var(--text-muted)",
    padding: "12px 0 4px",
    opacity: 0.7
  }
};

window.Header = Header;
window.ModeTabs = ModeTabs;
window.HistorySidebar = HistorySidebar;