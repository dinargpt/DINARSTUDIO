'use client';

import Link from 'next/link';
import { PublicHeader } from '@/components/public-header';

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', background: '#050508' }}>
      <PublicHeader />
      <main style={{ maxWidth: 760, margin: '0 auto', padding: '100px 24px 80px' }}>
        {children}
        <div style={{ marginTop: 64, paddingTop: 32, borderTop: '1px solid rgba(124,58,237,0.1)', display: 'flex', flexWrap: 'wrap', gap: 20 }}>
          <Link href="/legal/cgu"            style={{ fontSize: 12, color: 'rgba(240,240,255,0.35)', textDecoration: 'none' }} onMouseOver={e => (e.currentTarget.style.color='#A855F7')} onMouseOut={e => (e.currentTarget.style.color='rgba(240,240,255,0.35)')}>CGU</Link>
          <Link href="/legal/confidentialite" style={{ fontSize: 12, color: 'rgba(240,240,255,0.35)', textDecoration: 'none' }} onMouseOver={e => (e.currentTarget.style.color='#A855F7')} onMouseOut={e => (e.currentTarget.style.color='rgba(240,240,255,0.35)')}>Confidentialité</Link>
          <Link href="/legal/contact"         style={{ fontSize: 12, color: 'rgba(240,240,255,0.35)', textDecoration: 'none' }} onMouseOver={e => (e.currentTarget.style.color='#A855F7')} onMouseOut={e => (e.currentTarget.style.color='rgba(240,240,255,0.35)')}>Contact</Link>
          <Link href="/legal/faq"             style={{ fontSize: 12, color: 'rgba(240,240,255,0.35)', textDecoration: 'none' }} onMouseOver={e => (e.currentTarget.style.color='#A855F7')} onMouseOut={e => (e.currentTarget.style.color='rgba(240,240,255,0.35)')}>FAQ</Link>
          <Link href="/"                      style={{ fontSize: 12, color: 'rgba(240,240,255,0.35)', textDecoration: 'none', marginLeft: 'auto' }} onMouseOver={e => (e.currentTarget.style.color='#A855F7')} onMouseOut={e => (e.currentTarget.style.color='rgba(240,240,255,0.35)')}>← Accueil</Link>
        </div>
      </main>
    </div>
  );
}
