import { useCallback, useEffect, useState } from 'react';
import { getSupabaseClient } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { DisposalRecord } from '../types/database';

export function useDisposalRecords() {
  const { user, isConfigured } = useAuth();
  const [records, setRecords] = useState<DisposalRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRecords = useCallback(async () => {
    if (!user || !isConfigured) {
      setLoading(false);
      return;
    }
    const supabase = getSupabaseClient();
    setLoading(true);
    setError(null);

    const { data, error: fetchError } = await supabase
      .from('disposal_records')
      .select('*, medicine:medicines(*), collection_point:collection_points(*)')
      .eq('user_id', user.id)
      .order('marked_for_disposal_at', { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setRecords((data as DisposalRecord[]) ?? []);
    }
    setLoading(false);
  }, [user, isConfigured]);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  const markForDisposal = async (params: {
    medicineId: string;
    collectionPointId: string | null;
    disposalChannelNote: string;
    notes: string;
    markImmediatelyDisposed: boolean;
  }) => {
    if (!user) throw new Error('You must be signed in.');
    const supabase = getSupabaseClient();

    const targetStatus = params.markImmediatelyDisposed ? 'disposed' : 'pending';
    const medicineStatus = params.markImmediatelyDisposed
      ? 'disposed'
      : 'disposal_pending';

    const { error: upsertError } = await supabase
      .from('disposal_records')
      .upsert(
        {
          user_id: user.id,
          medicine_id: params.medicineId,
          collection_point_id: params.collectionPointId || null,
          disposal_channel_note: params.disposalChannelNote.trim(),
          status: targetStatus,
          disposed_at: params.markImmediatelyDisposed
            ? new Date().toISOString()
            : null,
          notes: params.notes.trim(),
        },
        { onConflict: 'medicine_id' }
      );

    if (upsertError) throw new Error(upsertError.message);

    const { error: medError } = await supabase
      .from('medicines')
      .update({ disposal_status: medicineStatus })
      .eq('id', params.medicineId)
      .eq('user_id', user.id);

    if (medError) throw new Error(medError.message);

    await fetchRecords();
  };

  const confirmDisposed = async (record: DisposalRecord) => {
    if (!user) throw new Error('You must be signed in.');
    const supabase = getSupabaseClient();

    const { error: recErr } = await supabase
      .from('disposal_records')
      .update({
        status: 'disposed',
        disposed_at: new Date().toISOString(),
      })
      .eq('id', record.id)
      .eq('user_id', user.id);

    if (recErr) throw new Error(recErr.message);

    const { error: medErr } = await supabase
      .from('medicines')
      .update({ disposal_status: 'disposed' })
      .eq('id', record.medicine_id)
      .eq('user_id', user.id);

    if (medErr) throw new Error(medErr.message);

    await fetchRecords();
  };

  const revertToInventory = async (record: DisposalRecord) => {
    if (!user) throw new Error('You must be signed in.');
    const supabase = getSupabaseClient();

    const { error: delErr } = await supabase
      .from('disposal_records')
      .delete()
      .eq('id', record.id)
      .eq('user_id', user.id);

    if (delErr) throw new Error(delErr.message);

    const { error: medErr } = await supabase
      .from('medicines')
      .update({ disposal_status: 'none' })
      .eq('id', record.medicine_id)
      .eq('user_id', user.id);

    if (medErr) throw new Error(medErr.message);

    await fetchRecords();
  };

  return {
    records,
    loading,
    error,
    fetchRecords,
    markForDisposal,
    confirmDisposed,
    revertToInventory,
  };
}
