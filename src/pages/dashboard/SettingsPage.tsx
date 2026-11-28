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
        <h1 className="font-display text-2xl font-bold text-[#252A27]">
          Account Settings
        </h1>
        <p className="text-sm text-[#252A27]/70">
          Manage your account profile, password, and personal data.
        </p>
      </div>

      {/* Profile Form */}
      <form
        onSubmit={handleSaveProfile}
        className="p-6 rounded-md border border-[#DCE7DE] bg-white space-y-4"
      >
        <h2 className="text-base font-semibold text-[#252A27]">Profile</h2>

        {profileErr && (
          <div className="p-3 rounded-md bg-[#C65B55]/10 border border-[#C65B55]/30 text-sm text-[#9B352F]">
            {profileErr}
          </div>
        )}
        {profileMsg && (
          <div className="p-3 rounded-md bg-[#DCE7DE]/60 border border-[#214E3D]/25 text-sm text-[#214E3D]">
            {profileMsg}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            value={user?.email || ''}
            disabled
            className="w-full px-3 py-2 text-sm border border-[#DCE7DE] rounded-md bg-[#F8F8F3] text-[#252A27]/70"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#DCE7DE] rounded-md focus:outline-none focus:border-[#214E3D]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              City (Optional)
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#DCE7DE] rounded-md focus:outline-none focus:border-[#214E3D]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={savingProfile}
          className="px-4 py-2 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] disabled:opacity-60"
        >
          {savingProfile ? 'Saving...' : 'Save Profile'}
        </button>
      </form>

      {/* Password Form */}
      <form
        onSubmit={handleChangePassword}
        className="p-6 rounded-md border border-[#DCE7DE] bg-white space-y-4"
      >
        <h2 className="text-base font-semibold text-[#252A27]">
          Change Password
        </h2>

        {pwErr && (
          <div className="p-3 rounded-md bg-[#C65B55]/10 border border-[#C65B55]/30 text-sm text-[#9B352F]">
            {pwErr}
          </div>
        )}
        {pwMsg && (
          <div className="p-3 rounded-md bg-[#DCE7DE]/60 border border-[#214E3D]/25 text-sm text-[#214E3D]">
            {pwMsg}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium mb-1">New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            minLength={8}
            placeholder="Minimum 8 characters"
            className="w-full px-3 py-2 text-sm border border-[#DCE7DE] rounded-md focus:outline-none focus:border-[#214E3D]"
          />
        </div>

        <button
          type="submit"
          disabled={savingPw}
          className="px-4 py-2 text-sm font-medium rounded-md border border-[#DCE7DE] hover:bg-[#F8F8F3] disabled:opacity-60"
        >
          {savingPw ? 'Updating...' : 'Update Password'}
        </button>
      </form>

      {/* Account & Data Deletion */}
      <div className="p-6 rounded-md border border-[#C65B55]/40 bg-white space-y-3">
        <h2 className="text-base font-semibold text-[#9B352F]">
          Delete Account &amp; Data
        </h2>
        <p className="text-sm text-[#252A27]/75 leading-relaxed">
          Permanently remove your account along with all stored medicines, disposal records, and reminders. This action cannot be undone.
        </p>
        {deleteErr && (
          <div className="p-3 rounded-md bg-[#C65B55]/10 border border-[#C65B55]/30 text-sm text-[#9B352F]">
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
