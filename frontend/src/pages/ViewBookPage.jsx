import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import DashboardNavbar from '../components/layout/DashboardNavbar';
import MarkdownPreview from '../components/books/MarkdownPreview';
import { fetchBookById } from '../services/bookService';

const MIN_FONT_SIZE = 14;
const MAX_FONT_SIZE = 26;

export default function ViewBookPage() {
  const { bookId } = useParams();
  const [book, setBook] = useState(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [fontSize, setFontSize] = useState(18);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    fetchBookById(bookId)
      .then((data) => {
        if (isMounted) {
          setBook(data);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Failed to load Book.');
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [bookId]);

  const chapters = book?.chapters || [];
  const activeChapter = chapters[activeChapterIdx] || null;

  return (
    <div className="min-h-screen bg-[#FCFBF7] flex flex-col">
      <DashboardNavbar />

      {loading ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-3 border-emerald-200 border-t-[#0E6B47] animate-spin" />
        </div>
      ) : !book ? (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="rounded-2xl border border-amber-200/70 bg-white p-8 text-center text-sm text-slate-600 shadow-xs">
            {error || 'Book not found.'}{' '}
            <Link
              to="/dashboard"
              className="text-[#0E6B47] font-semibold hover:underline"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col md:flex-row">
          {/* Left Chapters Sidebar */}
          <aside className="w-full max-h-60 md:max-h-[calc(100vh-4rem)] md:w-68 lg:w-76 shrink-0 bg-white border-b md:border-b-0 md:border-r border-amber-200/70 md:sticky md:top-16 md:h-[calc(100vh-4rem)] overflow-y-auto">
            <div className="px-5 pt-4 pb-3 border-b border-amber-100/80 space-y-2.5">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0E6B47] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Dashboard</span>
              </Link>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <BookOpen className="w-4 h-4 text-[#0E6B47]" />
                <span>Chapters</span>
              </div>
            </div>

            <nav className="divide-y divide-slate-100">
              {chapters.length > 0 ? (
                chapters.map((chapter, index) => {
                  const isActive = index === activeChapterIdx;
                  return (
                    <button
                      key={chapter._id || index}
                      type="button"
                      onClick={() => setActiveChapterIdx(index)}
                      className={`w-full text-left px-5 py-3.5 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-emerald-50/90 text-[#0E6B47] border-l-3 border-l-[#0E6B47]'
                          : 'bg-white hover:bg-[#FCFBF7] text-slate-800'
                      }`}
                    >
                      <div className="text-xs font-semibold truncate">
                        {chapter.title || `Chapter ${index + 1}`}
                      </div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          isActive ? 'text-emerald-700' : 'text-slate-400'
                        }`}
                      >
                        Chapter {index + 1}
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="px-5 py-4 text-xs text-slate-400">
                  No chapters yet
                </div>
              )}
            </nav>
          </aside>

          {/* Right Reading Area */}
          <div className="flex-1 flex flex-col min-w-0 bg-white">
            {/* Subheader: Book Title, Author & Font Size Controls */}
            <div className="sticky top-16 z-20 bg-[#FCFBF7]/90 backdrop-blur-md px-6 sm:px-8 py-3.5 border-b border-amber-200/60 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h1 className="text-sm sm:text-base font-bold text-slate-950 truncate">
                  {book.title}
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  by {book.author}
                </p>
              </div>

              <div className="inline-flex items-center gap-1 rounded-xl border border-amber-200/70 bg-white px-2 py-1 shrink-0 select-none shadow-2xs">
                <button
                  type="button"
                  onClick={() =>
                    setFontSize((size) => Math.max(MIN_FONT_SIZE, size - 2))
                  }
                  disabled={fontSize <= MIN_FONT_SIZE}
                  className="px-2 py-1 rounded-lg text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-[#0E6B47] disabled:opacity-35 transition-colors cursor-pointer"
                  aria-label="Decrease font size"
                >
                  A-
                </button>
                <span className="text-xs font-semibold text-slate-600 w-10 text-center">
                  {fontSize}px
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setFontSize((size) => Math.min(MAX_FONT_SIZE, size + 2))
                  }
                  disabled={fontSize >= MAX_FONT_SIZE}
                  className="px-2 py-1 rounded-lg text-xs font-semibold text-slate-900 hover:bg-emerald-50 hover:text-[#0E6B47] disabled:opacity-35 transition-colors cursor-pointer"
                  aria-label="Increase font size"
                >
                  A+
                </button>
              </div>
            </div>

            {/* Chapter Content */}
            <main className="flex-1 px-6 sm:px-10 py-10 sm:py-12">
              <div className="max-w-3xl mx-auto">
                {activeChapter ? (
                  <>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-7 leading-tight">
                      {activeChapter.title}
                    </h2>

                    <MarkdownPreview
                      content={
                        activeChapter.content ||
                        activeChapter.description ||
                        'No content written for this chapter yet.'
                      }
                      fontSize={fontSize}
                      className="font-reader text-slate-800"
                    />

                    {/* Chapter Footer Navigation */}
                    {chapters.length > 1 && (
                      <div className="mt-14 pt-7 border-t border-amber-100 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveChapterIdx((idx) => Math.max(0, idx - 1))
                          }
                          disabled={activeChapterIdx === 0}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-amber-200/80 text-xs font-semibold text-slate-700 hover:bg-amber-50 hover:text-[#0E6B47] disabled:opacity-40 transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          <span>Previous Chapter</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setActiveChapterIdx((idx) =>
                              Math.min(chapters.length - 1, idx + 1)
                            )
                          }
                          disabled={activeChapterIdx === chapters.length - 1}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-amber-200/80 text-xs font-semibold text-slate-700 hover:bg-amber-50 hover:text-[#0E6B47] disabled:opacity-40 transition-colors cursor-pointer"
                        >
                          <span>Next Chapter</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-sm text-slate-500">
                    No chapters added yet. Open the editor to start writing.
                  </p>
                )}
              </div>
            </main>
          </div>
        </div>
      )}
    </div>
  );
}
