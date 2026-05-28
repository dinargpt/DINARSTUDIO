import { PricingCards } from '@/components/pricing-cards';
import { Check, Zap } from 'lucide-react';

const faqs = [
  {
    q: "Qu'est-ce qu'un crédit ?",
    a: "Un crédit permet de générer une vidéo. Une vidéo de 5 secondes coûte 1 crédit, une vidéo de 10 secondes coûte 2 crédits.",
  },
  {
    q: "Les crédits expirent-ils ?",
    a: "Vos crédits sont valables pendant la durée de votre abonnement mensuel. Les crédits non utilisés ne sont pas reportés au mois suivant.",
  },
  {
    q: "Comment puis-je payer ?",
    a: "Actuellement en version bêta, le paiement est simulé. Les options de paiement en DZD (CIB, Edahabia, virement) seront disponibles lors du lancement officiel.",
  },
  {
    q: "Combien de temps prend une génération ?",
    a: "La génération prend généralement entre 1 et 3 minutes selon la charge du serveur.",
  },
  {
    q: "Puis-je télécharger mes vidéos ?",
    a: "Oui, vous pouvez télécharger toutes vos vidéos en HD. Les vidéos sont conservées pendant 30 jours.",
  },
  {
    q: "Y a-t-il un essai gratuit ?",
    a: "Lors de votre inscription, vous recevez 3 crédits gratuits pour tester la plateforme.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#050508]">
      <main className="pt-24">
        {/* Header */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/20 bg-[#7C3AED]/[0.08] px-4 py-1.5 mb-6">
            <Zap className="w-3.5 h-3.5 text-[#7C3AED]" />
            <span className="text-sm text-[#7C3AED] font-medium">Tarifs simples en DZD</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Des prix pour{' '}
            <span className="text-[#7C3AED]">chaque créateur</span>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Payez en dinars algériens, sans frais cachés. Annulez à tout moment.
          </p>
        </section>

        {/* Pricing cards */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
          <PricingCards />

          <div className="mt-8 text-center">
            <p className="text-sm text-white/30">
              Paiement en DZD par CIB, Edahabia ou virement bancaire (bientôt disponible)
            </p>
          </div>
        </section>

        {/* Features comparison */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-20">
          <h2 className="text-2xl font-bold text-white text-center mb-10">
            Tout est inclus dans chaque plan
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              'Génération vidéo Kling 3.0',
              'Formats 9:16, 16:9, 1:1',
              'Bibliothèque de 12 présets',
              'Galerie personnelle 30 jours',
              'Téléchargement HD illimité',
              'Accès aux mises à jour',
              'Interface en français',
              'Support par email',
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#7C3AED]/20 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-[#7C3AED]" />
                </div>
                <span className="text-sm text-white/70">{feature}</span>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-24">
          <h2 className="text-2xl font-bold text-white text-center mb-10">
            Questions fréquentes
          </h2>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl border border-violet-900/20 bg-[#0e0e14] p-6"
              >
                <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-sm text-white/50">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

