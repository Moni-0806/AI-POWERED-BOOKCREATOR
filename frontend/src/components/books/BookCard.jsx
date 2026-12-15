import { Edit3, Trash2 } from 'lucide-react';
import { getAssetUrl } from '../../utils/apiPaths';

const COVER_THEMES = {
  sunset: {
    bg: 'from-rose-400 via-orange-400 to-pink-500',
    titleColor: 'text-white font-serif italic',
    subtitleColor: 'text-white/85',
    badge: 'bg-white/20 text-white backdrop-blur-xs',
  },
  lavender: {
    bg: 'from-purple-100 via-fuchsia-50 to-indigo-100',
    titleColor: 'text-slate-800 font-serif italic',
    subtitleColor: 'text-violet-700',
    badge: 'bg-violet-200/75 text-violet-900',
  },
  amber: {
    bg: 'from-amber-50 via-yellow-100 to-orange-100',
    titleColor: 'text-amber-900 font-bold',
    subtitleColor: 'text-amber-700',
    badge: 'bg-amber-200/75 text-amber-900',
  },
  botanical: {
    bg: 'from-stone-100 via-emerald-50 to-lime-100',
    titleColor: 'text-emerald-950 font-extrabold tracking-tight',
    subtitleColor: 'text-emerald-700',
    badge: 'bg-emerald-200/75 text-emerald-900',
  },
  violet: {
    bg: 'from-[#0E6B47] via-[#15803D] to-[#0B5A3B]',
    titleColor: 'text-white font-bold',
    subtitleColor: 'text-amber-100',
    badge: 'bg-amber-400/20 text-amber-100 backdrop-blur-xs',
  },
  indigo: {
    bg: 'from-slate-900 via-[#0E6B47] to-amber-900',
    titleColor: 'text-white font-extrabold uppercase tracking-wide',
    subtitleColor: 'text-amber-200',
    badge: 'bg-amber-500/30 text-amber-100',
  },
};

export default function BookCard({ book, onOpen, onEdit, onDelete }) {
  const theme = COVER_THEMES[book.coverTheme] || COVER_THEMES.violet;
  const coverUrl = getAssetUrl(book.coverImage);

  return (
    <article
      onClick={() => onOpen?.(book)}
      className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-white border border-amber-200/60 shadow-[0_6px_20px_-8px_rgba(14,107,71,0.12)] hover:shadow-[0_22px_45px_-12px_rgba(14,107,71,0.24)] hover:-translate-y-1 transition-all duration-250 cursor-pointer"
    >
      {/* Book Spine Highlight */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-2 bg-gradient-to-r from-black/20 via-white/10 to-transparent" />

      {/* Top-Right Hover Action Buttons (accessible on mobile too) */}
      <div className="absolute top-3 right-3 z-20 flex items-center gap-2 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-150">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEdit?.(book);
          }}
          aria-label={`Edit ${book.title}`}
          className="w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm shadow-md ring-1 ring-black/5 flex items-center justify-center text-slate-700 hover:text-[#0E6B47] hover:scale-105 transition-all cursor-pointer"
        >
          <Edit3 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete?.(book);
          }}
          aria-label={`Delete ${book.title}`}
          className="w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm shadow-md ring-1 ring-black/5 flex items-center justify-center text-[#B91C1C] hover:text-red-700 hover:scale-105 transition-all cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Cover Visual */}
      {coverUrl ? (
        <img
          src={coverUrl}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
      ) : (
        <div
          className={`w-full h-full bg-gradient-to-br ${theme.bg} p-6 flex flex-col justify-between text-center relative`}
        >
          {/* Subtle decorative shapes */}
          <div className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/25 blur-xl" />
          <div className="pointer-events-none absolute bottom-16 -left-8 w-24 h-24 rounded-full bg-black/5 blur-lg" />

          <div className="relative pt-2">
            <span
              className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase ${theme.badge}`}
            >
              {book.status || 'Book'}
            </span>
          </div>

          <div className="relative my-auto px-1">
            <h3
              className={`text-xl sm:text-2xl leading-tight line-clamp-3 ${theme.titleColor}`}
            >
              {book.title}
            </h3>
            {book.subtitle && (
              <p
                className={`mt-2.5 text-xs font-medium line-clamp-2 ${theme.subtitleColor}`}
              >
                {book.subtitle}
              </p>
            )}
          </div>

          <div className="h-12" />
        </div>
      )}

      {/* Bottom Dark Overlay */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/90 via-black/55 to-transparent pt-16 pb-4 px-4">
        <h4 className="text-sm font-bold text-white truncate">{book.title}</h4>
        <p className="text-xs text-slate-200/90 truncate mt-0.5">
          {book.author}
        </p>
      </div>
    </article>
  );
}
