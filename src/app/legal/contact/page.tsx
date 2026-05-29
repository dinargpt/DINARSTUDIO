import Link from 'next/link';
import { MessageCircle, Mail, Clock, MapPin } from 'lucide-react';

export const metadata = { title: 'Contact — DinarStudio' };

const WHATSAPP_URL = 'https://wa.me/213770566670?text=Bonjour%20DinarStudio%2C%20j%27ai%20une%20question.';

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
          Notre équipe répond rapidement. Pour toute question ou activation de compte, WhatsApp est le canal le plus rapide.
        </p>
      </div>

      {/* WhatsApp primary CTA */}
      <Link
        href={WHATSAPP_URL}
        target="_blank" rel="noreferrer"
        style={{
          display: 'flex', alignItems: 'center', gap: 16,
          padding: '22px 24px', borderRadius: 18, marginBottom: 16,
          background: 'linear-gradient(135deg, rgba(34,197,94,0.12), rgba(21,128,61,0.08))',
          border: '1px solid rgba(34,197,94,0.28)',
          textDecoration: 'none',
          transition: 'border-color 0.15s, background 0.15s',
        }}
      >
        <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <MessageCircle style={{ width: 22, height: 22, color: '#4ade80' }} />
        </div>
        <div style={{ flex: 1 }}>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#f0f0ff', marginBottom: 3 }}>WhatsApp</p>
          <p style={{ margin: 0, fontSize: 13, color: '#4ade80', fontWeight: 600 }}>+213 770 566 670</p>
          <p style={{ margin: 0, fontSize: 12, color: 'rgba(240,240,255,0.35)', marginTop: 2 }}>Activation de compte · Questions · Support</p>
        </div>
        <div style={{ fontSize: 12, fontWeight: 700, padding: '5px 12px', borderRadius: 8, background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.25)', color: '#4ade80', whiteSpace: 'nowrap' }}>
          Réponse &lt; 24h
        </div>
      </Link>

      {/* Contact cards grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12, marginBottom: 36 }}>
        {[
          { icon: Mail, title: 'Email général', value: 'contact@dinarstudio.com', desc: 'Réponse sous 48h', href: 'mailto:contact@dinarstudio.com' },
          { icon: Mail, title: 'Support technique', value: 'support@dinarstudio.com', desc: 'Bugs & problèmes', href: 'mailto:support@dinarstudio.com' },
          { icon: Mail, title: 'Partenariats', value: 'business@dinarstudio.com', desc: 'Agences & entreprises', href: 'mailto:business@dinarstudio.com' },
        ].map(c => {
          const Icon = c.icon;
          return (
            <div key={c.title} style={{ padding: '18px 20px', borderRadius: 14, background: 'rgba(124,58,237,0.05)', border: '1px solid rgba(124,58,237,0.1)' }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                <Icon style={{ width: 15, height: 15, color: '#A855F7' }} />
              </div>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#f0f0ff', marginBottom: 4 }}>{c.title}</p>
              <a href={c.href} style={{ fontSize: 12, color: '#A855F7', textDecoration: 'none', display: 'block', marginBottom: 3 }}>{c.value}</a>
              <p style={{ fontSize: 11, color: 'rgba(240,240,255,0.3)' }}>{c.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Hours + location */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
        <div style={{ padding: '20px 22px', borderRadius: 14, background: 'rgba(124,58,237,0.05)', border: '1px solid rgba(124,58,237,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Clock style={{ width: 14, height: 14, color: '#A855F7' }} />
            <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: '#f0f0ff' }}>Horaires de support</p>
          </div>
          <p style={{ fontSize: 12, color: 'rgba(240,240,255,0.45)', lineHeight: 1.7 }}>
            Dim – Jeu : 9h00 – 18h00<br />
            Ven – Sam : WhatsApp uniquement<br />
            <span style={{ color: 'rgba(240,240,255,0.3)' }}>Heure d&apos;Alger (GMT+1)</span>
          </p>
        </div>
        <div style={{ padding: '20px 22px', borderRadius: 14, background: 'rgba(124,58,237,0.05)', border: '1px solid rgba(124,58,237,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <MapPin style={{ width: 14, height: 14, color: '#A855F7' }} />
            <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: '#f0f0ff' }}>Localisation</p>
          </div>
          <p style={{ fontSize: 12, color: 'rgba(240,240,255,0.45)', lineHeight: 1.7 }}>
            DinarStudio<br />
            Algérie<br />
            <span style={{ color: 'rgba(240,240,255,0.3)' }}>Plateforme 100% algérienne</span>
          </p>
        </div>
      </div>
    </>
  );
}
