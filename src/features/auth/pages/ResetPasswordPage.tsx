import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { resetPassword } from '../api';

const INPUT =
  'h-12 w-full rounded-xl border border-[#E5E7EB] px-4 text-sm font-medium focus:border-[#3C9F89] focus:outline-none';

export const ResetPasswordPage: React.FC = () => {
  const token = useSearchParams()[0].get('token') ?? '';
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(
    token ? null : 'This reset link is incomplete. Please request a new one.'
  );

  useEffect(() => {
    document.title = 'Choose a New Password — Hopkid';
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    if (password !== confirm) return setError('The two passwords do not match.');
    setSaving(true);
    setError(null);
    try {
      await resetPassword(token, password);
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reset your password.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7FAF9] px-4">
      <div className="w-full max-w-[440px] space-y-4 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-xl sm:p-8">
        <h1 className="font-brand text-2xl font-bold text-[#202124]">Choose a New Password</h1>
        {done ? (
          <p role="status" className="text-sm text-[#087C68]">
            Your password is updated. You can log in now.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="password"
              autoComplete="new-password"
              aria-label="New password"
              placeholder="New password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={INPUT}
            />
            <input
              type="password"
              autoComplete="new-password"
              aria-label="Confirm new password"
              placeholder="Confirm new password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className={INPUT}
            />
            {error && (
              <p role="alert" className="text-xs font-semibold text-rose-700">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={saving || !token}
              className="h-12 w-full cursor-pointer rounded-xl bg-[#087C68] text-sm font-bold text-white disabled:opacity-60"
            >
              {saving ? 'Saving…' : 'Update Password'}
            </button>
          </form>
        )}
        <Link to="/login" className="inline-block text-xs font-bold text-[#087C68] hover:underline">
          Back to Login
        </Link>
      </div>
    </main>
  );
};
