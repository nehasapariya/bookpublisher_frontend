import { useState, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { fetchReviews, removeReview } from '../../store/slices/adminSlice';

const TABS = ['All', 'Low Rated'];

export default function ContentModeration() {
  const dispatch = useDispatch();
  const { reviews, totalReviews, loading } = useSelector((s) => s.admin);
  const [tab, setTab] = useState('All');
  const [page, setPage] = useState(1);
  const limit = 10;

  const load = useCallback(() => {
    const params = { page, limit };
    if (tab === 'Low Rated') { params.maxRating = 2; }
    dispatch(fetchReviews(params));
  }, [dispatch, page, tab]);

  useEffect(() => { load(); }, [load]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this review?')) return;
    const res = await dispatch(removeReview(id));
    if (res.meta.requestStatus === 'fulfilled') toast.success('Review deleted');
    else toast.error(res.payload || 'Failed');
  };

  const totalPages = Math.ceil(totalReviews / limit);

  return (
    <div className="text-white space-y-5">
      <h2 className="text-xl font-bold">Content Moderation</h2>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Reviews', value: totalReviews, color: 'text-white' },
          { label: 'Low Rated (1-2★)', value: reviews.filter((r) => r.rating <= 2).length, color: 'text-red-400' },
          { label: 'High Rated (4-5★)', value: reviews.filter((r) => r.rating >= 4).length, color: 'text-emerald-400' },
        ].map((s) => (
          <div key={s.label} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-slate-400 text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {TABS.map((t) => (
          <button key={t} onClick={() => { setTab(t); setPage(1); }}
            className={`px-4 py-1.5 rounded-full text-sm transition ${tab === t ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
            {t}
          </button>
        ))}
      </div>

      {/* Reviews */}
      {loading ? (
        <p className="text-slate-500 text-sm">Loading...</p>
      ) : reviews.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center">
          <p className="text-slate-500">No reviews found</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {reviews.map((r) => (
            <div key={r.id} className={`bg-slate-900 border rounded-2xl p-5 ${r.rating <= 2 ? 'border-red-900/50' : 'border-slate-800'}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-2">
                    <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {r.user?.name?.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">{r.user?.name}</p>
                      <p className="text-slate-500 text-xs">on <span className="text-indigo-400">{r.book?.title}</span> &bull; {new Date(r.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="flex gap-0.5 ml-auto">
                      {[1,2,3,4,5].map((s) => (
                        <svg key={s} className={`w-3.5 h-3.5 ${s <= r.rating ? 'text-amber-400' : 'text-slate-700'}`} fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <p className={`text-sm leading-relaxed ${r.rating <= 2 ? 'text-red-300' : 'text-slate-300'}`}>{r.comment || <span className="text-slate-500 italic">No comment</span>}</p>
                </div>
                <button onClick={() => handleDelete(r.id)} className="flex-shrink-0 text-xs bg-red-950 hover:bg-red-900 text-red-400 border border-red-800 px-3 py-1.5 rounded-lg transition">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-slate-500 text-xs">Page {page} of {totalPages} ({totalReviews} reviews)</p>
          <div className="flex gap-2">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 text-xs rounded-lg transition">Prev</button>
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 text-xs rounded-lg transition">Next</button>
          </div>
        </div>
      )}
    </div>
  );
}
