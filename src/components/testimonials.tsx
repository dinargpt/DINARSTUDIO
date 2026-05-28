import { Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    initials:  'AK',
    name:      'Amira K.',
    role:      'Content Creator · Alger',
    color:     '#A855F7',
    bg:        'rgba(168,85,247,0.15)',
    quote:     'DinarStudio a transformé ma façon de créer du contenu. Qualité pro en quelques clics — mes clients ne croient pas que c\'est de l\'IA.',
  },
  {
    initials:  'KB',
    name:      'Karim B.',
    role:      'Agence digitale · Oran',
    color:     '#22d3ee',
    bg:        'rgba(6,182,212,0.15)',
    quote:     'Enfin une solution qui accepte le paiement en dinars. Plus besoin de cartes internationales ou de VPN. Simple, rapide, efficace.',
  },
  {
    initials:  'ND',
    name:      'Nassim D.',
    role:      'Freelance vidéaste · Sétif',
    color:     '#4ade80',
    bg:        'rgba(34,197,94,0.15)',
    quote:     'Les vidéos générées sont tellement réalistes que mes clients pensent que j\'ai tourné avec une vraie équipe de production.',
  },
];

function Stars() {
  return (
    <div style={{ display: 'flex', gap: 3, marginBottom: 14 }}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} style={{ width: 14, height: 14, color: '#fbbf24' }} fill="#fbbf24" />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
      <div className="text-center mb-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-3" style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}>
          Ce que disent nos créateurs
        </h2>
        <p className="text-sm" style={{ color: 'var(--text-dim)' }}>
          Des créateurs algériens qui ont transformé leur workflow
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.name}
            style={{
              borderRadius: 20,
              padding: '24px 22px',
              background: 'rgba(20,15,35,0.4)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(124,58,237,0.14)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
              display: 'flex',
              flexDirection: 'column',
              gap: 0,
              transition: 'border-color 0.2s, transform 0.2s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(124,58,237,0.3)';
              (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(124,58,237,0.14)';
              (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
            }}
          >
            <Stars />

            <p style={{ fontSize: 14, color: 'var(--text-dim)', lineHeight: 1.7, fontStyle: 'italic', flex: 1, marginBottom: 20 }}>
              &ldquo;{t.quote}&rdquo;
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {/* Avatar initiales */}
              <div style={{
                width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
                background: t.bg,
                border: `1.5px solid ${t.color}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: t.color }}>
                  {t.initials}
                </span>
              </div>
              <div>
                <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 2 }}>{t.name}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
