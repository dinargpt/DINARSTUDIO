export const metadata = { title: 'Contact — DinarStudio' };

export default function ContactPage() {
  return (
    <>
      <div style={{ marginBottom: 48 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '3px 12px', borderRadius: 99, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)', marginBottom: 20 }}>
          <span style={{ fontSize: 10, fontWeight: 700, color: '#A855F7', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Support</span>
        </div>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.02em', marginBottom: 12 }}>
          Nous contacter
        </h1>
        <p style={{ fontSize: 14, color: 'rgba(240,240,255,0.45)', lineHeight: 1.7 }}>
          Notre équipe est disponible pour répondre à vos questions.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16, marginBottom: 48 }}>
        {[
          { icon: '✉️', title: 'Email', value: 'contact@dinarstudio.com', desc: 'Réponse sous 24h' },
          { icon: '💬', title: 'Support technique', value: 'support@dinarstudio.com', desc: 'Bugs et problèmes' },
          { icon: '🤝', title: 'Partenariats', value: 'business@dinarstudio.com', desc: 'Agences & entreprises' },
        ].map(c => (
          <div key={c.title} style={{ padding: '20px 22px', borderRadius: 16, background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.12)' }}>
            <div style={{ fontSize: 28, marginBottom: 12 }}>{c.icon}</div>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#f0f0ff', marginBottom: 4 }}>{c.title}</p>
            <a href={`mailto:${c.value}`} style={{ fontSize: 13, color: '#A855F7', textDecoration: 'none', display: 'block', marginBottom: 4 }}>{c.value}</a>
            <p style={{ fontSize: 11, color: 'rgba(240,240,255,0.35)' }}>{c.desc}</p>
          </div>
        ))}
      </div>

      <div style={{ padding: '24px 28px', borderRadius: 16, background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)' }}>
        <p style={{ fontSize: 13, fontWeight: 600, color: '#4ade80', marginBottom: 6 }}>⏰ Horaires de support</p>
        <p style={{ fontSize: 13, color: 'rgba(240,240,255,0.5)', lineHeight: 1.7 }}>
          Dimanche – Jeudi : 9h00 – 18h00 (heure d&apos;Alger, GMT+1)<br />
          Vendredi – Samedi : Support email uniquement
        </p>
      </div>
    </>
  );
}
