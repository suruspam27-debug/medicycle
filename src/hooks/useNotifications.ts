import { useCallback, useEffect, useState } from 'react';
import { getSupabaseClient } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { getApplicableReminder } from '../lib/expiry';
import { AppNotification, Medicine } from '../types/database';

export function useNotifications(medicines: Medicine[]) {
  const { user, isConfigured } = useAuth();
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = useCallback(async () => {
    if (!user || !isConfigured) {
      setLoading(false);
      return;
    }
    const supabase = getSupabaseClient();
    setLoading(true);
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setNotifications(data as AppNotification[]);
    }
    setLoading(false);
  }, [user, isConfigured]);

  const syncReminders = useCallback(async () => {
    if (!user || !isConfigured) {
      setLoading(false);
      return;
    }
    if (medicines.length === 0) {
      await fetchNotifications();
      return;
    }
    const supabase = getSupabaseClient();

    const candidates = medicines
      .map((med) => {
        const reminder = getApplicableReminder(med);
        if (!reminder) return null;
        return {
          user_id: user.id,
          medicine_id: med.id,
          reminder_period: reminder.period,
          title: reminder.title,
          message: reminder.message,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    if (candidates.length > 0) {
      await supabase.from('notifications').upsert(candidates, {
        onConflict: 'user_id,medicine_id,reminder_period',
        ignoreDuplicates: true,
      });
    }

    await fetchNotifications();
  }, [user, isConfigured, medicines, fetchNotifications]);

  useEffect(() => {
    syncReminders();
  }, [syncReminders]);

  const markAsRead = async (id: string) => {
    if (!user || !isConfigured) return;
    const supabase = getSupabaseClient();
    await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', id)
      .eq('user_id', user.id);

    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
    );
  };

  const markAllAsRead = async () => {
    if (!user || !isConfigured) return;
    const supabase = getSupabaseClient();
    await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('user_id', user.id)
      .eq('is_read', false);

    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return {
    notifications,
    unreadCount,
    loading,
    markAsRead,
    markAllAsRead,
    refreshNotifications: syncReminders,
  };
}
