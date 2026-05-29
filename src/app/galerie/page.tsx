'use client';

import Link from 'next/link';
import { PublicHeader } from '@/components/public-header';
import { ShowcaseGrid } from '@/components/showcase-grid';
import { Zap, Film, MessageCircle, ArrowRight, Sparkles, Wand2 } from 'lucide-react';

const STATS = [
  { value: '7+',      label: 'Créations de démo',   color: '#A855F7' },
  { value: 'Kling+Flux', label: 'Moteurs IA',        color: '#E879F9' },
  { value: '< 60s',   label: 'Temps de rendu',      color: '#34d399' },
  { value: 'Vidéo & Photo', label: 'Types de contenu', color: '#818CF8' },
];

export default function GaleriePage() {
  return (
    <div style={{ minHeight: '100vh', background: '#050508' }}>
      <PublicHeader />

      <main>

        {/* ── Hero ── */}
        <section style={{ position: 'relative', overflow: 'hidden', paddingTop: 120, paddingBottom: 64, textAlign: 'center' }}>

          {/* Ambient background */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <div style={{ position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)', width: 800, height: 400, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(168,85,247,0.12) 0%, transparent 70%)', filter: 'blur(60px)' }} />
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(168,85,247,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.04) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
          </div>

          <div style={{ position: 'relative', maxWidth: 720, margin: '0 auto', padding: '0 24px' }}>

            {/* Badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 16px', borderRadius: 99, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)', marginBottom: 28 }}>
              <Sparkles style={{ width: 12, height: 12, color: '#A855F7' }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: '#A855F7', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Galerie IA — Vidéos & Photos</span>
            </div>

            <h1 style={{ fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: 20 }}>
              Ce que vous pouvez créer{' '}
              <span style={{ background: 'linear-gradient(135deg, #A855F7 0%, #E879F9 50%, #C084FC 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                avec DinarStudio
              </span>
            </h1>

            <p style={{ fontSize: 16, color: 'rgba(240,240,255,0.45)', maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
              Vidéos et photos générées par IA à partir d&apos;un simple prompt.
              Chaque création prend moins d&apos;une minute, payée en Dinars algériens.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link
                  href="/signup"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '11px 24px', borderRadius: 12, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', color: '#fff', fontWeight: 700, fontSize: 14, textDecoration: 'none', boxShadow: '0 0 28px rgba(124,58,237,0.4)' }}
                >
                  <Zap style={{ width: 15, height: 15 }} fill="currentColor" />
                  Générer une vidéo
                </Link>
                <Link
                  href="/signup?redirect=photo"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '11px 24px', borderRadius: 12, background: 'linear-gradient(135deg,#E879F9,#C084FC)', color: '#fff', fontWeight: 700, fontSize: 14, textDecoration: 'none', boxShadow: '0 0 24px rgba(232,121,249,0.35)' }}
                >
                  <Wand2 style={{ width: 15, height: 15 }} />
                  Générer une photo
                </Link>
              </div>
              <Link
                href="/tarifs"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'rgba(240,240,255,0.35)', textDecoration: 'none' }}
              >
                Voir les tarifs <ArrowRight style={{ width: 13, height: 13 }} />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Stats ── */}
        <div style={{ borderTop: '1px solid rgba(168,85,247,0.08)', borderBottom: '1px solid rgba(168,85,247,0.08)', background: 'rgba(168,85,247,0.03)', marginBottom: 64 }}>
          <div style={{ maxWidth: 800, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {STATS.map(stat => (
              <div key={stat.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px 12px', textAlign: 'center', gap: 4 }}>
                <span style={{ fontSize: 20, fontWeight: 800, color: stat.color, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em' }}>{stat.value}</span>
                <span style={{ fontSize: 11, color: 'rgba(240,240,255,0.3)', fontWeight: 500 }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Showcase videos ── */}
        <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px 80px' }}>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.02em', marginBottom: 4 }}>
                Exemples de générations
              </h2>
              <p style={{ fontSize: 13, color: 'rgba(240,240,255,0.35)' }}>
                Cliquez sur une vidéo pour voir le prompt utilisé
              </p>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 99, background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.15)' }}>
              <Sparkles style={{ width: 11, height: 11, color: '#A855F7' }} />
              <span style={{ fontSize: 11, color: '#A855F7', fontWeight: 600 }}>Kling v1.6 · Flux Dev & Pro</span>
            </div>
          </div>

          <ShowcaseGrid />
        </section>

        {/* ── CTA section ── */}
        <section style={{ position: 'relative', overflow: 'hidden', padding: '0 24px 80px' }}>
          <div style={{ maxWidth: 700, margin: '0 auto' }}>
            <div style={{
              borderRadius: 24, padding: '48px 40px', textAlign: 'center', position: 'relative', overflow: 'hidden',
              background: 'linear-gradient(160deg, rgba(124,58,237,0.12) 0%, rgba(14,14,20,0.97) 60%)',
              border: '1px solid rgba(124,58,237,0.2)',
              boxShadow: '0 0 60px rgba(124,58,237,0.08)',
            }}>
              {/* Top glow */}
              <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 320, height: 1, background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.6), transparent)' }} />
              <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '70%', height: 120, background: 'radial-gradient(ellipse, rgba(168,85,247,0.15) 0%, transparent 70%)', filter: 'blur(20px)', pointerEvents: 'none' }} />

              <div style={{ position: 'relative' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 12px', borderRadius: 99, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)', marginBottom: 20 }}>
                  <Zap style={{ width: 11, height: 11, color: '#A855F7' }} fill="#A855F7" />
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#A855F7', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Prêt à créer ?</span>
                </div>

                <h2 style={{ fontSize: 'clamp(22px, 4vw, 32px)', fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.025em', marginBottom: 12, lineHeight: 1.25 }}>
                  Votre prochain visuel IA{' '}
                  <span style={{ background: 'linear-gradient(135deg,#A855F7,#E879F9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    commence ici
                  </span>
                </h2>
                <p style={{ fontSize: 14, color: 'rgba(240,240,255,0.45)', marginBottom: 32, lineHeight: 1.7, maxWidth: 440, margin: '0 auto 32px' }}>
                  Paiement en DZD · Pas d&apos;abonnement · Activation par WhatsApp sous 24h
                </p>

                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Link
                    href="/signup"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      padding: '13px 28px', borderRadius: 12,
                      background: 'linear-gradient(135deg,#7C3AED,#A855F7)',
                      color: '#fff', fontWeight: 700, fontSize: 14,
                      textDecoration: 'none',
                      boxShadow: '0 0 28px rgba(124,58,237,0.4)',
                    }}
                  >
                    <Zap style={{ width: 15, height: 15 }} fill="currentColor" />
                    Commencer gratuitement
                  </Link>
                  <Link
                    href="/tarifs"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      padding: '13px 24px', borderRadius: 12,
                      background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.2)',
                      color: 'rgba(240,240,255,0.6)', fontWeight: 600, fontSize: 14,
                      textDecoration: 'none',
                    }}
                  >
                    <MessageCircle style={{ width: 15, height: 15 }} />
                    Voir les packs
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
