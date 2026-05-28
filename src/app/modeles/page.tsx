import Link from 'next/link';
import { PublicHeader } from '@/components/public-header';

const MODELS = [
  { emoji: '🎬', name: 'Kling 3.0',       badge: 'Premium', desc: 'Qualité cinématique exceptionnelle. Idéal pour publicités et contenus premium.', available: true  },
  { emoji: '✨', name: 'Veo 3',            badge: 'Google',  desc: 'Modèle de Google DeepMind. Résultats photo-réalistes impressionnants.',           available: false },
  { emoji: '🌊', name: 'Seedance 1.5 Pro', badge: null,      desc: 'Mouvement naturel et fluide. Parfait pour les vidéos lifestyle et ambiance.',      available: true  },
  { emoji: '🚀', name: 'Sora 2',           badge: 'OpenAI',  desc: 'Génération longue durée avancée. Le modèle de référence d\'OpenAI.',               available: false },
  { emoji: '🎭', name: 'Wan 2.5',          badge: null,      desc: 'Style artistique polyvalent. Excellent pour contenus animés et créatifs.',          available: true  },
  { emoji: '⚡', name: 'Grok Imagine',     badge: 'xAI',     desc: 'Ultra-rapide et créatif. Idéal pour itérations rapides et exploration.',            available: false },
];

export default function ModelesPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#050508' }}>
      <PublicHeader />
      <main style={{ maxWidth: 900, margin: '0 auto', padding: '120px 24px 80px' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 14px', borderRadius: 99, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)', marginBottom: 24 }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: '#A855F7', letterSpacing: '0.08em', textTransform: 'uppercase' }}>6 modèles disponibles</span>
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 600, color: '#f0f0ff', letterSpacing: '-0.025em', marginBottom: 12 }}>
            Modèles IA
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(240,240,255,0.45)', maxWidth: 500, margin: '0 auto' }}>
            Les meilleurs modèles de génération vidéo au monde, accessibles directement depuis DinarStudio.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
          {MODELS.map((model) => (
            <div key={model.name} style={{
              borderRadius: 16, padding: 20,
              background: model.available ? 'linear-gradient(160deg, rgba(124,58,237,0.08) 0%, #0e0e14 100%)' : '#0e0e14',
              border: `1px solid ${model.available ? 'rgba(124,58,237,0.2)' : 'rgba(124,58,237,0.06)'}`,
              opacity: model.available ? 1 : 0.6,
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ fontSize: 28 }}>{model.emoji}</span>
                {model.available
                  ? <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 99, background: 'rgba(34,197,94,0.12)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.2)' }}>Disponible</span>
                  : <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 99, background: 'rgba(240,240,255,0.05)', color: 'rgba(240,240,255,0.3)', border: '1px solid rgba(240,240,255,0.08)' }}>Bientôt</span>
                }
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 15, fontWeight: 600, color: '#f0f0ff' }}>{model.name}</span>
                {model.badge && (
                  <span style={{ fontSize: 9, fontWeight: 700, padding: '1px 5px', borderRadius: 99, background: 'rgba(124,58,237,0.15)', color: '#A855F7', border: '1px solid rgba(124,58,237,0.25)' }}>
                    {model.badge}
                  </span>
                )}
              </div>
              <p style={{ fontSize: 12, color: 'rgba(240,240,255,0.45)', lineHeight: 1.6, margin: 0 }}>{model.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <Link href="/app/generate" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 24px', borderRadius: 10, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', color: '#fff', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>
            Générer avec Kling 3.0
          </Link>
        </div>
      </main>
    </div>
  );
}
