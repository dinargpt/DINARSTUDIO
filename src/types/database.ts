export interface User {
  id: string;
  email: string;
  preferred_language: 'fr' | 'ar' | 'en';
  created_at: string;
  updated_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan: 'starter' | 'creator' | 'pro' | 'studio';
  status: 'active' | 'cancelled' | 'expired';
  current_period_start: string;
  current_period_end: string;
  created_at: string;
  updated_at: string;
}

export interface Credit {
  id: string;
  user_id: string;
  amount: number;
  type: 'purchase' | 'usage' | 'subscription' | 'bonus';
  description: string | null;
  balance_after: number;
  created_at: string;
}

export interface Preset {
  id: string;
  slug: string;
  name_fr: string;
  name_ar: string | null;
  name_en: string | null;
  description_fr: string | null;
  description_ar: string | null;
  description_en: string | null;
  category: 'pub' | 'lifestyle' | 'anime' | 'cinema' | 'food' | 'voyage' | 'concept';
  thumbnail_url: string | null;
  prompt_template: string;
  sort_order: number;
  is_active: boolean;
}

export interface PromptLibrary {
  id: string;
  slug: string;
  title_fr: string;
  title_ar: string | null;
  title_en: string | null;
  description_fr: string | null;
  description_ar: string | null;
  description_en: string | null;
  category: 'produit' | 'ambiance' | 'emotion' | 'food' | 'voyage' | 'concept';
  thumbnail_url: string | null;
  prompt_text: string;
  customizable_params: Record<string, unknown>;
  sort_order: number;
  is_active: boolean;
}

export interface Generation {
  id: string;
  user_id: string;
  prompt: string;
  preset_id: string | null;
  style: string | null;
  duration: 5 | 10 | 15 | 20;
  format: string;
  fal_prediction_id: string | null;
  video_url: string | null;
  source_image_url: string | null;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error_message: string | null;
  expires_at: string;
  created_at: string;
  updated_at: string;
}

export type Database = {
  public: {
    Tables: {
      users: {
        Row: User;
        Insert: Omit<User, 'created_at' | 'updated_at'>;
        Update: Partial<Omit<User, 'id'>>;
      };
      subscriptions: {
        Row: Subscription;
        Insert: Omit<Subscription, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Subscription, 'id'>>;
      };
      credits: {
        Row: Credit;
        Insert: Omit<Credit, 'id' | 'created_at'>;
        Update: never;
      };
      presets: {
        Row: Preset;
        Insert: Omit<Preset, 'id'>;
        Update: Partial<Omit<Preset, 'id'>>;
      };
      prompts_library: {
        Row: PromptLibrary;
        Insert: Omit<PromptLibrary, 'id'>;
        Update: Partial<Omit<PromptLibrary, 'id'>>;
      };
      generations: {
        Row: Generation;
        Insert: Omit<Generation, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Generation, 'id'>>;
      };
    };
  };
};
