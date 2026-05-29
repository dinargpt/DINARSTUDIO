'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Zap, Play, Wand2 } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

const COUNTER_START = 3247;

const DEMO_PROMPTS = [
  'Publicité cosmétique au Sahara, lumière dorée…',
  'Vue aérienne d\'Alger au coucher du soleil…',
  'Café algérien traditionnel, vapeur montante…',
  'Mode moderne algérienne, défilé cinématique…',
];

export function LandingHero() {
  const [count,      setCount]      = useState(COUNTER_START);
  const [bgLoaded,   setBgLoaded]   = useState(false);
  const [promptIdx,  setPromptIdx]  = useState(0);
  const [barWidth,   setBarWidth]   = useState(0);
  const { t } = useLanguage();

  /* Counter */
  useEffect(() => {
    const tick = () => {
      setCount(n => n + 1);
      const next = 3000 + Math.random() * 1000;
      timer = setTimeout(tick, next);
    };
    let timer = setTimeout(tick, 3000 + Math.random() * 1000);
    return () => clearTimeout(timer);
  }, []);

  /* Rotating demo prompt in mockup */
  useEffect(() => {
    const id = setInterval(() => setPromptIdx(i => (i + 1) % DEMO_PROMPTS.length), 3200);
    return () => clearInterval(id);
  }, []);

  /* Progress bar animation in mockup */
  useEffect(() => {
    setBarWidth(0);
    const id = setInterval(() => setBarWidth(w => {
      if (w >= 100) { setPromptIdx(i => (i + 1) % DEMO_PROMPTS.length); return 0; }
      return w + 0.9;
    }), 32);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative pt-32 pb-0 px-4 sm:px-6 lg:px-8 overflow-hidden scanlines">

      {/* ── BACKGROUND ─────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src="/showcase/Image robot futuriste.jpg"
          alt=""
          onLoad={() => setBgLoaded(true)}
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'center top',
            opacity: bgLoaded ? 0.45 : 0,
            transition: 'opacity 1.2s ease',
          }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 0%, rgba(5,5,8,0.6) 50%, rgba(5,5,8,0.98) 82%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(5,5,8,0.7) 0%, transparent 20%, transparent 55%, rgba(5,5,8,1) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 30%, rgba(168,85,247,0.1) 0%, transparent 55%)' }} />
      </div>

      {/* ── MESH GLOWS ─────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[560px] rounded-full blur-[140px]"
          style={{ background: 'radial-gradient(ellipse, rgba(168,85,247,0.16) 0%, rgba(99,38,201,0.07) 50%, transparent 70%)' }} />
        <div className="absolute top-32 -left-20 w-72 h-72 rounded-full blur-[80px]"
          style={{ background: 'rgba(79,38,201,0.1)' }} />
        <div className="absolute top-40 -right-10 w-56 h-56 rounded-full blur-[80px]"
          style={{ background: 'rgba(232,121,249,0.06)' }} />
        {/* Horizontal glow line */}
        <div className="absolute top-[158px] left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(168,85,247,0.25) 30%, rgba(232,121,249,0.45) 50%, rgba(168,85,247,0.25) 70%, transparent 100%)' }} />
        {/* Grid subtle */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(168,85,247,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.03) 1px, transparent 1px)', backgroundSize: '60px 60px', opacity: 0.6 }} />
      </div>

      {/* ── AURORA AI (au-dessus des overlays sombres) ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Orb violet – haut gauche */}
        <div style={{
          position: 'absolute', top: '-25%', left: '-15%',
          width: '65%', height: '75%',
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.55) 0%, rgba(168,85,247,0.28) 40%, transparent 70%)',
          filter: 'blur(60px)',
          animation: 'orb-drift-1 20s ease-in-out infinite',
        }} />
        {/* Orb pink – haut droit */}
        <div style={{
          position: 'absolute', top: '-15%', right: '-20%',
          width: '60%', height: '70%',
          background: 'radial-gradient(ellipse, rgba(232,121,249,0.45) 0%, rgba(168,85,247,0.22) 50%, transparent 70%)',
          filter: 'blur(65px)',
          animation: 'orb-drift-2 25s ease-in-out infinite',
          animationDelay: '-8s',
        }} />
        {/* Orb bleu – bas centre */}
        <div style={{
          position: 'absolute', bottom: '-20%', left: '15%',
          width: '75%', height: '65%',
          background: 'radial-gradient(ellipse, rgba(99,38,201,0.45) 0%, rgba(124,58,237,0.22) 50%, transparent 70%)',
          filter: 'blur(75px)',
          animation: 'orb-drift-3 18s ease-in-out infinite',
          animationDelay: '-5s',
        }} />
        {/* Orb cyan – droite milieu */}
        <div style={{
          position: 'absolute', top: '25%', right: '-10%',
          width: '45%', height: '50%',
          background: 'radial-gradient(ellipse, rgba(6,182,212,0.30) 0%, transparent 65%)',
          filter: 'blur(50px)',
          animation: 'orb-drift-1 22s ease-in-out infinite',
          animationDelay: '-13s',
        }} />
        {/* Grille animée */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(168,85,247,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.10) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          animation: 'mesh-shift 14s ease-in-out infinite',
        }} />
        {/* Lignes horizontales lumineuses */}
        {[14, 32, 54, 72].map((top, i) => (
          <div key={i} style={{
            position: 'absolute', left: 0, right: 0, top: `${top}%`, height: 1,
            background: `linear-gradient(90deg, transparent 0%, rgba(168,85,247,${0.15 + i * 0.05}) 20%, rgba(232,121,249,${0.25 + i * 0.05}) 50%, rgba(168,85,247,${0.15 + i * 0.05}) 80%, transparent 100%)`,
            animation: `hline-drift ${16 + i * 4}s ease-in-out infinite`,
            animationDelay: `${-i * 3}s`,
          }} />
        ))}
      </div>

      {/* ── CONTENT ─────────────────────────────────────── */}
      <div className="relative max-w-5xl mx-auto text-center">

        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 mb-8"
          style={{
            borderColor: 'rgba(168,85,247,0.35)',
            background: 'rgba(168,85,247,0.10)',
            backdropFilter: 'blur(8px)',
            animation: 'fade-up 0.5s cubic-bezier(0.16,1,0.3,1) both',
          }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: '#E879F9' }} />
            <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: '#A855F7' }} />
          </span>
          <span className="text-sm font-medium" style={{ color: '#E879F9' }}>{t('hero_badge')}</span>
          <Sparkles className="w-3.5 h-3.5" style={{ color: '#A855F7' }} />
        </div>

        {/* Headline */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6"
          style={{
            animation: 'fade-up 0.6s 0.1s cubic-bezier(0.16,1,0.3,1) both',
            letterSpacing: '-0.03em',
            lineHeight: '1.1',
          }}
        >
          <span style={{ color: 'var(--text)' }}>{t('hero_title_1')}{' '}</span>
          <span style={{
            background: 'linear-gradient(135deg, #A855F7 0%, #E879F9 50%, #C084FC 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            {t('hero_title_ai')}
          </span>
          <br />
          <span style={{ color: 'var(--text)' }}>{t('hero_title_2')}</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: 'var(--text-dim)', animation: 'fade-up 0.6s 0.2s cubic-bezier(0.16,1,0.3,1) both' }}
        >
          {t('hero_subtitle')}
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col items-center gap-3"
          style={{ animation: 'fade-up 0.6s 0.3s cubic-bezier(0.16,1,0.3,1) both' }}
        >
          {/* Ligne 1 : deux boutons primaires */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2.5 rounded-xl px-8 py-4 text-base font-bold text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 50%, #E879F9 100%)',
                backgroundSize: '200% auto',
                animation: 'shimmerBtn 3s linear infinite',
                boxShadow: '0 0 35px rgba(168,85,247,0.45), 0 4px 24px rgba(0,0,0,0.5)',
              }}
            >
              <Zap className="w-5 h-5" fill="currentColor" />
              {t('hero_cta_video')}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/signup?redirect=photo"
              className="inline-flex items-center gap-2.5 rounded-xl px-8 py-4 text-base font-bold text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: 'linear-gradient(135deg, #E879F9 0%, #C084FC 50%, #818CF8 100%)',
                backgroundSize: '200% auto',
                boxShadow: '0 0 28px rgba(232,121,249,0.4), 0 4px 24px rgba(0,0,0,0.4)',
              }}
            >
              <Wand2 className="w-5 h-5" />
              {t('hero_cta_photo')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          {/* Ligne 2 : lien texte tarifs */}
          <Link
            href="/tarifs"
            className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
            style={{ color: 'rgba(240,240,255,0.35)' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'rgba(240,240,255,0.7)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(240,240,255,0.35)'; }}
          >
            {t('hero_cta_secondary')}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Counter */}
        <div style={{ marginTop: 24, animation: 'fade-up 0.6s 0.38s cubic-bezier(0.16,1,0.3,1) both', display: 'inline-flex' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '7px 16px', borderRadius: 99,
            background: 'rgba(168,85,247,0.08)',
            border: '1px solid rgba(168,85,247,0.2)',
            backdropFilter: 'blur(8px)',
          }}>
            <Sparkles style={{ width: 13, height: 13, color: '#A855F7', animation: 'glow-pulse 2s ease-in-out infinite', flexShrink: 0 }} />
            <span style={{ fontSize: 13, color: 'var(--text-dim)' }}>
              <span key={count} style={{ fontWeight: 700, color: '#A855F7', fontVariantNumeric: 'tabular-nums', display: 'inline-block', animation: 'counter-pop 0.3s cubic-bezier(0.16,1,0.3,1)' }}>
                {count.toLocaleString('fr-DZ')}
              </span>
              {' '}{t('hero_counter_label')}
            </span>
          </div>
        </div>

        {/* Trust */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm"
          style={{ color: 'var(--text-muted)', animation: 'fade-up 0.6s 0.45s cubic-bezier(0.16,1,0.3,1) both' }}
        >
          {(['hero_trust_1', 'hero_trust_2', 'hero_trust_3'] as const).map(key => (
            <div key={key} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#22c55e' }} />
              <span>{t(key)}</span>
            </div>
          ))}
        </div>

        {/* ── STUDIO MOCKUP FLOTTANT ────────────────────── */}
        <div
          style={{
            marginTop: 56,
            animation: 'fade-up 0.8s 0.55s cubic-bezier(0.16,1,0.3,1) both',
            position: 'relative',
          }}
        >
          {/* Glow derrière le mockup */}
          <div style={{
            position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
            width: '70%', height: '60%',
            background: 'radial-gradient(ellipse, rgba(168,85,247,0.22) 0%, transparent 70%)',
            filter: 'blur(40px)',
            pointerEvents: 'none',
          }} />

          {/* Card mockup */}
          <div
            className="mx-auto"
            style={{
              maxWidth: 760,
              borderRadius: 20,
              overflow: 'hidden',
              border: '1px solid rgba(168,85,247,0.25)',
              boxShadow: '0 0 0 1px rgba(168,85,247,0.1), 0 40px 80px rgba(0,0,0,0.6), 0 0 60px rgba(168,85,247,0.12)',
              background: 'rgba(11,11,26,0.96)',
              backdropFilter: 'blur(20px)',
              animation: 'float 5s ease-in-out infinite',
            }}
          >
            {/* Window chrome */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px',
              borderBottom: '1px solid rgba(168,85,247,0.12)',
              background: 'rgba(15,15,34,0.9)',
            }}>
              <div style={{ display: 'flex', gap: 5 }}>
                {['#ff5f57', '#febc2e', '#28c840'].map(c => (
                  <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: 0.8 }} />
                ))}
              </div>
              <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '3px 14px', borderRadius: 6, background: 'rgba(168,85,247,0.06)', border: '1px solid rgba(168,85,247,0.12)' }}>
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#A855F7', animation: 'glow-pulse 2s ease-in-out infinite' }} />
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>dinarstudio.app/generate</span>
                </div>
              </div>
            </div>

            {/* Studio body */}
            <div style={{ display: 'flex', height: 280 }}>

              {/* Left sidebar mini */}
              <div style={{ width: 52, borderRight: '1px solid rgba(168,85,247,0.1)', background: 'rgba(15,15,34,0.7)', padding: '8px 4px', display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
                {[0,1,2,3,4].map(i => (
                  <div key={i} style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: i === 0 ? 'rgba(168,85,247,0.2)' : 'rgba(168,85,247,0.05)',
                    border: `1px solid ${i === 0 ? 'rgba(168,85,247,0.4)' : 'rgba(168,85,247,0.08)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {i === 0
                      ? <Play style={{ width: 11, height: 11, color: '#A855F7', marginLeft: 1 }} fill="#A855F7" />
                      : <div style={{ width: 14, height: i % 2 === 0 ? 10 : 8, borderRadius: 2, background: 'rgba(168,85,247,0.15)' }} />
                    }
                  </div>
                ))}
              </div>

              {/* Center preview */}
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', background: 'radial-gradient(ellipse at 50% 40%, rgba(168,85,247,0.06) 0%, transparent 60%)' }}>
                {/* Dot grid */}
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(168,85,247,0.15) 1px, transparent 1px)', backgroundSize: '28px 28px', opacity: 0.4 }} />

                {/* Video frame animé */}
                <div
                  className="border-glow-fast"
                  style={{
                    width: 140, height: 196, borderRadius: 12,
                    border: '2px solid rgba(168,85,247,0.4)',
                    background: 'linear-gradient(160deg, rgba(168,85,247,0.1) 0%, rgba(13,13,26,0.9) 60%)',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10,
                  }}
                >
                  <div style={{ position: 'relative', width: 40, height: 40 }}>
                    <div style={{ width: '100%', height: '100%', borderRadius: '50%', border: '2px solid rgba(168,85,247,0.15)', borderTop: '2px solid #E879F9', animation: 'spin 1.2s linear infinite' }} />
                    <Wand2 style={{ width: 14, height: 14, color: '#A855F7', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
                  </div>
                  <div style={{ textAlign: 'center', padding: '0 8px' }}>
                    <p style={{ fontSize: 9, fontWeight: 600, color: 'var(--text-dim)', marginBottom: 2 }}>Génération IA</p>
                    <p style={{ fontSize: 8, color: 'var(--text-muted)' }}>~60 secondes</p>
                  </div>
                  {/* Progress bar */}
                  <div style={{ width: '80%', height: 3, borderRadius: 99, background: 'rgba(168,85,247,0.12)', overflow: 'hidden' }}>
                    <div style={{ height: '100%', borderRadius: 99, background: 'linear-gradient(90deg,#A855F7,#E879F9)', width: `${barWidth}%`, transition: 'width 0.03s linear' }} />
                  </div>
                </div>

                {/* Format badge */}
                <div style={{ position: 'absolute', top: 8, right: 8, padding: '2px 6px', borderRadius: 99, background: 'rgba(11,11,26,0.9)', border: '1px solid rgba(168,85,247,0.2)', fontSize: 9, color: 'var(--text-muted)', fontWeight: 700 }}>9:16</div>
              </div>

              {/* Right controls mini */}
              <div style={{ width: 100, borderLeft: '1px solid rgba(168,85,247,0.1)', background: 'rgba(18,18,40,0.7)', padding: '10px 8px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {/* Credit card mini */}
                <div style={{ border: '1px solid rgba(168,85,247,0.18)', borderRadius: 8, padding: '6px 7px', background: 'rgba(168,85,247,0.06)' }}>
                  <div style={{ fontSize: 7, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Crédits</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Zap style={{ width: 10, height: 10, color: '#E879F9' }} fill="#E879F9" />
                    <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', lineHeight: 1 }}>5</span>
                    <span style={{ fontSize: 8, color: 'var(--text-muted)' }}>cr.</span>
                  </div>
                </div>
                {/* Control pills */}
                {[['Style', 'Cinéma'], ['Durée', '5s'], ['Format', '9:16']].map(([label, val]) => (
                  <div key={label} style={{ border: '1px solid rgba(168,85,247,0.12)', borderRadius: 7, padding: '5px 7px', background: 'rgba(168,85,247,0.04)' }}>
                    <div style={{ fontSize: 7, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 3 }}>{label}</div>
                    <div style={{ fontSize: 9, fontWeight: 600, color: 'var(--text-dim)' }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prompt bar mini */}
            <div style={{
              borderTop: '2px solid rgba(168,85,247,0.3)',
              background: 'rgba(28,28,56,0.95)',
              padding: '10px 14px',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <Sparkles style={{ width: 13, height: 13, color: 'rgba(168,85,247,0.6)', flexShrink: 0 }} />
              <span style={{
                flex: 1, fontSize: 12, color: 'var(--text-dim)',
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>
                {DEMO_PROMPTS[promptIdx]}
              </span>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 5,
                padding: '5px 12px', borderRadius: 7, flexShrink: 0,
                background: 'linear-gradient(135deg,#7C3AED,#A855F7)',
                fontSize: 11, fontWeight: 700, color: 'var(--text)',
                boxShadow: '0 0 14px rgba(168,85,247,0.4)',
              }}>
                <Zap style={{ width: 10, height: 10 }} fill="currentColor" />
                Générer
              </div>
            </div>
          </div>

          {/* Label sous le mockup */}
          <p style={{ marginTop: 16, fontSize: 12, color: 'rgba(240,240,255,0.22)', textAlign: 'center' }}>
            Interface DinarStudio — accès navigateur, sans installation
          </p>
        </div>
      </div>

      {/* Fade bottom */}
      <div style={{ height: 80, background: 'linear-gradient(to bottom, transparent, #050508)', pointerEvents: 'none' }} />
    </section>
  );
}
