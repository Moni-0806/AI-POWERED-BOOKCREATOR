import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Plus, Sparkles } from 'lucide-react';
import DashboardNavbar from '../components/layout/DashboardNavbar';
import BookCard from '../components/books/BookCard';
import CreateBookModal from '../components/books/CreateBookModal';
import DeleteBookModal from '../components/books/DeleteBookModal';
import { useAuth } from '../hooks/useAuth';
import {
  createBook,
  deleteBook,
  fetchBooks,
} from '../services/bookService';

const SAMPLE_BOOKS = [
  {
    title: 'Anxiety Alchemy',
    subtitle: 'Heart-to-Heart',
    author: 'Alex Parker',
    coverTheme: 'sunset',
    status: 'Published',
    chapters: [
      {
        title: 'Chapter 1: Understanding Anxiety',
        description: 'Turning emotional turbulence into clarity.',
        content: 'Start writing Chapter 1...',
        order: 1,
      },
    ],
  },
  {
    title: 'From Chaos to Clarity',
    subtitle: 'Organize your mind and daily routine',
    author: 'Alex Doe',
    coverTheme: 'lavender',
    status: 'Published',
    chapters: [
      {
        title: 'Chapter 1: Clearing the Noise',
        description: 'Building calm creative habits.',
        content: 'Start writing Chapter 1...',
        order: 1,
      },
    ],
  },
  {
    title: "The Introvert's Guide to Networking",
    subtitle: 'Build authentic connections without burnout',
    author: 'Alex Doe',
    coverTheme: 'amber',
    status: 'Draft',
    chapters: [
      {
        title: 'Chapter 1: Redefining Networking for Introverts',
        description: 'Why listening and depth outperform small talk.',
        content:
          "The word *networking* often conjures images of boisterous cocktail parties, aggressive self-promotion, and superficial exchanges — scenarios that can feel utterly draining to many, particularly introverts. For years, the prevailing narrative surrounding networking has been built upon extroverted ideals: the more people you meet, the more successful you will be.\n\n### The Introvert's Dilemma: Why Traditional Networking Feels Wrong\nBefore we can reimagine networking, we must first understand the specific challenges introverts face. Authentic, one-on-one conversations create lasting professional relationships far more effectively than collecting dozens of business cards.",
        order: 1,
      },
      {
        title: 'Chapter 2: Strategic Networking Approaches',
        description: 'Energy-conscious ways to connect consistently.',
        content:
          '### Focus on Depth Over Volume\nSet a goal to have two meaningful conversations per event instead of working the entire room.',
        order: 2,
      },
      {
        title: 'Chapter 3: Cultivating and Sustaining Your Network',
        description: 'Following up naturally without feeling awkward.',
        content:
          '### The 48-Hour Follow-Up\nSend a short, genuine note referencing something specific you discussed.',
        order: 3,
      },
    ],
  },
  {
    title: 'Plant-Based on a Budget',
    subtitle: 'My first year as an extreme minimalist',
    author: 'Alex Doe',
    coverTheme: 'botanical',
    status: 'Published',
    chapters: [
      {
        title: 'Chapter 1: Smart Pantry Basics',
        description: 'Healthy meals without overspending.',
        content: 'Start writing Chapter 1...',
        order: 1,
      },
    ],
  },
];

export default function DashboardPage() {
  const auth = useAuth();
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookToDelete, setBookToDelete] = useState(null);
  const [deletingBook, setDeletingBook] = useState(false);
  const [seedingSamples, setSeedingSamples] = useState(false);

  useEffect(() => {
    let isMounted = true;

    fetchBooks()
      .then((data) => {
        if (isMounted) {
          setBooks(Array.isArray(data) ? data : []);
          setError('');
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Failed to load Books.');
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
  }, []);

  const handleCreateBook = async (payload) => {
    const created = await createBook(payload);
    setBooks((prev) => [created, ...prev]);
  };

  const handleConfirmDelete = async () => {
    if (!bookToDelete) return;
    setDeletingBook(true);
    try {
      await deleteBook(bookToDelete._id);
      setBooks((prev) => prev.filter((item) => item._id !== bookToDelete._id));
      setBookToDelete(null);
    } catch (err) {
      setError(err.message || 'Failed to delete Book.');
    } finally {
      setDeletingBook(false);
    }
  };

  const handleLoadSamples = async () => {
    setSeedingSamples(true);
    setError('');
    try {
      const createdBooks = await Promise.all(
        SAMPLE_BOOKS.map((sample) => createBook(sample))
      );
      setBooks((prev) => [...createdBooks.reverse(), ...prev]);
    } catch (err) {
      setError(err.message || 'Could not load sample Books.');
    } finally {
      setSeedingSamples(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF9F4]">
      <DashboardNavbar />

      <main className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-9 sm:py-10">
        {/* Top Row: Heading + Create Button */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-amber-200/60">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight">
              All Books
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Create, edit, and manage all your AI-generated Books.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#0E6B47] to-[#15803D] hover:from-[#0B5A3B] hover:to-[#116932] shadow-md shadow-emerald-900/20 hover:shadow-lg transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Book</span>
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-6 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-[#B91C1C]"
          >
            {error}
          </div>
        )}

        {/* Books Grid */}
        {loading ? (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-[3/4] rounded-2xl bg-amber-100/60 animate-pulse"
              />
            ))}
          </div>
        ) : books.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {books.map((book) => (
              <BookCard
                key={book._id}
                book={book}
                onOpen={(item) => navigate(`/view-book/${item._id}`)}
                onEdit={(item) => navigate(`/editor/${item._id}`)}
                onDelete={(item) => setBookToDelete(item)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-emerald-200 bg-white p-12 text-center shadow-2xs">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#0E6B47] mb-4">
              <BookOpen className="w-6 h-6" />
            </div>
            <h2 className="text-base font-bold text-slate-900">
              No Books created yet
            </h2>
            <p className="text-sm text-slate-500 mt-1.5 max-w-md mx-auto leading-relaxed">
              Start a brand-new AI Book or load sample covers to explore the
              dashboard layout.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#0E6B47] to-[#15803D] hover:from-[#0B5A3B] hover:to-[#116932] shadow-md shadow-emerald-900/20 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Book</span>
              </button>
              <button
                type="button"
                onClick={handleLoadSamples}
                disabled={seedingSamples}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200/80 disabled:opacity-60 cursor-pointer transition-colors"
              >
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>
                  {seedingSamples ? 'Loading Samples...' : 'Load Sample Books'}
                </span>
              </button>
            </div>
          </div>
        )}
      </main>

      <CreateBookModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateBook}
        defaultAuthor={auth?.user?.name || ''}
      />

      <DeleteBookModal
        isOpen={Boolean(bookToDelete)}
        onCancel={() => {
          if (!deletingBook) setBookToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        deleting={deletingBook}
      />
    </div>
  );
}
