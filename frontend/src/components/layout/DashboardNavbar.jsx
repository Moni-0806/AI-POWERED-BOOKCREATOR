import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, ChevronDown, LogOut, User } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export default function DashboardNavbar() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const userName = auth?.user?.name || 'Creator';
  const userEmail = auth?.user?.email || '';
  const initial = userName.trim().charAt(0).toUpperCase() || 'C';

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    setMenuOpen(false);
    auth?.logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FCFBF7]/90 backdrop-blur-md border-b border-amber-200/60 shadow-[0_1px_10px_-4px_rgba(14,107,71,0.08)]">
      {/* Subtle Ethiopian tri-color hairline */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#0E6B47] via-[#EAB308] to-[#B91C1C]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left Brand */}
        <Link to="/dashboard" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0E6B47] to-[#15803D] flex items-center justify-center shadow-sm shadow-emerald-900/20 ring-1 ring-amber-300/40 group-hover:scale-105 transition-transform">
            <BookOpen className="w-4 h-4 text-white" strokeWidth={2.2} />
          </div>
          <span className="text-[15px] font-bold tracking-tight text-slate-900">
            AI Book Creator
          </span>
        </Link>

        {/* Right User Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl hover:bg-amber-50/80 transition-colors cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0E6B47] to-[#D97706] text-white text-sm font-bold flex items-center justify-center shadow-sm ring-2 ring-amber-100">
              {initial}
            </div>
            <div className="hidden sm:block text-left leading-tight">
              <div className="text-xs font-semibold text-slate-900">
                {userName}
              </div>
              {userEmail && (
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {userEmail}
                </div>
              )}
            </div>
            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform duration-150 ${
                menuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {menuOpen && (
            <div className="animate-dropdown-in absolute right-0 mt-2 w-60 bg-white rounded-xl shadow-[0_18px_40px_-10px_rgba(15,23,42,0.16)] border border-amber-200/70 overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-slate-100 bg-[#FCFBF7]">
                <div className="text-xs font-semibold text-slate-900 truncate">
                  {userName}
                </div>
                {userEmail && (
                  <div className="text-[11px] text-slate-500 truncate mt-0.5">
                    {userEmail}
                  </div>
                )}
              </div>

              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 w-full px-4 py-2.5 text-left text-xs font-medium text-slate-700 hover:bg-emerald-50/70 hover:text-[#0E6B47] border-b border-slate-100 transition-colors"
              >
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>View Profile</span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2.5 w-full px-4 py-2.5 text-left text-xs font-medium text-[#B91C1C] hover:bg-red-50 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
