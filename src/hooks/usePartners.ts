import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { Partner } from '@/types';

interface UsePartnersResult {
  partners: Partner[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  createPartner: (item: Omit<Partner, 'id' | 'created_at' | 'updated_at'>) => Promise<Partner | null>;
  updatePartner: (id: string, updates: Partial<Partner>) => Promise<Partner | null>;
  deletePartner: (id: string) => Promise<boolean>;
  uploadLogo: (file: File, partnerId: string) => Promise<string | null>;
}

export function usePartners(): UsePartnersResult {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchPartners = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const { data, error: queryError } = await supabase
        .from('partners')
        .select('*')
        .order('created_at', { ascending: true });

      if (queryError) throw queryError;
      setPartners(data || []);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPartners();
  }, [fetchPartners]);

  const createPartner = async (item: Omit<Partner, 'id' | 'created_at' | 'updated_at'>): Promise<Partner | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error: insertError } = await supabase
        .from('partners')
        .insert(item)
        .select()
        .single();

      if (insertError) throw insertError;
      await fetchPartners();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to create partner'));
      return null;
    }
  };

  const updatePartner = async (id: string, updates: Partial<Partner>): Promise<Partner | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error: updateError } = await supabase
        .from('partners')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (updateError) throw updateError;
      await fetchPartners();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to update partner'));
      return null;
    }
  };

  const deletePartner = async (id: string): Promise<boolean> => {
    if (!isSupabaseConfigured()) return false;

    try {
      const { error: deleteError } = await supabase
        .from('partners')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      await fetchPartners();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to delete partner'));
      return false;
    }
  };

  const uploadLogo = async (file: File, partnerId: string): Promise<string | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${partnerId}-${Date.now()}.${fileExt}`;
      const filePath = `partners/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      return publicUrl;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to upload logo'));
      return null;
    }
  };

  return {
    partners,
    loading,
    error,
    refetch: fetchPartners,
    createPartner,
    updatePartner,
    deletePartner,
    uploadLogo,
  };
}