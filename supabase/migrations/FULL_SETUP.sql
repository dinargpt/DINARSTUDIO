-- ============================================================
-- DinarStudio — Script SQL complet (safe to re-run)
-- Colle tout ce fichier dans Supabase SQL Editor et clique Run
-- ============================================================

-- ============================================================
-- 1. TABLES
-- ============================================================

create table if not exists public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  preferred_language text default 'fr' check (preferred_language in ('fr', 'ar', 'en')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.subscriptions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  plan text not null check (plan in ('starter', 'creator', 'pro', 'studio')),
  status text not null default 'active' check (status in ('active', 'cancelled', 'expired')),
  current_period_start timestamptz default now(),
  current_period_end timestamptz default (now() + interval '30 days'),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.credits (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  amount integer not null,
  type text not null check (type in ('purchase', 'usage', 'subscription', 'bonus')),
  description text,
  balance_after integer not null,
  created_at timestamptz default now()
);

create table if not exists public.presets (
  id uuid default gen_random_uuid() primary key,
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

create table if not exists public.prompts_library (
  id uuid default gen_random_uuid() primary key,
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

create table if not exists public.generations (
  id uuid default gen_random_uuid() primary key,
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

-- ============================================================
-- 2. FONCTIONS & TRIGGERS
-- ============================================================

create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists update_users_updated_at on public.users;
create trigger update_users_updated_at
  before update on public.users
  for each row execute function update_updated_at_column();

drop trigger if exists update_subscriptions_updated_at on public.subscriptions;
create trigger update_subscriptions_updated_at
  before update on public.subscriptions
  for each row execute function update_updated_at_column();

drop trigger if exists update_generations_updated_at on public.generations;
create trigger update_generations_updated_at
  before update on public.generations
  for each row execute function update_updated_at_column();

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, preferred_language)
  values (new.id, new.email, 'fr')
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- 3. RLS
-- ============================================================

alter table public.users enable row level security;
alter table public.subscriptions enable row level security;
alter table public.credits enable row level security;
alter table public.generations enable row level security;
alter table public.presets enable row level security;
alter table public.prompts_library enable row level security;

-- Users
drop policy if exists "Users can view own profile" on public.users;
create policy "Users can view own profile" on public.users for select using (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.users;
create policy "Users can update own profile" on public.users for update using (auth.uid() = id);

-- Subscriptions
drop policy if exists "Users can view own subscriptions" on public.subscriptions;
create policy "Users can view own subscriptions" on public.subscriptions for select using (auth.uid() = user_id);

drop policy if exists "Users can insert own subscriptions" on public.subscriptions;
create policy "Users can insert own subscriptions" on public.subscriptions for insert with check (auth.uid() = user_id);

drop policy if exists "Users can update own subscriptions" on public.subscriptions;
create policy "Users can update own subscriptions" on public.subscriptions for update using (auth.uid() = user_id);

-- Credits
drop policy if exists "Users can view own credits" on public.credits;
create policy "Users can view own credits" on public.credits for select using (auth.uid() = user_id);

drop policy if exists "Users can insert own credits" on public.credits;
create policy "Users can insert own credits" on public.credits for insert with check (auth.uid() = user_id);

-- Generations
drop policy if exists "Users can view own generations" on public.generations;
create policy "Users can view own generations" on public.generations for select using (auth.uid() = user_id);

drop policy if exists "Users can insert own generations" on public.generations;
create policy "Users can insert own generations" on public.generations for insert with check (auth.uid() = user_id);

drop policy if exists "Users can update own generations" on public.generations;
create policy "Users can update own generations" on public.generations for update using (auth.uid() = user_id);

drop policy if exists "Users can delete own generations" on public.generations;
create policy "Users can delete own generations" on public.generations for delete using (auth.uid() = user_id);

-- Presets & Prompts Library: lecture publique
drop policy if exists "Presets are publicly readable" on public.presets;
create policy "Presets are publicly readable" on public.presets for select using (true);

drop policy if exists "Prompts library is publicly readable" on public.prompts_library;
create policy "Prompts library is publicly readable" on public.prompts_library for select using (true);

-- ============================================================
-- 4. SEED DATA — 12 présets
-- ============================================================

insert into public.presets (slug, name_fr, name_ar, name_en, description_fr, category, prompt_template, sort_order) values
('pub-produit-luxe', 'Publicité Luxe', 'إعلان فاخر', 'Luxury Ad', 'Style cinématique haut de gamme', 'pub', 'A cinematic luxury advertisement for {subject}, smooth camera movement, golden hour lighting, premium feel, bokeh background, 4K quality, elegant and sophisticated', 1),
('pub-promo-alger', 'Promo Alger Style', 'إعلان جزائري', 'Algiers Promo', 'Publicité dynamique inspirée de la culture algérienne', 'pub', 'A vibrant promotional video for {subject} in an Algerian urban setting, colorful streets of Algiers, modern Arabic typography overlay, energetic music feel, bright and punchy', 2),
('lifestyle-modern', 'Lifestyle Moderne', 'أسلوب حياة عصري', 'Modern Lifestyle', 'Ambiance lifestyle contemporaine', 'lifestyle', 'A modern lifestyle video featuring {subject}, natural light, minimalist aesthetic, young Algerian professional setting, clean composition, authentic and relatable', 3),
('lifestyle-kabylie', 'Évasion Kabylie', 'هروب كابيلي', 'Kabylie Escape', 'Paysages montagneux avec tons chauds', 'lifestyle', 'A serene lifestyle video with {subject} set against Kabylie mountain landscapes, olive groves, traditional Berber architecture, warm golden tones, peaceful atmosphere', 4),
('anime-sahara', 'Anime Sahara', 'أنمي الصحراء', 'Sahara Anime', 'Style anime avec esthétique désert', 'anime', 'An anime-style video featuring {subject} in a Saharan desert setting, cel-shaded animation, sand dunes and oasis, vibrant sunset colors, Studio Ghibli inspired, flowing robes', 5),
('anime-oran-nights', 'Nuits Oran', 'ليالي وهران', 'Oran Nights', 'Animation nocturne inspirée des nuits d''Oran', 'anime', 'An anime-style night scene featuring {subject} in the vibrant streets of Oran, neon lights, Rai music atmosphere, cinematic anime cinematography, deep blues and purples', 6),
('cinema-epic', 'Epic Cinema', 'سينما ملحمية', 'Epic Cinema', 'Séquences épiques style blockbuster', 'cinema', 'An epic cinematic sequence featuring {subject}, dramatic lighting, sweeping camera movements, orchestral score feel, IMAX quality, cinematic color grading, emotionally powerful', 7),
('cinema-noir', 'Noir Algérien', 'نوار جزائري', 'Algerian Noir', 'Ambiance film noir en contexte algérien', 'cinema', 'A film noir style video featuring {subject} in the streets of old Algiers, black and white with selective color, dramatic shadows, mysterious atmosphere, classic detective story feel', 8),
('food-authentic', 'Cuisine Authentique', 'مطبخ أصيل', 'Authentic Cuisine', 'Mise en valeur des plats traditionnels', 'food', 'A mouthwatering food video featuring {subject}, close-up macro shots, steam rising, traditional Algerian table setting, warm terracotta colors, authentic homemade feeling, slow motion pour', 9),
('food-modern-chef', 'Chef Moderne', 'طاهٍ عصري', 'Modern Chef', 'Plating moderne style gastronomique', 'food', 'A professional food video featuring {subject} with modern fine dining plating, dramatic lighting on the dish, white minimalist background, chef hands composing, artistic presentation', 10),
('voyage-algerie', 'Explore l''Algérie', 'استكشف الجزائر', 'Explore Algeria', 'Découverte des merveilles algériennes', 'voyage', 'A travel documentary style video featuring {subject} in Algeria, drone aerial shots, from Sahara dunes to Mediterranean coast, Atlas mountains, vibrant culture, inspiring journey', 11),
('concept-digital', 'Digital Concept', 'مفهوم رقمي', 'Digital Concept', 'Visualisation abstraite et futuriste', 'concept', 'A futuristic concept video featuring {subject} with digital particle effects, holographic displays, neural network visualizations, deep space background, tech startup feel, innovation and progress', 12)
on conflict (slug) do nothing;

-- ============================================================
-- 5. SEED DATA — 30 prompts bibliothèque
-- ============================================================

insert into public.prompts_library (slug, title_fr, title_ar, title_en, description_fr, category, prompt_text, sort_order) values
('produit-parfum-oud', 'Parfum Oud Premium', 'عطر العود الفاخر', 'Premium Oud Perfume', 'Mise en valeur d''un flacon de parfum oriental', 'produit', 'A luxury perfume bottle with oud fragrance displayed on an ornate Arabic-style surface, dramatic side lighting, golden smoke wisps rising from the bottle, deep burgundy and gold color palette, slow rotation reveal, cinematic quality', 1),
('produit-robe-kabyle', 'Robe Kabyle Moderne', 'قندورة قبائلية عصرية', 'Modern Kabyle Dress', 'Présentation élégante d''une robe traditionnelle', 'produit', 'An elegant Kabyle dress displayed in a modern fashion studio setting, traditional embroidery highlighted with soft spotlights, graceful fabric movement, fusion of traditional Berber patterns with contemporary styling, warm orange and silver tones', 2),
('produit-cosmetique', 'Cosmétique Naturel DZ', 'مستحضرات طبيعية', 'Natural DZ Cosmetics', 'Produits cosmétiques aux ingrédients algériens', 'produit', 'Natural cosmetic products made with Algerian argan oil and rose water displayed on a marble surface with fresh botanicals, clean white aesthetic, product ingredients artfully arranged around it, morning light, premium skincare brand feel', 3),
('produit-smartphone', 'Tech Unboxing', 'فتح صندوق التقنية', 'Tech Unboxing', 'Présentation dynamique d''un smartphone', 'produit', 'A sleek smartphone unboxing and feature showcase video, premium packaging opening in slow motion, device floating with particle effects, screen displaying apps, tech review aesthetic, dark background with dramatic lighting, 4K sharp', 4),
('produit-bijou-berbere', 'Bijoux Berbères', 'مجوهرات أمازيغية', 'Berber Jewelry', 'Présentation de bijoux artisanaux berbères', 'produit', 'Handcrafted Berber silver jewelry displayed on natural stone surfaces with desert sand backdrop, traditional geometric patterns highlighted, warm sunset lighting, close-up details of intricate engravings, cultural heritage meets luxury presentation', 5),
('ambiance-casbah-nuit', 'Casbah la Nuit', 'القصبة ليلاً', 'Casbah at Night', 'Ambiance nocturne mystérieuse de la Casbah', 'ambiance', 'The ancient Casbah of Algiers at night, narrow cobblestone streets lit by warm lanterns, mysterious shadows, blue hour atmosphere, jasmine flowers on whitewashed walls, a cat walking through the alley, cinematic handheld camera, nostalgic and magical', 6),
('ambiance-cafe-alger', 'Café Algérois', 'مقهى جزائري', 'Algiers Café', 'Atmosphère chaleureuse d''un café traditionnel', 'ambiance', 'A traditional Algerian café interior, men playing dominos, steam rising from coffee cups, afternoon golden light through wooden shutters, Raï music atmosphere, tiled floors, vintage Arabic posters on walls', 7),
('ambiance-plage-oran', 'Plage d''Oran', 'شاطئ وهران', 'Oran Beach', 'Ambiance estivale sur les plages d''Oran', 'ambiance', 'A beautiful beach in Oran during summer, Mediterranean turquoise waters, local families enjoying the weekend, parasols and beach vendors, late afternoon golden light, children playing at the shoreline, joyful and vibrant Algerian summer atmosphere', 8),
('ambiance-marche-tlemcen', 'Marché de Tlemcen', 'سوق تلمسان', 'Tlemcen Market', 'Effervescence d''un marché traditionnel', 'ambiance', 'A bustling traditional market in Tlemcen, colorful spice stalls, handwoven carpets and pottery, merchants calling out their wares, morning light filtering through market tent fabrics, authentic Maghrebi bazaar atmosphere, rich textures and colors', 9),
('emotion-nostalgie', 'Nostalgie DZ', 'الحنين الجزائري', 'DZ Nostalgia', 'Évocation émotionnelle des souvenirs d''enfance', 'emotion', 'A nostalgic emotional video evoking Algerian childhood memories, old family photographs coming to life, vintage Algiers footage style, sepia tones transitioning to warm color, grandmother cooking couscous, laughter and family gatherings, deeply moving', 10),
('emotion-victoire', 'Fierté et Victoire', 'الفخر والانتصار', 'Pride and Victory', 'Célébration des succès et de la fierté nationale', 'emotion', 'An inspiring victory celebration video with Algerian green and white colors, athletes winning, entrepreneurs succeeding, students graduating, crowd celebrations, motivational energy, triumphant music feel, national pride and individual achievement', 11),
('emotion-amour-algerie', 'Amour de l''Algérie', 'حب الجزائر', 'Love of Algeria', 'Hommage poétique à la beauté de l''Algérie', 'emotion', 'A poetic love letter to Algeria video, sweeping landscapes from Sahara to Mediterranean, diverse faces of Algerian people, ancient Roman ruins to modern Algiers skyline, unity in diversity, cinematic poetry, deeply patriotic and beautiful', 12),
('food-couscous-vendredi', 'Couscous du Vendredi', 'كسكسي الجمعة', 'Friday Couscous', 'Préparation traditionnelle du couscous', 'food', 'Traditional Algerian Friday couscous preparation video, grandmother hands rolling semolina, steam from the couscoussier, family gathering around the table, seven vegetables arranged beautifully, lamb shoulder glistening, saffron and ras el hanout spices', 13),
('food-makroud', 'Makroud de Grand-mère', 'مقروط الجدة', 'Grandmother Makroud', 'Recette traditionnelle du gâteau algérien', 'food', 'Traditional Algerian makroud pastry being made by experienced hands, honey glistening over semolina and date diamonds, sesame seeds sparkling, traditional Algerian kitchen setting, warm amber tones, sweet steam rising, family recipe passed through generations', 14),
('food-chakhchoukha', 'Chakhchoukha Biskra', 'شخشوخة بسكرة', 'Biskra Chakhchoukha', 'Plat traditionnel des Aurès', 'food', 'Authentic Biskra chakhchoukha being prepared in a traditional Aurès kitchen, torn rqeeq flatbread layered in earthenware bowl, rich lamb and merguez stew poured over, fresh tomato sauce and chickpeas, orange and red spice colors, desert cooking atmosphere', 15),
('food-pastilla', 'Pastilla au Lait', 'بسطيلة بالحليب', 'Milk Pastilla', 'Dessert raffiné aux influences andalouses', 'food', 'Elegant Algerian milk pastilla dessert video, flaky warqa pastry layers dusted with powdered sugar and cinnamon, creamy almond filling oozing, fine dining dessert presentation, Andalusian heritage influence, golden and white color palette, sophisticated and delicate', 16),
('voyage-tassili', 'Tassili n''Ajjer', 'تاسيلي ناجر', 'Tassili n''Ajjer', 'Exploration des peintures rupestres millénaires', 'voyage', 'A breathtaking travel documentary about Tassili n''Ajjer UNESCO site, ancient rock paintings, massive sandstone formations in surreal colors, Tuareg guide leading expedition, sunrise over the plateau, timeless and majestic', 17),
('voyage-ghardaia', 'Ghardaïa & Mzab', 'غرداية والمزاب', 'Ghardaia & Mzab', 'Architecture unique de la vallée du M''Zab', 'voyage', 'UNESCO World Heritage Ghardaia M''Zab valley travel video, unique beehive architecture, whitewashed buildings with colorful doors, date palm oasis, Mozabite culture and markets, geometric urban planning seen from above, timeless desert civilization', 18),
('voyage-oran-bord-mer', 'Oran en Bord de Mer', 'وهران على البحر', 'Oran by the Sea', 'La perle de la Méditerranée', 'voyage', 'Travel vlog style video of Oran''s Mediterranean coastline, Santa Cruz fortress above the city, Spanish colonial architecture meets Algerian culture, vibrant corniche promenade, seafood restaurants, sunset over the sea, joyful Oranais lifestyle', 19),
('voyage-hoggar', 'Hoggar Mystique', 'الهقار الغامض', 'Mystical Hoggar', 'Les volcans noirs du massif du Hoggar', 'voyage', 'Mystical drone footage over Hoggar mountains in Tamanrasset, volcanic black rock formations against golden desert, ancient Tuareg caravan routes, Assekrem hermitage at dawn, stars over the desert at night, spiritual and awe-inspiring landscape', 20),
('concept-startup-dz', 'Startup Algérienne', 'شركة ناشئة جزائرية', 'Algerian Startup', 'Dynamisme des startups DZ', 'concept', 'A dynamic startup pitch video for an Algerian tech company, young diverse team in a modern Algiers co-working space, holographic data visualizations, mobile app screenshots floating, code on screens, investors and product demos, innovation ecosystem', 21),
('concept-agriculture-smart', 'Agriculture Intelligente', 'زراعة ذكية', 'Smart Agriculture', 'Technologie agricole pour les plaines algériennes', 'concept', 'Smart agriculture technology concept for Algerian wheat plains, drone surveying vast fields, IoT sensors monitoring soil, farmer using tablet to manage irrigation, satellite imagery overlays, harvest season with modern equipment, feeding Algeria through innovation', 22),
('concept-energie-solaire', 'Énergie Solaire Sahara', 'طاقة شمسية صحراوية', 'Sahara Solar Energy', 'Transition énergétique solaire', 'concept', 'Futuristic solar energy concept for the Algerian Sahara, vast solar panel fields stretching to the horizon, clean energy data visualization, energy flowing from desert to cities, engineers inspecting infrastructure, sustainable future for Algeria', 23),
('concept-mode-fusion', 'Mode Fusion MENA', 'موضة فيوجن منطقة', 'MENA Fashion Fusion', 'Fusion mode traditionnelle et contemporaine', 'concept', 'High fashion concept video showing fusion of traditional Maghrebi textiles with contemporary global fashion, models on a rooftop in Algiers, Atlas silk with modern cuts, jewel tones, Berber patterns in streetwear, fashion week aesthetic', 24),
('concept-jeux-video-dz', 'Jeu Vidéo Algérien', 'لعبة فيديو جزائرية', 'Algerian Video Game', 'Concept artistique pour un jeu vidéo DZ', 'concept', 'Cinematic video game concept trailer set in ancient Algeria, a warrior from the Numidian kingdom fights through Roman Caesarea, realistic graphics with stylized artistic direction, epic action sequences, North African mythology creatures, Amazigh symbols and runes', 25),
('produit-huile-argan', 'Huile d''Argan DZ', 'زيت الأرغان', 'Argan Oil DZ', 'Cosmétique bio aux trésors naturels algériens', 'produit', 'Pure Algerian argan oil product video, amber oil pouring from carved wooden bottle, argan nuts cracking open revealing golden kernels, Saharan oasis backdrop, morning dew on nuts, traditional pressing process glimpse, luxury organic beauty product presentation', 26),
('ambiance-festival-timgad', 'Festival de Timgad', 'مهرجان تيمقاد', 'Timgad Festival', 'Ambiance du célèbre festival culturel algérien', 'ambiance', 'The legendary Timgad International Festival, world music performers on stage within ancient Roman ruins, audience under stars, lights illuminating 2000-year-old columns, cultural fusion, magical summer night in the Aurès, unforgettable atmosphere', 27),
('voyage-bejaia-bleue', 'Béjaïa la Bleue', 'بجاية الزرقاء', 'Blue Bejaia', 'La perle des côtes kabyles', 'voyage', 'Travel video of Bejaia on the Kabylie coast, crystal clear Cap Carbon waters, hiking trails through pine forests to Mediterranean viewpoints, local fishermen at the port, colorful boats bobbing, fresh seafood lunch, Blue Pearl of Algeria', 28),
('food-merguez-grill', 'Merguez & Grillades', 'مرقاز ومشاوي', 'Merguez & Grill', 'Barbecue algérien festif en plein air', 'food', 'Festive Algerian outdoor barbecue video, merguez sausages sizzling on charcoal grill, smoke rising cinematically, friends and family gathered, harissa and chermoula sauce preparation, fresh bread baked in clay oven, laughter and celebration, joyful weekend atmosphere', 29),
('concept-ia-dz', 'IA Faite en DZ', 'ذكاء اصطناعي جزائري', 'Made in DZ AI', 'Futur de l''IA en Algérie', 'concept', 'Concept video about artificial intelligence made in Algeria, young Algerian engineers coding, neural network visualizations with Arabic script data, AI models processing Darija language, smart city applications in Algiers, pride in Algerian tech innovation', 30)
on conflict (slug) do nothing;

-- ============================================================
-- Terminé ! Toutes les tables, RLS et données sont en place.
-- ============================================================
