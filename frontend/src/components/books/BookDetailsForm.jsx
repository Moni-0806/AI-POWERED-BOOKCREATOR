import { useRef } from 'react';
import { Image as ImageIcon, UploadCloud } from 'lucide-react';
import { getAssetUrl } from '../../utils/apiPaths';

export default function BookDetailsForm({
  book,
  onChangeBook,
  onUploadCover,
  uploadingCover = false,
}) {
  const fileInputRef = useRef(null);
  const coverUrl = getAssetUrl(book.coverImage);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file && onUploadCover) {
      onUploadCover(file);
    }
    e.target.value = '';
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Book Details Card */}
      <section className="bg-white rounded-2xl border border-amber-200/70 p-6 sm:p-7 space-y-5 shadow-[0_8px_28px_-14px_rgba(14,107,71,0.08)]">
        <h2 className="text-base font-bold text-slate-950">Book Details</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="book-details-title"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Title
            </label>
            <input
              id="book-details-title"
              type="text"
              value={book.title || ''}
              onChange={(e) => onChangeBook({ title: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:ring-3 focus:ring-emerald-600/20 focus:border-[#0E6B47] transition-all"
              required
            />
          </div>

          <div>
            <label
              htmlFor="book-details-author"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Author
            </label>
            <input
              id="book-details-author"
              type="text"
              value={book.author || ''}
              onChange={(e) => onChangeBook({ author: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:ring-3 focus:ring-emerald-600/20 focus:border-[#0E6B47] transition-all"
              required
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="book-details-subtitle"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Subtitle
          </label>
          <input
            id="book-details-subtitle"
            type="text"
            value={book.subtitle || ''}
            onChange={(e) => onChangeBook({ subtitle: e.target.value })}
            placeholder="Enter a short subtitle..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FCFBF7]/80 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-3 focus:ring-emerald-600/20 focus:border-[#0E6B47] transition-all"
          />
        </div>
      </section>

      {/* Cover Image Card */}
      <section className="bg-white rounded-2xl border border-amber-200/70 p-6 sm:p-7 space-y-4 shadow-[0_8px_28px_-14px_rgba(14,107,71,0.08)]">
        <h2 className="text-base font-bold text-slate-950">Cover Image</h2>

        <div className="flex flex-col sm:flex-row items-start gap-5">
          {/* Cover Preview Box */}
          <div className="w-28 aspect-[3/4] rounded-xl border border-amber-200/70 bg-[#FCFBF7] overflow-hidden flex items-center justify-center shrink-0 shadow-2xs">
            {coverUrl ? (
              <img
                src={coverUrl}
                alt="Book cover"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-1.5 text-slate-400">
                <ImageIcon className="w-6 h-6" />
                <span className="text-[11px] font-medium">Cover</span>
              </div>
            )}
          </div>

          {/* Upload Controls */}
          <div className="space-y-3 pt-1">
            <p className="text-xs text-slate-500 leading-relaxed">
              Upload a new cover image. Recommended size: 600x800px.
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadingCover}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200/70 text-xs font-semibold text-amber-950 transition-colors disabled:opacity-60 cursor-pointer"
            >
              <UploadCloud className="w-4 h-4 text-[#0E6B47]" />
              <span>{uploadingCover ? 'Uploading...' : 'Upload Image'}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
