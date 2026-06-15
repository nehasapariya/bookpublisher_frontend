import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { addReview } from '../../store/slices/reviewSlice';
import { setSelectedBook } from '../../store/slices/bookSlice';

export default function GiveReview() {
  const { bookId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { books, selectedBook } = useSelector((s) => s.books);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => { dispatch(setSelectedBook(Number(bookId))); }, [bookId, dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) { toast.error('Please select a rating'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    dispatch(addReview({
      bookId: Number(bookId),
      bookTitle: selectedBook?.title || '',
      bookCover: selectedBook?.cover || '',
      rating,
      comment,
    }));
    setLoading(false);
    toast.success('Review submitted successfully!');
    navigate('/dashboard/my-reviews');
  };

  return (
    <div className="text-white space-y-5 max-w-xl">
      <div className="flex items-center gap-3">
        <Link to="/dashboard/my-reviews" className="text-slate-400 hover:text-slate-200 transition">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <h2 className="text-xl font-bold">Write a Review</h2>
      </div>

      {selectedBook && (
        <div className="flex gap-4 bg-slate-900 border border-slate-800 rounded-xl p-4">
          <img src={selectedBook.cover} alt={selectedBook.title} className="w-14 h-20 object-cover rounded-lg flex-shrink-0" />
          <div>
            <h3 className="text-white font-semibold">{selectedBook.title}</h3>
            <p className="text-slate-400 text-sm">{selectedBook.author}</p>
            <span className="text-xs bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded-full mt-1 inline-block">{selectedBook.genre}</span>
          </div>
        </div>
      )}

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Star Rating */}
          <div>
            <label className="text-sm text-slate-400 font-medium block mb-3">Your Rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <button key={s} type="button"
                  onMouseEnter={() => setHover(s)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => setRating(s)}
                  className="transition-transform hover:scale-110">
                  <svg className={`w-9 h-9 transition-colors ${s <= (hover || rating) ? 'text-amber-400' : 'text-slate-700'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </button>
              ))}
              {rating > 0 && (
                <span className="text-amber-400 text-sm self-center ml-1">
                  {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating]}
                </span>
              )}
            </div>
          </div>

          {/* Comment */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-slate-400 font-medium">Your Review</label>
            <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={5}
              placeholder="Share your thoughts about this book..."
              required
              className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition resize-none" />
          </div>

          <button type="submit" disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-lg transition">
            {loading ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>
      </div>
    </div>
  );
}
