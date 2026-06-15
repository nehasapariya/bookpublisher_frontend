import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setSelectedBook } from '../../store/slices/bookSlice';

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((s) => (
      <svg key={s} className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? 'text-amber-400' : 'text-slate-600'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
    <span className="text-slate-400 text-xs ml-1">{rating} ({(reviews) => reviews > 999 ? `${(reviews / 1000).toFixed(1)}k` : reviews})</span>
  </div>
);

export default function BookCard({ book }) {
  const dispatch = useDispatch();

  return (
    <Link
      to={`/books/${book.id}`}
      onClick={() => dispatch(setSelectedBook(book.id))}
      className="group bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300"
    >
      <div className="relative overflow-hidden aspect-[3/4]">
        <img
          src={book.cover}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2">
          <span className="bg-slate-900/90 backdrop-blur text-indigo-300 text-xs px-2 py-1 rounded-full border border-slate-700">
            {book.genre}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-slate-100 font-semibold text-sm leading-snug line-clamp-2 group-hover:text-indigo-300 transition">
          {book.title}
        </h3>
        <p className="text-slate-500 text-xs mt-1">{book.author}</p>
        <div className="flex items-center gap-1 mt-2">
          {[1, 2, 3, 4, 5].map((s) => (
            <svg key={s} className={`w-3 h-3 ${s <= Math.round(book.rating) ? 'text-amber-400' : 'text-slate-700'}`} fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-slate-500 text-xs">{book.rating}</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-indigo-400 font-bold text-sm">${book.price}</span>
          <span className="text-xs text-slate-500">{book.reviews.toLocaleString()} reviews</span>
        </div>
      </div>
    </Link>
  );
}
