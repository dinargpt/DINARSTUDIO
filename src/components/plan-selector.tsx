'use client';

import { useState } from 'react';
import { PLANS_V2 } from '@/config/credit-costs';
import { cn } from '@/lib/utils';
import { Check, Star, Loader2, Zap, Mail, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export function PlanSelector() {
  const router = useRouter();
  const [selected, setSelected]   = useState<string>('creator');
  const [loading, setLoading]     = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [planName, setPlanName]   = useState('');

  const handleSelect = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/plans/select', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: selected }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la sélection du plan');
      }

      setPlanName(data.plan);
      setConfirmed(true);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  if (confirmed) {
    return (
      <div style={{ animation: 'fade-up 0.4s cubic-bezier(0.16,1,0.3,1) both' }}>
        {/* Success pill */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 14,
          padding: '18px 24px',
          borderRadius: 16,
          background: 'rgba(34,197,94,0.08)',
          border: '1px solid rgba(34,197,94,0.25)',
          marginBottom: 20,
        }}>
          <div style={{
            width: 42, height: 42, borderRadius: '50%',
            background: 'rgba(34,197,94,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <Check style={{ width: 20, height: 20, color: '#4ade80' }} />
          </div>
          <div>
            <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>
              Plan {planName} sélectionné !
            </p>
            <p style={{ margin: '2px 0 0', fontSize: 13, color: 'var(--text-dim)' }}>
              Votre demande a été enregistrée avec succès.
            </p>
          </div>
        </div>

        {/* Mail pill */}
        <div style={{
          display: 'flex', alignItems: 'flex-start', gap: 14,
          padding: '18px 24px',
          borderRadius: 16,
          background: 'rgba(124,58,237,0.08)',
          border: '1px solid rgba(124,58,237,0.25)',
          marginBottom: 28,
        }}>
          <div style={{
            width: 42, height: 42, borderRadius: '50%',
            background: 'rgba(124,58,237,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <Mail style={{ width: 20, height: 20, color: '#A855F7' }} />
          </div>
          <div>
            <p style={{ margin: '0 0 4px', fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>
              Un mail vous a été envoyé
            </p>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.65 }}>
              Nous vous contacterons le plus tôt possible pour exécuter le paiement en dinars algériens (CIB, Edahabia ou Chargily).
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={() => router.push('/app/generate')}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '14px 32px', borderRadius: 14,
              background: 'linear-gradient(135deg,#7C3AED,#A855F7)',
              border: '1px solid rgba(168,85,247,0.4)',
              color: '#fff', fontSize: 14, fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 0 24px rgba(124,58,237,0.3)',
            }}
          >
            <Zap style={{ width: 16, height: 16 }} fill="currentColor" />
            Accéder au Studio
            <ArrowRight style={{ width: 15, height: 15 }} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PLANS_V2.map((plan) => (
          <button
            key={plan.id}
            onClick={() => setSelected(plan.id)}
            className={cn(
              'relative rounded-2xl border p-6 text-left transition-all',
              selected === plan.id
                ? 'border-[#7C3AED]/50 bg-[#7C3AED]/[0.08] ring-1 ring-[#7C3AED]/30'
                : 'border-[var(--line)] bg-ds-panel hover:border-[var(--line-strong)]'
            )}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-4">
                <div className="inline-flex items-center gap-1 rounded-full bg-[#7C3AED] px-3 py-1 text-xs font-semibold text-white">
                  <Star className="w-3 h-3" fill="currentColor" />
                  Recommandé
                </div>
              </div>
            )}

            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-[var(--text)]">{plan.name}</h3>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-[var(--text)]">
                    {plan.price.toLocaleString('fr-DZ')}
                  </span>
                  <span className="text-sm text-[var(--text-muted)]"> DZD</span>
                </div>
              </div>
              <div className={cn(
                'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all mt-0.5',
                selected === plan.id
                  ? 'border-[#7C3AED] bg-[#7C3AED]'
                  : 'border-[var(--line-strong)]'
              )}>
                {selected === plan.id && (
                  <Check className="w-3 h-3 text-white" />
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <div className="inline-flex items-center gap-1 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/20 px-3 py-1">
                <Zap className="w-3 h-3 text-[#7C3AED]" fill="#7C3AED" />
                <span className="text-sm font-semibold text-[#7C3AED]">{plan.credits.toLocaleString('fr-FR')} crédits</span>
              </div>
            </div>

            <ul className="space-y-2">
              {plan.highlights.slice(0, 3).map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#7C3AED] mt-0.5 shrink-0" />
                  <span className="text-sm text-[var(--text-dim)]">{highlight}</span>
                </li>
              ))}
            </ul>
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center gap-3">
        <button
          onClick={handleSelect}
          disabled={loading}
          className={cn(
            'w-full max-w-sm inline-flex items-center justify-center gap-2 rounded-xl px-8 py-4 text-base font-semibold transition-all',
            loading
              ? 'bg-[#7C3AED]/40 text-[var(--text-muted)] cursor-not-allowed'
              : 'bg-[#7C3AED] text-white hover:bg-[#6d28d9] shadow-lg shadow-violet-900/30'
          )}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Activation...
            </>
          ) : (
            <>
              <Zap className="w-5 h-5" fill="currentColor" />
              Activer le plan {PLANS_V2.find(p => p.id === selected)?.name}
            </>
          )}
        </button>
        <p className="text-xs text-[var(--text-muted)] text-center">
          Paiement par virement CIB / Edahabia — notre équipe vous contacte via WhatsApp sous 24h
        </p>
      </div>
    </div>
  );
}

