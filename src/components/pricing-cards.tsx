'use client';

import { Check, Zap, MessageCircle } from 'lucide-react';
import { PLANS_V2 } from '@/config/credit-costs';
import { cn } from '@/lib/utils';

const WHATSAPP_NUMBER = '213770566670';

function buildWhatsAppUrl(planName: string, credits: number, price: number): string {
  const msg = encodeURIComponent(
    `Bonjour, j'ai effectué le paiement pour le plan ${planName} (${credits.toLocaleString('fr-DZ')} crédits — ${price.toLocaleString('fr-DZ')} DZD). Pouvez-vous activer mon compte ? Mon email : `
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

interface PricingCardsProps {
  compact?: boolean;
}

export function PricingCards({ compact = false }: PricingCardsProps) {
  return (
    <div className={cn(
      'grid gap-4',
      compact ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
    )}>
      {PLANS_V2.map((plan) => (
        <div
          key={plan.id}
          className="relative rounded-2xl flex flex-col transition-all"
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
                className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold text-white"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #A855F7)' }}
              >
                <Zap className="w-3 h-3" fill="currentColor" />
                Populaire
              </div>
            </div>
          )}

          <div className="p-5 flex-1">
            <p className="text-xs font-semibold mb-1" style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {plan.name}
            </p>
            {!compact && (
              <p className="text-xs mb-3" style={{ color: 'rgba(255,255,255,0.3)' }}>{plan.description}</p>
            )}
            <div className="mb-3">
              <span className="text-2xl font-bold" style={{ color: 'var(--text)', letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums' }}>
                {plan.price.toLocaleString('fr-DZ')}
              </span>
              <span className="text-xs ml-1" style={{ color: 'var(--text-muted)' }}>DZD</span>
            </div>
            <div
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 mb-4"
              style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.2)' }}
            >
              <Zap className="w-3 h-3" style={{ color: '#A855F7' }} />
              <span className="text-xs font-bold" style={{ color: '#A855F7', fontVariantNumeric: 'tabular-nums' }}>
                {plan.credits.toLocaleString('fr-DZ')} cr
              </span>
            </div>

            {!compact && (
              <ul className="space-y-1.5">
                {plan.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: '#7C3AED' }} />
                    <span className="text-xs leading-relaxed" style={{ color: 'var(--text-dim)' }}>{h}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="px-5 pb-5 mt-auto">
            <a
              href={buildWhatsAppUrl(plan.name, plan.credits, plan.price)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'inline-flex items-center justify-center gap-2 w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]',
              )}
              style={plan.popular ? {
                background: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)',
                color: '#fff',
                boxShadow: '0 0 20px rgba(124,58,237,0.3)',
              } : {
                border: '1px solid rgba(124,58,237,0.2)',
                background: 'rgba(124,58,237,0.06)',
                color: 'var(--text-dim)',
              }}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              J&apos;ai payé
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
