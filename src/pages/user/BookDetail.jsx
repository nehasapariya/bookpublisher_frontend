import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { setSelectedBook } from '../../store/slices/bookSlice';
import { addToCart } from '../../store/slices/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '../../store/slices/wishlistSlice';

export default function BookDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { books, selectedBook } = useSelector((s) => s.books);
  const isWishlisted = useSelector(selectIsWishlisted(Number(id)));
  const { reviews } = useSelector((s) => s.reviews);
  const bookReviews = reviews.filter((r) => r.bookId === Number(id));

  useEffect(() => { dispatch(setSelectedBook(Number(id))); }, [id, dispatch]);

  if (!selectedBook) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
      <p className="text-slate-400 mb-4">Book not found</p>
      <Link to="/dashboard/browse" className="text-indigo-400 hover:text-indigo-300 transition">Back to Browse</Link>
    </div>
  );

  const related = books.filter((b) => b.genre === selectedBook.genre && b.id !== selectedBook.id).slice(0, 4);

  const handleAddToCart = () => {
    dispatch(addToCart(selectedBook));
    toast.success('Added to cart');
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(selectedBook));
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <div className="text-white space-y-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/dashboard" className="hover:text-slate-300 transition">Dashboard</Link>
        <span>/</span>
        <Link to="/dashboard/browse" className="hover:text-slate-300 transition">Browse</Link>
        <span>/</span>
        <span className="text-slate-300 truncate max-w-xs">{selectedBook.title}</span>
      </nav>

      {/* Main */}
      <div className="grid md:grid-cols-3 gap-8">
        {/* Cover */}
        <div className="md:col-span-1">
          <div className="rounded-2xl overflow-hidden shadow-2xl shadow-indigo-500/10 aspect-[3/4]">
            <img src={selectedBook.cover} alt={selectedBook.title} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Info */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div>
            <span className="text-xs bg-indigo-950 text-indigo-300 border border-indigo-800 px-2.5 py-1 rounded-full">{selectedBook.genre}</span>
            <h1 className="text-3xl font-bold text-white mt-3 mb-1">{selectedBook.title}</h1>
            <p className="text-slate-400">by <span className="text-indigo-400">{selectedBook.author}</span></p>
          </div>

          <div className="flex items-center gap-2">
            {[1,2,3,4,5].map((s) => (
              <svg key={s} className={`w-4 h-4 ${s <= Math.round(selectedBook.rating) ? 'text-amber-400' : 'text-slate-700'}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-slate-400 text-sm">{selectedBook.rating} ({selectedBook.reviews.toLocaleString()} reviews)</span>
          </div>

          <p className="text-slate-400 leading-relaxed">{selectedBook.description}</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[['Publisher', selectedBook.publisher], ['Year', selectedBook.year], ['Pages', selectedBook.pages], ['Language', selectedBook.language]].map(([l, v]) => (
              <div key={l} className="bg-slate-900 border border-slate-800 rounded-lg p-3">
                <p className="text-slate-500 text-xs">{l}</p>
                <p className="text-slate-200 text-sm font-medium mt-0.5">{v}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <span className="text-3xl font-bold text-indigo-400">${selectedBook.price}</span>
            <button onClick={handleAddToCart} className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-2.5 rounded-xl transition">
              Add to Cart
            </button>
            <button onClick={handleWishlist} className={`px-4 py-2.5 rounded-xl border transition flex items-center gap-2 text-sm font-medium ${isWishlisted ? 'bg-rose-950 border-rose-800 text-rose-400' : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-rose-700 hover:text-rose-400'}`}>
              <svg className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {isWishlisted ? 'Wishlisted' : 'Wishlist'}
            </button>
            <Link to={`/dashboard/reviews/give/${selectedBook.id}`} className="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-slate-300 hover:text-amber-400 hover:border-amber-700 transition text-sm font-medium">
              Write Review
            </Link>
          </div>
        </div>
      </div>

      {/* Reviews */}
      {bookReviews.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-white font-semibold mb-4">Reviews ({bookReviews.length})</h3>
          <div className="flex flex-col gap-4">
            {bookReviews.map((r) => (
              <div key={r.id} className="border-b border-slate-800 pb-4 last:border-0 last:pb-0">
                <div className="flex items-center gap-2 mb-1">
                  {[1,2,3,4,5].map((s) => (
                    <svg key={s} className={`w-3.5 h-3.5 ${s <= r.rating ? 'text-amber-400' : 'text-slate-700'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-slate-500 text-xs ml-1">{r.date}</span>
                </div>
                <p className="text-slate-300 text-sm">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related */}
      {related.length > 0 && (
        <div>
          <h3 className="text-white font-semibold mb-4">More in {selectedBook.genre}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map((book) => (
              <Link key={book.id} to={`/dashboard/books/${book.id}`} onClick={() => dispatch(setSelectedBook(book.id))}
                className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-indigo-500/40 transition group">
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-3">
                  <p className="text-slate-200 text-xs font-medium line-clamp-2 group-hover:text-indigo-300 transition">{book.title}</p>
                  <p className="text-indigo-400 text-xs font-bold mt-1">${book.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
