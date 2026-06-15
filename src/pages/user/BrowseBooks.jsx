import { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { GENRES } from '../../store/slices/bookSlice';
import { addToCart } from '../../store/slices/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '../../store/slices/wishlistSlice';
import { setSelectedBook } from '../../store/slices/bookSlice';

const BookItem = ({ book }) => {
  const dispatch = useDispatch();
  const isWishlisted = useSelector(selectIsWishlisted(book.id));

  const handleCart = (e) => {
    e.preventDefault();
    dispatch(addToCart(book));
    toast.success(`"${book.title}" added to cart`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    dispatch(toggleWishlist(book));
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-indigo-500/40 transition group">
      <Link to={`/dashboard/books/${book.id}`} onClick={() => dispatch(setSelectedBook(book.id))}>
        <div className="relative aspect-[3/4] overflow-hidden">
          <img src={book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute top-2 right-2">
            <span className="bg-slate-900/90 text-indigo-300 text-xs px-2 py-0.5 rounded-full border border-slate-700">{book.genre}</span>
          </div>
        </div>
        <div className="p-3">
          <h3 className="text-slate-100 font-semibold text-sm line-clamp-2 group-hover:text-indigo-300 transition">{book.title}</h3>
          <p className="text-slate-500 text-xs mt-0.5">{book.author}</p>
          <div className="flex items-center gap-1 mt-1.5">
            {[1,2,3,4,5].map((s) => (
              <svg key={s} className={`w-3 h-3 ${s <= Math.round(book.rating) ? 'text-amber-400' : 'text-slate-700'}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-slate-500 text-xs">{book.rating}</span>
          </div>
          <p className="text-indigo-400 font-bold text-sm mt-1">${book.price}</p>
        </div>
      </Link>
      <div className="px-3 pb-3 flex gap-2">
        <button onClick={handleCart} className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium py-1.5 rounded-lg transition">
          Add to Cart
        </button>
        <button onClick={handleWishlist} className={`w-8 h-7 flex items-center justify-center rounded-lg border transition ${isWishlisted ? 'bg-rose-950 border-rose-800 text-rose-400' : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-rose-400'}`}>
          <svg className="w-3.5 h-3.5" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default function BrowseBooks() {
  const { books } = useSelector((s) => s.books);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [sort, setSort] = useState('default');

  const filtered = useMemo(() => {
    let r = books.filter((b) => {
      const q = search.toLowerCase();
      return (!q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q))
        && (genre === 'All' || b.genre === genre);
    });
    if (sort === 'price-asc') r = [...r].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') r = [...r].sort((a, b) => b.price - a.price);
    if (sort === 'rating') r = [...r].sort((a, b) => b.rating - a.rating);
    return r;
  }, [books, search, genre, sort]);

  return (
    <div className="text-white space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Browse Books</h2>
        <span className="text-slate-400 text-sm">{filtered.length} books</span>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search title or author..."
            className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-lg pl-10 pr-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition" />
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value)}
          className="bg-slate-900 border border-slate-700 text-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 transition">
          <option value="default">Sort: Default</option>
          <option value="rating">Top Rated</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {/* Genre tabs */}
      <div className="flex gap-2 flex-wrap">
        {GENRES.map((g) => (
          <button key={g} onClick={() => setGenre(g)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${genre === g ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'}`}>
            {g}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-slate-500">No books found</p>
          <button onClick={() => { setSearch(''); setGenre('All'); }} className="mt-3 text-indigo-400 text-sm hover:text-indigo-300 transition">Clear filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((book) => <BookItem key={book.id} book={book} />)}
        </div>
      )}
    </div>
  );
}
