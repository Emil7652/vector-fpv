import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { RoadmapItem } from '@/types';

interface UseRoadmapResult {
  items: RoadmapItem[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  createItem: (item: Omit<RoadmapItem, 'id' | 'created_at' | 'updated_at'>) => Promise<RoadmapItem | null>;
  updateItem: (id: string, updates: Partial<RoadmapItem>) => Promise<RoadmapItem | null>;
  deleteItem: (id: string) => Promise<boolean>;
}

export function useRoadmap(): UseRoadmapResult {
  const [items, setItems] = useState<RoadmapItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchItems = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const { data, error: queryError } = await supabase
        .from('roadmap')
        .select('*')
        .order('order', { ascending: true });

      if (queryError) throw queryError;
      setItems(data || []);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const createItem = async (item: Omit<RoadmapItem, 'id' | 'created_at' | 'updated_at'>): Promise<RoadmapItem | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error: insertError } = await supabase
        .from('roadmap')
        .insert(item)
        .select()
        .single();

      if (insertError) throw insertError;
      await fetchItems();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to create roadmap item'));
      return null;
    }
  };

  const updateItem = async (id: string, updates: Partial<RoadmapItem>): Promise<RoadmapItem | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error: updateError } = await supabase
        .from('roadmap')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (updateError) throw updateError;
      await fetchItems();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to update roadmap item'));
      return null;
    }
  };

  const deleteItem = async (id: string): Promise<boolean> => {
    if (!isSupabaseConfigured()) return false;

    try {
      const { error: deleteError } = await supabase
        .from('roadmap')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      await fetchItems();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to delete roadmap item'));
      return false;
    }
  };

  return {
    items,
    loading,
    error,
    refetch: fetchItems,
    createItem,
    updateItem,
    deleteItem,
  };
}