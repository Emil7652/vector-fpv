-- Supabase Database Initialization Script
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Team Members table
CREATE TABLE IF NOT EXISTS team_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  nickname TEXT,
  role TEXT NOT NULL DEFAULT 'Pilot',
  number INTEGER,
  short_description TEXT,
  bio TEXT,
  photo TEXT,
  social_links JSONB,
  stats JSONB,
  status TEXT NOT NULL DEFAULT 'Active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Aircraft table
CREATE TABLE IF NOT EXISTS aircraft (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  team_code TEXT,
  manufacturer TEXT,
  model TEXT,
  category TEXT NOT NULL DEFAULT 'RACING',
  weight INTEGER,
  prop_size TEXT,
  radio_system TEXT,
  video_system TEXT,
  battery TEXT,
  description TEXT,
  image TEXT,
  status TEXT NOT NULL DEFAULT 'ACTIVE',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Events table
CREATE TABLE IF NOT EXISTS events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  date TIMESTAMPTZ,
  location TEXT,
  description TEXT,
  cover_image TEXT,
  status TEXT NOT NULL DEFAULT 'UPCOMING',
  participants JSONB,
  results JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Media table
CREATE TABLE IF NOT EXISTS media (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT,
  description TEXT,
  type TEXT NOT NULL DEFAULT 'PHOTO',
  category TEXT NOT NULL DEFAULT 'TEAM',
  image TEXT,
  video_url TEXT,
  date TIMESTAMPTZ,
  pilot_id UUID REFERENCES team_members(id),
  event_id UUID REFERENCES events(id),
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- News table
CREATE TABLE IF NOT EXISTS news (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  cover_image TEXT,
  author TEXT,
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Partners table
CREATE TABLE IF NOT EXISTS partners (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  logo TEXT,
  description TEXT,
  website TEXT,
  type TEXT NOT NULL DEFAULT 'TECH_PARTNER',
  status TEXT NOT NULL DEFAULT 'ACTIVE',
  start_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Roadmap table
CREATE TABLE IF NOT EXISTS roadmap (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  date TIMESTAMPTZ,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'PLANNED',
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Team Stats table
CREATE TABLE IF NOT EXISTS team_stats (
  id INTEGER PRIMARY KEY DEFAULT 1,
  total_flights INTEGER DEFAULT 0,
  total_laps INTEGER DEFAULT 0,
  total_races INTEGER DEFAULT 0,
  training_hours INTEGER DEFAULT 0,
  crashes INTEGER DEFAULT 0,
  best_lap NUMERIC,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Site Settings table
CREATE TABLE IF NOT EXISTS site_settings (
  id INTEGER PRIMARY KEY DEFAULT 1,
  team_name TEXT NOT NULL DEFAULT 'VECTOR FPV',
  tagline TEXT NOT NULL DEFAULT '',
  description TEXT,
  email TEXT,
  vk TEXT,
  telegram TEXT,
  youtube TEXT,
  logo TEXT,
  hero_image TEXT,
  og_image TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert defaults
INSERT INTO site_settings (id, team_name, tagline) VALUES (1, 'VECTOR FPV', 'FPV Racing Team') ON CONFLICT (id) DO NOTHING;
INSERT INTO team_stats (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- Enable Row Level Security
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE aircraft ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE media ENABLE ROW LEVEL SECURITY;
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
ALTER TABLE partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE roadmap ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Policies for authenticated users (admin)
CREATE POLICY "Auth users all team_members" ON team_members FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth users all aircraft" ON aircraft FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth users all events" ON events FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth users all media" ON media FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth users all news" ON news FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth users all partners" ON partners FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth users all roadmap" ON roadmap FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth users all team_stats" ON team_stats FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth users all site_settings" ON site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Policies for anonymous users (public read)
CREATE POLICY "Anon read team_members" ON team_members FOR SELECT TO anon USING (true);
CREATE POLICY "Anon read aircraft" ON aircraft FOR SELECT TO anon USING (true);
CREATE POLICY "Anon read events" ON events FOR SELECT TO anon USING (true);
CREATE POLICY "Anon read media" ON media FOR SELECT TO anon USING (published = true);
CREATE POLICY "Anon read news" ON news FOR SELECT TO anon USING (published = true);
CREATE POLICY "Anon read partners" ON partners FOR SELECT TO anon USING (status = 'ACTIVE');
CREATE POLICY "Anon read roadmap" ON roadmap FOR SELECT TO anon USING (true);
CREATE POLICY "Anon read team_stats" ON team_stats FOR SELECT TO anon USING (true);
CREATE POLICY "Anon read site_settings" ON site_settings FOR SELECT TO anon USING (true);

-- Storage bucket for images
INSERT INTO storage.buckets (id, name, public) VALUES ('images', 'images', true) ON CONFLICT (id) DO NOTHING;

-- Storage policies
CREATE POLICY "Public read images" ON storage.objects FOR SELECT TO public USING (bucket_id = 'images');
CREATE POLICY "Auth upload images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'images');
CREATE POLICY "Auth update images" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'images');
CREATE POLICY "Auth delete images" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'images');

