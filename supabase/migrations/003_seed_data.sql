-- Seed presets
insert into public.presets (slug, name_fr, name_ar, name_en, description_fr, description_ar, description_en, category, prompt_template, sort_order) values

-- Pub category
('pub-produit-luxe', 'Publicité Luxe', 'إعلان فاخر', 'Luxury Ad', 'Style cinématique haut de gamme pour vos produits premium', 'أسلوب سينمائي راقٍ لمنتجاتك الفاخرة', 'High-end cinematic style for premium products', 'pub', 'A cinematic luxury advertisement for {subject}, smooth camera movement, golden hour lighting, premium feel, bokeh background, 4K quality, elegant and sophisticated', 1),

('pub-promo-alger', 'Promo Alger Style', 'إعلان جزائري', 'Algiers Promo', 'Publicité dynamique inspirée de la culture algérienne', 'إعلان ديناميكي مستوحى من الثقافة الجزائرية', 'Dynamic ad inspired by Algerian culture', 'pub', 'A vibrant promotional video for {subject} in an Algerian urban setting, colorful streets of Algiers, modern Arabic typography overlay, energetic music feel, bright and punchy', 2),

-- Lifestyle category
('lifestyle-modern', 'Lifestyle Moderne', 'أسلوب حياة عصري', 'Modern Lifestyle', 'Ambiance lifestyle contemporaine et aspirationnelle', 'أجواء أسلوب حياة معاصرة وطموحة', 'Contemporary aspirational lifestyle vibe', 'lifestyle', 'A modern lifestyle video featuring {subject}, natural light, minimalist aesthetic, young Algerian professional setting, clean composition, authentic and relatable', 3),

('lifestyle-kabylie', 'Évasion Kabylie', 'هروب منوجو', 'Kabylie Escape', 'Paysages montagneux de la Kabylie avec tons chauds', 'مناظر جبلية خلابة بألوان دافئة', 'Mountain landscapes with warm tones', 'lifestyle', 'A serene lifestyle video with {subject} set against Kabylie mountain landscapes, olive groves, traditional Berber architecture, warm golden tones, peaceful atmosphere', 4),

-- Anime category
('anime-sahara', 'Anime Sahara', 'أنمي الصحراء', 'Sahara Anime', 'Style anime avec esthétique désert du Sahara', 'أسلوب أنمي بجماليات صحراء الصحراء', 'Anime style with Sahara desert aesthetics', 'anime', 'An anime-style video featuring {subject} in a Saharan desert setting, cel-shaded animation, sand dunes and oasis, vibrant sunset colors, Studio Ghibli inspired, flowing robes', 5),

('anime-oran-nights', 'Nuits Oran', 'ليالي وهران', 'Oran Nights', 'Animation nocturne inspirée des nuits d\'Oran', 'رسوم متحركة ليلية مستوحاة من ليالي وهران', 'Night animation inspired by Oran nightlife', 'anime', 'An anime-style night scene featuring {subject} in the vibrant streets of Oran, neon lights, Rai music atmosphere, cinematic anime cinematography, deep blues and purples', 6),

-- Cinema category
('cinema-epic', 'Epic Cinema', 'سينما ملحمية', 'Epic Cinema', 'Séquences épiques style blockbuster Hollywood', 'مشاهد ملحمية على طراز هوليوود', 'Epic Hollywood blockbuster style sequences', 'cinema', 'An epic cinematic sequence featuring {subject}, dramatic lighting, sweeping camera movements, orchestral score feel, IMAX quality, cinematic color grading, emotionally powerful', 7),

('cinema-noir', 'Noir Algérien', 'نوار جزائري', 'Algerian Noir', 'Ambiance film noir réinterprétée en contexte algérien', 'أجواء فيلم نوار في السياق الجزائري', 'Film noir atmosphere in Algerian context', 'cinema', 'A film noir style video featuring {subject} in the streets of old Algiers, black and white with selective color, dramatic shadows, mysterious atmosphere, classic detective story feel', 8),

-- Food category
('food-authentic', 'Cuisine Authentique', 'مطبخ أصيل', 'Authentic Cuisine', 'Mise en valeur des plats traditionnels algériens', 'إبراز الأطباق التقليدية الجزائرية', 'Showcasing traditional Algerian dishes', 'food', 'A mouthwatering food video featuring {subject}, close-up macro shots, steam rising, traditional Algerian table setting, warm terracotta colors, authentic homemade feeling, slow motion pour', 9),

('food-modern-chef', 'Chef Moderne', 'طاهٍ عصري', 'Modern Chef', 'Plating moderne style restaurant gastronomique', 'تقديم حديث بأسلوب المطاعم الفاخرة', 'Modern fine dining restaurant plating style', 'food', 'A professional food video featuring {subject} with modern fine dining plating, dramatic lighting on the dish, white minimalist background, chef hands composing, artistic presentation', 10),

-- Voyage category
('voyage-algerie', 'Explore l\'Algérie', 'استكشف الجزائر', 'Explore Algeria', 'Découverte des merveilles touristiques algériennes', 'اكتشاف عجائب الجزائر السياحية', 'Discover Algerian tourist wonders', 'voyage', 'A travel documentary style video featuring {subject} in Algeria, drone aerial shots of landscapes, from Sahara dunes to Mediterranean coast, Atlas mountains, vibrant culture, inspiring journey', 11),

-- Concept category
('concept-digital', 'Digital Concept', 'مفهوم رقمي', 'Digital Concept', 'Visualisation abstraite et futuriste pour la tech', 'تصور مجرد ومستقبلي للتكنولوجيا', 'Abstract futuristic visualization for tech', 'concept', 'A futuristic concept video featuring {subject} with digital particle effects, holographic displays, neural network visualizations, deep space background, tech startup feel, innovation and progress', 12);

-- Seed prompts library
insert into public.prompts_library (slug, title_fr, title_ar, title_en, description_fr, category, prompt_text, sort_order) values

-- Produit category
('produit-parfum-oud', 'Parfum Oud Premium', 'عطر العود الفاخر', 'Premium Oud Perfume', 'Mise en valeur d\'un flacon de parfum oriental', 'produit', 'A luxury perfume bottle with oud fragrance displayed on an ornate Arabic-style surface, dramatic side lighting, golden smoke wisps rising from the bottle, deep burgundy and gold color palette, slow rotation reveal, cinematic quality', 1),

('produit-robe-kabyle', 'Robe Kabyle Moderne', 'قندورة قبائلية عصرية', 'Modern Kabyle Dress', 'Présentation élégante d\'une robe traditionnelle', 'produit', 'An elegant Kabyle dress displayed in a modern fashion studio setting, traditional embroidery highlighted with soft spotlights, graceful fabric movement, fusion of traditional Berber patterns with contemporary styling, warm orange and silver tones', 2),

('produit-cosmetique', 'Cosmétique Naturel DZ', 'مستحضرات طبيعية', 'Natural DZ Cosmetics', 'Produits cosmétiques aux ingrédients algériens', 'produit', 'Natural cosmetic products made with Algerian argan oil and rose water displayed on a marble surface with fresh botanicals, clean white aesthetic, product ingredients artfully arranged around it, morning light, premium skincare brand feel', 3),

('produit-smartphone', 'Tech Unboxing', 'فتح صندوق التقنية', 'Tech Unboxing', 'Présentation dynamique d\'un smartphone', 'produit', 'A sleek smartphone unboxing and feature showcase video, premium packaging opening in slow motion, device floating with particle effects, screen displaying apps, tech review aesthetic, dark background with dramatic lighting, 4K sharp', 4),

('produit-bijou-berbere', 'Bijoux Berbères', 'مجوهرات أمازيغية', 'Berber Jewelry', 'Présentation de bijoux artisanaux berbères', 'produit', 'Handcrafted Berber silver jewelry displayed on natural stone surfaces with desert sand backdrop, traditional geometric patterns highlighted, warm sunset lighting, close-up details of intricate engravings, cultural heritage meets luxury presentation', 5),

-- Ambiance category
('ambiance-casbah-nuit', 'Casbah la Nuit', 'القصبة ليلاً', 'Casbah at Night', 'Ambiance nocturne mystérieuse de la Casbah', 'ambiance', 'The ancient Casbah of Algiers at night, narrow cobblestone streets lit by warm lanterns, mysterious shadows, blue hour atmosphere, jasmine flowers on whitewashed walls, a cat walking through the alley, cinematic handheld camera, nostalgic and magical', 6),

('ambiance-cafe-alger', 'Café Algérois', 'مقهى جزائري', 'Algiers Café', 'Atmosphère chaleureuse d\'un café traditionnel', 'ambiance', 'A traditional Algerian café interior, men playing dominos, steam rising from coffee cups with cardamom aroma implied, afternoon golden light through wooden shutters, Raï music atmosphere, tiled floors, vintage Arabic posters on walls', 7),

('ambiance-plage-oran', 'Plage d\'Oran', 'شاطئ وهران', 'Oran Beach', 'Ambiance estivale sur les plages d\'Oran', 'ambiance', 'A beautiful beach in Oran during summer, Mediterranean turquoise waters, local families enjoying the weekend, parasols and beach vendors, late afternoon golden light, children playing at the shoreline, joyful and vibrant Algerian summer atmosphere', 8),

('ambiance-marche-tlemcen', 'Marché de Tlemcen', 'سوق تلمسان', 'Tlemcen Market', 'Effervescence d\'un marché traditionnel', 'ambiance', 'A bustling traditional market in Tlemcen, colorful spice stalls, handwoven carpets and pottery, merchants calling out their wares, morning light filtering through market tent fabrics, authentic Maghrebi bazaar atmosphere, rich textures and colors', 9),

-- Emotion category
('emotion-nostalgie', 'Nostalgie DZ', 'الحنين الجزائري', 'DZ Nostalgia', 'Évocation émotionnelle des souvenirs d\'enfance', 'emotion', 'A nostalgic emotional video evoking Algerian childhood memories, old family photographs coming to life, vintage Algiers footage style, sepia tones transitioning to warm color, grandmother cooking couscous, laughter and family gatherings, deeply moving', 10),

('emotion-victoire', 'Fierté et Victoire', 'الفخر والانتصار', 'Pride and Victory', 'Célébration des succès et de la fierté nationale', 'emotion', 'An inspiring victory celebration video with Algerian green and white colors, athletes winning, entrepreneurs succeeding, students graduating, crowd celebrations, motivational energy, triumphant music feel, national pride and individual achievement', 11),

('emotion-amour-algerie', 'Amour de l\'Algérie', 'حب الجزائر', 'Love of Algeria', 'Hommage poétique à la beauté de l\'Algérie', 'emotion', 'A poetic love letter to Algeria video, sweeping landscapes from Sahara to Mediterranean, diverse faces of Algerian people, ancient Roman ruins to modern Algiers skyline, unity in diversity, cinematic poetry, deeply patriotic and beautiful', 12),

-- Food category
('food-couscous-vendredi', 'Couscous du Vendredi', 'كسكسي الجمعة', 'Friday Couscous', 'Préparation traditionnelle du couscous familial', 'food', 'Traditional Algerian Friday couscous preparation video, grandmother hands rolling semolina, steam from the couscoussier, family gathering around the table, seven vegetables arranged beautifully, lamb shoulder glistening, saffron and ras el hanout spices', 13),

('food-makroud', 'Makroud de Grand-mère', 'مقروط الجدة', 'Grandmother Makroud', 'Recette traditionnelle du gâteau algérien', 'food', 'Traditional Algerian makroud pastry being made by experienced hands, honey glistening over semolina and date diamonds, sesame seeds sparkling, traditional Algerian kitchen setting, warm amber tones, sweet steam rising, family recipe passed through generations', 14),

('food-chakhchoukha', 'Chakhchoukha Biskra', 'شخشوخة بسكرة', 'Biskra Chakhchoukha', 'Plat traditionnel des Aurès revisité', 'food', 'Authentic Biskra chakhchoukha being prepared in a traditional Aurès kitchen, torn rqeeq flatbread layered in earthenware bowl, rich lamb and merguez stew poured over, fresh tomato sauce and chickpeas, orange and red spice colors, desert cooking atmosphere', 15),

('food-pastilla', 'Pastilla au Lait', 'بسطيلة بالحليب', 'Milk Pastilla', 'Dessert raffiné aux influences andalouses', 'food', 'Elegant Algerian milk pastilla dessert video, flaky warqa pastry layers dusted with powdered sugar and cinnamon, creamy almond filling oozing, fine dining dessert presentation, Andalusian heritage influence, golden and white color palette, sophisticated and delicate', 16),

-- Voyage category
('voyage-tassili', 'Tassili n\'Ajjer', 'تاسيلي ناجر', 'Tassili n\'Ajjer', 'Exploration des peintures rupestres millénaires', 'voyage', 'A breathtaking travel documentary about Tassili n\'Ajjer UNESCO World Heritage site, ancient rock paintings of prehistoric animals and humans, massive sandstone formations in surreal colors, Tuareg guide leading expedition, sunrise over the plateau, timeless and majestic', 17),

('voyage-ghardaia', 'Ghardaïa & Mzab', 'غرداية والمزاب', 'Ghardaia & Mzab', 'Architecture unique de la vallée du M\'Zab', 'voyage', 'UNESCO World Heritage Ghardaia M\'Zab valley travel video, unique beehive architecture of pentapolis cities, whitewashed buildings with colorful doors, date palm oasis, Mozabite culture and markets, geometric urban planning seen from above, timeless desert civilization', 18),

('voyage-oran-bord-mer', 'Oran en Bord de Mer', 'وهران على البحر', 'Oran by the Sea', 'La perle de la Méditerranée', 'voyage', 'Travel vlog style video of Oran\'s Mediterranean coastline, Santa Cruz fortress above the city, Spanish colonial architecture meets Algerian culture, vibrant corniche promenade, seafood restaurants, sunset over the sea, modern and historical Oran, joyful Oranais lifestyle', 19),

('voyage-hoggar', 'Hoggar Mystique', 'الهقار الغامض', 'Mystical Hoggar', 'Les volcans noirs du massif du Hoggar', 'voyage', 'Mystical drone footage over Hoggar mountains in Tamanrasset, volcanic black rock formations against golden desert, ancient Tuareg caravan routes, Assekrem hermitage at dawn with panoramic views, stars over the desert at night, spiritual and awe-inspiring landscape', 20),

-- Concept category
('concept-startup-dz', 'Startup Algérienne', 'شركة ناشئة جزائرية', 'Algerian Startup', 'Visualisation du dynamisme des startups DZ', 'concept', 'A dynamic startup pitch video concept for an Algerian tech company, young diverse team in a modern Algiers co-working space, holographic data visualizations, mobile app screenshots floating, code on screens, investors and product demos, innovation ecosystem, startup energy', 21),

('concept-agriculture-smart', 'Agriculture Intelligente', 'زراعة ذكية', 'Smart Agriculture', 'Technologie agricole pour les plaines algériennes', 'concept', 'Smart agriculture technology concept video for Algerian wheat plains, drone surveying vast fields, IoT sensors monitoring soil, farmer using tablet to manage irrigation, satellite imagery overlays, harvest season with modern equipment, feeding Algeria through innovation', 22),

('concept-energie-solaire', 'Énergie Solaire Sahara', 'طاقة شمسية صحراوية', 'Sahara Solar Energy', 'Transition énergétique et panneaux solaires', 'concept', 'Futuristic solar energy concept for the Algerian Sahara, vast solar panel fields stretching to the horizon, clean energy data visualization, energy flowing from desert to cities, engineers inspecting infrastructure, green energy transition, sustainable future for Algeria', 23),

('concept-mode-fusion', 'Mode Fusion MENA', 'موضة فيوجن منطقة', 'MENA Fashion Fusion', 'Fusion mode traditionnelle et contemporaine', 'concept', 'High fashion concept video showing fusion of traditional Maghrebi textiles with contemporary global fashion design, models on a rooftop in Algiers, Atlas silk with modern cuts, jewel tones, Berber patterns in streetwear, fashion week aesthetic, cultural identity through style', 24),

('concept-jeux-video-dz', 'Jeu Vidéo Algérien', 'لعبة فيديو جزائرية', 'Algerian Video Game', 'Concept artistique pour un jeu vidéo DZ', 'concept', 'Cinematic video game concept trailer set in ancient Algeria, a warrior from the Numidian kingdom fights through Roman Caesarea, realistic graphics with stylized artistic direction, epic action sequences, North African mythology creatures, Amazigh symbols and runes, AAA game quality', 25),

-- Additional mixed entries
('produit-huile-argan', 'Huile d\'Argan DZ', 'زيت الأرغان', 'Argan Oil DZ', 'Cosmétique bio aux trésors naturels algériens', 'produit', 'Pure Algerian argan oil product video, amber oil pouring from carved wooden bottle, argan nuts cracking open revealing golden kernels, Saharan oasis backdrop, morning dew on nuts, traditional pressing process glimpse, luxury organic beauty product presentation', 26),

('ambiance-festival-timgad', 'Festival de Timgad', 'مهرجان تيمقاد', 'Timgad Festival', 'Ambiance du célèbre festival culturel algérien', 'ambiance', 'The legendary Timgad International Festival ambiance, world music performers on stage within ancient Roman ruins, audience under stars, lights illuminating 2000-year-old columns, cultural fusion of East and West, magical summer night in the Aurès, unforgettable atmosphere', 27),

('voyage-bejaia-bleue', 'Béjaïa la Bleue', 'بجاية الزرقاء', 'Blue Bejaia', 'La perle des côtes kabyles', 'voyage', 'Travel video of Bejaia on the Kabylie coast, crystal clear Cap Carbon waters, hiking trails through pine forests to Mediterranean viewpoints, local fishermen at the port, colorful boats bobbing, fresh seafood lunch, summer paradise, Blue Pearl of Algeria', 28),

('food-merguez-grill', 'Merguez & Grillades', 'مرقاز ومشاوي', 'Merguez & Grill', 'Barbecue algérien festif en plein air', 'food', 'Festive Algerian outdoor barbecue video, merguez sausages sizzling on charcoal grill, smoke rising cinematically, friends and family gathered, harissa and chermoula sauce preparation, fresh bread baked in clay oven, cold drinks, laughter and celebration, joyful weekend atmosphere', 29),

('concept-ia-dz', 'IA Faite en DZ', 'ذكاء اصطناعي جزائري', 'Made in DZ AI', 'Futur de l\'intelligence artificielle en Algérie', 'concept', 'Concept video about artificial intelligence made in Algeria, young Algerian engineers coding, neural network visualizations with Arabic script data, AI models processing Darija language, smart city applications in Algiers, brain-computer interface concepts, pride in Algerian tech innovation', 30);
