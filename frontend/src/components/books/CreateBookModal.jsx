import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  Hash,
  Lightbulb,
  Palette,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { generateBookOutline } from '../../services/aiService';

const WRITING_STYLES = [
  'Informative',
  'Storytelling',
  'Conversational',
  'Professional',
  'Humorous',
  'Academic',
];

export default function CreateBookModal({
  isOpen,
  onClose,
  onCreate,
  defaultAuthor = '',
}) {
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState('');
  const [numChapters, setNumChapters] = useState(5);
  const [topic, setTopic] = useState('');
  const [writingStyle, setWritingStyle] = useState('Informative');
  const [chapters, setChapters] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const resetAndClose = () => {
    if (generating || submitting) return;
    setStep(1);
    setTitle('');
    setNumChapters(5);
    setTopic('');
    setWritingStyle('Informative');
    setChapters([]);
    setError('');
    onClose();
  };

  const handleGenerateOutline = async (e) => {
    e.preventDefault();
    setError('');
    setGenerating(true);

    try {
      const count = Math.max(1, Math.min(20, Number(numChapters) || 5));
      const data = await generateBookOutline({
        topic: title.trim(),
        description: topic.trim(),
        numChapters: count,
        style: writingStyle,
      });

      const outline = Array.isArray(data?.outline) ? data.outline : [];
      const formattedChapters =
        outline.length > 0
          ? outline.map((item, idx) => ({
              title: item.title || `Chapter ${idx + 1}`,
              description: item.description || '',
              content: '',
              order: idx + 1,
            }))
          : Array.from({ length: count }, (_, idx) => ({
              title: `Chapter ${idx + 1}`,
              description: '',
              content: '',
              order: idx + 1,
            }));

      setChapters(formattedChapters);
      setStep(2);
    } catch (err) {
      setError(
        err.message || 'Could not generate outline. Check your Gemini API key.'
      );
    } finally {
      setGenerating(false);
    }
  };

  const handleChapterChange = (index, field, value) => {
    setChapters((prev) =>
      prev.map((ch, idx) => (idx === index ? { ...ch, [field]: value } : ch))
    );
  };

  const handleAddChapter = () => {
    setChapters((prev) => [
      ...prev,
      {
        title: `Chapter ${prev.length + 1}: New Chapter`,
        description: 'Enter chapter summary...',
        content: '',
        order: prev.length + 1,
      },
    ]);
  };

  const handleRemoveChapter = (index) => {
    if (chapters.length <= 1) return;
    setChapters((prev) =>
      prev
        .filter((_, idx) => idx !== index)
        .map((ch, idx) => ({ ...ch, order: idx + 1 }))
    );
  };

  const handleCreateBook = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await onCreate({
        title: title.trim(),
        subtitle: topic.trim(),
        author: defaultAuthor || 'Anonymous',
        coverTheme: 'violet',
        chapters,
        status: 'Draft',
      });
      setStep(1);
      setTitle('');
      setNumChapters(5);
      setTopic('');
      setWritingStyle('Informative');
      setChapters([]);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to create Book.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs px-4 py-6"
      onClick={resetAndClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-book-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in w-full max-w-[460px] bg-white rounded-2xl shadow-[0_28px_70px_-15px_rgba(15,23,42,0.3)] border border-amber-200/70 overflow-hidden"
      >
        <div className="h-1 w-full bg-gradient-to-r from-[#0E6B47] via-[#EAB308] to-[#B91C1C]" />

        {/* Header */}
        <div className="px-6 pt-5 pb-3 flex items-center justify-between">
          <h2
            id="create-book-title"
            className="text-base font-bold text-slate-950"
          >
            Create New Book
          </h2>

          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 2-Step Progress Indicator */}
        <div className="px-6 pb-4 flex items-center gap-3">
          <div className="w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 bg-emerald-50 text-[#0E6B47] ring-2 ring-emerald-100">
            {step === 2 ? <Check className="w-3.5 h-3.5" strokeWidth={2.5} /> : '1'}
          </div>
          <div
            className={`h-0.5 flex-1 rounded-full transition-colors duration-200 ${
              step === 2 ? 'bg-[#0E6B47]' : 'bg-slate-200'
            }`}
          />
          <div
            className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
              step === 2
                ? 'bg-emerald-50 text-[#0E6B47] ring-2 ring-emerald-100'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            2
          </div>
        </div>

        {error && (
          <div className="mx-6 mb-3 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-[#B91C1C]">
            {error}
          </div>
        )}

        {step === 1 ? (
          <form onSubmit={handleGenerateOutline} className="px-6 pb-6 space-y-4">
            {/* Book Title */}
            <div>
              <label
                htmlFor="modal-book-title"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Book Title
              </label>
              <div className="relative">
                <BookOpen
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.8}
                />
                <input
                  id="modal-book-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter your book title..."
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FCFBF7]/60 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-3 focus:ring-emerald-600/20 focus:border-[#0E6B47] transition-all"
                  required
                />
              </div>
            </div>

            {/* Number of Chapters */}
            <div>
              <label
                htmlFor="modal-num-chapters"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Number of Chapters
              </label>
              <div className="relative">
                <Hash
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.8}
                />
                <input
                  id="modal-num-chapters"
                  type="number"
                  min={1}
                  max={20}
                  value={numChapters}
                  onChange={(e) => setNumChapters(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FCFBF7]/60 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-3 focus:ring-emerald-600/20 focus:border-[#0E6B47] transition-all"
                  required
                />
              </div>
            </div>

            {/* Topic (Optional) */}
            <div>
              <label
                htmlFor="modal-topic"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Topic (Optional)
              </label>
              <div className="relative">
                <Lightbulb
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.8}
                />
                <input
                  id="modal-topic"
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Specific topic for AI generation..."
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FCFBF7]/60 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-3 focus:ring-emerald-600/20 focus:border-[#0E6B47] transition-all"
                />
              </div>
            </div>

            {/* Writing Style */}
            <div>
              <label
                htmlFor="modal-writing-style"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Writing Style
              </label>
              <div className="relative">
                <Palette
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.8}
                />
                <select
                  id="modal-writing-style"
                  value={writingStyle}
                  onChange={(e) => setWritingStyle(e.target.value)}
                  className="w-full appearance-none pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 bg-[#FCFBF7]/60 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-3 focus:ring-emerald-600/20 focus:border-[#0E6B47] transition-all cursor-pointer"
                >
                  {WRITING_STYLES.map((style) => (
                    <option key={style} value={style}>
                      {style}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Bottom Action */}
            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={generating}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#0E6B47] to-[#15803D] hover:from-[#0B5A3B] hover:to-[#116932] disabled:opacity-60 shadow-md shadow-emerald-900/20 transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {generating
                    ? 'Generating Outline...'
                    : 'Generate Outline with AI'}
                </span>
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleCreateBook} className="px-6 pb-6 space-y-4">
            {/* Step 2 Subheader */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-950">
                Review Chapters
              </span>
              <span className="text-xs font-medium text-slate-500">
                {chapters.length}{' '}
                {chapters.length === 1 ? 'chapter' : 'chapters'}
              </span>
            </div>

            {/* Chapter Cards */}
            <div className="max-h-72 overflow-y-auto space-y-3 pr-1">
              {chapters.map((ch, idx) => (
                <div
                  key={idx}
                  className="group p-3.5 rounded-xl border border-slate-200/90 bg-white hover:border-emerald-300 shadow-2xs transition-all space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-amber-100/90 text-amber-900 text-[11px] font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>

                    <input
                      type="text"
                      value={ch.title}
                      onChange={(e) =>
                        handleChapterChange(idx, 'title', e.target.value)
                      }
                      className="flex-1 min-w-0 bg-transparent text-xs sm:text-[13px] font-bold text-slate-900 focus:outline-none focus:bg-emerald-50/50 rounded px-1.5 py-0.5"
                      required
                    />

                    {chapters.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveChapter(idx)}
                        aria-label={`Remove chapter ${idx + 1}`}
                        className="opacity-80 sm:opacity-0 sm:group-hover:opacity-100 p-1 rounded-md text-[#B91C1C] hover:bg-red-50 transition-all cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <textarea
                    rows={2}
                    value={ch.description}
                    onChange={(e) =>
                      handleChapterChange(idx, 'description', e.target.value)
                    }
                    placeholder="Chapter summary..."
                    className="w-full pl-8.5 pr-2 bg-transparent text-xs text-slate-500 leading-relaxed resize-none focus:outline-none focus:text-slate-700"
                  />
                </div>
              ))}
            </div>

            {/* Footer Controls */}
            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleAddChapter}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200/70 text-xs font-semibold text-amber-900 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Chapter</span>
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#0E6B47] to-[#15803D] hover:from-[#0B5A3B] hover:to-[#116932] disabled:opacity-60 shadow-md shadow-emerald-900/20 transition-all cursor-pointer"
                >
                  {submitting ? 'Creating...' : 'Create Book'}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
