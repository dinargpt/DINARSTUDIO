import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import { Providers } from '@/components/providers';

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:  'DinarStudio — Génération Vidéo & Photo IA Algérie | Paie en DZD',
    template: '%s | DinarStudio',
  },
  description:
    "Crée des vidéos et photos professionnelles par IA en quelques secondes. Paiement en Dinars algériens. La plateforme créative IA pensée pour l'Algérie.",
  keywords: [
    'vidéo IA Algérie', 'photo IA Algérie', 'génération vidéo intelligence artificielle',
    'génération photo IA', 'DinarStudio', 'Kling IA', 'Flux IA',
    'créateur contenu algérien', 'paiement dinar algérien', 'DZD',
    'vidéo IA pas cher', 'créer vidéo IA', 'créer photo IA', 'agence digitale Algérie',
    'TikTok Reels IA', 'publicité vidéo IA', 'Oran Alger Sétif créateurs',
  ],
  authors:    [{ name: 'DinarStudio' }],
  creator:    'DinarStudio',
  publisher:  'DinarStudio',
  metadataBase: new URL('https://dinarstudio.vercel.app'),
  alternates: { canonical: '/' },
  openGraph: {
    title:       'DinarStudio — Génération Vidéo & Photo IA | Paie en Dinars Algériens',
    description: "Crée des vidéos et photos professionnelles par IA en quelques secondes. Paiement en Dinars algériens. La plateforme créative IA pensée pour l'Algérie.",
    type:        'website',
    locale:      'fr_DZ',
    siteName:    'DinarStudio',
  },
  twitter: {
    card:        'summary_large_image',
    title:       'DinarStudio — Génération Vidéo & Photo IA Algérie',
    description: 'Crée des vidéos et photos IA pro en payant en dinars algériens.',
    creator:     '@dinarstudio',
  },
  robots: {
    index:         true,
    follow:        true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'DinarStudio',
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Web',
    description: "Plateforme de génération vidéo et photo par IA pour les créateurs algériens. Payez en dinars algériens.",
    url: 'https://dinarstudio.vercel.app',
    offers: { '@type': 'AggregateOffer', priceCurrency: 'DZD', lowPrice: '990', highPrice: '7990' },
    audience: { '@type': 'Audience', geographicArea: { '@type': 'Country', name: 'Algeria' } },
  };

  return (
    <html lang="fr" className="dark">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body
        className={`${inter.variable} ${mono.variable} font-sans antialiased bg-[#050508] text-[#f0f0ff] min-h-screen`}
      >
        <Providers>
          {children}
        </Providers>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#0e0e14',
              color: '#f0f0ff',
              border: '1px solid rgba(124, 58, 237, 0.2)',
              boxShadow: '0 0 20px rgba(124, 58, 237, 0.1)',
            },
            success: {
              iconTheme: {
                primary: '#7C3AED',
                secondary: '#ffffff',
              },
            },
          }}
        />
      </body>
    </html>
  );
}
