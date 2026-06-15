import { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import BookCard from '../../components/common/BookCard';
import { GENRES } from '../../store/slices/bookSlice';

export default function SearchFilter() {
  const { books } = useSelector((s) => s.books);
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [genre, setGenre] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState('default');

  const filtered = useMemo(() => {
    let result = books.filter((b) => {
      const q = search.toLowerCase();
      const matchSearch = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.genre.toLowerCase().includes(q);
      const matchGenre = genre === 'All' || b.genre === genre;
      const matchMin = !minPrice || b.price >= Number(minPrice);
      const matchMax = !maxPrice || b.price <= Number(maxPrice);
      const matchRating = b.rating >= minRating;
      return matchSearch && matchGenre && matchMin && matchMax && matchRating;
    });
    if (sort === 'price-asc') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price);
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);
    if (sort === 'reviews') result = [...result].sort((a, b) => b.reviews - a.reviews);
    return result;
  }, [books, search, genre, minPrice, maxPrice, minRating, sort]);

  const clearAll = () => { setSearch(''); setGenre('All'); setMinPrice(''); setMaxPrice(''); setMinRating(0); setSort('default'); };

  return (
    <div className="text-white">
      <section className="bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl font-bold text-white mb-4">Search & Filter</h1>
          <div className="relative max-w-2xl">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, author, or genre..."
              className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-xl pl-12 pr-4 py-3 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sticky top-20">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-white font-semibold">Filters</h2>
                <button onClick={clearAll} className="text-xs text-indigo-400 hover:text-indigo-300 transition">Clear all</button>
              </div>

              {/* Genre */}
              <div className="mb-6">
                <h3 className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-3">Genre</h3>
                <div className="flex flex-col gap-1.5">
                  {GENRES.map((g) => (
                    <button key={g} onClick={() => setGenre(g)}
                      className={`text-left text-sm px-3 py-1.5 rounded-lg transition ${genre === g ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-3">Price Range</h3>
                <div className="flex gap-2">
                  <input type="number" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Min"
                    className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 transition" />
                  <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max"
                    className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 transition" />
                </div>
              </div>

              {/* Min Rating */}
              <div>
                <h3 className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-3">Min Rating</h3>
                <div className="flex flex-col gap-1.5">
                  {[0, 3, 4, 4.5].map((r) => (
                    <button key={r} onClick={() => setMinRating(r)}
                      className={`text-left text-sm px-3 py-1.5 rounded-lg transition flex items-center gap-2 ${minRating === r ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}>
                      {r === 0 ? 'All ratings' : (
                        <><svg className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>{r}+ stars</>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Results */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-5">
              <p className="text-slate-400 text-sm">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</p>
              <select value={sort} onChange={(e) => setSort(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 transition">
                <option value="default">Sort: Default</option>
                <option value="rating">Top Rated</option>
                <option value="reviews">Most Reviewed</option>
                <option value="price-asc">Price: Low–High</option>
                <option value="price-desc">Price: High–Low</option>
              </select>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-slate-500 text-lg mb-2">No results found</p>
                <button onClick={clearAll} className="text-indigo-400 hover:text-indigo-300 text-sm transition">Clear all filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-5">
                {filtered.map((book) => <BookCard key={book.id} book={book} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
