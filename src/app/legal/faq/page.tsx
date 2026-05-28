import { FaqAccordion } from './faq-accordion';

export const metadata = { title: 'FAQ — DinarStudio', description: 'Questions fréquentes sur DinarStudio' };

export default function FAQPage() {
  return (
    <>
      <div style={{ marginBottom: 48 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '3px 12px', borderRadius: 99, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)', marginBottom: 20 }}>
          <span style={{ fontSize: 10, fontWeight: 700, color: '#A855F7', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Support</span>
        </div>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.02em', marginBottom: 12 }}>
          Questions fréquentes
        </h1>
        <p style={{ fontSize: 14, color: 'rgba(240,240,255,0.45)' }}>
          Tout ce que vous devez savoir sur DinarStudio.
        </p>
      </div>

      <FaqAccordion />
    </>
  );
}
