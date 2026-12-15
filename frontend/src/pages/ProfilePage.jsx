import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, Save, User } from 'lucide-react';
import DashboardNavbar from '../components/layout/DashboardNavbar';
import { useAuth } from '../hooks/useAuth';
import { updateUserProfile } from '../services/authService';

export default function ProfilePage() {
  const auth = useAuth();
  const [name, setName] = useState(auth?.user?.name || '');
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [error, setError] = useState('');

  const initial = (name || auth?.user?.name || 'C')
    .trim()
    .charAt(0)
    .toUpperCase();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMessage('');
    setError('');

    try {
      const data = await updateUserProfile({ name });
      auth?.login({ user: data.user });
      setStatusMessage('Profile updated successfully.');
    } catch (err) {
      setError(err.message || 'Could not update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF9F4]">
      <DashboardNavbar />

      <main className="max-w-2xl mx-auto px-5 sm:px-6 py-10">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0E6B47] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>

        <div className="bg-white rounded-2xl border border-amber-200/70 shadow-[0_12px_36px_-15px_rgba(14,107,71,0.1)] overflow-hidden">
          {/* Header Banner */}
          <div className="px-7 sm:px-8 py-6 bg-gradient-to-r from-[#ECF7F1] via-[#FCFBF7] to-[#FEF7E4] border-b border-amber-200/60 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0E6B47] to-[#D97706] text-white text-xl font-bold flex items-center justify-center shadow-md shadow-emerald-900/20 ring-4 ring-white">
              {initial}
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-950 tracking-tight">
                {auth?.user?.name || 'Your Profile'}
              </h1>
              <p className="text-xs text-slate-600 mt-0.5">
                {auth?.user?.email}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-7 sm:p-8 space-y-5">
            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-[#B91C1C]">
                {error}
              </div>
            )}
            {statusMessage && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-medium text-[#0E6B47]">
                {statusMessage}
              </div>
            )}

            <div>
              <label
                htmlFor="profile-name"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="profile-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FCFBF7]/60 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-3 focus:ring-emerald-600/20 focus:border-[#0E6B47] transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="profile-email"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="profile-email"
                  type="email"
                  value={auth?.user?.email || ''}
                  disabled
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-100/70 text-sm text-slate-500 cursor-not-allowed"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#0E6B47] to-[#15803D] hover:from-[#0B5A3B] hover:to-[#116932] disabled:opacity-60 shadow-md shadow-emerald-900/20 transition-all cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{saving ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
