import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { Aircraft } from '@/types';

interface UseAircraftResult {
  aircraft: Aircraft[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  createAircraft: (aircraft: Omit<Aircraft, 'id' | 'created_at' | 'updated_at'>) => Promise<Aircraft | null>;
  updateAircraft: (id: string, updates: Partial<Aircraft>) => Promise<Aircraft | null>;
  deleteAircraft: (id: string) => Promise<boolean>;
  uploadImage: (file: File, aircraftId: string) => Promise<string | null>;
}

export function useAircraft(): UseAircraftResult {
  const [aircraft, setAircraft] = useState<Aircraft[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchAircraft = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const { data, error: queryError } = await supabase
        .from('aircraft')
        .select('*')
        .order('created_at', { ascending: true });

      if (queryError) throw queryError;
      setAircraft(data || []);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAircraft();
  }, [fetchAircraft]);

      const createAircraft = async (item: Omit<Aircraft, 'id' | 'created_at' | 'updated_at'>): Promise<Aircraft | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error: insertError } = await supabase
        .from('aircraft')
        .insert(item)
        .select()
        .single();

      if (insertError) throw insertError;
      await fetchAircraft();
      return data;
    } catch (err) {
      console.error('[useAircraft] Failed to create aircraft:', err);
      setError(err instanceof Error ? err : new Error('Failed to create aircraft'));
      return null;
    }
  };

  const updateAircraft = async (id: string, updates: Partial<Aircraft>): Promise<Aircraft | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error: updateError } = await supabase
        .from('aircraft')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (updateError) throw updateError;
      await fetchAircraft();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to update aircraft'));
      return null;
    }
  };

  const deleteAircraft = async (id: string): Promise<boolean> => {
    if (!isSupabaseConfigured()) return false;

    try {
      const { error: deleteError } = await supabase
        .from('aircraft')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      await fetchAircraft();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to delete aircraft'));
      return false;
    }
  };

  const uploadImage = async (file: File, aircraftId: string): Promise<string | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${aircraftId}-${Date.now()}.${fileExt}`;
      const filePath = `fleet/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      return publicUrl;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to upload image'));
      return null;
    }
  };

  return {
    aircraft,
    loading,
    error,
    refetch: fetchAircraft,
    createAircraft,
    updateAircraft,
    deleteAircraft,
    uploadImage,
  };
}
