import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, KeyRound, Lock } from 'lucide-react';
import { BrandEmblem } from '../components/BotanicalDivider';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

interface AdminAuthProps {
  authError?: string | null;
  recoveryMode?: boolean;
  onClearAuthError?: () => void;
  onPasswordUpdated?: () => void;
}

export function AdminAuth({
  authError,
  recoveryMode = false,
  onClearAuthError,
  onPasswordUpdated,
}: AdminAuthProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [mode, setMode] = useState<'login' | 'reset'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const activeMode = recoveryMode ? 'recovery' : mode;
  const visibleError = error ?? (recoveryMode ? null : authError ?? null);
  const visibleNotice =
    notice ?? (recoveryMode ? 'Set a new password for your owner account.' : null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    setError(null);
    setNotice(null);
    onClearAuthError?.();

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) {
      setError(signInError.message);
    }
    setLoading(false);
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    setError(null);
    setNotice(null);
    onClearAuthError?.();

    const redirectTo = `${window.location.origin}${import.meta.env.BASE_URL}admin/`;
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo,
    });

    if (resetError) {
      setError(resetError.message);
    } else {
      setNotice('Password recovery link sent if this email is registered.');
    }
    setLoading(false);
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    setLoading(true);
    setError(null);
    setNotice(null);

    const { error: updateError } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (updateError) {
      setError(updateError.message);
    } else {
      setNewPassword('');
      onPasswordUpdated?.();
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#073D25] px-4 py-12 text-[#F7F2E5]">
      <div className="w-full max-w-md rounded-md border border-[#D9AD32]/35 bg-[#F7F2E5] p-6 text-[#073D25] shadow-2xl sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#073D25] p-2">
            <BrandEmblem className="h-10 w-10" />
          </div>
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B5134]">
            Fortune Nest • Vythiri
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#073D25]">
            Owner Booking Desk
          </h1>
          <p className="mt-1 text-xs text-[#073D25]/75">
            Authorized single-owner access only. Public registration is disabled.
          </p>
        </div>

        {!isSupabaseConfigured ? (
          <div className="mt-6 space-y-3 rounded-md border border-amber-400 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
            <p className="font-semibold">Supabase Configuration Required</p>
            <p>
              Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> in your environment (see <code>.env.example</code>) and apply{' '}
              <code>supabase/migrations/001_owner_booking_system.sql</code> in your Supabase project.
            </p>
          </div>
        ) : (
          <>
            {visibleError && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2 rounded-sm border border-red-300 bg-red-50 p-3 text-xs text-red-900"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{visibleError}</span>
              </div>
            )}

            {visibleNotice && (
              <div
                role="status"
                className="mt-5 flex items-start gap-2 rounded-sm border border-emerald-300 bg-emerald-50 p-3 text-xs text-emerald-950"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{visibleNotice}</span>
              </div>
            )}

            {activeMode === 'recovery' ? (
              <form onSubmit={handleUpdatePassword} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="new-password"
                    className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#073D25]/85"
                  >
                    New Password
                  </label>
                  <input
                    id="new-password"
                    type="password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3.5 py-2 text-sm text-[#073D25]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#073D25] py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] hover:bg-[#0B5134] disabled:opacity-60 cursor-pointer"
                >
                  <KeyRound className="h-4 w-4 text-[#D9AD32]" aria-hidden="true" />
                  {loading ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            ) : activeMode === 'login' ? (
              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="owner-email"
                    className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#073D25]/85"
                  >
                    Owner Email
                  </label>
                  <input
                    id="owner-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3.5 py-2 text-sm text-[#073D25]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="owner-password"
                    className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#073D25]/85"
                  >
                    Password
                  </label>
                  <input
                    id="owner-password"
                    type="password"
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3.5 py-2 text-sm text-[#073D25]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#073D25] py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] hover:bg-[#0B5134] disabled:opacity-60 cursor-pointer"
                >
                  <Lock className="h-4 w-4 text-[#D9AD32]" aria-hidden="true" />
                  {loading ? 'Signing In...' : 'Sign In'}
                </button>
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('reset');
                      setError(null);
                      setNotice(null);
                    }}
                    className="text-xs font-medium text-[#0B5134] underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleReset} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="reset-email"
                    className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#073D25]/85"
                  >
                    Registered Owner Email
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3.5 py-2 text-sm text-[#073D25]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#073D25] py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] hover:bg-[#0B5134] disabled:opacity-60 cursor-pointer"
                >
                  <KeyRound className="h-4 w-4 text-[#D9AD32]" aria-hidden="true" />
                  {loading ? 'Sending Link...' : 'Send Recovery Email'}
                </button>
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setError(null);
                      setNotice(null);
                    }}
                    className="text-xs font-medium text-[#0B5134] underline cursor-pointer"
                  >
                    Back to Sign In
                  </button>
                </div>
              </form>
            )}
          </>
        )}

        <div className="mt-6 border-t border-[#073D25]/15 pt-4 text-center">
          <Link to="/" className="text-xs font-medium text-[#073D25]/75 hover:text-[#073D25]">
            &larr; Return to Fortune Nest Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
