import { FormEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';
import { BrandLogo } from '../../components/BrandLogo';
import { SupabaseSetupNotice } from '../../components/SupabaseSetupNotice';

export function SignInPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const from =
    (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ||
    '/dashboard';

  const [mode, setMode] = useState<'signin' | 'reset'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!supabase) {
      setError('Supabase environment variables are not configured yet.');
      return;
    }

    if (!email.trim() || !password) {
      setError('Please enter both your email and password.');
      return;
    }

    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (signInError) {
      setError(signInError.message);
      return;
    }

    navigate(from, { replace: true });
  };

  const handlePasswordReset = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!supabase) {
      setError('Supabase environment variables are not configured yet.');
      return;
    }

    if (!email.trim()) {
      setError('Please enter the email address associated with your account.');
      return;
    }

    setLoading(true);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo: `${window.location.origin}/update-password`,
      }
    );
    setLoading(false);

    if (resetError) {
      setError(resetError.message);
      return;
    }

    setMessage(
      'If an account exists for this email, a password reset link has been sent.'
    );
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="p-8 bg-white border border-[#DCE7DE] rounded-md shadow-sm space-y-6">
        <div className="space-y-2">
          <BrandLogo />
          <h1 className="font-display text-2xl font-bold text-[#252A27] pt-2">
            {mode === 'signin' ? 'Sign in to MediCycle' : 'Reset your password'}
          </h1>
          <p className="text-sm text-[#252A27]/70">
            {mode === 'signin'
              ? 'Access your personal medicine inventory and expiry alerts.'
              : 'Enter your email address to receive a password recovery link.'}
          </p>
        </div>

        {!isSupabaseConfigured && <SupabaseSetupNotice />}

        {error && (
          <div className="p-3 rounded-md bg-[#C65B55]/10 border border-[#C65B55]/30 text-sm text-[#9B352F]">
            {error}
          </div>
        )}

        {message && (
          <div className="p-3 rounded-md bg-[#DCE7DE]/60 border border-[#214E3D]/25 text-sm text-[#214E3D]">
            {message}
          </div>
        )}

        {mode === 'signin' ? (
          <form onSubmit={handleSignIn} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 py-2 text-sm border border-[#DCE7DE] rounded-md focus:outline-none focus:border-[#214E3D]"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-sm font-medium">Password</label>
                <button
                  type="button"
                  onClick={() => {
                    setMode('reset');
                    setError(null);
                    setMessage(null);
                  }}
                  className="text-xs text-[#214E3D] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-3 py-2 text-sm border border-[#DCE7DE] rounded-md focus:outline-none focus:border-[#214E3D]"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !isSupabaseConfigured}
              className="w-full py-2.5 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        ) : (
          <form onSubmit={handlePasswordReset} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 py-2 text-sm border border-[#DCE7DE] rounded-md focus:outline-none focus:border-[#214E3D]"
                placeholder="you@example.com"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !isSupabaseConfigured}
              className="w-full py-2.5 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] disabled:opacity-60"
            >
              {loading ? 'Sending link...' : 'Send Reset Link'}
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('signin');
                setError(null);
                setMessage(null);
              }}
              className="w-full py-2 text-sm font-medium rounded-md border border-[#DCE7DE] hover:bg-[#F8F8F3]"
            >
              Back to Sign In
            </button>
          </form>
        )}

        <div className="pt-4 border-t border-[#DCE7DE] text-center text-sm text-[#252A27]/70">
          Don&apos;t have an account?{' '}
          <Link to="/sign-up" className="font-medium text-[#214E3D] hover:underline">
            Create one
          </Link>
        </div>
      </div>
    </div>
  );
}
