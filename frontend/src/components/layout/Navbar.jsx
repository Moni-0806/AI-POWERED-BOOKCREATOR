import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Menu, X } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const auth = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-[#FCFBF7]/85 backdrop-blur-xl border-b border-amber-200/60 shadow-[0_1px_14px_-4px_rgba(14,107,71,0.08)]">
      {/* Subtle Ethiopian tri-color hairline */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#0E6B47] via-[#EAB308] to-[#B91C1C]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0E6B47] to-[#15803D] flex items-center justify-center shadow-md shadow-emerald-900/20 ring-1 ring-amber-300/40 group-hover:scale-105 transition-transform duration-200">
            <BookOpen className="w-5 h-5 text-white" strokeWidth={2.2} />
          </div>
          <span className="text-[17px] font-bold tracking-tight text-slate-900">
            AI Book Creator
          </span>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-2">
          <a
            href="#features"
            className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-[#0E6B47] hover:bg-emerald-50/70 transition-all"
          >
            Features
          </a>
          <a
            href="#testimonials"
            className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-[#0E6B47] hover:bg-emerald-50/70 transition-all"
          >
            Testimonials
          </a>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          {auth?.isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0E6B47] to-[#15803D] hover:from-[#0B5A3B] hover:to-[#116932] shadow-md shadow-emerald-900/20 hover:shadow-lg transition-all"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={auth.logout}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-[#B91C1C] hover:bg-red-50/60 transition-colors cursor-pointer"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#0E6B47] hover:bg-emerald-50/70 transition-all"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0E6B47] to-[#15803D] hover:from-[#0B5A3B] hover:to-[#116932] shadow-md shadow-emerald-900/20 hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-xl text-slate-700 hover:text-[#0E6B47] hover:bg-emerald-50/80 transition-colors cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-amber-200/60 bg-[#FCFBF7]/98 backdrop-blur-lg px-5 py-4 space-y-2 animate-dropdown-in">
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-[#0E6B47] hover:bg-emerald-50/70"
          >
            Features
          </a>
          <a
            href="#testimonials"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-[#0E6B47] hover:bg-emerald-50/70"
          >
            Testimonials
          </a>
          <div className="pt-3 mt-2 border-t border-amber-200/50 flex items-center gap-3">
            {auth?.isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0E6B47] to-[#15803D] shadow-sm"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    auth.logout();
                    setMobileMenuOpen(false);
                  }}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 bg-amber-50 hover:bg-amber-100"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-amber-50/90 hover:bg-amber-100/80 border border-amber-200/60"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0E6B47] to-[#15803D] shadow-sm"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
