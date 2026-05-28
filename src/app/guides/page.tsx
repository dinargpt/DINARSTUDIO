import Link from 'next/link';
import { PublicHeader } from '@/components/public-header';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';

export const metadata = { title: 'Guides — DinarStudio', description: 'Guides et tutoriels pour maîtriser la génération vidéo IA' };

const GUIDES = [
  { title: 'Comment écrire le prompt parfait',           desc: 'Techniques et structures pour obtenir exactement la vidéo que vous voulez.', time: '5 min', badge: 'Essentiel', badgeColor: '#A855F7' },
  { title: 'Optimiser la qualité de vos vidéos',         desc: 'Choisir le bon modèle, la bonne durée et les bons paramètres selon votre projet.', time: '4 min', badge: 'Technique', badgeColor: '#22d3ee' },
  { title: 'Créer des vidéos pour les réseaux sociaux',  desc: 'Format 9:16, durées optimales, hooks accrocheurs pour TikTok, Reels et Shorts.', time: '6 min', badge: 'Marketing', badgeColor: '#fbbf24' },
  { title: 'Utiliser les styles et présets',             desc: 'Tirer le meilleur des présets disponibles et créer vos propres templates.', time: '3 min', badge: 'Créativité', badgeColor: '#4ade80' },
  { title: 'Gagner du temps avec les modèles IA',        desc: 'Workflows pro pour les agences : batch, templates, organisation de projets.', time: '7 min', badge: 'Pro', badgeColor: '#f87171' },
];

export default function GuidesPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#050508' }}>
      <PublicHeader />

      <main style={{ maxWidth: 800, margin: '0 auto', padding: '110px 24px 80px' }}>

        {/* Hero */}
        <div style={{ marginBottom: 56 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 14px', borderRadius: 99, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)', marginBottom: 24 }}>
            <BookOpen style={{ width: 12, height: 12, color: '#A855F7' }} />
            <span style={{ fontSize: 10, fontWeight: 700, color: '#A855F7', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Bientôt disponible</span>
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.025em', marginBottom: 16, lineHeight: 1.2 }}>
            Guides & Tutoriels
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(240,240,255,0.45)', maxWidth: 500, lineHeight: 1.7 }}>
            Nos guides pour maîtriser la génération vidéo IA arrivent bientôt.
            En attendant, explorez les guides à venir ci-dessous.
          </p>
        </div>

        {/* Guide list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 48 }}>
          {GUIDES.map((guide, i) => (
            <div
              key={i}
              style={{
                display: 'flex', alignItems: 'center', gap: 16,
                padding: '18px 20px', borderRadius: 14,
                background: 'rgba(124,58,237,0.04)',
                border: '1px solid rgba(124,58,237,0.1)',
                opacity: 0.7,
                cursor: 'default',
              }}
            >
              {/* Index */}
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'rgba(168,85,247,0.7)' }}>{i + 1}</span>
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: 'rgba(240,240,255,0.7)' }}>{guide.title}</span>
                  <span style={{
                    fontSize: 9, fontWeight: 700, padding: '1px 7px', borderRadius: 99,
                    background: `${guide.badgeColor}1a`, color: guide.badgeColor,
                    border: `1px solid ${guide.badgeColor}33`,
                    textTransform: 'uppercase', letterSpacing: '0.07em',
                  }}>
                    {guide.badge}
                  </span>
                </div>
                <p style={{ fontSize: 12, color: 'rgba(240,240,255,0.35)', margin: 0, lineHeight: 1.5 }}>{guide.desc}</p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                <Clock style={{ width: 11, height: 11, color: 'rgba(240,240,255,0.25)' }} />
                <span style={{ fontSize: 11, color: 'rgba(240,240,255,0.25)', whiteSpace: 'nowrap' }}>{guide.time}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <Link
            href="/app/generate"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 26px', borderRadius: 10, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', color: '#fff', fontWeight: 600, fontSize: 14, textDecoration: 'none', boxShadow: '0 0 20px rgba(124,58,237,0.3)' }}
          >
            Commencer à créer
            <ArrowRight style={{ width: 15, height: 15 }} />
          </Link>
        </div>
      </main>
    </div>
  );
}
