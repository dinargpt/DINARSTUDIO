export * from './database';

export interface PlanConfig {
  id: 'starter' | 'creator' | 'pro' | 'studio';
  name: string;
  credits: number;
  price: number;
  priceLabel: string;
  features: string[];
  popular?: boolean;
}

export interface GenerateRequest {
  prompt: string;
  style?: string;
  duration: 5 | 10 | 15 | 20;
  format?: string;
  quality?: 'standard' | 'pro';
  preset_id?: string;
  image_url?: string;
}

export interface GenerateResponse {
  generation_id: string;
  fal_prediction_id: string;
  status: string;
  message: string;
}

export interface CreditsResponse {
  balance: number;
  transactions: import('./database').Credit[];
}
