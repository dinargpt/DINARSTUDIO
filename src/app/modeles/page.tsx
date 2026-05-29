'use client';

import Link from 'next/link';
import { PublicHeader } from '@/components/public-header';
import { Zap, Film, Image as ImageIcon, ArrowRight, Clock, CheckCircle2, MessageCircle } from 'lucide-react';
import { PHOTO_COSTS, VIDEO_COSTS_PER_SECOND, IMAGE_TO_IMAGE_COSTS } from '@/config/credit-costs';

/* ── Data ─────────────────────────────────────────────── */

const VIDEO_MODELS = [
  {
    id: 'kling-standard',
    name: 'Kling v1.6',
    tier: 'Standard',
    company: 'Kuaishou',
    badge: null,
    badgeColor: null,
    emoji: '🎬',
    desc: 'Le modèle de référence pour vidéos cinématiques. Idéal pour publicités, lifestyle et contenus créatifs.',
    costPerSecond: VIDEO_COSTS_PER_SECOND['kling-standard'],
    available: true,
    highlights: ['Durée 5s ou 10s', 'Text-to-video & Image-to-video', 'Formats 9:16 · 16:9 · 1:1'],
  },
  {
    id: 'kling-pro',
    name: 'Kling v1.6',
    tier: 'Pro',
    company: 'Kuaishou',
    badge: 'Pro',
    badgeColor: '#E879F9',
    emoji: '🎬',
    desc: 'Version professionnelle avec mouvements plus fluides, détails améliorés et cohérence visuelle supérieure.',
    costPerSecond: VIDEO_COSTS_PER_SECOND['kling-pro'],
    available: true,
    highlights: ['Qualité premium', 'Mouvements ultra-fluides', 'Détails fins préservés'],
  },
  {
    id: 'veo2',
    name: 'Veo 2',
    tier: null,
    company: 'Google DeepMind',
    badge: 'Google',
    badgeColor: '#4285F4',
    emoji: '✨',
    desc: 'Modèle de Google DeepMind. Résultats photo-réalistes impressionnants avec une compréhension physique avancée.',
    costPerSecond: VIDEO_COSTS_PER_SECOND['veo-2'],
    available: false,
    highlights: ['Physique réaliste', 'Qualité cinéma 4K', 'Bientôt disponible'],
  },
  {
    id: 'sora2',
    name: 'Sora 2',
    tier: null,
    company: 'OpenAI',
    badge: 'OpenAI',
    badgeColor: '#10a37f',
    emoji: '🚀',
    desc: "Génération longue durée avancée. Le modèle de référence d'OpenAI pour la créativité et la cohérence narrative.",
    costPerSecond: null,
    available: false,
    highlights: ['Longues séquences', 'Cohérence narrative', 'Bientôt disponible'],
  },
  {
    id: 'seedance',
    name: 'Seedance 1.5',
    tier: 'Pro',
    company: 'ByteDance',
    badge: null,
    badgeColor: null,
    emoji: '🌊',
    desc: 'Mouvement naturel et fluide. Parfait pour les vidéos lifestyle, danse et ambiance.',
    costPerSecond: null,
    available: false,
    highlights: ['Mouvements naturels', 'Idéal lifestyle', 'Bientôt disponible'],
  },
  {
    id: 'wan',
    name: 'Wan 2.5',
    tier: null,
    company: 'Alibaba',
    badge: null,
    badgeColor: null,
    emoji: '🎭',
    desc: 'Style artistique polyvalent. Excellent pour contenus animés, art et créations originales.',
    costPerSecond: null,
    available: false,
    highlights: ['Style artistique', 'Anime & animation', 'Bientôt disponible'],
  },
];

const PHOTO_MODELS = [
  {
    id: 'flux-schnell',
    name: 'Flux Schnell',
    company: 'Black Forest Labs',
    emoji: '⚡',
    desc: 'Ultra-rapide. Idéal pour tester des idées et générer des variations en quelques secondes.',
    cost: PHOTO_COSTS['flux-schnell'],
    available: true,
    highlights: ['Génération instantanée', 'Idéal pour itérations', 'Qualité correcte'],
  },
  {
    id: 'flux-dev',
    name: 'Flux Dev',
    company: 'Black Forest Labs',
    emoji: '🖼️',
    desc: 'Le meilleur rapport qualité/prix. Détails riches, couleurs fidèles, parfait pour la plupart des usages.',
    cost: PHOTO_COSTS['flux-dev'],
    i2iCost: IMAGE_TO_IMAGE_COSTS['flux-dev'],
    available: true,
    highlights: ['Haute qualité', 'Rendu détaillé', 'Image-to-image inclus'],
    popular: true,
  },
  {
    id: 'flux-pro',
    name: 'Flux Pro',
    company: 'Black Forest Labs',
    emoji: '💎',
    desc: 'Qualité maximale pour usages professionnels. Photoréalisme, cohérence de texture et fidélité exceptionnelle.',
    cost: PHOTO_COSTS['flux-pro'],
    i2iCost: IMAGE_TO_IMAGE_COSTS['flux-pro'],
    available: true,
    highlights: ['Qualité professionnelle', 'Photoréalisme', 'Image-to-image avancé'],
  },
  {
    id: 'flux-ultra',
    name: 'Flux Pro Ultra',
    company: 'Black Forest Labs',
    emoji: '🌟',
    desc: "Le summum de la génération d'image. Résolution maximale, rendu exceptionnel pour productions haut de gamme.",
    cost: PHOTO_COSTS['flux-pro-ultra'],
    available: true,
    highlights: ['Résolution maximale', 'Qualité studio', 'Haut de gamme'],
  },
];

/* ── Helpers ──────────────────────────────────────────── */

function CreditPill({ credits, suffix }: { credits: number; suffix?: string }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 99, background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.2)' }}>
      <Zap style={{ width: 10, height: 10, color: '#A855F7' }} />
      <span style={{ fontSize: 12, fontWeight: 700, color: '#A855F7', fontVariantNumeric: 'tabular-nums' }}>
        {credits} cr{suffix ? suffix : ''}
      </span>
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────── */

export default function ModelesPage() {
  const availableCount = VIDEO_MODELS.filter(m => m.available).length + PHOTO_MODELS.length;

  return (
    <div style={{ minHeight: '100vh', background: '#050508' }}>
      <PublicHeader />

      <main>

        {/* ── Hero ── */}
        <section style={{ position: 'relative', overflow: 'hidden', paddingTop: 120, paddingBottom: 64, textAlign: 'center' }}>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <div style={{ position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)', width: 900, height: 400, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(168,85,247,0.12) 0%, transparent 70%)', filter: 'blur(60px)' }} />
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(168,85,247,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.035) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
          </div>

          <div style={{ position: 'relative', maxWidth: 680, margin: '0 auto', padding: '0 24px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 16px', borderRadius: 99, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)', marginBottom: 28 }}>
              <span style={{ fontSize: 9, fontWeight: 700, padding: '1px 6px', borderRadius: 4, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', color: '#fff', letterSpacing: '0.04em' }}>BETA</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#A855F7', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{availableCount} modèles disponibles</span>
            </div>

            <h1 style={{ fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: 20 }}>
              Les meilleurs modèles IA{' '}
              <span style={{ background: 'linear-gradient(135deg, #A855F7 0%, #E879F9 50%, #C084FC 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                accessibles depuis Alger
              </span>
            </h1>
            <p style={{ fontSize: 16, color: 'rgba(240,240,255,0.45)', maxWidth: 500, margin: '0 auto 36px', lineHeight: 1.7 }}>
              Vidéos et photos générées par IA. Payez en DZD, sans abonnement.
            </p>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '11px 24px', borderRadius: 12, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', color: '#fff', fontWeight: 700, fontSize: 14, textDecoration: 'none', boxShadow: '0 0 28px rgba(124,58,237,0.4)' }}>
                <Zap style={{ width: 15, height: 15 }} fill="currentColor" />
                Commencer maintenant
              </Link>
              <Link href="/tarifs" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '11px 24px', borderRadius: 12, background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.2)', color: 'rgba(240,240,255,0.65)', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>
                Voir les tarifs
                <ArrowRight style={{ width: 14, height: 14 }} />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Stats ── */}
        <div style={{ borderTop: '1px solid rgba(168,85,247,0.08)', borderBottom: '1px solid rgba(168,85,247,0.08)', background: 'rgba(168,85,247,0.03)', marginBottom: 72 }}>
          <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {[
              { value: '2',     label: 'Moteurs vidéo actifs', color: '#A855F7' },
              { value: '4',     label: 'Modèles photo Flux',   color: '#E879F9' },
              { value: '5+',    label: 'Modèles à venir',      color: '#818CF8' },
              { value: 'DZD',   label: 'Paiement local',       color: '#34d399' },
            ].map(s => (
              <div key={s.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 8px', textAlign: 'center', gap: 4 }}>
                <span style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.value}</span>
                <span style={{ fontSize: 11, color: 'rgba(240,240,255,0.3)', fontWeight: 500 }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 24px 96px' }}>

          {/* ── Vidéo section ── */}
          <div style={{ marginBottom: 64 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Film style={{ width: 17, height: 17, color: '#A855F7' }} />
              </div>
              <div>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.02em', margin: 0 }}>Génération vidéo</h2>
                <p style={{ fontSize: 12, color: 'rgba(240,240,255,0.3)', margin: 0 }}>Coût calculé par seconde de vidéo générée</p>
              </div>
            </div>

            <div style={{ height: 1, background: 'rgba(124,58,237,0.1)', marginBottom: 28 }} />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
              {VIDEO_MODELS.map((model) => (
                <div
                  key={model.id}
                  style={{
                    borderRadius: 18, padding: 22,
                    background: model.available
                      ? 'linear-gradient(160deg, rgba(124,58,237,0.09) 0%, rgba(14,14,20,0.97) 60%)'
                      : 'rgba(14,14,20,0.6)',
                    border: `1px solid ${model.available ? 'rgba(124,58,237,0.2)' : 'rgba(124,58,237,0.07)'}`,
                    opacity: model.available ? 1 : 0.55,
                    position: 'relative',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                  }}
                  onMouseEnter={e => {
                    if (!model.available) return;
                    (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-3px)';
                    (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(124,58,237,0.22)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.transform = '';
                    (e.currentTarget as HTMLDivElement).style.boxShadow = '';
                  }}
                >
                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
                    <span style={{ fontSize: 26 }}>{model.emoji}</span>
                    {model.available
                      ? <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 9px', borderRadius: 99, background: 'rgba(34,197,94,0.12)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.2)', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <CheckCircle2 style={{ width: 9, height: 9 }} />Disponible
                        </span>
                      : <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 9px', borderRadius: 99, background: 'rgba(240,240,255,0.05)', color: 'rgba(240,240,255,0.3)', border: '1px solid rgba(240,240,255,0.08)', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Clock style={{ width: 9, height: 9 }} />Bientôt
                        </span>
                    }
                  </div>

                  {/* Name */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: '#f0f0ff' }}>{model.name}</span>
                    {model.tier && (
                      <span style={{ fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 6, background: model.tier === 'Pro' ? 'rgba(232,121,249,0.15)' : 'rgba(124,58,237,0.15)', color: model.tier === 'Pro' ? '#E879F9' : '#A855F7', border: `1px solid ${model.tier === 'Pro' ? 'rgba(232,121,249,0.3)' : 'rgba(124,58,237,0.3)'}` }}>
                        {model.tier}
                      </span>
                    )}
                    {model.badge && model.badgeColor && (
                      <span style={{ fontSize: 9, fontWeight: 700, padding: '1px 5px', borderRadius: 99, background: `${model.badgeColor}22`, color: model.badgeColor, border: `1px solid ${model.badgeColor}44` }}>
                        {model.badge}
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: 11, color: 'rgba(240,240,255,0.3)', marginBottom: 12, fontWeight: 500 }}>{model.company}</p>

                  <p style={{ fontSize: 12, color: 'rgba(240,240,255,0.5)', lineHeight: 1.65, marginBottom: 16 }}>{model.desc}</p>

                  {/* Highlights */}
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 16px', display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {model.highlights.map(h => (
                      <li key={h} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 11, color: 'rgba(240,240,255,0.45)' }}>
                        <div style={{ width: 4, height: 4, borderRadius: '50%', background: model.available ? '#7C3AED' : 'rgba(124,58,237,0.3)', flexShrink: 0 }} />
                        {h}
                      </li>
                    ))}
                  </ul>

                  {/* Cost */}
                  {model.available && model.costPerSecond !== null && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 14, borderTop: '1px solid rgba(124,58,237,0.1)' }}>
                      <CreditPill credits={model.costPerSecond} suffix="/s" />
                      <span style={{ fontSize: 11, color: 'rgba(240,240,255,0.3)' }}>× durée en secondes</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* ── Photo section ── */}
          <div style={{ marginBottom: 64 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(232,121,249,0.1)', border: '1px solid rgba(232,121,249,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ImageIcon style={{ width: 17, height: 17, color: '#E879F9' }} />
              </div>
              <div>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.02em', margin: 0 }}>Génération photo</h2>
                <p style={{ fontSize: 12, color: 'rgba(240,240,255,0.3)', margin: 0 }}>Coût fixe par image générée · Image-to-image disponible</p>
              </div>
            </div>

            <div style={{ height: 1, background: 'rgba(232,121,249,0.08)', marginBottom: 28 }} />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 14 }}>
              {PHOTO_MODELS.map((model) => (
                <div
                  key={model.id}
                  style={{
                    borderRadius: 16, padding: 18,
                    background: model.popular
                      ? 'linear-gradient(160deg, rgba(232,121,249,0.1) 0%, rgba(14,14,20,0.97) 60%)'
                      : 'linear-gradient(160deg, rgba(124,58,237,0.07) 0%, rgba(14,14,20,0.97) 60%)',
                    border: `1px solid ${model.popular ? 'rgba(232,121,249,0.25)' : 'rgba(124,58,237,0.12)'}`,
                    position: 'relative',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-3px)';
                    (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 40px rgba(0,0,0,0.4)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.transform = '';
                    (e.currentTarget as HTMLDivElement).style.boxShadow = '';
                  }}
                >
                  {model.popular && (
                    <div style={{ position: 'absolute', top: -10, right: 14, display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 9px', borderRadius: 99, background: 'linear-gradient(135deg,#A855F7,#E879F9)', fontSize: 9, fontWeight: 700, color: '#fff' }}>
                      <Zap style={{ width: 8, height: 8 }} fill="currentColor" />
                      Recommandé
                    </div>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <span style={{ fontSize: 22 }}>{model.emoji}</span>
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 700, color: '#f0f0ff', margin: 0, lineHeight: 1.2 }}>{model.name}</p>
                      <p style={{ fontSize: 10, color: 'rgba(240,240,255,0.3)', margin: 0, fontWeight: 500 }}>{model.company}</p>
                    </div>
                  </div>

                  <p style={{ fontSize: 11, color: 'rgba(240,240,255,0.5)', lineHeight: 1.6, marginBottom: 14 }}>{model.desc}</p>

                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 14px', display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {model.highlights.map(h => (
                      <li key={h} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'rgba(240,240,255,0.4)' }}>
                        <div style={{ width: 3, height: 3, borderRadius: '50%', background: '#A855F7', flexShrink: 0 }} />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div style={{ paddingTop: 12, borderTop: `1px solid ${model.popular ? 'rgba(232,121,249,0.12)' : 'rgba(124,58,237,0.08)'}`, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <CreditPill credits={model.cost} />
                      <span style={{ fontSize: 11, color: 'rgba(240,240,255,0.3)' }}>par image</span>
                    </div>
                    {'i2iCost' in model && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <CreditPill credits={(model as typeof model & { i2iCost: number }).i2iCost} />
                        <span style={{ fontSize: 11, color: 'rgba(240,240,255,0.3)' }}>image-to-image</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── CTA ── */}
          <div style={{
            borderRadius: 24, padding: '48px 40px', textAlign: 'center', position: 'relative', overflow: 'hidden',
            background: 'linear-gradient(160deg, rgba(124,58,237,0.12) 0%, rgba(14,14,20,0.97) 60%)',
            border: '1px solid rgba(124,58,237,0.2)',
          }}>
            <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 320, height: 1, background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.6), transparent)' }} />
            <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '70%', height: 100, background: 'radial-gradient(ellipse, rgba(168,85,247,0.14) 0%, transparent 70%)', filter: 'blur(20px)', pointerEvents: 'none' }} />

            <div style={{ position: 'relative' }}>
              <h2 style={{ fontSize: 'clamp(20px, 3.5vw, 28px)', fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.025em', marginBottom: 10, lineHeight: 1.25 }}>
                Prêt à générer vos premiers contenus ?
              </h2>
              <p style={{ fontSize: 14, color: 'rgba(240,240,255,0.4)', marginBottom: 28, lineHeight: 1.7 }}>
                Inscription gratuite · Packs de crédits en DZD · Activation par WhatsApp
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link href="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 28px', borderRadius: 12, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', color: '#fff', fontWeight: 700, fontSize: 14, textDecoration: 'none', boxShadow: '0 0 28px rgba(124,58,237,0.4)' }}>
                  <Zap style={{ width: 15, height: 15 }} fill="currentColor" />
                  Commencer gratuitement
                </Link>
                <Link href="/tarifs" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 24px', borderRadius: 12, background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.2)', color: 'rgba(240,240,255,0.6)', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>
                  <MessageCircle style={{ width: 15, height: 15 }} />
                  Voir les packs
                </Link>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
