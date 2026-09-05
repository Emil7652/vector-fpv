// Team Member Types
export type TeamRole = 'Captain' | 'Pilot' | 'Co-Pilot' | 'Engineer' | 'Mechanic' | 'Media' | 'Manager';
export type TeamStatus = 'Active' | 'Inactive' | 'Alumni';

export interface SocialLinks {
  telegram?: string;
  vk?: string;
  youtube?: string;
  instagram?: string;
  github?: string;
}

export interface TeamMemberStats {
  flights?: number;
  best_lap?: number | null;
  races?: number;
  wins?: number;
  training_hours?: number;
}

export interface TeamMember {
  id: string;
  name: string;
  nickname?: string;
  role: TeamRole;
  number?: number;
  short_description?: string;
  bio?: string;
  photo?: string;
  social_links?: SocialLinks;
  stats?: TeamMemberStats;
  status: TeamStatus;
  created_at: string;
  updated_at: string;
}

// Aircraft Types
export type AircraftCategory = 'RACING' | 'TRAINING' | 'CINEMATIC' | 'WHOOP' | 'EXPERIMENTAL' | 'OTHER';
export type AircraftStatus = 'ACTIVE' | 'MAINTENANCE' | 'RETIRED';

export interface Aircraft {
  id: string;
  name: string;
  team_code?: string;
  manufacturer?: string;
  model?: string;
  category: AircraftCategory;
  weight?: number;
  prop_size?: string;
  radio_system?: string;
  video_system?: string;
  battery?: string;
  description?: string;
  image?: string;
  status: AircraftStatus;
  created_at: string;
  updated_at: string;
}

// Event Types
export type EventStatus = 'UPCOMING' | 'LIVE' | 'COMPLETED';

export interface EventParticipant {
  pilot_id: string;
  pilot_name: string;
  aircraft_id?: string;
  aircraft_name?: string;
}

export interface EventResult {
  position: number;
  pilot_id: string;
  pilot_name: string;
  lap_time?: number;
  best_lap?: number;
  points?: number;
}

export interface Event {
  id: string;
  name: string;
  date: string;
  location?: string;
  description?: string;
  cover_image?: string;
  status: EventStatus;
  participants?: EventParticipant[];
  results?: EventResult[];
  created_at: string;
  updated_at: string;
}

// Race Result Types
export interface RaceResult {
  id: string;
  event_id: string;
  pilot_id: string;
  aircraft_id?: string;
  lap_time?: number;
  position?: number;
  points?: number;
  notes?: string;
  created_at: string;
}

// Media Types
export type MediaType = 'PHOTO' | 'VIDEO' | 'SHORT';
export type MediaCategory = 'TRAINING' | 'RACING' | 'TEAM' | 'ENGINEERING' | 'EVENTS' | 'BEHIND_THE_SCENES';

export interface MediaItem {
  id: string;
  title?: string;
  description?: string;
  type: MediaType;
  category: MediaCategory;
  image?: string;
  video_url?: string;
  date?: string;
  pilot_id?: string;
  event_id?: string;
  published: boolean;
  created_at: string;
  updated_at: string;
}

// News Types
export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  cover_image?: string;
  author?: string;
  published: boolean;
  created_at: string;
  updated_at: string;
}

// Partner Types
export type PartnerType = 'MAIN_PARTNER' | 'TECH_PARTNER' | 'MEDIA_PARTNER' | 'EVENT_PARTNER';
export type PartnerStatus = 'ACTIVE' | 'INACTIVE';

export interface Partner {
  id: string;
  name: string;
  logo?: string;
  description?: string;
  website?: string;
  type: PartnerType;
  status: PartnerStatus;
  start_date?: string;
  created_at: string;
  updated_at: string;
}

// Roadmap Types
export type RoadmapStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED';

export interface RoadmapItem {
  id: string;
  title: string;
  date?: string;
  description?: string;
  status: RoadmapStatus;
  order: number;
  created_at: string;
  updated_at: string;
}

// Team Statistics Types
export interface TeamStats {
  total_flights: number;
  total_laps: number;
  total_races: number;
  training_hours: number;
  crashes: number;
  best_lap?: number | null;
  updated_at: string;
}

// Site Settings Types
export interface SiteSettings {
  team_name: string;
  tagline: string;
  description?: string;
  email?: string;
  vk?: string;
  telegram?: string;
  youtube?: string;
  logo?: string;
  hero_image?: string;
  og_image?: string;
  updated_at: string;
}

// Profile Types (for auth)
export type UserRole = 'admin' | 'user';

export interface Profile {
  id: string;
  email: string;
  role: UserRole;
  created_at: string;
  updated_at: string;
}
