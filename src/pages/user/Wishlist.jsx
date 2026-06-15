import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { removeFromWishlist } from '../../store/slices/wishlistSlice';
import { addToCart } from '../../store/slices/cartSlice';
import { setSelectedBook } from '../../store/slices/bookSlice';

export default function Wishlist() {
  const dispatch = useDispatch();
  const { items } = useSelector((s) => s.wishlist);

  const handleMoveToCart = (book) => {
    dispatch(addToCart(book));
    dispatch(removeFromWishlist(book.id));
    toast.success(`"${book.title}" moved to cart`);
  };

  const handleRemove = (book) => {
    dispatch(removeFromWishlist(book.id));
    toast.success('Removed from wishlist');
  };

  if (items.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
      <div className="w-16 h-16 bg-rose-600/20 rounded-2xl flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">Your wishlist is empty</h3>
      <p className="text-slate-400 text-sm mb-6">Save books you love to your wishlist</p>
      <Link to="/dashboard/browse" className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-lg text-sm transition">Browse Books</Link>
    </div>
  );

  return (
    <div className="text-white space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">My Wishlist</h2>
        <span className="text-slate-400 text-sm">{items.length} {items.length === 1 ? 'book' : 'books'}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((book) => (
          <div key={book.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition">
            <Link to={`/dashboard/books/${book.id}`} onClick={() => dispatch(setSelectedBook(book.id))} className="flex gap-4 p-4">
              <img src={book.cover} alt={book.title} className="w-16 h-22 object-cover rounded-lg flex-shrink-0" style={{ height: '88px' }} />
              <div className="min-w-0">
                <span className="text-xs bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded-full">{book.genre}</span>
                <h3 className="text-slate-100 font-semibold text-sm mt-1.5 line-clamp-2 hover:text-indigo-300 transition">{book.title}</h3>
                <p className="text-slate-500 text-xs mt-0.5">{book.author}</p>
                <p className="text-indigo-400 font-bold text-sm mt-1">${book.price}</p>
              </div>
            </Link>
            <div className="px-4 pb-4 flex gap-2">
              <button onClick={() => handleMoveToCart(book)} className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium py-2 rounded-lg transition">
                Move to Cart
              </button>
              <button onClick={() => handleRemove(book)} className="w-9 h-8 flex items-center justify-center bg-slate-800 hover:bg-red-950 border border-slate-700 hover:border-red-800 text-slate-400 hover:text-red-400 rounded-lg transition">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
