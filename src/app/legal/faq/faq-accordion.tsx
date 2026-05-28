'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  { q: 'Comment fonctionnent les crédits ?',             a: 'Chaque génération vidéo consomme des crédits selon la durée et la qualité choisies. Standard 5s = 1 crédit, Pro 10s = 4 crédits. Vos crédits sont renouvelés chaque mois selon votre abonnement.' },
  { q: 'Combien de temps prend une génération ?',        a: 'En général entre 30 et 90 secondes selon le modèle et la charge du serveur. Vous recevez une notification dès que votre vidéo est prête dans votre galerie.' },
  { q: 'Les vidéos expirent-elles ?',                    a: 'Oui, les vidéos sont conservées 30 jours après leur génération. Nous vous recommandons de les télécharger dans les jours suivant la création.' },
  { q: 'Puis-je utiliser les vidéos commercialement ?',  a: "Oui, vous avez tous les droits d'utilisation commerciale sur les vidéos que vous générez. Vous pouvez les publier, les vendre ou les intégrer dans des projets clients." },
  { q: 'Quels moyens de paiement sont acceptés ?',       a: 'Nous acceptons la carte CIB, Edahabia et Chargily Pay. Tous les paiements sont traités en dinars algériens (DZD), sans conversion de devises.' },
  { q: 'Comment annuler mon abonnement ?',               a: "Vous pouvez annuler à tout moment depuis la page Mon Compte → Abonnement. L'annulation prend effet à la fin de la période en cours. Vos crédits restants restent utilisables jusqu'à expiration." },
  { q: 'Mon prompt est en arabe, ça marche ?',           a: "Actuellement les modèles IA donnent de meilleurs résultats avec des prompts en français ou en anglais. Nous travaillons à améliorer le support de l'arabe." },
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
