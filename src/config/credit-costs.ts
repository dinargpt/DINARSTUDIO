// Credit costs for all generation types (v2 unit system)

// ── Photo generation ─────────────────────────────────────────
export const PHOTO_COSTS = {
  'flux-schnell': 5,
  'flux-dev':     20,
  'flux-pro':     35,
  'flux-pro-ultra': 50,
} as const;

export type PhotoModel = keyof typeof PHOTO_COSTS;

// ── Video generation (credits per second of output) ──────────
export const VIDEO_COSTS_PER_SECOND = {
  'kling-standard': 80,
  'kling-pro':      200,
  'veo-2':          500,
} as const;

export type VideoModel = keyof typeof VIDEO_COSTS_PER_SECOND;

export function getVideoCost(model: VideoModel, durationSeconds: number): number {
  return VIDEO_COSTS_PER_SECOND[model] * durationSeconds;
}

// ── Image-to-image edit ───────────────────────────────────────
// Uses the same model as regular photo generation
export const IMAGE_TO_IMAGE_COSTS = {
  'flux-dev':  30,   // slightly higher than text-to-image (uses source image)
  'flux-pro':  50,
} as const;

// ── New PLANS (redesigned for v2 unit scale) ─────────────────
export type PlanV2 = {
  id: string;
  name: string;
  credits: number;
  price: number;
  priceLabel: string;
  description: string;
  highlights: string[];
  popular?: boolean;
};

export const PLANS_V2: PlanV2[] = [
  {
    id: 'starter',
    name: 'Starter',
    credits: 1000,
    price: 990,
    priceLabel: '990 DZD',
    description: 'Pour commencer',
    highlights: [
      '1 000 crédits',
      '2 vidéos 5s Kling Standard',
      '50 images Flux Dev',
      'Galerie personnelle',
    ],
  },
  {
    id: 'creator',
    name: 'Créateur',
    credits: 4000,
    price: 2900,
    priceLabel: '2 900 DZD',
    description: 'Le plus populaire',
    highlights: [
      '4 000 crédits',
      '10 vidéos 5s Kling Standard',
      '200 images Flux Dev',
      'Tous les formats',
      'Support prioritaire',
    ],
    popular: true as const,
  },
  {
    id: 'pro',
    name: 'Pro',
    credits: 12000,
    price: 6900,
    priceLabel: '6 900 DZD',
    description: 'Pour les créateurs intensifs',
    highlights: [
      '12 000 crédits',
      '30 vidéos 5s Kling Standard',
      'Accès Kling Pro',
      'Téléchargement HD',
      'Support dédié',
    ],
  },
  {
    id: 'studio',
    name: 'Studio',
    credits: 30000,
    price: 14900,
    priceLabel: '14 900 DZD',
    description: 'Pour les agences et studios',
    highlights: [
      '30 000 crédits',
      'Accès Kling Pro + Veo 2',
      'Générations prioritaires',
      'Manager dédié',
      'Facturation entreprise',
    ],
  },
];

// ── Helpers ───────────────────────────────────────────────────

export function getPhotoModelFromQuality(quality: 'schnell' | 'dev' | 'pro' | 'ultra'): PhotoModel {
  const map: Record<string, PhotoModel> = {
    schnell: 'flux-schnell',
    dev:     'flux-dev',
    pro:     'flux-pro',
    ultra:   'flux-pro-ultra',
  };
  return map[quality] ?? 'flux-dev';
}

export function getVideoModelFromQuality(quality: 'standard' | 'pro'): VideoModel {
  return quality === 'pro' ? 'kling-pro' : 'kling-standard';
}

// Backwards-compat wrapper used by existing API routes during migration
export function getCreditCostVideo(quality: string, durationSeconds: number, isImageToVideo = false): number {
  const model = getVideoModelFromQuality(quality as 'standard' | 'pro');
  const base = getVideoCost(model, durationSeconds);
  // image-to-video costs 25% more (processing source image)
  return isImageToVideo ? Math.ceil(base * 1.25) : base;
}
