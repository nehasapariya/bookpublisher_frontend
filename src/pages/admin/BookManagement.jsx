import { useState, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { fetchBooks, approveBook, rejectBook, deleteBook } from '../../store/slices/adminSlice';

const STATUS_STYLE = {
  APPROVED: 'bg-emerald-950 text-emerald-400 border border-emerald-800',
  PENDING:  'bg-amber-950 text-amber-400 border border-amber-800',
  REJECTED: 'bg-red-950 text-red-400 border border-red-800',
};
const BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace('/api', '') || 'http://localhost:5000';
const TABS = ['All', 'PENDING', 'APPROVED', 'REJECTED'];

export default function BookManagement() {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { books, totalBooks, loading } = useSelector((s) => s.admin);
  const [tab, setTab] = useState(searchParams.get('status') || 'All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [rejectModal, setRejectModal] = useState(null); // { id, title }
  const [rejectReason, setRejectReason] = useState('');
  const limit = 12;

  const load = useCallback(() => {
    const params = { page, limit };
    if (tab !== 'All') params.status = tab;
    if (search.trim()) params.search = search.trim();
    dispatch(fetchBooks(params));
  }, [dispatch, page, tab, search]);

  useEffect(() => { load(); }, [load]);

  const handleApprove = async (book) => {
    const res = await dispatch(approveBook(book.id));
    if (res.meta.requestStatus === 'fulfilled') toast.success(`"${book.title}" approved`);
    else toast.error(res.payload || 'Failed');
  };

  const handleRejectSubmit = async () => {
    if (!rejectReason.trim()) { toast.error('Rejection reason is required'); return; }
    const res = await dispatch(rejectBook({ id: rejectModal.id, reason: rejectReason }));
    if (res.meta.requestStatus === 'fulfilled') {
      toast.error(`"${rejectModal.title}" rejected`);
      setRejectModal(null); setRejectReason('');
    } else toast.error(res.payload || 'Failed');
  };

  const handleDelete = async (book) => {
    if (!window.confirm(`Permanently delete "${book.title}"?`)) return;
    const res = await dispatch(deleteBook(book.id));
    if (res.meta.requestStatus === 'fulfilled') toast.success(`"${book.title}" deleted`);
    else toast.error(res.payload || 'Failed');
  };

  const totalPages = Math.ceil(totalBooks / limit);
  const pendingCount = books.filter((b) => b.status === 'PENDING').length;
  const approvedCount = books.filter((b) => b.status === 'APPROVED').length;
  const rejectedCount = books.filter((b) => b.status === 'REJECTED').length;

  return (
    <div className="text-white space-y-5">
      <h2 className="text-xl font-bold">Book Management</h2>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Pending Review', count: pendingCount, color: 'text-amber-400', bg: 'bg-amber-950/30 border-amber-800' },
          { label: 'Approved', count: approvedCount, color: 'text-emerald-400', bg: 'bg-emerald-950/30 border-emerald-800' },
          { label: 'Rejected', count: rejectedCount, color: 'text-red-400', bg: 'bg-red-950/30 border-red-800' },
        ].map((s) => (
          <div key={s.label} className={`border rounded-xl p-4 ${s.bg}`}>
            <p className={`text-2xl font-bold ${s.color}`}>{s.count}</p>
            <p className="text-slate-400 text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search by title or author..."
            className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-lg pl-10 pr-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition" />
        </div>
        <div className="flex gap-2">
          {TABS.map((t) => (
            <button key={t} onClick={() => { setTab(t); setPage(1); }}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition ${tab === t ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
              {t === 'All' ? 'All' : t.charAt(0) + t.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Books Grid */}
      {loading ? (
        <div className="flex items-center justify-center min-h-[40vh]"><p className="text-slate-400">Loading books...</p></div>
      ) : books.length === 0 ? (
        <div className="flex items-center justify-center min-h-[40vh]"><p className="text-slate-400">No books found</p></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {books.map((book) => (
            <div key={book.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition">
              <div className="relative aspect-[3/4] overflow-hidden bg-slate-800">
                {book.coverImage ? (
                  <img src={`${BASE_URL}${book.coverImage}`} alt={book.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13" /></svg>
                  </div>
                )}
                <div className="absolute top-2 left-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_STYLE[book.status]}`}>{book.status}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-slate-100 font-semibold text-sm line-clamp-2">{book.title}</h3>
                <p className="text-slate-500 text-xs mt-1">{book.author?.name}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-indigo-400 font-bold text-sm">${parseFloat(book.price).toFixed(2)}</span>
                  <span className="text-slate-500 text-xs">{book.category?.name}</span>
                </div>
                <p className="text-slate-600 text-xs mt-1">{new Date(book.createdAt).toLocaleDateString()}</p>
                {book.rejectionReason && (
                  <p className="text-red-400 text-xs mt-1 line-clamp-2">Reason: {book.rejectionReason}</p>
                )}
                <div className="flex gap-2 mt-3">
                  {book.status === 'PENDING' && (
                    <>
                      <button onClick={() => handleApprove(book)} className="flex-1 bg-emerald-950 hover:bg-emerald-900 text-emerald-400 border border-emerald-800 text-xs font-medium py-1.5 rounded-lg transition">Approve</button>
                      <button onClick={() => { setRejectModal({ id: book.id, title: book.title }); setRejectReason(''); }} className="flex-1 bg-red-950 hover:bg-red-900 text-red-400 border border-red-800 text-xs font-medium py-1.5 rounded-lg transition">Reject</button>
                    </>
                  )}
                  {book.status === 'APPROVED' && (
                    <button onClick={() => { setRejectModal({ id: book.id, title: book.title }); setRejectReason(''); }} className="flex-1 bg-red-950 hover:bg-red-900 text-red-400 border border-red-800 text-xs font-medium py-1.5 rounded-lg transition">Revoke</button>
                  )}
                  {book.status === 'REJECTED' && (
                    <button onClick={() => handleApprove(book)} className="flex-1 bg-emerald-950 hover:bg-emerald-900 text-emerald-400 border border-emerald-800 text-xs font-medium py-1.5 rounded-lg transition">Re-approve</button>
                  )}
                  <button onClick={() => handleDelete(book)} className="w-8 flex items-center justify-center bg-slate-800 hover:bg-red-950 border border-slate-700 hover:border-red-800 text-slate-400 hover:text-red-400 rounded-lg transition">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-slate-500 text-xs">Page {page} of {totalPages} ({totalBooks} books)</p>
          <div className="flex gap-2">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 text-xs rounded-lg transition">Prev</button>
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 text-xs rounded-lg transition">Next</button>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {rejectModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6">
            <h3 className="text-white font-semibold mb-1">Reject Book</h3>
            <p className="text-slate-400 text-sm mb-4">"{rejectModal.title}"</p>
            <div className="flex flex-col gap-1 mb-4">
              <label className="text-sm text-slate-400">Rejection Reason <span className="text-red-400">*</span></label>
              <textarea value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} rows={3} placeholder="Explain why this book is being rejected..."
                className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-red-500 transition resize-none" />
            </div>
            <div className="flex gap-3">
              <button onClick={handleRejectSubmit} className="flex-1 bg-red-600 hover:bg-red-500 text-white font-semibold py-2.5 rounded-xl transition">Confirm Reject</button>
              <button onClick={() => setRejectModal(null)} className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-semibold py-2.5 rounded-xl transition">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
