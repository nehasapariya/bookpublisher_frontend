import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const STATUS_COLOR = {
  Delivered: 'bg-emerald-950 text-emerald-400 border-emerald-800',
  Shipped: 'bg-blue-950 text-blue-400 border-blue-800',
  Processing: 'bg-amber-950 text-amber-400 border-amber-800',
};

const FILTERS = ['All', 'Processing', 'Shipped', 'Delivered'];

export default function MyOrders() {
  const { orders } = useSelector((s) => s.orders);
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? orders : orders.filter((o) => o.status === filter);

  if (orders.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
      <div className="w-16 h-16 bg-indigo-600/20 rounded-2xl flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold mb-2">No orders yet</h3>
      <Link to="/dashboard/browse" className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-lg text-sm transition mt-4">Browse Books</Link>
    </div>
  );

  return (
    <div className="text-white space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">My Orders</h2>
        <span className="text-slate-400 text-sm">{filtered.length} orders</span>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm transition ${filter === f ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'}`}>
            {f}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {filtered.map((order) => (
          <Link key={order.id} to={`/dashboard/orders/${order.id}`}
            className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition group">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-white font-semibold">{order.id}</p>
                <p className="text-slate-500 text-xs mt-0.5">{order.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2.5 py-1 rounded-full border ${STATUS_COLOR[order.status]}`}>{order.status}</span>
                <span className="text-indigo-400 font-bold">${order.total.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {order.items.slice(0, 4).map((item) => (
                <img key={item.id} src={item.cover} alt={item.title} className="w-10 h-14 object-cover rounded" />
              ))}
              {order.items.length > 4 && (
                <div className="w-10 h-14 bg-slate-800 rounded flex items-center justify-center text-slate-400 text-xs">
                  +{order.items.length - 4}
                </div>
              )}
              <div className="ml-2">
                <p className="text-slate-300 text-sm">{order.items.length} {order.items.length === 1 ? 'item' : 'items'}</p>
                <p className="text-slate-500 text-xs mt-0.5 truncate max-w-xs">{order.items.map((i) => i.title).join(', ')}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
