'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { LandingHero } from '@/components/landing-hero';
import { PricingCards } from '@/components/pricing-cards';
import { PublicHeader } from '@/components/public-header';
import { Sparkles, Zap, Shield, Globe, ArrowRight, Play, Package, RotateCcw, ZoomIn, Feather, ChevronRight } from 'lucide-react';
import { ShowcaseGrid } from '@/components/showcase-grid';
import { Testimonials } from '@/components/testimonials';
import { MotionSection, StaggerContainer, StaggerItem } from '@/components/motion-section';
import { useLanguage, type Translation } from '@/lib/i18n';

const FEATURES_CONFIG: Array<{
  icon: React.ElementType;
  titleKey: Translation;
  descKey: Translation;
  glow: string;
  iconColor: string;
}> = [
  {
    icon: Sparkles,
    titleKey: 'feat_ai_title',
    descKey:  'feat_ai_desc',
    glow: 'rgba(124,58,237,0.12)',
    iconColor: '#A855F7',
  },
  {
    icon: Zap,
    titleKey: 'feat_presets_title',
    descKey:  'feat_presets_desc',
    glow: 'rgba(6,182,212,0.10)',
    iconColor: '#67e8f9',
  },
  {
    icon: Shield,
    titleKey: 'feat_storage_title',
    descKey:  'feat_storage_desc',
    glow: 'rgba(34,197,94,0.08)',
    iconColor: '#86efac',
  },
  {
    icon: Globe,
    titleKey: 'feat_payment_title',
    descKey:  'feat_payment_desc',
    glow: 'rgba(59,130,246,0.10)',
    iconColor: '#93c5fd',
  },
];

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen" style={{ background: '#050508' }}>
      <PublicHeader />
      <LandingHero />

      {/* ── Stats bar ── */}
      <div style={{ borderTop: '1px solid rgba(168,85,247,0.08)', borderBottom: '1px solid rgba(168,85,247,0.08)', background: 'rgba(168,85,247,0.03)' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0" style={{ '--tw-divide-opacity': '1', borderColor: 'rgba(168,85,247,0.08)' } as React.CSSProperties}>
            {[
              { value: '3 247+', label: 'Vidéos créées',     color: '#A855F7' },
              { value: '600+',   label: 'Créateurs actifs',  color: '#E879F9' },
              { value: '3',      label: 'Modèles IA',        color: '#818CF8' },
              { value: '< 60s',  label: 'Temps de rendu',    color: '#34d399' },
            ].map(stat => (
              <div key={stat.label} className="flex flex-col items-center justify-center py-6 px-4 text-center gap-1">
                <span className="text-2xl font-bold" style={{ color: stat.color, fontVariantNumeric: 'tabular-nums', fontFamily: 'var(--font-mono)' }}>{stat.value}</span>
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Features ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-3" style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}>
            {t('features_title')}
          </h2>
          <p className="text-sm max-w-md mx-auto" style={{ color: 'var(--text-dim)' }}>
            {t('features_subtitle')}
          </p>
        </div>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FEATURES_CONFIG.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <StaggerItem key={feature.titleKey}>
                <div
                  className="rounded-2xl p-6 h-full"
                  style={{
                    background: `linear-gradient(145deg, ${feature.glow} 0%, rgba(11,11,26,0.95) 55%)`,
                    border: '1px solid rgba(168,85,247,0.1)',
                    transition: 'transform 0.22s, box-shadow 0.22s, border-color 0.22s',
                    position: 'relative', overflow: 'hidden',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.transform = 'translateY(-5px)';
                    el.style.boxShadow = '0 16px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(168,85,247,0.2)';
                    el.style.borderColor = 'rgba(168,85,247,0.22)';
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.transform = '';
                    el.style.boxShadow = '';
                    el.style.borderColor = 'rgba(168,85,247,0.1)';
                  }}
                >
                  {/* Number */}
                  <div style={{ position: 'absolute', top: 16, right: 18, fontSize: 52, fontWeight: 900, color: 'rgba(168,85,247,0.06)', lineHeight: 1, userSelect: 'none', fontVariantNumeric: 'tabular-nums' }}>
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  {/* Icon */}
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${feature.glow.replace('0.12', '0.18').replace('0.10', '0.16').replace('0.08', '0.14')}`, border: `1px solid rgba(168,85,247,0.2)`, boxShadow: `0 0 20px ${feature.glow}` }}>
                    <Icon className="w-5 h-5" style={{ color: feature.iconColor }} />
                  </div>

                  <h3 className="font-semibold text-base mb-2" style={{ color: 'var(--text)' }}>{t(feature.titleKey)}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-dim)' }}>{t(feature.descKey)}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* ── Product Shot Builder ── */}
      <MotionSection delay={0.04}>
      <section style={{ position: 'relative', overflow: 'hidden', padding: '80px 0' }}>

        {/* Background glow */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 400, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(232,121,249,0.06) 0%, transparent 70%)', filter: 'blur(40px)' }} />
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(168,85,247,0.08) 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.5 }} />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6" style={{ position: 'relative' }}>

          {/* Badge + heading */}
          <div className="text-center mb-12">
            <div
              className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 mb-5"
              style={{ borderColor: 'rgba(232,121,249,0.3)', background: 'rgba(232,121,249,0.07)', backdropFilter: 'blur(8px)' }}
            >
              <Package className="w-3.5 h-3.5" style={{ color: '#E879F9' }} />
              <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: '#E879F9' }}>
                Product Shot Builder
              </span>
              <span style={{ fontSize: 9, fontWeight: 700, padding: '1px 6px', borderRadius: 4, background: 'linear-gradient(135deg,#A855F7,#E879F9)', color: '#fff', letterSpacing: '0.04em' }}>
                NEW
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold mb-4" style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}>
              Vos produits en vidéos{' '}
              <span style={{ background: 'linear-gradient(135deg,#A855F7,#E879F9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                e-commerce
              </span>
            </h2>
            <p className="text-sm max-w-lg mx-auto" style={{ color: 'var(--text-dim)', lineHeight: 1.7 }}>
              Uploadez une photo de votre produit, choisissez le mouvement, et obtenez une vidéo publicitaire professionnelle en quelques secondes.
            </p>
          </div>

          {/* 3 motion cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {[
              {
                id: '360',
                icon: RotateCcw,
                label: 'Rotation 360°',
                desc: 'Vue complète du produit sous tous les angles. Idéal pour la fiche produit.',
                glow: 'rgba(168,85,247,0.12)',
                borderHover: 'rgba(168,85,247,0.5)',
                accent: '#A855F7',
                example: ['👟 Chaussures', '💍 Bijoux', '📱 Tech'],
              },
              {
                id: 'zoom',
                icon: ZoomIn,
                label: 'Zoom Cinéma',
                desc: 'Révélation progressive des détails. Parfait pour les produits de luxe.',
                glow: 'rgba(232,121,249,0.10)',
                borderHover: 'rgba(232,121,249,0.5)',
                accent: '#E879F9',
                example: ['💄 Cosmétiques', '⌚ Montres', '👜 Maroquinerie'],
              },
              {
                id: 'float',
                icon: Feather,
                label: 'Lévitation',
                desc: 'Flottement élégant sur fond minimaliste. Idéal pour les réseaux sociaux.',
                glow: 'rgba(99,102,241,0.10)',
                borderHover: 'rgba(99,102,241,0.5)',
                accent: '#818CF8',
                example: ['🧴 Beauté', '🕯️ Lifestyle', '🎁 Cadeaux'],
              },
            ].map((card) => {
              const CardIcon = card.icon;
              return (
                <div
                  key={card.id}
                  className="rounded-2xl p-6 transition-all duration-200 group"
                  style={{
                    background: `linear-gradient(145deg, ${card.glow} 0%, rgba(14,14,20,0.95) 60%)`,
                    border: '1px solid rgba(168,85,247,0.12)',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.transform = 'translateY(-4px)';
                    el.style.border = `1px solid ${card.borderHover}`;
                    el.style.boxShadow = `0 12px 40px rgba(0,0,0,0.3), 0 0 0 1px ${card.borderHover}`;
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.transform = '';
                    el.style.border = '1px solid rgba(168,85,247,0.12)';
                    el.style.boxShadow = '';
                  }}
                >
                  {/* Icon */}
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: `rgba(168,85,247,0.1)`, border: `1px solid rgba(168,85,247,0.2)`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <CardIcon style={{ width: 22, height: 22, color: card.accent }} />
                  </div>

                  {/* Title + desc */}
                  <h3 className="font-semibold text-base mb-2" style={{ color: 'var(--text)' }}>{card.label}</h3>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-dim)' }}>{card.desc}</p>

                  {/* Example tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                    {card.example.map(ex => (
                      <span key={ex} style={{ fontSize: 11, padding: '3px 9px', borderRadius: 99, background: 'rgba(168,85,247,0.07)', border: '1px solid rgba(168,85,247,0.12)', color: 'var(--text-dim)' }}>
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link
              href="/app/generate?mode=product"
              className="inline-flex items-center gap-2.5 rounded-xl px-8 py-4 text-sm font-semibold text-white transition-all hover:scale-[1.02]"
              style={{
                background: 'linear-gradient(135deg, #A855F7 0%, #E879F9 100%)',
                boxShadow: '0 0 30px rgba(168,85,247,0.35), 0 4px 20px rgba(0,0,0,0.3)',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 45px rgba(168,85,247,0.55), 0 4px 20px rgba(0,0,0,0.3)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 30px rgba(168,85,247,0.35), 0 4px 20px rgba(0,0,0,0.3)'; }}
            >
              <Package className="w-4 h-4" />
              Créer un Product Shot
              <ChevronRight className="w-4 h-4" />
            </Link>
            <p className="text-xs mt-3" style={{ color: 'rgba(240,240,255,0.25)' }}>
              Résultats en 60 secondes · Paiement en DZD
            </p>
          </div>

        </div>
      </section>
      </MotionSection>

      {/* ── Tutoriel ── */}
      <MotionSection>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center gap-2 rounded-full border px-3 py-1 mb-5"
            style={{ borderColor: 'rgba(124,58,237,0.25)', background: 'rgba(124,58,237,0.07)' }}
          >
            <Play className="w-3 h-3" style={{ color: '#A855F7' }} fill="#A855F7" />
            <span className="text-xs font-medium" style={{ color: '#A855F7' }}>{t('tutorial_badge')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold mb-3" style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}>
            {t('tutorial_title')}
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-dim)' }}>
            {t('tutorial_subtitle')}
          </p>
        </div>

        {/* Video placeholder */}
        <div
          className="relative mx-auto rounded-2xl overflow-hidden"
          style={{
            maxWidth: 720,
            aspectRatio: '16/9',
            background: 'linear-gradient(160deg, rgba(124,58,237,0.08) 0%, #0a0a12 60%)',
            border: '1px solid rgba(124,58,237,0.15)',
            boxShadow: '0 0 60px rgba(124,58,237,0.06), 0 24px 48px rgba(0,0,0,0.5)',
          }}
        >
          {/* Ambient glow */}
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%, rgba(124,58,237,0.07) 0%, transparent 65%)', pointerEvents: 'none' }} />

          {/* Center: play button + label */}
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18 }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'rgba(124,58,237,0.12)',
              border: '1px solid rgba(124,58,237,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 32px rgba(124,58,237,0.15)',
              animation: 'glow-pulse 3s ease-in-out infinite',
            }}>
              <Play style={{ width: 26, height: 26, color: '#A855F7', marginLeft: 4 }} fill="#A855F7" />
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>
                {t('tutorial_placeholder')}
              </p>
              <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t('tutorial_duration')}</p>
            </div>
          </div>

          {/* Top bar */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'linear-gradient(to bottom, rgba(5,5,8,0.7) 0%, transparent 100%)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ position: 'relative', display: 'inline-flex', width: 6, height: 6 }}>
                <span className="animate-ping" style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#A855F7', opacity: 0.55 }} />
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#7C3AED', display: 'block' }} />
              </span>
              <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{t('tutorial_official')}</span>
            </div>
            <span style={{ fontSize: 10, color: 'rgba(240,240,255,0.22)', fontVariantNumeric: 'tabular-nums' }}>1:30</span>
          </div>

          {/* Bottom bar */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '12px 16px', background: 'linear-gradient(to top, rgba(5,5,8,0.8) 0%, transparent 100%)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles style={{ width: 10, height: 10, color: 'rgba(168,85,247,0.45)' }} />
              <span style={{ fontSize: 11, color: 'rgba(240,240,255,0.22)' }}>{t('tutorial_updated')}</span>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
            style={{ color: '#A855F7' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#c084fc')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#A855F7')}
          >
            {t('tutorial_link')}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
      </MotionSection>

      {/* ── Exemples ── */}
      <MotionSection>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-3" style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}>
            {t('showcase_title')}
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-dim)' }}>
            {t('showcase_subtitle')}
          </p>
        </div>

        <ShowcaseGrid />
      </section>
      </MotionSection>

      {/* ── Pricing ── */}
      <section style={{ position: 'relative', overflow: 'hidden' }}>

        {/* Robot futuriste background */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <Image
            src="/showcase/Image robot futuriste.jpg"
            alt=""
            fill
            sizes="100vw"
            style={{
              objectFit: 'cover',
              objectPosition: 'center 20%',
              opacity: 0.22,
            }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(5,5,8,0.85) 0%, rgba(5,5,8,0.2) 30%, rgba(5,5,8,0.2) 70%, rgba(5,5,8,0.9) 100%)',
          }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at center, transparent 25%, rgba(5,5,8,0.55) 70%, rgba(5,5,8,0.92) 100%)',
          }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at 60% 40%, rgba(124,58,237,0.08) 0%, transparent 60%)',
          }} />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-20" style={{ position: 'relative' }}>
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-3" style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}>
            {t('pricing_title')}
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-dim)' }}>
            {t('pricing_subtitle')}
          </p>
        </div>

        <PricingCards compact />

        {/* ── Logos paiement ── */}
        <div className="text-center mt-10">
          <p className="text-xs uppercase tracking-widest mb-4" style={{ color: 'rgba(240,240,255,0.25)', letterSpacing: '0.12em' }}>
            {t('pricing_payment_label')}
          </p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
            {[
              { icon: '💳', label: 'CIB' },
              { icon: '🏦', label: 'Edahabia' },
              { icon: '⚡', label: 'Chargily Pay' },
            ].map((p, i) => (
              <React.Fragment key={p.label}>
                <div
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    padding: '6px 14px', borderRadius: 99,
                    background: 'rgba(124,58,237,0.06)',
                    border: '1px solid rgba(124,58,237,0.12)',
                    fontSize: 13, fontWeight: 500,
                    color: 'var(--text-dim)',
                  }}
                >
                  <span>{p.icon}</span>
                  <span>{p.label}</span>
                </div>
                {i < 2 && (
                  <span style={{ color: 'rgba(240,240,255,0.15)', fontSize: 12 }}>•</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="text-center mt-6">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
            style={{ color: '#A855F7' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#c084fc')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#A855F7')}
          >
            {t('pricing_more')}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        </div>
      </section>

      <MotionSection delay={0.05}><Testimonials /></MotionSection>

      {/* ── CTA ── */}
      <section style={{ position: 'relative', overflow: 'hidden' }}>
        <video
          autoPlay muted loop playsInline preload="none"
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover',
            opacity: 0.55,
          }}
        >
          <source src="/showcase/voyage-Interstellar.mp4.mp4" type="video/mp4" />
        </video>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 20%, rgba(5,5,8,0.6) 65%, rgba(5,5,8,0.95) 90%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(5,5,8,0.7) 0%, transparent 20%, transparent 75%, rgba(5,5,8,0.9) 100%)' }} />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20" style={{ position: 'relative' }}>
        <div
          className="relative rounded-2xl p-10 sm:p-14 text-center overflow-hidden"
          style={{
            background: 'linear-gradient(160deg, rgba(124,58,237,0.12) 0%, rgba(14,14,20,0.95) 50%)',
            border: '1px solid rgba(124,58,237,0.2)',
            boxShadow: '0 0 60px rgba(124,58,237,0.08)',
          }}
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse, rgba(168,85,247,0.2) 0%, transparent 70%)',
              filter: 'blur(20px)',
            }}
          />
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.6), transparent)' }}
          />

          <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-3" style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}>
              {t('cta_title')}
            </h2>
            <p className="text-sm max-w-md mx-auto mb-8" style={{ color: 'var(--text-dim)' }}>
              {t('cta_subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/signup"
                className="shimmer-btn inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white transition-all hover:scale-[1.02]"
                style={{ boxShadow: '0 0 24px rgba(124,58,237,0.35)' }}
              >
                <Zap className="w-4 h-4" fill="currentColor" />
                {t('cta_primary')}
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-xl px-7 py-3.5 text-sm font-medium transition-all hover:scale-[1.02]"
                style={{
                  border: '1px solid rgba(124,58,237,0.18)',
                  background: 'rgba(124,58,237,0.05)',
                  color: 'var(--text-dim)',
                }}
              >
                {t('cta_secondary')}
              </Link>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ borderTop: '1px solid rgba(124,58,237,0.08)' }} className="py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-md flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #A855F7)' }}
              >
                <span className="text-white font-bold text-xs">D</span>
              </div>
              <span className="font-semibold text-sm" style={{ color: 'var(--text)' }}>
                Dinar<span style={{ color: '#A855F7' }}>Studio</span>
              </span>
            </Link>

            <div className="flex items-center gap-6 text-xs" style={{ color: 'var(--text-muted)' }}>
              <Link href="/pricing"               className="hover:text-white transition-colors">{t('footer_prices')}</Link>
              <Link href="/modeles"               className="hover:text-white transition-colors">{t('footer_models')}</Link>
              <Link href="/legal/cgu"             className="hover:text-white transition-colors">{t('footer_cgu')}</Link>
              <Link href="/legal/confidentialite" className="hover:text-white transition-colors">{t('footer_privacy')}</Link>
              <Link href="/legal/contact"         className="hover:text-white transition-colors">{t('footer_contact')}</Link>
              <Link href="/legal/faq"             className="hover:text-white transition-colors">{t('footer_faq')}</Link>
            </div>

            <p style={{ fontSize: 12, color: 'rgba(240,240,255,0.2)' }}>{t('footer_tagline')}</p>
          </div>

          <div className="mt-8 text-center text-xs" style={{ color: 'rgba(240,240,255,0.15)' }}>
            {t('footer_copyright')}
          </div>
        </div>
      </footer>
    </div>
  );
}
