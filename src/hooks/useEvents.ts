import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { Event } from '@/types';

interface UseEventsResult {
  events: Event[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  createEvent: (event: Omit<Event, 'id' | 'created_at' | 'updated_at'>) => Promise<Event | null>;
  updateEvent: (id: string, updates: Partial<Event>) => Promise<Event | null>;
  deleteEvent: (id: string) => Promise<boolean>;
  uploadCoverImage: (file: File, eventId: string) => Promise<string | null>;
}

export function useEvents(): UseEventsResult {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchEvents = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const { data, error: queryError } = await supabase
        .from('events')
        .select('*')
        .order('date', { ascending: true });

      if (queryError) throw queryError;
      setEvents(data || []);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const createEvent = async (event: Omit<Event, 'id' | 'created_at' | 'updated_at'>): Promise<Event | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error: insertError } = await supabase
        .from('events')
        .insert(event)
        .select()
        .single();

      if (insertError) throw insertError;
      await fetchEvents();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to create event'));
      return null;
    }
  };

  const updateEvent = async (id: string, updates: Partial<Event>): Promise<Event | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const { data, error: updateError } = await supabase
        .from('events')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (updateError) throw updateError;
      await fetchEvents();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to update event'));
      return null;
    }
  };

  const deleteEvent = async (id: string): Promise<boolean> => {
    if (!isSupabaseConfigured()) return false;

    try {
      const { error: deleteError } = await supabase
        .from('events')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      await fetchEvents();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to delete event'));
      return false;
    }
  };

  const uploadCoverImage = async (file: File, eventId: string): Promise<string | null> => {
    if (!isSupabaseConfigured()) return null;

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `events/${eventId}-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(fileName);

      return publicUrl;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to upload cover image'));
      return null;
    }
  };

  return {
    events,
    loading,
    error,
    refetch: fetchEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    uploadCoverImage,
  };
}
