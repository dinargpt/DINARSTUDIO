-- Enable RLS on all tables
alter table public.users enable row level security;
alter table public.subscriptions enable row level security;
alter table public.credits enable row level security;
alter table public.generations enable row level security;
alter table public.presets enable row level security;
alter table public.prompts_library enable row level security;

-- Users: own row only
create policy "Users can view own profile" on public.users for select using (auth.uid() = id);
create policy "Users can update own profile" on public.users for update using (auth.uid() = id);

-- Subscriptions: own rows only
create policy "Users can view own subscriptions" on public.subscriptions for select using (auth.uid() = user_id);
create policy "Users can insert own subscriptions" on public.subscriptions for insert with check (auth.uid() = user_id);

-- Credits: own rows only
create policy "Users can view own credits" on public.credits for select using (auth.uid() = user_id);
create policy "Users can insert own credits" on public.credits for insert with check (auth.uid() = user_id);

-- Generations: own rows only
create policy "Users can view own generations" on public.generations for select using (auth.uid() = user_id);
create policy "Users can insert own generations" on public.generations for insert with check (auth.uid() = user_id);
create policy "Users can update own generations" on public.generations for update using (auth.uid() = user_id);
create policy "Users can delete own generations" on public.generations for delete using (auth.uid() = user_id);

-- Presets: public read
create policy "Presets are publicly readable" on public.presets for select using (true);

-- Prompts library: public read
create policy "Prompts library is publicly readable" on public.prompts_library for select using (true);

-- Service role bypass (for webhooks/server-side operations)
-- Service role key bypasses RLS automatically
