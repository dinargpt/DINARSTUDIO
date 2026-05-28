'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Zap } from 'lucide-react';

export function CreditBadge({ compact = false }: { compact?: boolean }) {
  const [balance, setBalance] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBalance() {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;
        const { data } = await supabase.from('credits').select('amount').eq('user_id', user.id);
        if (data) setBalance(Math.max(0, data.reduce((sum, row) => sum + row.amount, 0)));
      } catch {
        setBalance(0);
      } finally {
        setLoading(false);
      }
    }
    fetchBalance();
  }, []);

  if (loading) {
    if (compact) return <div className="w-14 h-4 rounded animate-pulse" style={{ background: 'rgba(168,85,247,0.15)' }} />;
    return (
      <div className="flex items-center gap-1.5 rounded-full px-3 py-1.5 animate-pulse"
        style={{ background: 'rgba(124,58,237,0.08)' }}>
        <div className="w-3 h-3 rounded-full" style={{ background: 'rgba(124,58,237,0.3)' }} />
        <div className="w-8 h-3 rounded" style={{ background: 'rgba(124,58,237,0.2)' }} />
      </div>
    );
  }

  if (compact) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
        <span style={{ fontWeight: 700, fontSize: 12.5, fontVariantNumeric: 'tabular-nums', fontFamily: 'var(--font-mono)', color: 'var(--text)' }}>
          {(balance ?? 0).toLocaleString('fr-FR')}
        </span>
        <span style={{ fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          crédits
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5 rounded-full px-3 py-1.5"
      style={{
        background: 'rgba(124,58,237,0.08)',
        border: '1px solid rgba(124,58,237,0.2)',
      }}>
      <Zap className="w-3.5 h-3.5" style={{ color: '#A855F7' }} fill="#A855F7" />
      <span className="text-sm font-semibold" style={{ color: '#A855F7' }}>
        {balance ?? 0}
      </span>
      <span className="text-xs" style={{ color: 'rgba(240,240,255,0.35)' }}>crédits</span>
    </div>
  );
}
