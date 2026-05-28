-- Run this in Supabase Dashboard > SQL Editor
-- Creates the image_generations table with free edit tracking

CREATE TABLE IF NOT EXISTS image_generations (
  id               UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id          UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  prompt           TEXT NOT NULL,
  image_url        TEXT NOT NULL,
  source_image_url TEXT,
  format           TEXT NOT NULL DEFAULT '1:1',
  quality          TEXT NOT NULL DEFAULT 'standard',
  free_edits_used  INTEGER NOT NULL DEFAULT 0,
  created_at       TIMESTAMPTZ DEFAULT now() NOT NULL
);

ALTER TABLE image_generations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own image_generations"
  ON image_generations FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own image_generations"
  ON image_generations FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Service role can update free_edits_used (used by API routes with admin client)
-- No additional policy needed: service role bypasses RLS
