-- Supabase RLS Diagnostic and Fix Script
-- Run this in Supabase SQL Editor to diagnose and fix RLS issues

-- ============================================
-- PART 1: DIAGNOSTIC QUERIES
-- ============================================

-- Check if tables exist
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('team_members', 'aircraft', 'events', 'media', 'news', 'partners', 'roadmap', 'team_stats', 'site_settings');

-- Check RLS is enabled on all tables
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename IN ('team_members', 'aircraft', 'events', 'media', 'news', 'partners', 'roadmap', 'team_stats', 'site_settings');

-- List all RLS policies
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies 
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- Check storage bucket
SELECT * FROM storage.buckets WHERE id = 'images';

-- Check storage policies
SELECT * FROM pg_policies WHERE tablename = 'objects';

-- ============================================
-- PART 2: FIX POLICIES (Run if needed)
-- ============================================

-- Drop existing policies if they exist and recreate
DROP POLICY IF EXISTS "Auth users all team_members" ON team_members;
DROP POLICY IF EXISTS "Auth users all aircraft" ON aircraft;
DROP POLICY IF EXISTS "Auth users all events" ON events;
DROP POLICY IF EXISTS "Auth users all media" ON media;
DROP POLICY IF EXISTS "Auth users all news" ON news;
DROP POLICY IF EXISTS "Auth users all partners" ON partners;
DROP POLICY IF EXISTS "Auth users all roadmap" ON roadmap;
DROP POLICY IF EXISTS "Auth users all team_stats" ON team_stats;
DROP POLICY IF EXISTS "Auth users all site_settings" ON site_settings;

-- Create policies for authenticated users (full access)
CREATE POLICY "Authenticated users can manage team_members"
  ON team_members
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage aircraft"
  ON aircraft
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage events"
  ON events
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage media"
  ON media
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage news"
  ON news
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage partners"
  ON partners
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage roadmap"
  ON roadmap
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage team_stats"
  ON team_stats
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage site_settings"
  ON site_settings
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Drop and recreate storage policies
DROP POLICY IF EXISTS "Public read images" ON storage.objects;
DROP POLICY IF EXISTS "Auth upload images" ON storage.objects;
DROP POLICY IF EXISTS "Auth update images" ON storage.objects;
DROP POLICY IF EXISTS "Auth delete images" ON storage.objects;

-- Create storage policies
CREATE POLICY "Public read images"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id = 'images');

CREATE POLICY "Authenticated users can upload images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'images');

CREATE POLICY "Authenticated users can update images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'images');

CREATE POLICY "Authenticated users can delete images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'images');

-- ============================================
-- PART 3: SERVICE ROLE POLICY (Optional)
-- ============================================
-- If you want to use service_role key for admin operations,
-- you can add these policies. WARNING: Only use service_role 
-- on the server side, never in client code!

-- Grant service_role full access to all tables
-- GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
