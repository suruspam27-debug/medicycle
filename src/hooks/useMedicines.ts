import { useCallback, useEffect, useState } from 'react';
import { getSupabaseClient } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Medicine } from '../types/database';

export interface MedicineInput {
  name: string;
  category: string;
  expiry_date: string;
  quantity: number;
  unit: string;
  notes: string;
}

export function useMedicines() {
  const { user, isConfigured } = useAuth();
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMedicines = useCallback(async () => {
    if (!user || !isConfigured) {
      setLoading(false);
      return;
    }
    const supabase = getSupabaseClient();
    setLoading(true);
    setError(null);

    const { data, error: fetchError } = await supabase
      .from('medicines')
      .select('*')
      .eq('user_id', user.id)
      .order('expiry_date', { ascending: true });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setMedicines((data as Medicine[]) ?? []);
    }
    setLoading(false);
  }, [user, isConfigured]);

  useEffect(() => {
    fetchMedicines();
  }, [fetchMedicines]);

  const addMedicine = async (input: MedicineInput) => {
    if (!user) throw new Error('You must be signed in.');
    const supabase = getSupabaseClient();
    const { data, error: insertError } = await supabase
      .from('medicines')
      .insert({
        user_id: user.id,
        name: input.name.trim(),
        category: input.category,
        expiry_date: input.expiry_date,
        quantity: input.quantity,
        unit: input.unit,
        notes: input.notes.trim(),
        disposal_status: 'none',
      })
      .select()
      .single();

    if (insertError) throw new Error(insertError.message);
    await fetchMedicines();
    return data as Medicine;
  };

  const updateMedicine = async (id: string, input: MedicineInput) => {
    if (!user) throw new Error('You must be signed in.');
    const supabase = getSupabaseClient();
    const { error: updateError } = await supabase
      .from('medicines')
      .update({
        name: input.name.trim(),
        category: input.category,
        expiry_date: input.expiry_date,
        quantity: input.quantity,
        unit: input.unit,
        notes: input.notes.trim(),
      })
      .eq('id', id)
      .eq('user_id', user.id);

    if (updateError) throw new Error(updateError.message);

    // Clear stale reminders for this medicine so updated dates generate accurate reminders
    await supabase
      .from('notifications')
      .delete()
      .eq('medicine_id', id)
      .eq('user_id', user.id);

    await fetchMedicines();
  };

  const deleteMedicine = async (id: string) => {
    if (!user) throw new Error('You must be signed in.');
    const supabase = getSupabaseClient();
    const { error: deleteError } = await supabase
      .from('medicines')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);

    if (deleteError) throw new Error(deleteError.message);
    await fetchMedicines();
  };

  return {
    medicines,
    loading,
    error,
    fetchMedicines,
    addMedicine,
    updateMedicine,
    deleteMedicine,
  };
}
