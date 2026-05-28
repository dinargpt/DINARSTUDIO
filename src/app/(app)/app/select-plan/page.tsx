import { AppHeader } from '@/components/app-header';
import { PlanSelector } from '@/components/plan-selector';
import { Zap } from 'lucide-react';

export default function SelectPlanPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      <AppHeader />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/20 bg-[#7C3AED]/[0.08] px-4 py-1.5 mb-6">
            <Zap className="w-3.5 h-3.5 text-[#7C3AED]" />
            <span className="text-sm text-[#7C3AED] font-medium">Choisissez votre plan</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text)] mb-4">
            Commencez à créer{' '}
            <span className="text-[#7C3AED]">maintenant</span>
          </h1>
          <p className="text-[var(--text-dim)] max-w-lg mx-auto">
            Sélectionnez un plan pour obtenir vos premiers crédits et générer vos premières vidéos IA
          </p>
        </div>

        <PlanSelector />
      </main>
    </div>
  );
}

