import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { TeamMember } from '@/types';

interface UseTeamResult {
  members: TeamMember[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  createMember: (member: Omit<TeamMember, 'id' | 'created_at' | 'updated_at'>) => Promise<TeamMember | null>;
  updateMember: (id: string, updates: Partial<TeamMember>) => Promise<TeamMember | null>;
  deleteMember: (id: string) => Promise<boolean>;
  uploadPhoto: (file: File, memberId: string) => Promise<string | null>;
}

export function useTeam(): UseTeamResult {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchMembers = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const { data, error: queryError } = await supabase
        .from('team_members')
        .select('*')
        .order('created_at', { ascending: true });

            if (queryError) throw queryError;
      setMembers(data || []);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMembers();
  }, [fetchMembers]);

    const createMember = async (member: Omit<TeamMember, 'id' | 'created_at' | 'updated_at'>): Promise<TeamMember | null> => {
    if (!isSupabaseConfigured()) return null;

        try {
      const { data, error: insertError } = await supabase
        .from('team_members')
        .insert(member)
        .select()
        .single();

            if (insertError) throw insertError;
      await fetchMembers();
      return data;
    } catch (err) {
      console.error('[useTeam] Failed to create member:', err);
      setError(err instanceof Error ? err : new Error('Failed to create member'));
      return null;
    }
  };

    const updateMember = async (id: string, updates: Partial<TeamMember>): Promise<TeamMember | null> => {
    if (!isSupabaseConfigured()) return null;

        try {
      const { data, error: updateError } = await supabase
        .from('team_members')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

            if (updateError) throw updateError;
      await fetchMembers();
      return data;
    } catch (err) {
      console.error('[useTeam] Failed to update member:', err);
      setError(err instanceof Error ? err : new Error('Failed to update member'));
      return null;
    }
  };

  const deleteMember = async (id: string): Promise<boolean> => {
    if (!isSupabaseConfigured()) return false;

    try {
      const { error: deleteError } = await supabase
        .from('team_members')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      await fetchMembers();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to delete member'));
      return false;
    }
  };

    const uploadPhoto = async (file: File, memberId: string): Promise<string | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${memberId}-${Date.now()}.${fileExt}`;
            const filePath = `team/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, file);

      if (uploadError) {
        console.error('[useTeam] Upload error:', uploadError);
        throw uploadError;
      }

            const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      return publicUrl;
    } catch (err) {
      console.error('[useTeam] Failed to upload photo:', err);
      setError(err instanceof Error ? err : new Error('Failed to upload photo'));
      return null;
    }
  };

  return {
    members,
    loading,
    error,
    refetch: fetchMembers,
    createMember,
    updateMember,
    deleteMember,
    uploadPhoto,
  };
}
