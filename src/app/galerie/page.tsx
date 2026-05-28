import Link from 'next/link';
import { PublicHeader } from '@/components/public-header';
import { LayoutGrid, ArrowDown } from 'lucide-react';

export const metadata = { title: 'Galerie — DinarStudio', description: 'Découvrez les créations de la communauté DinarStudio' };

const SKELETONS = Array.from({ length: 9 });

export default function GaleriePage() {
  return (
    <div style={{ minHeight: '100vh', background: '#050508' }}>
      <PublicHeader />

      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '110px 24px 80px' }}>

        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 14px', borderRadius: 99, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)', marginBottom: 24 }}>
            <LayoutGrid style={{ width: 12, height: 12, color: '#A855F7' }} />
            <span style={{ fontSize: 10, fontWeight: 700, color: '#A855F7', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Bientôt disponible</span>
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.025em', marginBottom: 16, lineHeight: 1.2 }}>
            Galerie de créations
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(240,240,255,0.45)', maxWidth: 520, margin: '0 auto 32px', lineHeight: 1.7 }}>
            La galerie communautaire sera bientôt disponible. Découvrez dès maintenant
            ce que vous pouvez créer avec DinarStudio.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/#exemples"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 22px', borderRadius: 10, background: 'linear-gradient(135deg,#7C3AED,#A855F7)', color: '#fff', fontWeight: 600, fontSize: 13, textDecoration: 'none', boxShadow: '0 0 20px rgba(124,58,237,0.3)' }}
            >
              <ArrowDown style={{ width: 14, height: 14 }} />
              Voir les exemples
            </Link>
            <Link
              href="/app/generate"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 22px', borderRadius: 10, background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.2)', color: 'rgba(240,240,255,0.7)', fontWeight: 600, fontSize: 13, textDecoration: 'none' }}
            >
              Créer ma vidéo
            </Link>
          </div>
        </div>

        {/* Skeleton grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }} className="sm:grid-cols-3 grid-cols-1">
          {SKELETONS.map((_, i) => (
            <div
              key={i}
              style={{
                aspectRatio: '9/16',
                borderRadius: 16,
                background: 'linear-gradient(160deg, rgba(124,58,237,0.06) 0%, rgba(14,14,20,0.8) 100%)',
                border: '1px solid rgba(124,58,237,0.07)',
                animation: `glow-pulse ${1.8 + (i % 3) * 0.3}s ease-in-out infinite`,
                animationDelay: `${i * 0.1}s`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{
                position: 'absolute', bottom: 12, left: 12, right: 12,
                height: 10, borderRadius: 99,
                background: 'rgba(124,58,237,0.08)',
                animation: 'glow-pulse 2s ease-in-out infinite',
              }} />
            </div>
          ))}
        </div>

        <p style={{ textAlign: 'center', marginTop: 32, fontSize: 12, color: 'rgba(240,240,255,0.2)' }}>
          Les créations de la communauté apparaîtront ici
        </p>
      </main>
    </div>
  );
}
