import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, LogIn, Sparkles, Zap } from 'lucide-react';
import { HERO_MOCKUP_BOOKS } from '../../utils/data';

function MiniBookCover({ book }) {
  return (
    <div
      className={`relative rounded-lg overflow-hidden bg-gradient-to-br ${book.bgClass} p-2 flex flex-col justify-between aspect-[3/4] shadow-sm border border-black/5`}
    >
      {/* Subtle book spine edge */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-r from-black/15 to-transparent" />

      {/* Decorative cover graphic */}
      <div className="flex-1 flex flex-col justify-center items-center text-center px-0.5">
        <p className={`text-[8px] sm:text-[9px] leading-tight ${book.titleClass}`}>
          {book.title}
        </p>
        <div
          className={`mt-1.5 w-5 h-1 rounded-full opacity-80 ${book.accentClass}`}
        />
      </div>

      {/* Bottom dark strip */}
      <div className="bg-black/80 backdrop-blur-[1px] -mx-2 -mb-2 px-1.5 py-1 text-[6px] text-white/95 truncate">
        <div className="font-semibold truncate">{book.title}</div>
        <div className="text-white/65 text-[5px] truncate">{book.author}</div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_left,_#ECF7F1_0%,_#FCFBF7_48%,_#FEF6E4_100%)] pt-14 pb-20 sm:pt-16 sm:pb-24 lg:pt-22 lg:pb-28">
      {/* Subtle Ethiopian tibeb-inspired diamond weave texture */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.035]"
      >
        <defs>
          <pattern
            id="tibeb-weave"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M24 4 L44 24 L24 44 L4 24 Z"
              fill="none"
              stroke="#0E6B47"
              strokeWidth="1.2"
            />
            <circle cx="24" cy="24" r="3" fill="#B45309" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#tibeb-weave)" />
      </svg>

      {/* Soft ambient emerald & sunlit gold glows */}
      <div className="pointer-events-none absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-emerald-300/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/4 -right-16 w-[440px] h-[440px] rounded-full bg-amber-300/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-7">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-amber-200/80 shadow-xs text-xs font-semibold text-[#0E6B47]">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>AI-Powered Publishing</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C]" />
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.08] text-slate-950">
            Create Stunning
            <span className="block mt-1 bg-gradient-to-r from-[#0E6B47] via-[#15803D] to-[#B45309] bg-clip-text text-transparent">
              Books in Minutes
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-xl">
            From idea to published book, our AI-powered platform helps you
            write, design, and export professional-quality books effortlessly.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-5 pt-1">
            <Link
              to="/register"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm sm:text-[15px] font-semibold text-white bg-gradient-to-r from-[#0E6B47] to-[#15803D] hover:from-[#0B5A3B] hover:to-[#116932] shadow-lg shadow-emerald-900/25 hover:shadow-xl hover:shadow-emerald-900/30 hover:-translate-y-0.5 transition-all"
            >
              <span>Start Creating for Free</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              to="/login"
              className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-[15px] font-semibold text-slate-800 hover:text-[#0E6B47] bg-white/80 hover:bg-white border border-amber-200/70 shadow-2xs transition-all"
            >
              <LogIn className="w-4 h-4 text-[#0E6B47]" />
              <span>Login</span>
            </Link>
          </div>

          {/* Bottom Stats */}
          <div className="pt-5 grid grid-cols-3 gap-4 sm:flex sm:items-center sm:gap-10">
            <div className="pr-3 sm:pr-9 border-r border-amber-300/70">
              <div className="text-xl sm:text-[26px] font-extrabold text-slate-950 tracking-tight">
                50K+
              </div>
              <div className="text-[11px] sm:text-xs font-medium text-slate-600 mt-0.5">
                Books Created
              </div>
            </div>

            <div className="pr-3 sm:pr-9 border-r border-amber-300/70">
              <div className="text-xl sm:text-[26px] font-extrabold text-slate-950 tracking-tight">
                4.9/5
              </div>
              <div className="text-[11px] sm:text-xs font-medium text-slate-600 mt-0.5">
                User Rating
              </div>
            </div>

            <div>
              <div className="text-xl sm:text-[26px] font-extrabold text-slate-950 tracking-tight">
                10min
              </div>
              <div className="text-[11px] sm:text-xs font-medium text-slate-600 mt-0.5">
                Avg. Creation
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Dashboard Preview Mockup */}
        <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
          {/* Decorative background geometric accents */}
          <div className="hidden sm:block absolute -top-7 left-3 lg:left-1 w-16 h-16 rounded-2xl bg-amber-300/45 -rotate-12" />
          <div className="hidden sm:block absolute -bottom-9 -right-3 w-28 h-28 rounded-full bg-red-300/35" />

          {/* Main Dashboard Window */}
          <div className="relative w-full max-w-[540px] bg-white rounded-2xl shadow-[0_28px_70px_-15px_rgba(14,107,71,0.22)] border border-amber-200/80 ring-1 ring-emerald-900/5 overflow-visible">
            {/* Subtle tri-color window accent strip */}
            <div className="h-1 w-full rounded-t-2xl bg-gradient-to-r from-[#0E6B47] via-[#EAB308] to-[#B91C1C]" />

            {/* Mockup Top Bar */}
            <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between bg-white">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-md bg-gradient-to-br from-[#0E6B47] to-[#15803D] flex items-center justify-center shadow-2xs">
                  <BookOpen className="w-3 h-3 text-white" />
                </div>
                <span className="text-[11px] font-bold text-slate-900">
                  AI Book Creator
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#0E6B47] to-[#D97706] text-white text-[8px] font-bold flex items-center justify-center">
                  AD
                </div>
                <div className="leading-none">
                  <div className="text-[8px] font-semibold text-slate-800">
                    Alex Doe
                  </div>
                  <div className="text-[6px] text-slate-400">
                    alex@bookcreator.ai
                  </div>
                </div>
              </div>
            </div>

            {/* Mockup Body */}
            <div className="p-4 sm:p-5 bg-[#FAF8F2]/80 rounded-b-2xl">
              <div className="mb-3">
                <div className="text-[11px] font-bold text-slate-900">
                  All Books
                </div>
                <div className="text-[8px] text-slate-500">
                  Create, edit, and manage all your AI-generated Books.
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {HERO_MOCKUP_BOOKS.map((book) => (
                  <MiniBookCover key={book.id} book={book} />
                ))}
              </div>
            </div>

            {/* Floating Processing Card (Top-Right) */}
            <div className="absolute -top-4 -right-2 sm:right-3 bg-white/95 backdrop-blur-md rounded-xl px-3.5 py-2.5 shadow-xl shadow-amber-900/12 border border-amber-200/80 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center shadow-sm">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-[10px] font-medium text-slate-400 leading-tight">
                  Processing
                </div>
                <div className="text-xs font-bold text-slate-900 leading-tight">
                  AI Generation
                </div>
              </div>
            </div>

            {/* Floating Completed Card (Bottom-Left) */}
            <div className="absolute -bottom-4 left-3 sm:left-5 bg-white/95 backdrop-blur-md rounded-xl px-3.5 py-2.5 shadow-xl shadow-emerald-900/12 border border-emerald-200/80 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0E6B47] to-emerald-600 flex items-center justify-center shadow-sm">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-[10px] font-medium text-slate-400 leading-tight">
                  Completed
                </div>
                <div className="text-xs font-bold text-slate-900 leading-tight">
                  247 Pages
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
