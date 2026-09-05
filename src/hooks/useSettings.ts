import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { SiteSettings, TeamStats } from '@/types';

interface UseSettingsResult {
  siteSettings: SiteSettings | null;
  teamStats: TeamStats | null;
  loading: boolean;
  error: Error | null;
  updateSiteSettings: (settings: Partial<SiteSettings>) => Promise<boolean>;
  updateTeamStats: (stats: Partial<TeamStats>) => Promise<boolean>;
  uploadHeroImage: (file: File) => Promise<string | null>;
}

export function useSettings(): UseSettingsResult {
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [teamStats, setTeamStats] = useState<TeamStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const [settingsResult, statsResult] = await Promise.all([
        supabase.from('site_settings').select('*').single(),
        supabase.from('team_stats').select('*').single(),
      ]);

      if (settingsResult.error) throw settingsResult.error;
      if (statsResult.error) throw statsResult.error;

      setSiteSettings(settingsResult.data);
      setTeamStats(statsResult.data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const updateSiteSettings = async (settings: Partial<SiteSettings>): Promise<boolean> => {
    if (!isSupabaseConfigured()) return false;

    try {
      const { error: updateError } = await supabase
        .from('site_settings')
        .update({ ...settings, updated_at: new Date().toISOString() })
        .eq('id', 1);

      if (updateError) throw updateError;
      await fetchData();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to update settings'));
      return false;
    }
  };

  const updateTeamStats = async (stats: Partial<TeamStats>): Promise<boolean> => {
    if (!isSupabaseConfigured()) return false;

    try {
      const { error: updateError } = await supabase
        .from('team_stats')
        .update({ ...stats, updated_at: new Date().toISOString() })
        .eq('id', 1);

      if (updateError) throw updateError;
      await fetchData();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to update stats'));
      return false;
    }
  };

  const uploadHeroImage = async (file: File): Promise<string | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `hero/hero-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(fileName);

      // Save to site_settings
      await updateSiteSettings({ hero_image: publicUrl });
      
      return publicUrl;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to upload hero image'));
      return null;
    }
  };

  return {
    siteSettings,
    teamStats,
    loading,
    error,
    updateSiteSettings,
    updateTeamStats,
    uploadHeroImage,
  };
}