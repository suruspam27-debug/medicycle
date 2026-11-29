import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';
import { BrandLogo } from '../../components/BrandLogo';
import { SupabaseSetupNotice } from '../../components/SupabaseSetupNotice';

export function SignUpPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!supabase) {
      setError('Supabase environment variables are not configured yet.');
      return;
    }

    if (!fullName.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
        },
      },
    });
    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    if (data.session) {
      navigate('/dashboard');
    } else {
      setMessage(
        'Account created. Please check your email inbox to confirm your email address before signing in.'
      );
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="p-8 bg-white dark:bg-[#202923] border border-[#DCE7DE] dark:border-[#354239] rounded-md shadow-sm space-y-6">
        <div className="space-y-2">
          <BrandLogo />
          <h1 className="font-display text-2xl font-bold text-[#252A27] dark:text-[#E8EEE9] pt-2">
            Create your MediCycle account
          </h1>
          <p className="text-sm text-[#252A27]/70 dark:text-[#A6B2A8]">
            Start tracking home medicine expiry dates and responsible disposal.
          </p>
        </div>

        {!isSupabaseConfigured && <SupabaseSetupNotice />}

        {error && (
          <div className="p-3 rounded-md bg-[#C65B55]/10 dark:bg-[#C65B55]/20 border border-[#C65B55]/30 dark:border-[#C65B55]/45 text-sm text-[#9B352F] dark:text-[#F08A84]">
            {error}
          </div>
        )}

        {message && (
          <div className="p-3 rounded-md bg-[#DCE7DE]/60 dark:bg-[#7BAE8D]/15 border border-[#214E3D]/25 dark:border-[#7BAE8D]/35 text-sm text-[#214E3D] dark:text-[#96C8A7]">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#252A27] dark:text-[#E8EEE9] mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] placeholder:text-[#252A27]/45 dark:placeholder:text-[#A6B2A8]/60 border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
              placeholder="Aarav Patel"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252A27] dark:text-[#E8EEE9] mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] placeholder:text-[#252A27]/45 dark:placeholder:text-[#A6B2A8]/60 border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252A27] dark:text-[#E8EEE9] mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] placeholder:text-[#252A27]/45 dark:placeholder:text-[#A6B2A8]/60 border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
              placeholder="Minimum 8 characters"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252A27] dark:text-[#E8EEE9] mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
            />
          </div>

          <p className="text-xs text-[#252A27]/65 dark:text-[#A6B2A8] leading-relaxed">
            By creating an account, you agree to our{' '}
            <Link to="/terms" className="text-[#214E3D] dark:text-[#7BAE8D] underline">
              Terms and Conditions
            </Link>{' '}
            and{' '}
            <Link
              to="/privacy-policy"
              className="text-[#214E3D] dark:text-[#7BAE8D] underline"
            >
              Privacy Policy
            </Link>
            .
          </p>

          <button
            type="submit"
            disabled={loading || !isSupabaseConfigured}
            className="w-full py-2.5 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] dark:bg-[#7BAE8D] dark:text-[#151B18] dark:hover:bg-[#8DC09F] disabled:opacity-60"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div className="pt-4 border-t border-[#DCE7DE] dark:border-[#354239] text-center text-sm text-[#252A27]/70 dark:text-[#A6B2A8]">
          Already have an account?{' '}
          <Link
            to="/sign-in"
            className="font-medium text-[#214E3D] dark:text-[#7BAE8D] hover:underline"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
