import { useState, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { fetchOrders, fetchPublisherOrders, acceptPublisherOrder, rejectPublisherOrder, printPublisherOrder, dispatchPublisherOrder } from '../../store/slices/adminSlice';

const ORDER_STATUS_STYLE = {
  PENDING:    'bg-slate-800 text-slate-300 border border-slate-700',
  CONFIRMED:  'bg-blue-950 text-blue-400 border border-blue-800',
  SHIPPED:    'bg-indigo-950 text-indigo-400 border border-indigo-800',
  DELIVERED:  'bg-emerald-950 text-emerald-400 border border-emerald-800',
  CANCELLED:  'bg-red-950 text-red-400 border border-red-800',
};

const PUB_STATUS_STYLE = {
  PENDING:    'bg-amber-950 text-amber-400 border border-amber-800',
  APPROVED:   'bg-blue-950 text-blue-400 border border-blue-800',
  REJECTED:   'bg-red-950 text-red-400 border border-red-800',
  PRINTING:   'bg-violet-950 text-violet-400 border border-violet-800',
  DISPATCHED: 'bg-indigo-950 text-indigo-400 border border-indigo-800',
  FULFILLED:  'bg-emerald-950 text-emerald-400 border border-emerald-800',
};

const MAIN_TABS = ['Customer Orders', 'Publisher Orders'];
const ORDER_FILTERS = ['All', 'PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
const PUB_FILTERS = ['All', 'PENDING', 'APPROVED', 'PRINTING', 'DISPATCHED', 'FULFILLED', 'REJECTED'];

export default function AdminOrders() {
  const dispatch = useDispatch();
  const { orders, totalOrders, publisherOrders, totalPublisherOrders, loading } = useSelector((s) => s.admin);
  const [mainTab, setMainTab] = useState('Customer Orders');
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const limit = 10;

  const load = useCallback(() => {
    const params = { page, limit };
    if (filter !== 'All') params.status = filter;
    if (search.trim()) params.search = search.trim();
    if (mainTab === 'Customer Orders') dispatch(fetchOrders(params));
    else dispatch(fetchPublisherOrders(params));
  }, [dispatch, mainTab, page, filter, search]);

  useEffect(() => { setPage(1); setFilter('All'); }, [mainTab]);
  useEffect(() => { load(); }, [load]);

  const handlePubAction = async (action, id, label) => {
    const thunkMap = { accept: acceptPublisherOrder, reject: rejectPublisherOrder, print: printPublisherOrder, dispatch: dispatchPublisherOrder };
    const res = await dispatch(thunkMap[action](id));
    if (res.meta.requestStatus === 'fulfilled') toast.success(`Order ${label}`);
    else toast.error(res.payload || 'Action failed');
  };

  const totalPages = Math.ceil((mainTab === 'Customer Orders' ? totalOrders : totalPublisherOrders) / limit);
  const filters = mainTab === 'Customer Orders' ? ORDER_FILTERS : PUB_FILTERS;

  return (
    <div className="text-white space-y-5">
      <h2 className="text-xl font-bold">Orders</h2>

      {/* Main Tabs */}
      <div className="flex gap-2 border-b border-slate-800 pb-0">
        {MAIN_TABS.map((t) => (
          <button key={t} onClick={() => setMainTab(t)}
            className={`px-4 py-2.5 text-sm font-medium transition border-b-2 -mb-px ${mainTab === t ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}>
            {t}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search by customer name or email..."
            className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-lg pl-10 pr-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {filters.map((f) => (
            <button key={f} onClick={() => { setFilter(f); setPage(1); }}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition ${filter === f ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
              {f === 'All' ? 'All' : f.charAt(0) + f.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Customer Orders Table */}
      {mainTab === 'Customer Orders' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-800 border-b border-slate-700">
                <tr>
                  <th className="text-left text-slate-400 font-medium px-4 py-3">Order ID</th>
                  <th className="text-left text-slate-400 font-medium px-4 py-3">Customer</th>
                  <th className="text-center text-slate-400 font-medium px-4 py-3">Items</th>
                  <th className="text-right text-slate-400 font-medium px-4 py-3">Total</th>
                  <th className="text-center text-slate-400 font-medium px-4 py-3">Status</th>
                  <th className="text-left text-slate-400 font-medium px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {loading ? (
                  <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-500">Loading...</td></tr>
                ) : orders.length === 0 ? (
                  <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-500">No orders found</td></tr>
                ) : orders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-800/50 transition">
                    <td className="px-4 py-3 text-indigo-400 font-mono text-xs font-medium">{o.id.slice(0, 8)}...</td>
                    <td className="px-4 py-3">
                      <p className="text-slate-200 font-medium">{o.user.name}</p>
                      <p className="text-slate-500 text-xs">{o.user.email}</p>
                    </td>
                    <td className="px-4 py-3 text-center text-slate-300">{o.items?.length ?? 0}</td>
                    <td className="px-4 py-3 text-right text-emerald-400 font-bold">${parseFloat(o.totalAmount).toFixed(2)}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${ORDER_STATUS_STYLE[o.status] || ORDER_STATUS_STYLE.PENDING}`}>{o.status}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-400 text-xs">{new Date(o.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Publisher Orders Table */}
      {mainTab === 'Publisher Orders' && (
        <div className="flex flex-col gap-4">
          {loading ? (
            <p className="text-slate-500 text-sm">Loading...</p>
          ) : publisherOrders.length === 0 ? (
            <p className="text-slate-500 text-sm">No publisher orders found.</p>
          ) : publisherOrders.map((o) => (
            <div key={o.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <p className="text-indigo-400 font-mono text-xs">{o.id.slice(0, 8)}...</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${PUB_STATUS_STYLE[o.status] || PUB_STATUS_STYLE.PENDING}`}>{o.status}</span>
                  </div>
                  <p className="text-slate-200 font-medium">{o.vendor?.name}</p>
                  <p className="text-slate-500 text-xs">{o.vendor?.email} &bull; {new Date(o.createdAt).toLocaleDateString()}</p>
                  <p className="text-emerald-400 font-bold mt-1">${parseFloat(o.totalAmount).toFixed(2)}</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {o.status === 'PENDING' && (
                    <>
                      <button onClick={() => handlePubAction('accept', o.id, 'accepted')} className="text-xs bg-emerald-950 hover:bg-emerald-900 text-emerald-400 border border-emerald-800 px-3 py-1.5 rounded-lg transition">Accept</button>
                      <button onClick={() => handlePubAction('reject', o.id, 'rejected')} className="text-xs bg-red-950 hover:bg-red-900 text-red-400 border border-red-800 px-3 py-1.5 rounded-lg transition">Reject</button>
                    </>
                  )}
                  {o.status === 'APPROVED' && (
                    <button onClick={() => handlePubAction('print', o.id, 'sent to printing')} className="text-xs bg-violet-950 hover:bg-violet-900 text-violet-400 border border-violet-800 px-3 py-1.5 rounded-lg transition">Start Printing</button>
                  )}
                  {o.status === 'PRINTING' && (
                    <button onClick={() => handlePubAction('dispatch', o.id, 'dispatched')} className="text-xs bg-indigo-950 hover:bg-indigo-900 text-indigo-400 border border-indigo-800 px-3 py-1.5 rounded-lg transition">Dispatch</button>
                  )}
                </div>
              </div>
              {o.items?.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-800 flex flex-wrap gap-2">
                  {o.items.map((item) => (
                    <span key={item.id} className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded-lg">
                      {item.book?.title} × {item.quantity}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-slate-500 text-xs">Page {page} of {totalPages}</p>
          <div className="flex gap-2">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 text-xs rounded-lg transition">Prev</button>
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 text-xs rounded-lg transition">Next</button>
          </div>
        </div>
      )}
    </div>
  );
}
