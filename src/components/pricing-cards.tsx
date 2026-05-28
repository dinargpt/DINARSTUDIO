'use client';

import Link from 'next/link';
import { Check, Zap } from 'lucide-react';
import { PLANS } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface PricingCardsProps {
  compact?: boolean;
}

export function PricingCards({ compact = false }: PricingCardsProps) {
  return (
    <div className={cn(
      'grid gap-4',
      compact ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
    )}>
      {PLANS.map((plan) => (
        <div
          key={plan.id}
          className="relative rounded-2xl flex flex-col transition-all"
          style={plan.popular ? {
            border: '1px solid rgba(124,58,237,0.4)',
            background: 'linear-gradient(160deg, rgba(124,58,237,0.1) 0%, rgba(14,14,20,0.95) 60%)',
            boxShadow: '0 0 30px rgba(124,58,237,0.12)',
          } : {
            border: '1px solid rgba(124,58,237,0.08)',
            background: 'var(--bg-panel)',
          }}
        >
          {plan.popular && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <div
                className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-white"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #A855F7)' }}
              >
                <Zap className="w-3 h-3" fill="currentColor" />
                Populaire
              </div>
            </div>
          )}

          <div className="p-6">
            <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--text-dim)' }}>
              {plan.name}
            </h3>
            <div className="mb-3">
              <span className="text-2xl font-bold" style={{ color: 'var(--text)', letterSpacing: '-0.03em', fontFamily: 'var(--font-mono)' }}>
                {plan.price.toLocaleString('fr-DZ')}
              </span>
              <span className="text-xs ml-1" style={{ color: 'var(--text-muted)' }}>DZD/mois</span>
            </div>
            <div
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 mb-4"
              style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.2)' }}
            >
              <span className="text-xs font-semibold" style={{ color: '#A855F7', fontFamily: 'var(--font-mono)' }}>
                {plan.credits} crédits
              </span>
            </div>

            {!compact && (
              <ul className="space-y-2 mb-5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: '#7C3AED' }} />
                    <span className="text-xs leading-relaxed" style={{ color: 'var(--text-dim)' }}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="px-6 pb-6 mt-auto">
            <Link
              href="/signup"
              className={cn(
                'inline-flex items-center justify-center w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition-all hover:scale-[1.02]',
              )}
              style={plan.popular ? {
                background: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)',
                color: '#fff',
                boxShadow: '0 0 20px rgba(124,58,237,0.3)',
              } : {
                border: '1px solid rgba(124,58,237,0.15)',
                background: 'rgba(124,58,237,0.05)',
                color: 'var(--text-dim)',
              }}
            >
              Choisir {plan.name}
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
