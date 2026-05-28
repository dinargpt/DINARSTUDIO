'use client';

import { useEffect, useState } from 'react';
import { AppHeader } from '@/components/app-header';
import { createClient } from '@/lib/supabase/client';
import { Input } from '@/components/ui/input';
import { User, CreditCard, History, Lock, AlertTriangle, Loader2, CheckCircle2 } from 'lucide-react';
import { formatDateTime, cn } from '@/lib/utils';
import type { Subscription, Credit } from '@/types';
import toast from 'react-hot-toast';
import Link from 'next/link';

const planLabels: Record<string, string> = {
  starter: 'Starter',
  creator: 'Créateur',
  pro: 'Pro',
  studio: 'Studio',
};

export default function AccountPage() {
  const [email, setEmail] = useState('');
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [credits, setCredits] = useState<Credit[]>([]);
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState('');

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      setEmail(user.email || '');

      // Fetch subscription
      const { data: subData } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(1);

      if (subData?.[0]) setSubscription(subData[0] as Subscription);

      // Fetch credits
      const { data: creditData } = await supabase
        .from('credits')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (creditData) {
        setCredits(creditData as Credit[]);
        const total = (creditData as Credit[]).reduce((sum, c) => sum + c.amount, 0);
        setBalance(Math.max(0, total));
      }

      setLoading(false);
    }

    fetchData();
  }, []);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      toast.error('Les mots de passe ne correspondent pas');
      return;
    }

    if (newPassword.length < 8) {
      toast.error('Le mot de passe doit faire au moins 8 caractères');
      return;
    }

    setPasswordLoading(true);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password: newPassword });

      if (error) {
        toast.error(error.message);
        return;
      }

      toast.success('Mot de passe modifié avec succès');
      setNewPassword('');
      setConfirmPassword('');
    } catch {
      toast.error('Erreur lors de la modification');
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirm !== 'SUPPRIMER') {
      toast.error('Veuillez taper SUPPRIMER pour confirmer');
      return;
    }

    toast.error('La suppression de compte nécessite un support manuel. Contactez-nous.');
  };

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      <AppHeader />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <User className="w-5 h-5 text-[#7C3AED]" />
            <h1 className="text-2xl font-bold text-[var(--text)]">Mon compte</h1>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-[#7C3AED]" />
          </div>
        ) : (
          <div className="space-y-6">
            {/* Profile section */}
            <div className="rounded-2xl border border-violet-900/20 bg-ds-panel p-6">
              <div className="flex items-center gap-3 mb-4">
                <User className="w-4 h-4 text-[#7C3AED]" />
                <h2 className="font-semibold text-[var(--text)]">Profil</h2>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-[var(--text-muted)] mb-1">Email</label>
                  <div className="rounded-lg bg-[var(--bg-base)] border border-violet-900/20 px-3 py-2.5 text-sm text-white/70">
                    {email}
                  </div>
                </div>
              </div>
            </div>

            {/* Subscription section */}
            <div className="rounded-2xl border border-violet-900/20 bg-ds-panel p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-4 h-4 text-[#7C3AED]" />
                  <h2 className="font-semibold text-[var(--text)]">Abonnement</h2>
                </div>
                <Link
                  href="/app/select-plan"
                  className="text-xs text-[#7C3AED] hover:text-[#6d28d9] transition-colors"
                >
                  Changer de plan
                </Link>
              </div>

              {subscription ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-dim)]">Plan actuel</span>
                    <span className="text-sm font-semibold text-[var(--text)]">
                      {planLabels[subscription.plan] || subscription.plan}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-dim)]">Statut</span>
                    <span className={cn(
                      'inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full',
                      subscription.status === 'active'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-gray-500/20 text-gray-400'
                    )}>
                      <CheckCircle2 className="w-3 h-3" />
                      {subscription.status === 'active' ? 'Actif' : subscription.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-dim)]">Crédits disponibles</span>
                    <span className="text-sm font-semibold text-[#7C3AED]">{balance}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-dim)]">Période actuelle</span>
                    <span className="text-sm text-[var(--text-dim)]">
                      Jusqu&apos;au {formatDateTime(subscription.current_period_end)}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-[var(--text-muted)] text-sm mb-3">Aucun abonnement actif</p>
                  <Link
                    href="/app/select-plan"
                    className="inline-flex items-center justify-center rounded-xl bg-[#7C3AED] px-6 py-2.5 text-sm font-semibold text-[var(--text)] hover:bg-[#6d28d9] transition-colors"
                  >
                    Choisir un plan
                  </Link>
                </div>
              )}
            </div>

            {/* Credits history */}
            <div className="rounded-2xl border border-violet-900/20 bg-ds-panel p-6">
              <div className="flex items-center gap-3 mb-4">
                <History className="w-4 h-4 text-[#7C3AED]" />
                <h2 className="font-semibold text-[var(--text)]">Historique des crédits</h2>
              </div>

              {credits.length === 0 ? (
                <p className="text-[var(--text-muted)] text-sm text-center py-6">Aucune transaction</p>
              ) : (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {credits.slice(0, 20).map((credit) => (
                    <div
                      key={credit.id}
                      className="flex items-center justify-between py-2.5 border-b border-[var(--line)] last:border-0"
                    >
                      <div>
                        <p className="text-sm text-[var(--text)]">{credit.description || credit.type}</p>
                        <p className="text-xs text-[var(--text-muted)]">{formatDateTime(credit.created_at)}</p>
                      </div>
                      <div className="text-right">
                        <span className={cn(
                          'text-sm font-semibold',
                          credit.amount > 0 ? 'text-green-400' : 'text-red-400'
                        )}>
                          {credit.amount > 0 ? '+' : ''}{credit.amount}
                        </span>
                        <p className="text-xs text-[var(--text-muted)]">Solde: {credit.balance_after}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Change password */}
            <div className="rounded-2xl border border-violet-900/20 bg-ds-panel p-6">
              <div className="flex items-center gap-3 mb-4">
                <Lock className="w-4 h-4 text-[#7C3AED]" />
                <h2 className="font-semibold text-[var(--text)]">Changer le mot de passe</h2>
              </div>

              <form onSubmit={handlePasswordChange} className="space-y-3">
                <div>
                  <label className="block text-xs text-[var(--text-muted)] mb-1.5">Nouveau mot de passe</label>
                  <Input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimum 8 caractères"
                    className="bg-[var(--bg-base)] border-violet-900/20 text-white placeholder:text-white/20"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[var(--text-muted)] mb-1.5">Confirmer</label>
                  <Input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Répétez le nouveau mot de passe"
                    className="bg-[var(--bg-base)] border-violet-900/20 text-white placeholder:text-white/20"
                  />
                </div>
                <button
                  type="submit"
                  disabled={passwordLoading || !newPassword || !confirmPassword}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--bg-card)] px-5 py-2 text-sm font-medium text-[var(--text)] hover:bg-[var(--bg-elevated)] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {passwordLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : null}
                  Modifier
                </button>
              </form>
            </div>

            {/* Danger zone */}
            <div className="rounded-2xl border border-red-500/20 bg-red-500/[0.04] p-6">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-4 h-4 text-red-400" />
                <h2 className="font-semibold text-red-400">Zone de danger</h2>
              </div>

              <p className="text-sm text-[var(--text-muted)] mb-4">
                La suppression de votre compte est irréversible. Toutes vos données seront supprimées.
              </p>

              <div className="space-y-3">
                <Input
                  value={deleteConfirm}
                  onChange={(e) => setDeleteConfirm(e.target.value)}
                  placeholder="Tapez SUPPRIMER pour confirmer"
                  className="bg-[var(--bg-base)] border-red-500/20 text-white placeholder:text-white/20 max-w-xs"
                />
                <button
                  onClick={handleDeleteAccount}
                  className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 px-5 py-2 text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  Supprimer mon compte
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

