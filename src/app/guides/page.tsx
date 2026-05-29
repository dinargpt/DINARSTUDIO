'use client';

import Link from 'next/link';
import { PublicHeader } from '@/components/public-header';
import { BookOpen, Clock, ArrowRight, Zap, Lightbulb, Video, Share2, Layers, Briefcase, MessageCircle, ImageIcon, Wand2 } from 'lucide-react';

const GUIDES = [
  {
    icon: Lightbulb,
    title: 'Comment écrire le prompt parfait',
    desc: 'Techniques et structures pour obtenir exactement la vidéo que vous voulez. Apprenez les mots-clés qui font la différence.',
    time: '5 min',
    badge: 'Essentiel',
    badgeColor: '#A855F7',
    tips: ['Soyez précis sur l\'ambiance', 'Décrivez la lumière et les couleurs', 'Ajoutez un style cinématique'],
  },
  {
    icon: Video,
    title: 'Optimiser la qualité de vos vidéos',
    desc: 'Choisir le bon modèle, la bonne durée et les bons paramètres selon votre projet.',
    time: '4 min',
    badge: 'Technique',
    badgeColor: '#22d3ee',
    tips: ['Kling Pro pour le contenu premium', 'Standard pour les tests rapides', '5s pour les Reels, 10s pour YouTube'],
  },
  {
    icon: Share2,
    title: 'Créer des vidéos pour les réseaux sociaux',
    desc: 'Format 9:16, durées optimales, hooks accrocheurs pour TikTok, Reels et Shorts.',
    time: '6 min',
    badge: 'Marketing',
    badgeColor: '#fbbf24',
    tips: ['Toujours commencer par l\'action', 'Premier plan impactant', 'Couleurs saturées pour le feed'],
  },
  {
    icon: Layers,
    title: 'Utiliser les styles et présets',
    desc: 'Tirer le meilleur des présets disponibles et créer vos propres templates réutilisables.',
    time: '3 min',
    badge: 'Créativité',
    badgeColor: '#4ade80',
    tips: ['Sauvegardez vos prompts gagnants', 'Variez les styles par projet', 'Combinez préset + prompt custom'],
  },
  {
    icon: ImageIcon,
    title: 'Générer des photos IA avec Flux',
    desc: 'Flux Schnell, Dev, Pro et Ultra : choisir le bon modèle selon votre usage e-commerce, portrait ou créatif.',
    time: '4 min',
    badge: 'Photo',
    badgeColor: '#E879F9',
    tips: ['Flux Dev pour le meilleur rapport qualité/prix', 'Flux Pro pour le photoréalisme', 'Image-to-image pour retoucher une photo'],
  },
  {
    icon: Briefcase,
    title: 'Workflows pro pour agences',
    desc: 'Batch, templates, organisation de projets. Maximisez votre productivité avec DinarStudio.',
    time: '7 min',
    badge: 'Pro',
    badgeColor: '#f87171',
    tips: ['Créez des templates par client', 'Générez plusieurs variations', 'Exportez en HD pour livraison'],
  },
];

const PROMPT_EXAMPLES = [
  {
    label: 'Vidéo — Pub produit',
    type: 'video',
    prompt: 'Parfum de luxe sur fond satin noir, éclairage studio cinématique, reflets dorés, slow motion élégant',
    color: '#fbbf24',
  },
  {
    label: 'Vidéo — Lifestyle Algérie',
    type: 'video',
    prompt: 'Vue aérienne d\'Alger au coucher du soleil, lumière dorée sur la baie, cinématique et poétique',
    color: '#A855F7',
  },
  {
    label: 'Photo — E-commerce',
    type: 'photo',
    prompt: 'Sac à main en cuir marron sur fond blanc épuré, éclairage studio professionnel, rendu photoréaliste, packshot commercial',
    color: '#E879F9',
  },
  {
    label: 'Photo — Portrait IA',
    type: 'photo',
    prompt: 'Portrait professionnel femme algérienne, éclairage naturel doux, fond flou élégant, qualité LinkedIn, photoréaliste',
    color: '#67e8f9',
  },
  {
    label: 'Vidéo — Food',
    type: 'video',
    prompt: 'Plat de couscous royal fumant, éclairage chaud et appétissant, slow motion de la vapeur, ambiance restaurant',
    color: '#34d399',
  },
  {
    label: 'Photo — Produit beauté',
    type: 'photo',
    prompt: 'Flacon de crème cosmétique sur marbre blanc, fleurs de jasmin autour, lumière dorée, photographie de luxe',
    color: '#818CF8',
  },
];

export default function GuidesPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#050508' }}>
      <PublicHeader />

      <main>

        {/* ── Hero ── */}
        <section style={{ position: 'relative', overflow: 'hidden', paddingTop: 120, paddingBottom: 64, textAlign: 'center' }}>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <div style={{ position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)', width: 800, height: 400, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(168,85,247,0.11) 0%, transparent 70%)', filter: 'blur(60px)' }} />
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(168,85,247,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.035) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
          </div>

          <div style={{ position: 'relative', maxWidth: 680, margin: '0 auto', padding: '0 24px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 16px', borderRadius: 99, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)', marginBottom: 28 }}>
              <BookOpen style={{ width: 12, height: 12, color: '#A855F7' }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: '#A855F7', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Guides & Tutoriels</span>
            </div>

            <h1 style={{ fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: 20 }}>
              Maîtrisez la{' '}
              <span style={{ background: 'linear-gradient(135deg, #A855F7 0%, #E879F9 50%, #C084FC 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                création vidéo & photo IA
              </span>
            </h1>
            <p style={{ fontSize: 16, color: 'rgba(240,240,255,0.45)', maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
              Guides pratiques pour créer des vidéos et photos professionnelles avec DinarStudio.
              Du prompt à la publication en quelques minutes.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link href="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '11px 24px', borderRadius: 12, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', color: '#fff', fontWeight: 700, fontSize: 14, textDecoration: 'none', boxShadow: '0 0 28px rgba(124,58,237,0.4)' }}>
                  <Zap style={{ width: 15, height: 15 }} fill="currentColor" />
                  Générer une vidéo
                </Link>
                <Link href="/signup?redirect=photo" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '11px 24px', borderRadius: 12, background: 'linear-gradient(135deg,#E879F9,#C084FC)', color: '#fff', fontWeight: 700, fontSize: 14, textDecoration: 'none', boxShadow: '0 0 24px rgba(232,121,249,0.35)' }}>
                  <Wand2 style={{ width: 15, height: 15 }} />
                  Générer une photo
                </Link>
              </div>
              <Link href="/tarifs" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'rgba(240,240,255,0.35)', textDecoration: 'none' }}>
                Voir les tarifs <ArrowRight style={{ width: 13, height: 13 }} />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Stats ── */}
        <div style={{ borderTop: '1px solid rgba(168,85,247,0.08)', borderBottom: '1px solid rgba(168,85,247,0.08)', background: 'rgba(168,85,247,0.03)', marginBottom: 72 }}>
          <div style={{ maxWidth: 700, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {[
              { value: '6',     label: 'Guides disponibles',  color: '#A855F7' },
              { value: '< 7min', label: 'Lecture max',        color: '#E879F9' },
              { value: '6',     label: 'Exemples de prompts', color: '#818CF8' },
              { value: '100%',  label: 'Gratuit',             color: '#34d399' },
            ].map(s => (
              <div key={s.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 8px', textAlign: 'center', gap: 4 }}>
                <span style={{ fontSize: 18, fontWeight: 800, color: s.color, fontVariantNumeric: 'tabular-nums' }}>{s.value}</span>
                <span style={{ fontSize: 11, color: 'rgba(240,240,255,0.3)', fontWeight: 500 }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ maxWidth: 800, margin: '0 auto', padding: '0 24px 96px' }}>

          {/* ── Guide list ── */}
          <div style={{ marginBottom: 72 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.02em', marginBottom: 6 }}>Guides pratiques</h2>
            <p style={{ fontSize: 13, color: 'rgba(240,240,255,0.3)', marginBottom: 28 }}>Contenu en cours de rédaction — disponible très bientôt</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {GUIDES.map((guide, i) => {
                const Icon = guide.icon;
                return (
                  <div
                    key={i}
                    style={{
                      display: 'flex', alignItems: 'flex-start', gap: 16,
                      padding: '20px 22px', borderRadius: 16,
                      background: 'linear-gradient(160deg, rgba(124,58,237,0.06) 0%, rgba(14,14,20,0.97) 60%)',
                      border: '1px solid rgba(124,58,237,0.12)',
                      transition: 'transform 0.2s, border-color 0.2s, box-shadow 0.2s',
                      cursor: 'default',
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.transform = 'translateY(-2px)';
                      el.style.borderColor = 'rgba(124,58,237,0.28)';
                      el.style.boxShadow = '0 8px 32px rgba(0,0,0,0.35)';
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.transform = '';
                      el.style.borderColor = 'rgba(124,58,237,0.12)';
                      el.style.boxShadow = '';
                    }}
                  >
                    {/* Icon */}
                    <div style={{ width: 40, height: 40, borderRadius: 11, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                      <Icon style={{ width: 17, height: 17, color: '#A855F7' }} />
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      {/* Title row */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 15, fontWeight: 600, color: '#f0f0ff' }}>{guide.title}</span>
                        <span style={{ fontSize: 9, fontWeight: 700, padding: '1px 7px', borderRadius: 99, background: `${guide.badgeColor}1a`, color: guide.badgeColor, border: `1px solid ${guide.badgeColor}33`, textTransform: 'uppercase', letterSpacing: '0.07em', whiteSpace: 'nowrap' }}>
                          {guide.badge}
                        </span>
                      </div>

                      <p style={{ fontSize: 13, color: 'rgba(240,240,255,0.45)', margin: '0 0 12px', lineHeight: 1.6 }}>{guide.desc}</p>

                      {/* Tips */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {guide.tips.map(tip => (
                          <span key={tip} style={{ fontSize: 11, padding: '3px 10px', borderRadius: 99, background: 'rgba(124,58,237,0.07)', border: '1px solid rgba(124,58,237,0.12)', color: 'rgba(240,240,255,0.4)' }}>
                            {tip}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Time */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0, paddingTop: 4 }}>
                      <Clock style={{ width: 11, height: 11, color: 'rgba(240,240,255,0.2)' }} />
                      <span style={{ fontSize: 11, color: 'rgba(240,240,255,0.25)', whiteSpace: 'nowrap' }}>{guide.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Prompt examples ── */}
          <div style={{ marginBottom: 72 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.02em', marginBottom: 6 }}>Exemples de prompts — Vidéo & Photo</h2>
            <p style={{ fontSize: 13, color: 'rgba(240,240,255,0.3)', marginBottom: 28 }}>Copiez-les directement dans le studio pour tester</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 14 }}>
              {PROMPT_EXAMPLES.map((ex) => (
                <div
                  key={ex.label}
                  style={{ borderRadius: 16, padding: '18px 20px', background: 'rgba(14,14,20,0.8)', border: '1px solid rgba(124,58,237,0.1)', transition: 'border-color 0.2s, box-shadow 0.2s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = `${ex.color}44`; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 24px ${ex.color}0d`; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(124,58,237,0.1)'; (e.currentTarget as HTMLDivElement).style.boxShadow = ''; }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      {ex.type === 'video'
                        ? <Video style={{ width: 10, height: 10, color: ex.color }} />
                        : <ImageIcon style={{ width: 10, height: 10, color: ex.color }} />
                      }
                      <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 9px', borderRadius: 99, background: `${ex.color}1a`, color: ex.color, border: `1px solid ${ex.color}33`, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                        {ex.label}
                      </span>
                    </div>
                    <Link
                      href={ex.type === 'photo' ? `/app/generate?tab=image&prompt=${encodeURIComponent(ex.prompt)}` : `/app/generate?prompt=${encodeURIComponent(ex.prompt)}`}
                      style={{ fontSize: 11, fontWeight: 600, color: '#A855F7', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}
                    >
                      Utiliser
                      <ArrowRight style={{ width: 10, height: 10 }} />
                    </Link>
                  </div>
                  <p style={{ fontSize: 12, color: 'rgba(240,240,255,0.55)', lineHeight: 1.65, margin: 0, fontStyle: 'italic' }}>
                    &ldquo;{ex.prompt}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── CTA ── */}
          <div style={{
            borderRadius: 24, padding: '44px 36px', textAlign: 'center', position: 'relative', overflow: 'hidden',
            background: 'linear-gradient(160deg, rgba(124,58,237,0.12) 0%, rgba(14,14,20,0.97) 60%)',
            border: '1px solid rgba(124,58,237,0.2)',
          }}>
            <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 300, height: 1, background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.6), transparent)' }} />
            <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '60%', height: 100, background: 'radial-gradient(ellipse, rgba(168,85,247,0.14) 0%, transparent 70%)', filter: 'blur(20px)', pointerEvents: 'none' }} />

            <div style={{ position: 'relative' }}>
              <h2 style={{ fontSize: 'clamp(20px, 3.5vw, 26px)', fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.025em', marginBottom: 10, lineHeight: 1.25 }}>
                Assez lu — place à la{' '}
                <span style={{ background: 'linear-gradient(135deg,#A855F7,#E879F9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  création
                </span>
              </h2>
              <p style={{ fontSize: 14, color: 'rgba(240,240,255,0.4)', marginBottom: 28, lineHeight: 1.7 }}>
                Paiement en DZD · Pas d&apos;abonnement · Activation par WhatsApp sous 24h
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Link href="/signup" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 28px', borderRadius: 12, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', color: '#fff', fontWeight: 700, fontSize: 14, textDecoration: 'none', boxShadow: '0 0 28px rgba(124,58,237,0.4)' }}>
                    <Zap style={{ width: 15, height: 15 }} fill="currentColor" />
                    Générer une vidéo
                  </Link>
                  <Link href="/signup?redirect=photo" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 28px', borderRadius: 12, background: 'linear-gradient(135deg,#E879F9,#C084FC)', color: '#fff', fontWeight: 700, fontSize: 14, textDecoration: 'none', boxShadow: '0 0 24px rgba(232,121,249,0.35)' }}>
                    <Wand2 style={{ width: 15, height: 15 }} />
                    Générer une photo
                  </Link>
                </div>
                <Link href="/tarifs" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'rgba(240,240,255,0.35)', textDecoration: 'none' }}>
                  <MessageCircle style={{ width: 13, height: 13 }} />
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
