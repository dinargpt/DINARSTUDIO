import Link from 'next/link';
import { Zap, ArrowRight, Image as ImageIcon, Wand2, ShoppingBag, Share2, User, Palette, Check, Sparkles } from 'lucide-react';
import { PHOTO_COSTS, IMAGE_TO_IMAGE_COSTS } from '@/config/credit-costs';

export const metadata = {
  title: 'Génération Photo IA — DinarStudio',
  description: "Crée des photos professionnelles par IA en quelques secondes. Flux Schnell, Dev, Pro & Ultra. Paiement en Dinars algériens, sans abonnement.",
};

const PHOTO_MODELS = [
  {
    id: 'flux-schnell',
    emoji: '⚡',
    name: 'Flux Schnell',
    tag: 'Rapide',
    tagColor: '#34d399',
    tagBg: 'rgba(52,211,153,0.12)',
    tagBorder: 'rgba(52,211,153,0.25)',
    desc: 'Ultra-rapide. Idéal pour tester des idées et générer des variations en quelques secondes.',
    cost: PHOTO_COSTS['flux-schnell'],
    i2iCost: null,
    highlights: ['Génération en ~5s', 'Idéal pour itérations', 'Qualité correcte'],
  },
  {
    id: 'flux-dev',
    emoji: '🖼️',
    name: 'Flux Dev',
    tag: 'Recommandé',
    tagColor: '#A855F7',
    tagBg: 'rgba(168,85,247,0.12)',
    tagBorder: 'rgba(168,85,247,0.3)',
    desc: 'Meilleur rapport qualité/prix. Détails riches, couleurs fidèles, image-to-image inclus.',
    cost: PHOTO_COSTS['flux-dev'],
    i2iCost: IMAGE_TO_IMAGE_COSTS['flux-dev'],
    highlights: ['Haute qualité', 'Image-to-image inclus', 'Génération en ~15s'],
    popular: true,
  },
  {
    id: 'flux-pro',
    emoji: '💎',
    name: 'Flux Pro',
    tag: 'Pro',
    tagColor: '#E879F9',
    tagBg: 'rgba(232,121,249,0.12)',
    tagBorder: 'rgba(232,121,249,0.3)',
    desc: 'Qualité maximale pour productions professionnelles. Photoréalisme et fidélité exceptionnelle.',
    cost: PHOTO_COSTS['flux-pro'],
    i2iCost: IMAGE_TO_IMAGE_COSTS['flux-pro'],
    highlights: ['Photoréalisme', 'Image-to-image avancé', 'Qualité studio'],
  },
  {
    id: 'flux-ultra',
    emoji: '🌟',
    name: 'Flux Pro Ultra',
    tag: 'Ultra',
    tagColor: '#818CF8',
    tagBg: 'rgba(129,140,248,0.12)',
    tagBorder: 'rgba(129,140,248,0.3)',
    desc: "Le summum. Résolution maximale, rendu exceptionnel pour productions haut de gamme.",
    cost: PHOTO_COSTS['flux-pro-ultra'],
    i2iCost: null,
    highlights: ['Résolution maximale', 'Qualité haut de gamme', 'Génération en ~30s'],
  },
];

const USE_CASES = [
  {
    icon: ShoppingBag,
    title: 'E-commerce',
    desc: 'Photos produits sur fond blanc, mise en scène lifestyle, packshots professionnels.',
    examples: ['Photo produit isolé', 'Mise en situation', 'Variation de coloris'],
    color: '#A855F7',
    glow: 'rgba(168,85,247,0.1)',
  },
  {
    icon: Share2,
    title: 'Réseaux sociaux',
    desc: 'Visuels pour Instagram, Facebook, TikTok. Formats carrés, portrait ou paysage.',
    examples: ['Post Instagram', 'Story verticale', 'Bannière Facebook'],
    color: '#E879F9',
    glow: 'rgba(232,121,249,0.1)',
  },
  {
    icon: User,
    title: 'Avatars & Portraits',
    desc: "Portraits professionnels, avatars IA, photos de profil LinkedIn ou réseaux.",
    examples: ['Photo de profil', 'Portrait pro', 'Avatar stylisé'],
    color: '#67e8f9',
    glow: 'rgba(103,232,249,0.08)',
  },
  {
    icon: Palette,
    title: 'Design & Créatif',
    desc: 'Illustrations, concepts visuels, arrière-plans, textures pour vos projets.',
    examples: ['Illustration IA', 'Fond personnalisé', 'Concept art'],
    color: '#818CF8',
    glow: 'rgba(129,140,248,0.1)',
  },
];

const ARGUMENTS = [
  { icon: Zap,       title: 'Résultats en secondes',        desc: 'De 5 à 30 secondes selon le modèle choisi. Pas de file d\'attente.' },
  { icon: Wand2,     title: 'Image-to-image',               desc: 'Transformez une photo existante en gardant la structure. Idéal pour les retouches.' },
  { icon: ImageIcon, title: '4 modèles Flux disponibles',   desc: 'Du plus rapide au plus précis. Choisissez selon votre usage et votre budget.' },
  { icon: Sparkles,  title: 'Droits commerciaux inclus',    desc: 'Toutes vos créations vous appartiennent. Utilisez-les librement.' },
];

export default function PhotoPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#050508' }}>
      <main className="pt-24">

        {/* ── Hero ── */}
        <section style={{ position: 'relative', overflow: 'hidden', padding: '72px 0 80px', textAlign: 'center' }}>
          {/* Background glows */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <div style={{ position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)', width: 800, height: 500, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(232,121,249,0.1) 0%, transparent 70%)', filter: 'blur(60px)' }} />
            <div style={{ position: 'absolute', top: 0, left: '30%', width: 400, height: 300, background: 'radial-gradient(ellipse, rgba(168,85,247,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }} />
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(168,85,247,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.03) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
          </div>

          <div style={{ position: 'relative', maxWidth: 720, margin: '0 auto', padding: '0 24px' }}>
            {/* Badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 16px', borderRadius: 99, background: 'rgba(232,121,249,0.08)', border: '1px solid rgba(232,121,249,0.25)', marginBottom: 28 }}>
              <ImageIcon style={{ width: 13, height: 13, color: '#E879F9' }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: '#E879F9', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Génération Photo IA</span>
              <span style={{ fontSize: 9, fontWeight: 700, padding: '1px 6px', borderRadius: 4, background: 'linear-gradient(135deg,#A855F7,#E879F9)', color: '#fff' }}>4 modèles</span>
            </div>

            {/* H1 */}
            <h1 style={{ fontSize: 'clamp(30px, 5vw, 52px)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 20, color: '#f0f0ff' }}>
              Des photos{' '}
              <span style={{ background: 'linear-gradient(135deg, #E879F9 0%, #C084FC 50%, #818CF8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                professionnelles par IA
              </span>
              <br />en quelques secondes
            </h1>

            <p style={{ fontSize: 17, color: 'rgba(240,240,255,0.5)', lineHeight: 1.7, marginBottom: 36, maxWidth: 560, margin: '0 auto 36px' }}>
              E-commerce, réseaux sociaux, avatars, design créatif — crée n&apos;importe quel visuel et paie en Dinars algériens.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link
                href="/signup?redirect=photo"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '13px 28px', borderRadius: 13, background: 'linear-gradient(135deg, #A855F7 0%, #E879F9 100%)', color: '#fff', fontWeight: 700, fontSize: 15, textDecoration: 'none', boxShadow: '0 0 32px rgba(232,121,249,0.4)', transition: 'transform 0.15s, box-shadow 0.15s' }}
              >
                <Wand2 style={{ width: 17, height: 17 }} />
                Générer une photo
                <ArrowRight style={{ width: 15, height: 15 }} />
              </Link>
              <Link
                href="/tarifs"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 24px', borderRadius: 13, background: 'rgba(168,85,247,0.07)', border: '1px solid rgba(168,85,247,0.2)', color: 'rgba(240,240,255,0.6)', fontWeight: 600, fontSize: 15, textDecoration: 'none' }}
              >
                Voir les tarifs
              </Link>
            </div>

            {/* Trust pills */}
            <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap', marginTop: 28 }}>
              {['Dès 5 crédits / image', 'Résultats en 5–30s', 'Droits commerciaux inclus'].map(t => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'rgba(240,240,255,0.35)' }}>
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#22c55e' }} />
                  {t}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Cas d'usage ── */}
        <section style={{ maxWidth: 1000, margin: '0 auto', padding: '0 24px 80px' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.02em', marginBottom: 10 }}>
              Pour tous vos besoins créatifs
            </h2>
            <p style={{ fontSize: 14, color: 'rgba(240,240,255,0.35)' }}>
              Un outil, des dizaines de cas d&apos;usage
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
            {USE_CASES.map(uc => {
              const Icon = uc.icon;
              return (
                <div
                  key={uc.title}
                  style={{ borderRadius: 18, padding: '22px 20px', background: `linear-gradient(145deg, ${uc.glow} 0%, rgba(14,14,20,0.97) 60%)`, border: '1px solid rgba(168,85,247,0.1)', transition: 'transform 0.2s, box-shadow 0.2s' }}
                >
                  <div style={{ width: 40, height: 40, borderRadius: 11, background: `${uc.glow}`, border: `1px solid ${uc.color}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <Icon style={{ width: 18, height: 18, color: uc.color }} />
                  </div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f0f0ff', marginBottom: 8 }}>{uc.title}</h3>
                  <p style={{ fontSize: 12, color: 'rgba(240,240,255,0.45)', lineHeight: 1.65, marginBottom: 14 }}>{uc.desc}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {uc.examples.map(ex => (
                      <div key={ex} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'rgba(240,240,255,0.35)' }}>
                        <div style={{ width: 3, height: 3, borderRadius: '50%', background: uc.color, flexShrink: 0 }} />
                        {ex}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Modèles ── */}
        <section style={{ background: 'rgba(168,85,247,0.03)', borderTop: '1px solid rgba(168,85,247,0.07)', borderBottom: '1px solid rgba(168,85,247,0.07)', padding: '72px 0' }}>
          <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 24px' }}>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <h2 style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.02em', marginBottom: 10 }}>
                4 modèles Flux — du plus rapide au plus précis
              </h2>
              <p style={{ fontSize: 14, color: 'rgba(240,240,255,0.35)' }}>
                Choisissez selon votre usage et votre budget en crédits
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
              {PHOTO_MODELS.map(model => (
                <div
                  key={model.id}
                  style={{ borderRadius: 18, padding: '22px 20px', background: model.popular ? 'linear-gradient(160deg, rgba(168,85,247,0.1) 0%, rgba(14,14,20,0.97) 60%)' : 'rgba(14,14,20,0.8)', border: `1px solid ${model.popular ? 'rgba(168,85,247,0.28)' : 'rgba(168,85,247,0.1)'}`, position: 'relative' }}
                >
                  {model.popular && (
                    <div style={{ position: 'absolute', top: -10, right: 14, display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 9px', borderRadius: 99, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', fontSize: 9, fontWeight: 700, color: '#fff' }}>
                      <Zap style={{ width: 8, height: 8 }} fill="currentColor" />
                      Recommandé
                    </div>
                  )}

                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <span style={{ fontSize: 24 }}>{model.emoji}</span>
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 700, color: '#f0f0ff', margin: 0 }}>{model.name}</p>
                      <span style={{ fontSize: 10, fontWeight: 700, padding: '1px 7px', borderRadius: 99, background: model.tagBg, border: `1px solid ${model.tagBorder}`, color: model.tagColor }}>{model.tag}</span>
                    </div>
                  </div>

                  <p style={{ fontSize: 12, color: 'rgba(240,240,255,0.45)', lineHeight: 1.65, marginBottom: 14 }}>{model.desc}</p>

                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 16px', display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {model.highlights.map(h => (
                      <li key={h} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'rgba(240,240,255,0.4)' }}>
                        <Check style={{ width: 10, height: 10, color: model.tagColor, flexShrink: 0 }} />
                        {h}
                      </li>
                    ))}
                  </ul>

                  {/* Costs */}
                  <div style={{ paddingTop: 12, borderTop: '1px solid rgba(168,85,247,0.08)', display: 'flex', flexDirection: 'column', gap: 5 }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 9px', borderRadius: 99, background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.2)' }}>
                        <Zap style={{ width: 9, height: 9, color: '#A855F7' }} />
                        <span style={{ fontSize: 12, fontWeight: 700, color: '#A855F7' }}>{model.cost} cr</span>
                      </div>
                      <span style={{ fontSize: 11, color: 'rgba(240,240,255,0.3)' }}>par image</span>
                    </div>
                    {model.i2iCost && (
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 9px', borderRadius: 99, background: 'rgba(232,121,249,0.08)', border: '1px solid rgba(232,121,249,0.2)' }}>
                          <Wand2 style={{ width: 9, height: 9, color: '#E879F9' }} />
                          <span style={{ fontSize: 12, fontWeight: 700, color: '#E879F9' }}>{model.i2iCost} cr</span>
                        </div>
                        <span style={{ fontSize: 11, color: 'rgba(240,240,255,0.3)' }}>image-to-image</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Arguments ── */}
        <section style={{ maxWidth: 900, margin: '0 auto', padding: '72px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.02em', marginBottom: 10 }}>
              Pourquoi DinarStudio pour vos photos IA ?
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
            {ARGUMENTS.map(arg => {
              const Icon = arg.icon;
              return (
                <div key={arg.title} style={{ borderRadius: 16, padding: '20px 18px', background: 'rgba(168,85,247,0.04)', border: '1px solid rgba(168,85,247,0.1)' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                    <Icon style={{ width: 16, height: 16, color: '#A855F7' }} />
                  </div>
                  <h3 style={{ fontSize: 13, fontWeight: 700, color: '#f0f0ff', marginBottom: 6 }}>{arg.title}</h3>
                  <p style={{ fontSize: 12, color: 'rgba(240,240,255,0.4)', lineHeight: 1.65 }}>{arg.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── CTA final ── */}
        <section style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px 96px' }}>
          <div style={{ borderRadius: 24, padding: '52px 40px', textAlign: 'center', position: 'relative', overflow: 'hidden', background: 'linear-gradient(160deg, rgba(232,121,249,0.1) 0%, rgba(14,14,20,0.97) 60%)', border: '1px solid rgba(232,121,249,0.2)' }}>
            <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 320, height: 1, background: 'linear-gradient(90deg, transparent, rgba(232,121,249,0.6), transparent)' }} />
            <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '70%', height: 100, background: 'radial-gradient(ellipse, rgba(232,121,249,0.12) 0%, transparent 70%)', filter: 'blur(20px)', pointerEvents: 'none' }} />

            <div style={{ position: 'relative' }}>
              <h2 style={{ fontSize: 'clamp(20px, 3.5vw, 26px)', fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.025em', marginBottom: 10, lineHeight: 1.25 }}>
                Prêt à créer vos premières photos IA ?
              </h2>
              <p style={{ fontSize: 14, color: 'rgba(240,240,255,0.4)', marginBottom: 28, lineHeight: 1.7 }}>
                Inscription gratuite · Packs de crédits en DZD · Activation par WhatsApp
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link
                  href="/signup?redirect=photo"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 28px', borderRadius: 12, background: 'linear-gradient(135deg,#A855F7,#E879F9)', color: '#fff', fontWeight: 700, fontSize: 14, textDecoration: 'none', boxShadow: '0 0 28px rgba(232,121,249,0.35)' }}
                >
                  <Wand2 style={{ width: 15, height: 15 }} />
                  Créer une photo maintenant
                </Link>
                <Link
                  href="/modeles"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 24px', borderRadius: 12, background: 'rgba(168,85,247,0.06)', border: '1px solid rgba(168,85,247,0.2)', color: 'rgba(240,240,255,0.6)', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}
                >
                  Voir tous les modèles
                  <ArrowRight style={{ width: 14, height: 14 }} />
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
