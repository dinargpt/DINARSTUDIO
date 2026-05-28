import type { PlanConfig } from '@/types';

export const PLANS: PlanConfig[] = [
  {
    id: 'starter',
    name: 'Starter',
    credits: 10,
    price: 990,
    priceLabel: '990 DZD/mois',
    features: [
      '10 crédits par mois',
      'Vidéos 5 secondes',
      'Format 9:16',
      'Galerie personnelle',
      'Support email',
    ],
  },
  {
    id: 'creator',
    name: 'Créateur',
    credits: 25,
    price: 1990,
    priceLabel: '1 990 DZD/mois',
    features: [
      '25 crédits par mois',
      'Vidéos 5 et 10 secondes',
      'Tous les formats',
      'Bibliothèque de présets',
      'Support prioritaire',
    ],
    popular: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    credits: 60,
    price: 3990,
    priceLabel: '3 990 DZD/mois',
    features: [
      '60 crédits par mois',
      'Toutes les fonctionnalités',
      'Générations prioritaires',
      'Téléchargement HD',
      'API access',
    ],
  },
  {
    id: 'studio',
    name: 'Studio',
    credits: 150,
    price: 7990,
    priceLabel: '7 990 DZD/mois',
    features: [
      '150 crédits par mois',
      'Volume illimité*',
      'Accès anticipé aux nouveautés',
      'Manager dédié',
      'Facturation entreprise',
    ],
  },
];

export const STYLES = [
  { value: 'cinematique', label: 'Cinématique' },
  { value: 'publicite', label: 'Publicité' },
  { value: 'anime', label: 'Anime' },
  { value: 'naturel', label: 'Naturel' },
  { value: 'dramatique', label: 'Dramatique' },
  { value: 'futuriste', label: 'Futuriste' },
  { value: 'vintage', label: 'Vintage' },
  { value: 'minimaliste', label: 'Minimaliste' },
  { value: 'dynamique', label: 'Dynamique' },
  { value: 'artistique', label: 'Artistique' },
  { value: 'documentaire', label: 'Documentaire' },
  { value: 'fantasy', label: 'Fantasy' },
];

export const DURATIONS = [
  { value: 5,  label: '5s',  description: 'Court'  },
  { value: 10, label: '10s', description: 'Long'   },
  { value: 15, label: '15s', description: 'Étendu' },
  { value: 20, label: '20s', description: 'Épique' },
] as const;

export const QUALITIES = [
  {
    value: 'standard',
    label: 'Standard',
    description: 'Rapide · Bonne qualité',
    model: 'fal-ai/kling-video/v1.6/standard/text-to-video',
    multiplier: 1,
  },
  {
    value: 'pro',
    label: 'Pro',
    description: 'Meilleure qualité · Plus lent',
    model: 'fal-ai/kling-video/v1.6/pro/text-to-video',
    multiplier: 2,
  },
] as const;

export const FORMATS = [
  { value: '9:16',  label: '9:16',  description: 'Vertical · TikTok / Reels' },
  { value: '16:9',  label: '16:9',  description: 'Horizontal · YouTube' },
  { value: '1:1',   label: '1:1',   description: 'Carré · Instagram' },
] as const;

export const CREDIT_COSTS: Record<string, Record<number, number>> = {
  standard: { 5: 1, 10: 2, 15: 3, 20: 4 },
  pro:      { 5: 2, 10: 4, 15: 6, 20: 8 },
};

export const IMAGE_TO_VIDEO_MULTIPLIER = 2;

export function getCreditCost(quality: string, duration: number, isImageToVideo = false): number {
  const base = CREDIT_COSTS[quality]?.[duration] ?? 1;
  return isImageToVideo ? base * IMAGE_TO_VIDEO_MULTIPLIER : base;
}

export function getFalModel(quality: string, isImageToVideo = false): string {
  const mode = isImageToVideo ? 'image-to-video' : 'text-to-video';
  const tier = quality === 'pro' ? 'pro' : 'standard';
  return `fal-ai/kling-video/v1.6/${tier}/${mode}`;
}

export const FAL_MODEL = 'fal-ai/kling-video/v1.6/standard/text-to-video';

export const PRESET_CATEGORIES = [
  { value: 'all', label: 'Tous' },
  { value: 'pub', label: 'Pub' },
  { value: 'lifestyle', label: 'Lifestyle' },
  { value: 'anime', label: 'Anime' },
  { value: 'cinema', label: 'Cinéma' },
  { value: 'food', label: 'Food' },
  { value: 'voyage', label: 'Voyage' },
  { value: 'concept', label: 'Concept' },
];
