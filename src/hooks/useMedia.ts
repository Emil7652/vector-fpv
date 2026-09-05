import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { MediaItem } from '@/types';

interface UseMediaResult {
  media: MediaItem[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  createMedia: (item: Omit<MediaItem, 'id' | 'created_at' | 'updated_at'>) => Promise<MediaItem | null>;
  updateMedia: (id: string, updates: Partial<MediaItem>) => Promise<MediaItem | null>;
  deleteMedia: (id: string) => Promise<boolean>;
  uploadImage: (file: File, mediaId: string) => Promise<string | null>;
}

export function useMedia(): UseMediaResult {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchMedia = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const { data, error: queryError } = await supabase
        .from('media')
        .select('*')
        .order('date', { ascending: false });

      if (queryError) throw queryError;
      setMedia(data || []);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMedia();
  }, [fetchMedia]);

  const createMedia = async (item: Omit<MediaItem, 'id' | 'created_at' | 'updated_at'>): Promise<MediaItem | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error: insertError } = await supabase
        .from('media')
        .insert(item)
        .select()
        .single();

      if (insertError) throw insertError;
      await fetchMedia();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to create media'));
      return null;
    }
  };

  const updateMedia = async (id: string, updates: Partial<MediaItem>): Promise<MediaItem | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error: updateError } = await supabase
        .from('media')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (updateError) throw updateError;
      await fetchMedia();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to update media'));
      return null;
    }
  };

  const deleteMedia = async (id: string): Promise<boolean> => {
    if (!isSupabaseConfigured()) return false;

    try {
      const { error: deleteError } = await supabase
        .from('media')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      await fetchMedia();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to delete media'));
      return false;
    }
  };

  const uploadImage = async (file: File, mediaId: string): Promise<string | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${mediaId}-${Date.now()}.${fileExt}`;
      const filePath = `media/${fileName}`;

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
    media,
    loading,
    error,
    refetch: fetchMedia,
    createMedia,
    updateMedia,
    deleteMedia,
    uploadImage,
  };
}