export default function DeleteBookModal({
  isOpen,
  onCancel,
  onConfirm,
  deleting = false,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs px-4"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-book-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in w-full max-w-[380px] bg-white rounded-2xl shadow-[0_28px_70px_-15px_rgba(15,23,42,0.3)] border border-red-200/70 overflow-hidden text-center"
      >
        <div className="h-1 w-full bg-gradient-to-r from-[#0E6B47] via-[#EAB308] to-[#B91C1C]" />

        <div className="px-7 py-6">
          <h2
            id="delete-book-title"
            className="text-base font-bold text-slate-950 tracking-tight"
          >
            Delete Book
          </h2>

          <p className="mt-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
            Are you sure you want to delete this Book? This action cannot be
            undone.
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={onCancel}
              disabled={deleting}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 transition-colors disabled:opacity-60 cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onConfirm}
              disabled={deleting}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#B91C1C] to-[#991B1B] hover:from-[#991B1B] hover:to-[#7F1D1D] text-xs font-semibold text-white shadow-md shadow-red-900/20 transition-all disabled:opacity-60 cursor-pointer"
            >
              {deleting ? 'Deleting...' : 'Confirm'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
