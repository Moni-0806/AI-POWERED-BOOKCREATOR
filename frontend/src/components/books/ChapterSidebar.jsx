import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  GripVertical,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';

export default function ChapterSidebar({
  bookTitle,
  chapters,
  activeIndex,
  generatingIndex = null,
  onSelectChapter,
  onAddChapter,
  onGenerateChapter,
  onDeleteChapter,
}) {
  return (
    <aside className="w-full max-h-60 md:max-h-none md:w-68 lg:w-76 shrink-0 bg-white border-b md:border-b-0 md:border-r border-amber-200/70 md:h-screen md:sticky md:top-0 flex flex-col justify-between">
      {/* Subtle Ethiopian tri-color hairline */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#0E6B47] via-[#EAB308] to-[#B91C1C]" />

      <div className="p-4 sm:p-5 flex-1 overflow-y-auto">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0E6B47] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Dashboard</span>
        </Link>

        <h2 className="mt-3.5 text-sm font-bold text-slate-950 leading-snug truncate">
          {bookTitle || 'Untitled Book'}
        </h2>

        <div className="mt-5 space-y-2">
          {chapters.map((chapter, index) => {
            const isActive = index === activeIndex;
            const isGenerating = generatingIndex === index;
            const canDelete = chapters.length > 1;

            return (
              <div
                key={chapter._id || index}
                className={`group flex items-center justify-between gap-1.5 px-3 py-2.5 rounded-xl border text-xs transition-all cursor-pointer ${
                  isActive
                    ? 'bg-emerald-50/90 border-emerald-200 text-[#0E6B47] font-semibold shadow-2xs'
                    : 'bg-white border-slate-200/80 text-slate-700 hover:bg-[#FCFBF7] hover:border-amber-200/80 font-medium'
                }`}
                onClick={() => onSelectChapter(index)}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <GripVertical
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? 'text-emerald-500' : 'text-slate-300'
                    }`}
                  />
                  <span className="truncate">
                    {chapter.title || `Chapter ${index + 1}`}
                  </span>
                </div>

                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    disabled={generatingIndex !== null}
                    onClick={(e) => {
                      e.stopPropagation();
                      onGenerateChapter?.(index);
                    }}
                    title="Generate chapter with AI"
                    aria-label={`Generate ${chapter.title || `Chapter ${index + 1}`} with AI`}
                    className="p-1.5 rounded-lg text-amber-600 hover:text-amber-700 hover:bg-amber-100/80 disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    {isGenerating ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={!canDelete}
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteChapter?.(index);
                    }}
                    title={
                      canDelete
                        ? 'Delete chapter'
                        : 'At least one chapter is required'
                    }
                    aria-label={`Delete ${chapter.title || `Chapter ${index + 1}`}`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-[#B91C1C] hover:bg-red-50 disabled:opacity-30 disabled:hover:text-slate-400 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-4 border-t border-amber-100 bg-[#FCFBF7]/80">
        <button
          type="button"
          onClick={onAddChapter}
          className="w-full py-2.5 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200/70 text-xs font-semibold text-amber-950 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 text-[#0E6B47]" />
          <span>New Chapter</span>
        </button>
      </div>
    </aside>
  );
}
