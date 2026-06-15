import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { deleteReview, updateReview } from '../../store/slices/reviewSlice';

const StarDisplay = ({ rating }) => (
  <div className="flex gap-0.5">
    {[1,2,3,4,5].map((s) => (
      <svg key={s} className={`w-3.5 h-3.5 ${s <= rating ? 'text-amber-400' : 'text-slate-700'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

export default function MyReviews() {
  const dispatch = useDispatch();
  const { reviews } = useSelector((s) => s.reviews);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ rating: 0, comment: '' });

  const startEdit = (r) => { setEditId(r.id); setEditForm({ rating: r.rating, comment: r.comment }); };
  const cancelEdit = () => setEditId(null);

  const handleUpdate = (id) => {
    dispatch(updateReview({ id, ...editForm }));
    setEditId(null);
    toast.success('Review updated');
  };

  const handleDelete = (id) => {
    dispatch(deleteReview(id));
    toast.success('Review deleted');
  };

  if (reviews.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
      <div className="w-16 h-16 bg-amber-600/20 rounded-2xl flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold mb-2">No reviews yet</h3>
      <Link to="/dashboard/browse" className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-lg text-sm transition mt-4">Browse Books to Review</Link>
    </div>
  );

  return (
    <div className="text-white space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">My Reviews</h2>
        <span className="text-slate-400 text-sm">{reviews.length} reviews</span>
      </div>

      <div className="flex flex-col gap-4">
        {reviews.map((r) => (
          <div key={r.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="flex gap-4">
              <img src={r.bookCover} alt={r.bookTitle} className="w-14 h-20 object-cover rounded-lg flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-white font-semibold text-sm">{r.bookTitle}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <StarDisplay rating={r.rating} />
                      <span className="text-slate-500 text-xs">{r.date}</span>
                    </div>
                  </div>
                  {editId !== r.id && (
                    <div className="flex gap-2 flex-shrink-0">
                      <button onClick={() => startEdit(r)} className="text-xs text-indigo-400 hover:text-indigo-300 transition">Edit</button>
                      <button onClick={() => handleDelete(r.id)} className="text-xs text-red-400 hover:text-red-300 transition">Delete</button>
                    </div>
                  )}
                </div>

                {editId === r.id ? (
                  <div className="mt-3 space-y-3">
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map((s) => (
                        <button key={s} type="button" onClick={() => setEditForm({ ...editForm, rating: s })}>
                          <svg className={`w-6 h-6 transition-colors ${s <= editForm.rating ? 'text-amber-400' : 'text-slate-700'}`} fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </button>
                      ))}
                    </div>
                    <textarea value={editForm.comment} onChange={(e) => setEditForm({ ...editForm, comment: e.target.value })} rows={3}
                      className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 transition resize-none" />
                    <div className="flex gap-2">
                      <button onClick={() => handleUpdate(r.id)} className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-4 py-1.5 rounded-lg transition">Save</button>
                      <button onClick={cancelEdit} className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium px-4 py-1.5 rounded-lg transition">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <p className="text-slate-400 text-sm mt-2 leading-relaxed">{r.comment}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
