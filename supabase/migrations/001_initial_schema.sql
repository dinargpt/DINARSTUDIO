-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users profile (extends auth.users)
create table public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  preferred_language text default 'fr' check (preferred_language in ('fr', 'ar', 'en')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Subscriptions
create table public.subscriptions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  plan text not null check (plan in ('starter', 'creator', 'pro', 'studio')),
  status text not null default 'active' check (status in ('active', 'cancelled', 'expired')),
  current_period_start timestamptz default now(),
  current_period_end timestamptz default (now() + interval '30 days'),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Credits ledger
create table public.credits (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  amount integer not null,
  type text not null check (type in ('purchase', 'usage', 'subscription', 'bonus')),
  description text,
  balance_after integer not null,
  created_at timestamptz default now()
);

-- Presets library
create table public.presets (
  id uuid default uuid_generate_v4() primary key,
  slug text unique not null,
  name_fr text not null,
  name_ar text,
  name_en text,
  description_fr text,
  description_ar text,
  description_en text,
  category text not null check (category in ('pub', 'lifestyle', 'anime', 'cinema', 'food', 'voyage', 'concept')),
  thumbnail_url text,
  prompt_template text not null,
  sort_order integer default 0,
  is_active boolean default true
);

-- Prompts library
create table public.prompts_library (
  id uuid default uuid_generate_v4() primary key,
  slug text unique not null,
  title_fr text not null,
  title_ar text,
  title_en text,
  description_fr text,
  description_ar text,
  description_en text,
  category text not null check (category in ('produit', 'ambiance', 'emotion', 'food', 'voyage', 'concept')),
  thumbnail_url text,
  prompt_text text not null,
  customizable_params jsonb default '{}',
  sort_order integer default 0,
  is_active boolean default true
);

-- Video generations
create table public.generations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  prompt text not null,
  preset_id uuid references public.presets(id) on delete set null,
  style text,
  duration integer default 5 check (duration in (5, 10)),
  format text default '9:16',
  fal_prediction_id text,
  video_url text,
  status text default 'pending' check (status in ('pending', 'processing', 'completed', 'failed')),
  error_message text,
  expires_at timestamptz default (now() + interval '30 days'),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Triggers for updated_at
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_users_updated_at before update on public.users for each row execute function update_updated_at_column();
create trigger update_subscriptions_updated_at before update on public.subscriptions for each row execute function update_updated_at_column();
create trigger update_generations_updated_at before update on public.generations for each row execute function update_updated_at_column();

-- Function to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, preferred_language)
  values (new.id, new.email, 'fr');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
