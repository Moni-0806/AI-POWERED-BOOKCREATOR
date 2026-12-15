import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  BookOpen,
  ChevronDown,
  Download,
  Edit3,
  FileText,
  Save,
} from 'lucide-react';
import ChapterSidebar from '../components/books/ChapterSidebar';
import ChapterEditor from '../components/books/ChapterEditor';
import BookDetailsForm from '../components/books/BookDetailsForm';
import {
  exportBookAsDocx,
  exportBookAsPdf,
  fetchBookById,
  updateBook,
  uploadBookCover,
} from '../services/bookService';
import { generateChapter } from '../services/aiService';

const DEFAULT_CHAPTER = {
  title: 'Chapter 1: Introduction',
  description: '',
  content:
    'Start writing your chapter here, or click **Generate with AI** to draft content automatically.\n\n### Key Takeaways\n- Idea one\n- Idea two',
  order: 1,
};

export default function EditorPage() {
  const { bookId } = useParams();
  const [book, setBook] = useState(null);
  const [activeTab, setActiveTab] = useState('editor'); // 'editor' | 'details'
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [generatingChapterIdx, setGeneratingChapterIdx] = useState(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [statusNote, setStatusNote] = useState('');
  const [error, setError] = useState('');
  const exportRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    fetchBookById(bookId)
      .then((data) => {
        if (!isMounted) return;
        const normalizedChapters =
          Array.isArray(data.chapters) && data.chapters.length > 0
            ? data.chapters
            : [{ ...DEFAULT_CHAPTER }];
        setBook({ ...data, chapters: normalizedChapters });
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

  useEffect(() => {
    const handleOutside = (event) => {
      if (exportRef.current && !exportRef.current.contains(event.target)) {
        setExportOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FBF9F4] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-3 border-emerald-200 border-t-[#0E6B47] animate-spin" />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-[#FBF9F4] flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl border border-amber-200/70 p-8 text-center text-sm text-slate-600 shadow-sm">
          {error || 'Book not found.'}
        </div>
      </div>
    );
  }

  const chapters = book.chapters || [];
  const activeChapter =
    chapters[activeChapterIdx] || chapters[0] || DEFAULT_CHAPTER;

  const handleChangeBook = (patch) => {
    setBook((prev) => ({ ...prev, ...patch }));
  };

  const handleChangeChapter = (patch) => {
    setBook((prev) => {
      const updatedChapters = prev.chapters.map((ch, idx) =>
        idx === activeChapterIdx ? { ...ch, ...patch } : ch
      );
      return { ...prev, chapters: updatedChapters };
    });
  };

  const handleAddChapter = () => {
    const nextOrder = chapters.length + 1;
    const newChapter = {
      title: `Chapter ${nextOrder}: New Chapter`,
      description: '',
      content: '',
      order: nextOrder,
    };
    setBook((prev) => ({
      ...prev,
      chapters: [...prev.chapters, newChapter],
    }));
    setActiveChapterIdx(chapters.length);
    setActiveTab('editor');
  };

  const handleDeleteChapter = (indexToRemove) => {
    if (chapters.length <= 1) return;
    const updated = chapters.filter((_, idx) => idx !== indexToRemove);
    setBook((prev) => ({ ...prev, chapters: updated }));
    setActiveChapterIdx((prevIdx) =>
      prevIdx >= updated.length ? updated.length - 1 : prevIdx
    );
  };

  const handleSaveChanges = async () => {
    setSaving(true);
    setError('');
    setStatusNote('');
    try {
      const saved = await updateBook(bookId, {
        title: book.title,
        subtitle: book.subtitle,
        author: book.author,
        coverTheme: book.coverTheme,
        status: book.status,
        chapters: book.chapters,
      });
      setBook(saved);
      setStatusNote('Changes saved');
      setTimeout(() => setStatusNote(''), 2500);
    } catch (err) {
      setError(err.message || 'Could not save changes.');
    } finally {
      setSaving(false);
    }
  };

  const handleGenerateAI = async (targetIdx = activeChapterIdx) => {
    const targetChapter = chapters[targetIdx];
    if (!targetChapter) return;

    setGeneratingChapterIdx(targetIdx);
    setActiveChapterIdx(targetIdx);
    setActiveTab('editor');
    setError('');
    try {
      const data = await generateChapter({
        bookTitle: book.title,
        chapterTitle: targetChapter.title,
        description: targetChapter.description || book.subtitle,
      });
      if (data?.content) {
        setBook((prev) => ({
          ...prev,
          chapters: prev.chapters.map((ch, idx) =>
            idx === targetIdx ? { ...ch, content: data.content } : ch
          ),
        }));
      }
    } catch (err) {
      setError(err.message || 'AI generation failed.');
    } finally {
      setGeneratingChapterIdx(null);
    }
  };

  const handleUploadCover = async (file) => {
    setUploadingCover(true);
    setError('');
    setStatusNote('');
    try {
      const updated = await uploadBookCover(bookId, file);
      setBook((prev) => ({ ...prev, coverImage: updated.coverImage }));
      setStatusNote('Cover uploaded');
      setTimeout(() => setStatusNote(''), 2500);
    } catch (err) {
      setError(err.message || 'Cover image upload failed.');
    } finally {
      setUploadingCover(false);
    }
  };

  const handleExport = async (format) => {
    setExportOpen(false);
    setError('');
    try {
      await updateBook(bookId, {
        title: book.title,
        subtitle: book.subtitle,
        author: book.author,
        coverTheme: book.coverTheme,
        status: book.status,
        chapters: book.chapters,
      });
      if (format === 'pdf') {
        await exportBookAsPdf(bookId, book.title);
      } else {
        await exportBookAsDocx(bookId, book.title);
      }
    } catch (err) {
      setError(err.message || `Failed to export ${format.toUpperCase()}.`);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF9F4] flex flex-col md:flex-row">
      {/* Left Sidebar */}
      <ChapterSidebar
        bookTitle={book.title}
        chapters={chapters}
        activeIndex={activeChapterIdx}
        generatingIndex={generatingChapterIdx}
        onSelectChapter={(idx) => {
          setActiveChapterIdx(idx);
          setActiveTab('editor');
        }}
        onAddChapter={handleAddChapter}
        onGenerateChapter={(idx) => handleGenerateAI(idx)}
        onDeleteChapter={handleDeleteChapter}
      />

      {/* Right Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Action Bar */}
        <header className="sticky top-0 z-30 bg-[#FCFBF7]/90 backdrop-blur-md border-b border-amber-200/60 px-4 sm:px-6 min-h-15 py-2 flex flex-wrap items-center justify-between gap-3">
          {/* Left Mode Tabs */}
          <div className="inline-flex items-center rounded-xl bg-amber-100/60 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('editor')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'editor'
                  ? 'bg-white text-[#0E6B47] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Editor</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('details')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'details'
                  ? 'bg-white text-[#0E6B47] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Book Details</span>
            </button>
          </div>

          {/* Right Save & Export Actions */}
          <div className="flex items-center gap-2.5">
            {statusNote && (
              <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-semibold text-[#0E6B47]">
                {statusNote}
              </span>
            )}

            <div className="relative" ref={exportRef}>
              <button
                type="button"
                onClick={() => setExportOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-200/80 bg-white hover:bg-amber-50/70 text-xs font-semibold text-slate-800 shadow-2xs transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#0E6B47]" />
                <span>Export</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-150 ${
                    exportOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {exportOpen && (
                <div className="animate-dropdown-in absolute right-0 mt-1.5 w-44 bg-white rounded-xl shadow-[0_14px_34px_-8px_rgba(15,23,42,0.16)] border border-amber-200/70 py-1.5 z-40">
                  <button
                    type="button"
                    onClick={() => handleExport('pdf')}
                    className="w-full px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-[#0E6B47] flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#B91C1C]" />
                    <span>Export as PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExport('docx')}
                    className="w-full px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-[#0E6B47] flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#0E6B47]" />
                    <span>Export as DOCX</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleSaveChanges}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#0E6B47] to-[#15803D] hover:from-[#0B5A3B] hover:to-[#116932] disabled:opacity-60 shadow-md shadow-emerald-900/20 transition-all cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-5 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-[#B91C1C]"
            >
              {error}
            </div>
          )}

          {activeTab === 'editor' ? (
            <ChapterEditor
              chapter={activeChapter}
              onChangeChapter={handleChangeChapter}
              onGenerateAI={() => handleGenerateAI(activeChapterIdx)}
              generatingAI={generatingChapterIdx === activeChapterIdx}
            />
          ) : (
            <BookDetailsForm
              book={book}
              onChangeBook={handleChangeBook}
              onUploadCover={handleUploadCover}
              uploadingCover={uploadingCover}
            />
          )}
        </main>
      </div>
    </div>
  );
}
