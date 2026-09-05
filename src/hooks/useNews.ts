import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { NewsItem } from '@/types';

interface UseNewsResult {
  news: NewsItem[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  createNews: (item: Omit<NewsItem, 'id' | 'created_at' | 'updated_at'>) => Promise<NewsItem | null>;
  updateNews: (id: string, updates: Partial<NewsItem>) => Promise<NewsItem | null>;
  deleteNews: (id: string) => Promise<boolean>;
  uploadCover: (file: File, newsId: string) => Promise<string | null>;
}

export function useNews(): UseNewsResult {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchNews = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const { data, error: queryError } = await supabase
        .from('news')
        .select('*')
        .order('created_at', { ascending: false });

      if (queryError) throw queryError;
      setNews(data || []);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  const createNews = async (item: Omit<NewsItem, 'id' | 'created_at' | 'updated_at'>): Promise<NewsItem | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error: insertError } = await supabase
        .from('news')
        .insert(item)
        .select()
        .single();

      if (insertError) throw insertError;
      await fetchNews();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to create news'));
      return null;
    }
  };

  const updateNews = async (id: string, updates: Partial<NewsItem>): Promise<NewsItem | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error: updateError } = await supabase
        .from('news')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (updateError) throw updateError;
      await fetchNews();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to update news'));
      return null;
    }
  };

    const deleteNews = async (id: string): Promise<boolean> => {
    if (!isSupabaseConfigured()) return false;

    try {
      const { error: deleteError } = await supabase
        .from('news')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      await fetchNews();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to delete news'));
      return false;
    }
  };

  const uploadCover = async (file: File, newsId: string): Promise<string | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${newsId}-${Date.now()}.${fileExt}`;
      const filePath = `news/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      return publicUrl;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to upload cover'));
      return null;
    }
  };

  return {
    news,
    loading,
    error,
    refetch: fetchNews,
    createNews,
    updateNews,
    deleteNews,
    uploadCover,
  };
}