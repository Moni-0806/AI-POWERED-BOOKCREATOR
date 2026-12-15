import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { BookOpen, Lock, Mail } from 'lucide-react';
import { loginUser } from '../services/authService';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const navigate = useNavigate();
  const auth = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (auth?.isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const data = await loginUser({ email, password });
      auth?.login(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_#ECF7F1_0%,_#FCFBF7_55%,_#FEF6E4_100%)] flex flex-col items-center justify-center px-4 py-12">
      {/* Top Brand Icon & Header */}
      <div className="text-center mb-8">
        <Link
          to="/"
          className="mx-auto w-14 h-14 rounded-full bg-gradient-to-br from-[#0E6B47] to-[#15803D] shadow-lg shadow-emerald-900/20 ring-4 ring-amber-200/60 flex items-center justify-center hover:scale-105 transition-transform"
          aria-label="Back to home"
        >
          <BookOpen className="w-6 h-6 text-white" strokeWidth={2} />
        </Link>

        <h1 className="mt-5 text-2xl sm:text-[28px] font-extrabold tracking-tight text-slate-950">
          Welcome Back
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
          Sign in to continue creating amazing Books.
        </p>
      </div>

      {/* Form Card */}
      <div className="w-full max-w-[420px] bg-white rounded-2xl border border-amber-200/70 shadow-[0_20px_50px_-15px_rgba(14,107,71,0.14)] overflow-hidden">
        <div className="h-1 w-full bg-gradient-to-r from-[#0E6B47] via-[#EAB308] to-[#B91C1C]" />

        <div className="p-7 sm:p-8">
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl bg-red-50 border border-red-200/80 px-3.5 py-2.5 text-xs font-medium text-[#B91C1C]"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Email
              </label>
              <div className="relative">
                <Mail
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.8}
                />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FCFBF7]/60 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-3 focus:ring-emerald-600/20 focus:border-[#0E6B47] transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.8}
                />
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FCFBF7]/60 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-3 focus:ring-emerald-600/20 focus:border-[#0E6B47] transition-all"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-2 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0E6B47] to-[#15803D] hover:from-[#0B5A3B] hover:to-[#116932] disabled:opacity-60 shadow-md shadow-emerald-900/20 hover:shadow-lg transition-all cursor-pointer"
            >
              {submitting ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-[#0E6B47] hover:text-[#B45309] hover:underline"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
