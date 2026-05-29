'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  { q: 'Comment fonctionnent les crédits ?',             a: 'Chaque génération consomme des crédits selon le type et la qualité. Vidéo Kling Standard 5s = 400 crédits, Kling Pro 5s = 1 000 crédits. Image Flux Dev = 20 crédits, Flux Pro = 35 crédits. Consultez la page Tarifs pour le détail complet.' },
  { q: 'Combien de temps prend une génération ?',        a: 'Une vidéo est prête en général entre 1 et 3 minutes. Une image Flux est générée en 10 à 30 secondes. Vous êtes notifié en temps réel dès que votre création est disponible dans la galerie.' },
  { q: 'Les vidéos et images expirent-elles ?',          a: 'Oui, les créations sont conservées 30 jours après leur génération. Nous vous recommandons de les télécharger rapidement.' },
  { q: 'Puis-je utiliser les vidéos commercialement ?',  a: "Oui, vous avez tous les droits d'utilisation commerciale sur les vidéos et images que vous générez. Vous pouvez les publier, les vendre ou les intégrer dans des projets clients." },
  { q: 'Comment acheter des crédits ?',                  a: 'Le paiement se fait par virement CIB ou Edahabia. Choisissez un pack sur la page Tarifs, cliquez sur « J\'ai payé » pour nous envoyer un message WhatsApp avec votre email et le plan choisi. Notre équipe active vos crédits sous 24h.' },
  { q: 'Les crédits ont-ils une date d\'expiration ?',   a: "Non, les crédits achetés n'expirent pas. Vous les utilisez à votre rythme, sans contrainte de date." },
  { q: 'Mon prompt est en arabe, ça marche ?',           a: "Les modèles IA donnent de meilleurs résultats avec des prompts en français ou en anglais. Vous pouvez essayer l'arabe, mais la qualité peut varier selon les modèles." },
  { q: 'Que se passe-t-il si ma génération échoue ?',    a: "En cas d'échec technique, vos crédits sont automatiquement remboursés. Vous pouvez relancer la génération immédiatement." },
];

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {FAQS.map((faq, i) => (
        <div
          key={i}
          style={{
            borderRadius: 14,
            background: open === i ? 'rgba(124,58,237,0.08)' : 'rgba(124,58,237,0.03)',
            border: `1px solid ${open === i ? 'rgba(124,58,237,0.25)' : 'rgba(124,58,237,0.1)'}`,
            overflow: 'hidden',
            transition: 'border-color 0.2s, background 0.2s',
          }}
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '18px 20px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 600, color: '#f0f0ff' }}>{faq.q}</span>
            <ChevronDown style={{
              width: 16, height: 16, color: '#A855F7', flexShrink: 0, marginLeft: 12,
              transform: open === i ? 'rotate(180deg)' : 'none',
              transition: 'transform 0.2s',
            }} />
          </button>
          {open === i && (
            <div style={{ padding: '0 20px 18px', animation: 'fade-in 0.15s ease' }}>
              <p style={{ fontSize: 13, color: 'rgba(240,240,255,0.55)', lineHeight: 1.75 }}>{faq.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
