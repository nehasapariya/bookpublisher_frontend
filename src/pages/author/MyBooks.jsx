import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { fetchMyBooks, deleteBook } from '../../store/slices/authorSlice';

const STATUS_STYLE = {
  PENDING:  'bg-amber-950 text-amber-400 border border-amber-800',
  APPROVED: 'bg-emerald-950 text-emerald-400 border border-emerald-800',
  REJECTED: 'bg-red-950 text-red-400 border border-red-800',
};

const BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace('/api', '') || 'http://localhost:5000';

export default function MyBooks() {
  const dispatch = useDispatch();
  const { books, totalBooks, loading } = useSelector((s) => s.author);
  const [tab, setTab] = useState('All');

  useEffect(() => { dispatch(fetchMyBooks()); }, [dispatch]);

  const filtered = tab === 'All' ? books
    : tab === 'Approved' ? books.filter((b) => b.status === 'APPROVED')
    : tab === 'Pending'  ? books.filter((b) => b.status === 'PENDING')
    : books.filter((b) => b.status === 'REJECTED');

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    const res = await dispatch(deleteBook(id));
    if (res.meta.requestStatus === 'fulfilled') toast.success(`"${title}" deleted`);
    else toast.error(res.payload || 'Delete failed');
  };

  const TABS = [
    { label: 'All', count: totalBooks },
    { label: 'Approved', count: books.filter((b) => b.status === 'APPROVED').length },
    { label: 'Pending',  count: books.filter((b) => b.status === 'PENDING').length },
    { label: 'Rejected', count: books.filter((b) => b.status === 'REJECTED').length },
  ];

  return (
    <div className="text-white space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">My Books</h2>
        <Link to="/dashboard/author/books/create" className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          New Book
        </Link>
      </div>

      <div className="flex gap-2 flex-wrap">
        {TABS.map((t) => (
          <button key={t.label} onClick={() => setTab(t.label)}
            className={`px-4 py-1.5 rounded-full text-sm transition ${tab === t.label ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'}`}>
            {t.label} ({t.count})
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center min-h-[40vh]">
          <p className="text-slate-400">Loading books...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh]">
          <p className="text-slate-400 mb-4">No books found</p>
          <Link to="/dashboard/author/books/create" className="bg-violet-600 hover:bg-violet-500 text-white px-6 py-2.5 rounded-xl text-sm transition">Create your first book</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((book) => (
            <div key={book.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition group">
              <div className="relative aspect-[3/4] overflow-hidden bg-slate-800">
                {book.coverImage ? (
                  <img src={`${BASE_URL}${book.coverImage}`} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13" /></svg>
                  </div>
                )}
                <div className="absolute top-2 left-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_STYLE[book.status] || STATUS_STYLE.PENDING}`}>{book.status}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-slate-100 font-semibold text-sm line-clamp-2">{book.title}</h3>
                <p className="text-slate-500 text-xs mt-1">{book.category?.name} &bull; {new Date(book.createdAt).toLocaleDateString()}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-indigo-400 font-bold text-sm">${parseFloat(book.price).toFixed(2)}</span>
                  <span className="text-slate-400 text-xs">Stock: {book.stock}</span>
                </div>
                <div className="flex gap-2 mt-3">
                  <Link to={`/dashboard/author/books/${book.id}/edit`}
                    className="flex-1 text-center bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-medium py-1.5 rounded-lg transition">
                    Edit
                  </Link>
                  <button onClick={() => handleDelete(book.id, book.title)}
                    className="w-8 flex items-center justify-center bg-slate-800 hover:bg-red-950 border border-slate-700 hover:border-red-800 text-slate-400 hover:text-red-400 rounded-lg transition">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
