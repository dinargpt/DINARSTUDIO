export const metadata = { title: 'Politique de confidentialité — DinarStudio' };

const SECTIONS = [
  {
    title: '1. Données collectées',
    content: "Nous collectons : votre adresse email et mot de passe (authentification), les vidéos que vous générez et leurs prompts, votre historique de transactions de crédits, et les métadonnées d'utilisation (date de connexion, modèles utilisés).",
  },
  {
    title: '2. Utilisation des données',
    content: "Vos données sont utilisées pour : (a) fournir et améliorer le service, (b) gérer votre compte et vos crédits, (c) vous contacter en cas de besoin (support, notifications importantes), (d) améliorer la qualité de nos modèles IA de façon anonymisée.",
  },
  {
    title: '3. Partage avec des tiers',
    content: "Vos données peuvent être transmises à : Fal.ai / Kling IA (pour la génération des vidéos — uniquement le prompt), Supabase (hébergement base de données, stockage vidéos), Vercel (hébergement de l'application). Nous ne vendons jamais vos données personnelles.",
  },
  {
    title: '4. Cookies',
    content: "DinarStudio utilise des cookies de session pour maintenir votre connexion, et des cookies fonctionnels pour mémoriser vos préférences. Aucun cookie publicitaire tiers n'est utilisé. Vous pouvez désactiver les cookies dans votre navigateur, mais certaines fonctionnalités pourraient ne plus fonctionner.",
  },
  {
    title: '5. Vos droits',
    content: "Conformément aux lois en vigueur, vous disposez d'un droit d'accès, de rectification, de suppression et de portabilité de vos données. Pour exercer ces droits, contactez-nous à contact@dinarstudio.com. Nous répondrons dans un délai de 30 jours.",
  },
  {
    title: '6. Sécurité',
    content: "Vos données sont stockées de manière sécurisée sur les serveurs de Supabase (chiffrement en transit et au repos). Les mots de passe sont hachés et jamais stockés en clair. Les vidéos générées expirent automatiquement après 30 jours.",
  },
  {
    title: '7. Contact',
    content: "Pour toute question relative à vos données personnelles : contact@dinarstudio.com — DinarStudio, Algérie.",
  },
];

export default function ConfidentialitePage() {
  return (
    <>
      <div style={{ marginBottom: 48 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '3px 12px', borderRadius: 99, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)', marginBottom: 20 }}>
          <span style={{ fontSize: 10, fontWeight: 700, color: '#A855F7', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Légal</span>
        </div>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: '#f0f0ff', letterSpacing: '-0.02em', marginBottom: 12 }}>
          Politique de Confidentialité
        </h1>
        <p style={{ fontSize: 13, color: 'rgba(240,240,255,0.35)' }}>
          Dernière mise à jour : Mai 2025 · DinarStudio
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {SECTIONS.map((s, i) => (
          <div key={i} style={{ padding: '28px 0', borderBottom: '1px solid rgba(124,58,237,0.08)' }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#f0f0ff', marginBottom: 12 }}>{s.title}</h2>
            <p style={{ fontSize: 14, color: 'rgba(240,240,255,0.55)', lineHeight: 1.8 }}>{s.content}</p>
          </div>
        ))}
      </div>
    </>
  );
}
