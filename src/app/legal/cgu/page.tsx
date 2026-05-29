export const metadata = { title: 'CGU — DinarStudio', description: "Conditions Générales d'Utilisation de DinarStudio" };

const SECTIONS = [
  {
    title: '1. Objet du service',
    content: 'DinarStudio est une plateforme de génération vidéo par intelligence artificielle, accessible via dinarstudio.vercel.app. Le service permet aux utilisateurs de créer des vidéos générées par IA à partir de descriptions textuelles (prompts), en utilisant des modèles tiers (Kling IA, Fal.ai).',
  },
  {
    title: '2. Acceptation des conditions',
    content: "L'utilisation de DinarStudio implique l'acceptation pleine et entière des présentes Conditions Générales d'Utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre service. Ces conditions peuvent être mises à jour à tout moment ; la poursuite de l'utilisation vaut acceptation des nouvelles conditions.",
  },
  {
    title: '3. Description du service',
    content: 'DinarStudio propose : (a) la génération de vidéos par IA via des modèles de pointe, (b) un système de crédits pour accéder aux générations, (c) une galerie personnelle pour consulter et télécharger vos créations, (d) des présets et bibliothèques de prompts pour faciliter la création.',
  },
  {
    title: '4. Tarifs et paiement',
    content: "Les tarifs sont affichés en dinars algériens (DZD) sur la page /tarifs. Le paiement s'effectue par virement CIB ou Edahabia, avec activation manuelle sous 24h via WhatsApp. Les crédits non utilisés n'expirent pas. DinarStudio se réserve le droit de modifier ses tarifs avec un préavis de 30 jours.",
  },
  {
    title: '5. Propriété intellectuelle',
    content: "Les vidéos générées par DinarStudio appartiennent à l'utilisateur qui les a créées, sous réserve du respect des conditions des modèles IA sous-jacents. DinarStudio conserve le droit d'utiliser des exemples anonymisés à des fins de démonstration, sauf opposition explicite de l'utilisateur.",
  },
  {
    title: '6. Responsabilités',
    content: "L'utilisateur est seul responsable des prompts soumis et des vidéos générées. Il est interdit de créer des contenus illégaux, offensants, discriminatoires ou portant atteinte aux droits de tiers. DinarStudio ne saurait être tenue responsable d'un usage inapproprié du service.",
  },
  {
    title: '7. Résiliation',
    content: "L'utilisateur peut supprimer son compte à tout moment depuis la page Mon Compte. DinarStudio se réserve le droit de suspendre ou supprimer un compte en cas de violation des présentes conditions, sans préavis ni remboursement des crédits restants.",
  },
];

export default function CGUPage() {
  return (
    <>
      <div style={{ marginBottom: 48 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '3px 12px', borderRadius: 99, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)', marginBottom: 20 }}>
          <span style={{ fontSize: 10, fontWeight: 700, color: '#A855F7', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Légal</span>
        </div>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.02em', marginBottom: 12 }}>
          Conditions Générales d&apos;Utilisation
        </h1>
        <p style={{ fontSize: 13, color: 'rgba(240,240,255,0.35)' }}>
          Dernière mise à jour : Mai 2026 · DinarStudio
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {SECTIONS.map((s, i) => (
          <div
            key={i}
            style={{
              padding: '28px 0',
              borderBottom: '1px solid rgba(124,58,237,0.08)',
            }}
          >
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#f0f0ff', marginBottom: 12 }}>{s.title}</h2>
            <p style={{ fontSize: 14, color: 'rgba(240,240,255,0.55)', lineHeight: 1.8 }}>{s.content}</p>
          </div>
        ))}
      </div>
    </>
  );
}
