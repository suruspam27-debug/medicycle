import { useCallback, useEffect, useState } from 'react';
import { getSupabaseClient } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { CollectionPoint } from '../types/database';

export function useCollectionPoints() {
  const { isConfigured } = useAuth();
  const [collectionPoints, setCollectionPoints] = useState<CollectionPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCollectionPoints = useCallback(async () => {
    if (!isConfigured) {
      setLoading(false);
      return;
    }
    const supabase = getSupabaseClient();
    setLoading(true);
    setError(null);

    const { data, error: fetchError } = await supabase
      .from('collection_points')
      .select('*')
      .eq('is_verified', true)
      .order('city', { ascending: true });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setCollectionPoints((data as CollectionPoint[]) ?? []);
    }
    setLoading(false);
  }, [isConfigured]);

  useEffect(() => {
    fetchCollectionPoints();
  }, [fetchCollectionPoints]);

  return { collectionPoints, loading, error, fetchCollectionPoints };
}
