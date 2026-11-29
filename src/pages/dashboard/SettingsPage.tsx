import { FormEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { getSupabaseClient } from '../../lib/supabase';
import { ConfirmModal } from '../../components/ConfirmModal';

export function SettingsPage() {
  const { user, profile, refreshProfile, signOut } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [profileMsg, setProfileMsg] = useState<string | null>(null);
  const [profileErr, setProfileErr] = useState<string | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [pwMsg, setPwMsg] = useState<string | null>(null);
  const [pwErr, setPwErr] = useState<string | null>(null);
  const [savingPw, setSavingPw] = useState(false);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteErr, setDeleteErr] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || '');
      setCity(profile.city || '');
    }
  }, [profile]);

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setProfileErr(null);
    setProfileMsg(null);
    setSavingProfile(true);

    const supabase = getSupabaseClient();
    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: fullName.trim(),
        city: city.trim(),
      })
      .eq('id', user.id);

    setSavingProfile(false);
    if (error) {
      setProfileErr(error.message);
      return;
    }

    await refreshProfile();
    setProfileMsg('Profile details saved.');
  };

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    setPwErr(null);
    setPwMsg(null);

    if (newPassword.length < 8) {
      setPwErr('New password must be at least 8 characters.');
      return;
    }

    setSavingPw(true);
    const supabase = getSupabaseClient();
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setSavingPw(false);

    if (error) {
      setPwErr(error.message);
      return;
    }

    setNewPassword('');
    setPwMsg('Password updated.');
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    setDeleteErr(null);
    const supabase = getSupabaseClient();
    const { error } = await supabase.rpc('delete_own_account');

    if (error) {
      setDeleteErr(error.message);
      setDeleting(false);
      return;
    }

    await signOut();
    navigate('/', { replace: true });
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#252A27] dark:text-[#E8EEE9]">
          Account Settings
        </h1>
        <p className="text-sm text-[#252A27]/70 dark:text-[#A6B2A8]">
          Manage your account profile, password, and personal data.
        </p>
      </div>

      {/* Profile Form */}
      <form
        onSubmit={handleSaveProfile}
        className="p-6 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] space-y-4"
      >
        <h2 className="text-base font-semibold text-[#252A27] dark:text-[#E8EEE9]">
          Profile
        </h2>

        {profileErr && (
          <div className="p-3 rounded-md bg-[#C65B55]/10 dark:bg-[#C65B55]/20 border border-[#C65B55]/30 dark:border-[#C65B55]/45 text-sm text-[#9B352F] dark:text-[#F08A84]">
            {profileErr}
          </div>
        )}
        {profileMsg && (
          <div className="p-3 rounded-md bg-[#DCE7DE]/60 dark:bg-[#7BAE8D]/15 border border-[#214E3D]/25 dark:border-[#7BAE8D]/35 text-sm text-[#214E3D] dark:text-[#96C8A7]">
            {profileMsg}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-[#252A27] dark:text-[#E8EEE9] mb-1">
            Email
          </label>
          <input
            type="email"
            value={user?.email || ''}
            disabled
            className="w-full px-3 py-2 text-sm border border-[#DCE7DE] dark:border-[#354239] rounded-md bg-[#F8F8F3] dark:bg-[#151B18] text-[#252A27]/70 dark:text-[#A6B2A8]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#252A27] dark:text-[#E8EEE9] mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252A27] dark:text-[#E8EEE9] mb-1">
              City (Optional)
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={savingProfile}
          className="px-4 py-2 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] dark:bg-[#7BAE8D] dark:text-[#151B18] dark:hover:bg-[#8DC09F] disabled:opacity-60"
        >
          {savingProfile ? 'Saving...' : 'Save Profile'}
        </button>
      </form>

      {/* Password Form */}
      <form
        onSubmit={handleChangePassword}
        className="p-6 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] space-y-4"
      >
        <h2 className="text-base font-semibold text-[#252A27] dark:text-[#E8EEE9]">
          Change Password
        </h2>

        {pwErr && (
          <div className="p-3 rounded-md bg-[#C65B55]/10 dark:bg-[#C65B55]/20 border border-[#C65B55]/30 dark:border-[#C65B55]/45 text-sm text-[#9B352F] dark:text-[#F08A84]">
            {pwErr}
          </div>
        )}
        {pwMsg && (
          <div className="p-3 rounded-md bg-[#DCE7DE]/60 dark:bg-[#7BAE8D]/15 border border-[#214E3D]/25 dark:border-[#7BAE8D]/35 text-sm text-[#214E3D] dark:text-[#96C8A7]">
            {pwMsg}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-[#252A27] dark:text-[#E8EEE9] mb-1">
            New Password
          </label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            minLength={8}
            placeholder="Minimum 8 characters"
            className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] placeholder:text-[#252A27]/45 dark:placeholder:text-[#A6B2A8]/60 border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
          />
        </div>

        <button
          type="submit"
          disabled={savingPw}
          className="px-4 py-2 text-sm font-medium rounded-md border border-[#DCE7DE] dark:border-[#354239] text-[#252A27] dark:text-[#E8EEE9] hover:bg-[#F8F8F3] dark:hover:bg-[#354239]/40 disabled:opacity-60"
        >
          {savingPw ? 'Updating...' : 'Update Password'}
        </button>
      </form>

      {/* Account & Data Deletion */}
      <div className="p-6 rounded-md border border-[#C65B55]/40 dark:border-[#C65B55]/45 bg-white dark:bg-[#202923] space-y-3">
        <h2 className="text-base font-semibold text-[#9B352F] dark:text-[#F08A84]">
          Delete Account &amp; Data
        </h2>
        <p className="text-sm text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
          Permanently remove your account along with all stored medicines, disposal records, and reminders. This action cannot be undone.
        </p>
        {deleteErr && (
          <div className="p-3 rounded-md bg-[#C65B55]/10 dark:bg-[#C65B55]/20 border border-[#C65B55]/30 dark:border-[#C65B55]/45 text-sm text-[#9B352F] dark:text-[#F08A84]">
            {deleteErr}
          </div>
        )}
        <button
          type="button"
          onClick={() => setDeleteOpen(true)}
          disabled={deleting}
          className="px-4 py-2 text-sm font-medium rounded-md bg-[#C65B55] text-white hover:bg-[#A94943] disabled:opacity-60"
        >
          {deleting ? 'Deleting account...' : 'Delete My Account'}
        </button>
      </div>

      <ConfirmModal
        open={deleteOpen}
        title="Delete Account & All Data"
        description="This will permanently delete your MediCycle account and all medicine, disposal, and notification records. This action cannot be undone."
        confirmLabel="Permanently Delete"
        destructive
        requiredKeyword="DELETE"
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteAccount}
      />
    </div>
  );
}
