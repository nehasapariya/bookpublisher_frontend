import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedBook } from '../../store/slices/bookSlice';
import BookCard from '../../components/common/BookCard';

const StarRow = ({ rating }) => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((s) => (
      <svg key={s} className={`w-4 h-4 ${s <= Math.round(rating) ? 'text-amber-400' : 'text-slate-700'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
    <span className="text-slate-400 text-sm ml-1">{rating} · {rating} stars</span>
  </div>
);

export default function BookDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { books, selectedBook } = useSelector((s) => s.books);

  useEffect(() => {
    dispatch(setSelectedBook(Number(id)));
  }, [id, dispatch]);

  if (!selectedBook) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-white">
        <p className="text-slate-400 text-lg mb-4">Book not found</p>
        <Link to="/books" className="text-indigo-400 hover:text-indigo-300 transition">← Back to Books</Link>
      </div>
    );
  }

  const related = books.filter((b) => b.genre === selectedBook.genre && b.id !== selectedBook.id).slice(0, 4);

  return (
    <div className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link to="/" className="hover:text-slate-300 transition">Home</Link>
          <span>/</span>
          <Link to="/books" className="hover:text-slate-300 transition">Books</Link>
          <span>/</span>
          <span className="text-slate-300 truncate max-w-xs">{selectedBook.title}</span>
        </nav>

        {/* Main */}
        <div className="grid md:grid-cols-3 gap-10">
          {/* Cover */}
          <div className="md:col-span-1">
            <div className="rounded-2xl overflow-hidden shadow-2xl shadow-indigo-500/10 aspect-[3/4]">
              <img src={selectedBook.cover} alt={selectedBook.title} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Info */}
          <div className="md:col-span-2 flex flex-col gap-5">
            <div>
              <span className="text-xs bg-indigo-950 text-indigo-300 border border-indigo-800 px-2.5 py-1 rounded-full">{selectedBook.genre}</span>
              <h1 className="text-3xl font-bold text-white mt-3 mb-1">{selectedBook.title}</h1>
              <p className="text-slate-400">by <span className="text-indigo-400">{selectedBook.author}</span></p>
            </div>

            <div className="flex items-center gap-3">
              <StarRow rating={selectedBook.rating} />
              <span className="text-slate-500 text-sm">({selectedBook.reviews.toLocaleString()} reviews)</span>
            </div>

            <p className="text-slate-400 leading-relaxed">{selectedBook.description}</p>

            {/* Meta */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Publisher', value: selectedBook.publisher },
                { label: 'Year', value: selectedBook.year },
                { label: 'Pages', value: selectedBook.pages },
                { label: 'Language', value: selectedBook.language },
              ].map((m) => (
                <div key={m.label} className="bg-slate-900 border border-slate-800 rounded-lg p-3">
                  <p className="text-slate-500 text-xs">{m.label}</p>
                  <p className="text-slate-200 text-sm font-medium mt-0.5">{m.value}</p>
                </div>
              ))}
            </div>

            <p className="text-slate-500 text-xs">ISBN: {selectedBook.isbn}</p>

            {/* Price & CTA */}
            <div className="flex items-center gap-4 pt-2">
              <span className="text-3xl font-bold text-indigo-400">${selectedBook.price}</span>
              <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3 rounded-xl transition">
                Add to Cart
              </button>
              <button className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 px-4 py-3 rounded-xl transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-bold text-white mb-6">More in {selectedBook.genre}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {related.map((book) => <BookCard key={book.id} book={book} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
