'use client';

import { Check, Zap, MessageCircle, Sparkles, Film, Image as ImageIcon, Wand2 } from 'lucide-react';
import { PLANS_V2, VIDEO_COSTS_PER_SECOND, PHOTO_COSTS, IMAGE_TO_IMAGE_COSTS } from '@/config/credit-costs';
import { cn } from '@/lib/utils';

// Replace with real WhatsApp number when ready
const WHATSAPP_NUMBER = '213770566670';

function buildWhatsAppUrl(planName: string, credits: number, price: number): string {
  const msg = encodeURIComponent(
    `Bonjour, j'ai effectué le paiement pour le plan ${planName} (${credits.toLocaleString('fr-DZ')} crédits — ${price.toLocaleString('fr-DZ')} DZD). Pouvez-vous activer mon compte ? Mon email : `
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

const COST_EXAMPLES = [
  {
    icon: Film,
    label: 'Vidéo 5s Kling Standard',
    credits: VIDEO_COSTS_PER_SECOND['kling-standard'] * 5,
  },
  {
    icon: Film,
    label: 'Vidéo 10s Kling Standard',
    credits: VIDEO_COSTS_PER_SECOND['kling-standard'] * 10,
  },
  {
    icon: Film,
    label: 'Vidéo 5s Kling Pro',
    credits: VIDEO_COSTS_PER_SECOND['kling-pro'] * 5,
  },
  {
    icon: ImageIcon,
    label: 'Photo Flux Dev',
    credits: PHOTO_COSTS['flux-dev'],
  },
  {
    icon: ImageIcon,
    label: 'Photo Flux Pro',
    credits: PHOTO_COSTS['flux-pro'],
  },
  {
    icon: Sparkles,
    label: 'Photo Flux Schnell (rapide)',
    credits: PHOTO_COSTS['flux-schnell'],
  },
  {
    icon: Wand2,
    label: 'Image-to-image Flux Dev',
    credits: IMAGE_TO_IMAGE_COSTS['flux-dev'],
  },
  {
    icon: Wand2,
    label: 'Image-to-image Flux Pro',
    credits: IMAGE_TO_IMAGE_COSTS['flux-pro'],
  },
];

const FAQS = [
  {
    q: "Comment fonctionne le paiement manuel ?",
    a: "Effectuez votre virement CIB, Edahabia ou virement bancaire vers notre compte, puis cliquez sur 'J'ai payé' pour nous envoyer un message WhatsApp avec votre confirmation. Votre compte est activé sous 24h.",
  },
  {
    q: "Qu'est-ce qu'un crédit ?",
    a: "Les crédits sont l'unité de mesure de DinarStudio. Chaque type de génération consomme un certain nombre de crédits selon la durée et la qualité.",
  },
  {
    q: "Les crédits expirent-ils ?",
    a: "Non. Vos crédits sont permanents et n'expirent pas. Utilisez-les à votre rythme.",
  },
  {
    q: "Puis-je acheter plusieurs packs ?",
    a: "Oui, vos crédits s'accumulent. Vous pouvez acheter plusieurs packs et ils s'ajouteront à votre solde.",
  },
  {
    q: "Combien de temps prend l'activation ?",
    a: "L'activation est effectuée manuellement sous 24h (souvent bien plus vite). Nous vous confirmons par WhatsApp ou email.",
  },
];

export default function TarifsPage() {
  return (
    <div className="min-h-screen" style={{ background: '#050508' }}>
      <main className="pt-24">

        {/* ── Hero ── */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6"
            style={{ border: '1px solid rgba(124,58,237,0.25)', background: 'rgba(124,58,237,0.08)' }}
          >
            <Zap className="w-3.5 h-3.5" style={{ color: '#A855F7' }} />
            <span className="text-sm font-medium" style={{ color: '#A855F7' }}>Packs de crédits en DZD</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ letterSpacing: '-0.03em' }}>
            Simple, transparent,{' '}
            <span style={{ color: '#A855F7' }}>sans abonnement</span>
          </h1>
          <p className="text-lg sm:text-xl mb-2" style={{ color: 'rgba(255,255,255,0.45)' }}>
            Achetez des crédits une fois, utilisez-les quand vous voulez.
          </p>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.25)' }}>
            Paiement CIB · Edahabia · Virement bancaire
          </p>
        </section>

        {/* ── Plans ── */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PLANS_V2.map((plan) => (
              <div
                key={plan.id}
                className="relative rounded-2xl flex flex-col"
                style={plan.popular ? {
                  border: '1px solid rgba(124,58,237,0.45)',
                  background: 'linear-gradient(160deg, rgba(124,58,237,0.12) 0%, rgba(14,14,20,0.97) 60%)',
                  boxShadow: '0 0 40px rgba(124,58,237,0.15)',
                } : {
                  border: '1px solid rgba(124,58,237,0.1)',
                  background: 'rgba(14,14,20,0.8)',
                }}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                    <div
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white"
                      style={{ background: 'linear-gradient(135deg, #7C3AED, #A855F7)' }}
                    >
                      <Zap className="w-3 h-3" fill="currentColor" />
                      Populaire
                    </div>
                  </div>
                )}

                <div className="p-6 flex-1">
                  <p className="text-xs font-semibold mb-1" style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    {plan.name}
                  </p>
                  <p className="text-xs mb-4" style={{ color: 'rgba(255,255,255,0.3)' }}>
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-white" style={{ letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}>
                      {plan.price.toLocaleString('fr-DZ')}
                    </span>
                    <span className="text-sm ml-1.5" style={{ color: 'rgba(255,255,255,0.3)' }}>DZD</span>
                  </div>

                  {/* Credits badge */}
                  <div
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 mb-5"
                    style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.2)' }}
                  >
                    <Zap className="w-3 h-3" style={{ color: '#A855F7' }} />
                    <span className="text-sm font-bold" style={{ color: '#A855F7', fontVariantNumeric: 'tabular-nums' }}>
                      {plan.credits.toLocaleString('fr-DZ')} crédits
                    </span>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2">
                    {plan.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: '#7C3AED' }} />
                        <span className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
                          {h}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="px-6 pb-6">
                  <a
                    href={buildWhatsAppUrl(plan.name, plan.credits, plan.price)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'flex items-center justify-center gap-2 w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]',
                    )}
                    style={plan.popular ? {
                      background: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)',
                      color: '#fff',
                      boxShadow: '0 0 20px rgba(124,58,237,0.35)',
                    } : {
                      border: '1px solid rgba(124,58,237,0.2)',
                      background: 'rgba(124,58,237,0.06)',
                      color: 'rgba(255,255,255,0.65)',
                    }}
                  >
                    <MessageCircle className="w-4 h-4" />
                    J&apos;ai payé
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center mt-6 text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
            Après paiement, cliquez sur &quot;J&apos;ai payé&quot; pour nous envoyer votre confirmation via WhatsApp.
            Activation sous 24h ouvrables.
          </p>
        </section>

        {/* ── Cost breakdown ── */}
        <section className="max-w-2xl mx-auto px-4 sm:px-6 pb-20">
          <h2 className="text-xl font-bold text-white text-center mb-2" style={{ letterSpacing: '-0.02em' }}>
            Coût par génération
          </h2>
          <p className="text-sm text-center mb-8" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Combien de crédits consomme chaque type de contenu
          </p>

          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: '1px solid rgba(124,58,237,0.12)', background: 'rgba(14,14,20,0.8)' }}
          >
            {COST_EXAMPLES.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between px-5 py-3.5"
                  style={{
                    borderBottom: i < COST_EXAMPLES.length - 1 ? '1px solid rgba(124,58,237,0.07)' : 'none',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: 'rgba(124,58,237,0.1)' }}
                    >
                      <Icon className="w-3.5 h-3.5" style={{ color: '#A855F7' }} />
                    </div>
                    <span className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>{item.label}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-3 h-3" style={{ color: '#A855F7' }} />
                    <span className="text-sm font-bold" style={{ color: '#A855F7', fontVariantNumeric: 'tabular-nums' }}>
                      {item.credits.toLocaleString('fr-DZ')} cr
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-24">
          <h2 className="text-xl font-bold text-white text-center mb-8" style={{ letterSpacing: '-0.02em' }}>
            Questions fréquentes
          </h2>

          <div className="space-y-3">
            {FAQS.map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl p-5"
                style={{ border: '1px solid rgba(124,58,237,0.1)', background: 'rgba(14,14,20,0.8)' }}
              >
                <h3 className="text-sm font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
