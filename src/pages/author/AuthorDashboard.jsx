import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchDashboard, selectUnreadMessages } from '../../store/slices/authorSlice';
import useEChart from '../../hooks/useEChart';

const BG = 'transparent';
const GRID = '#1e293b';
const TEXT = '#94a3b8';

function SalesTrendChart({ recentOrders }) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const now = new Date();
  const labels = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    return months[d.getMonth()];
  });
  const counts = Array(6).fill(0);
  recentOrders.forEach((o) => {
    const d = new Date(o.order.createdAt);
    const diff = (now.getFullYear() - d.getFullYear()) * 12 + now.getMonth() - d.getMonth();
    if (diff >= 0 && diff < 6) counts[5 - diff] += o.quantity;
  });

  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    grid: { top: 20, right: 20, bottom: 30, left: 45 },
    xAxis: { type: 'category', data: labels, axisLine: { lineStyle: { color: GRID } }, axisTick: { show: false }, axisLabel: { color: TEXT, fontSize: 11 } },
    yAxis: { type: 'value', axisLabel: { color: TEXT, fontSize: 11 }, splitLine: { lineStyle: { color: GRID } } },
    series: [{ name: 'Units Sold', data: counts, type: 'line', smooth: true, symbol: 'circle', symbolSize: 6, lineStyle: { color: '#6366f1', width: 2.5 }, itemStyle: { color: '#6366f1' }, areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(99,102,241,0.3)' }, { offset: 1, color: 'rgba(99,102,241,0)' }] } } }],
  }, [recentOrders]);
  return <div ref={ref} style={{ height: 210 }} />;
}

function EarningsBarChart({ recentOrders }) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const now = new Date();
  const labels = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    return months[d.getMonth()];
  });
  const totals = Array(6).fill(0);
  recentOrders.forEach((o) => {
    const d = new Date(o.order.createdAt);
    const diff = (now.getFullYear() - d.getFullYear()) * 12 + now.getMonth() - d.getMonth();
    if (diff >= 0 && diff < 6) totals[5 - diff] += parseFloat(o.price) * o.quantity;
  });

  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' }, formatter: (p) => `${p[0].name}<br/><b>$${p[0].value.toFixed(2)}</b>` },
    grid: { top: 15, right: 15, bottom: 30, left: 55 },
    xAxis: { type: 'category', data: labels, axisLine: { lineStyle: { color: GRID } }, axisTick: { show: false }, axisLabel: { color: TEXT, fontSize: 11 } },
    yAxis: { type: 'value', axisLabel: { color: TEXT, fontSize: 11, formatter: '${value}' }, splitLine: { lineStyle: { color: GRID } } },
    series: [{ data: totals, type: 'bar', barMaxWidth: 32, itemStyle: { borderRadius: [6, 6, 0, 0], color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#6366f1' }, { offset: 1, color: '#4338ca' }] } }, emphasis: { itemStyle: { color: '#818cf8' } } }],
  }, [recentOrders]);
  return <div ref={ref} style={{ height: 210 }} />;
}

const StatCard = ({ label, value, sub, icon, gradient, to }) => (
  <Link to={to} className="relative bg-slate-900 border border-slate-800 rounded-2xl p-5 overflow-hidden hover:border-slate-700 transition group">
    <div className={`absolute inset-0 opacity-10 ${gradient}`} />
    <div className="relative flex items-start justify-between mb-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${gradient}`}>
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={icon} />
        </svg>
      </div>
      <svg className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </div>
    <p className="relative text-3xl font-bold text-white">{value}</p>
    <p className="relative text-slate-400 text-sm mt-1">{label}</p>
    {sub && <p className="relative text-xs mt-1 text-emerald-400">{sub}</p>}
  </Link>
);

const BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace('/api', '') || 'http://localhost:5000';

export default function AuthorDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const { dashboard, loading } = useSelector((s) => s.author);
  const unreadMsgs = useSelector(selectUnreadMessages);

  useEffect(() => { dispatch(fetchDashboard()); }, [dispatch]);

  const totalBooks = dashboard?.totalBooks ?? 0;
  const totalEarnings = parseFloat(dashboard?.totalEarnings ?? 0);
  const recentBooks = dashboard?.recentBooks ?? [];
  const recentOrders = dashboard?.recentOrders ?? [];

  return (
    <div className="text-white space-y-6">
      {/* Welcome Banner */}
      <div className="relative bg-gradient-to-r from-violet-950 via-slate-900 to-slate-900 border border-violet-800/40 rounded-2xl p-6 overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <circle cx="160" cy="40" r="80" fill="#8b5cf6" />
            <circle cx="40" cy="160" r="60" fill="#6366f1" />
          </svg>
        </div>
        <div className="relative flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-violet-300 text-sm font-medium mb-1">Author Dashboard</p>
            <h2 className="text-2xl font-bold text-white">{user?.firstName} {user?.lastName}</h2>
            <p className="text-slate-400 text-sm mt-1">
              <span className="text-violet-400 font-semibold">{totalBooks} books</span> &bull;{' '}
              <span className="text-emerald-400 font-semibold">${totalEarnings.toFixed(0)} total earnings</span>
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/dashboard/author/books/create" className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition shadow-lg shadow-violet-500/20">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              New Book
            </Link>
            <Link to="/dashboard/author/messages" className="relative flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-sm font-semibold px-4 py-2.5 rounded-xl transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
              Messages
              {unreadMsgs > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-bold">{unreadMsgs}</span>}
            </Link>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Total Books" value={totalBooks} to="/dashboard/author/books"
          gradient="bg-gradient-to-br from-violet-600 to-violet-800"
          icon="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        <StatCard label="Total Sales" value={recentOrders.reduce((a, o) => a + o.quantity, 0)} to="/dashboard/author/analytics"
          gradient="bg-gradient-to-br from-indigo-600 to-indigo-800"
          icon="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        <StatCard label="Total Earnings" value={`$${totalEarnings.toFixed(0)}`} to="/dashboard/author/earnings"
          gradient="bg-gradient-to-br from-emerald-600 to-emerald-800"
          icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-white font-semibold">Sales Trend</h3>
            <span className="text-xs text-slate-500">Last 6 months</span>
          </div>
          <p className="text-slate-500 text-xs mb-3">Monthly units sold</p>
          <SalesTrendChart recentOrders={recentOrders} />
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-white font-semibold">Monthly Earnings</h3>
            <span className="text-xs text-slate-500">Last 6 months</span>
          </div>
          <p className="text-slate-500 text-xs mb-3">Total royalties earned per month</p>
          <EarningsBarChart recentOrders={recentOrders} />
        </div>
      </div>

      {/* Recent Books + Recent Orders */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Recent Books</h3>
            <Link to="/dashboard/author/books" className="text-violet-400 hover:text-violet-300 text-xs transition">View all</Link>
          </div>
          {loading && !dashboard ? (
            <p className="text-slate-500 text-sm">Loading...</p>
          ) : recentBooks.length === 0 ? (
            <p className="text-slate-500 text-sm">No books yet. <Link to="/dashboard/author/books/create" className="text-violet-400 hover:text-violet-300">Create one</Link></p>
          ) : (
            <div className="flex flex-col gap-3">
              {recentBooks.map((book) => (
                <Link key={book.id} to={`/dashboard/author/books/${book.id}/edit`} className="flex gap-3 p-2 rounded-xl hover:bg-slate-800 transition group">
                  {book.coverImage ? (
                    <img src={`${BASE_URL}${book.coverImage}`} alt={book.title} className="w-10 h-14 object-cover rounded-lg flex-shrink-0" />
                  ) : (
                    <div className="w-10 h-14 bg-slate-700 rounded-lg flex-shrink-0 flex items-center justify-center">
                      <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13" /></svg>
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-slate-200 text-xs font-medium line-clamp-2 group-hover:text-violet-300 transition">{book.title}</p>
                    <p className="text-slate-500 text-xs mt-0.5">${parseFloat(book.price).toFixed(2)}</p>
                    <p className="text-slate-600 text-xs mt-0.5">{new Date(book.createdAt).toLocaleDateString()}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Recent Orders</h3>
            <Link to="/dashboard/author/analytics" className="text-violet-400 hover:text-violet-300 text-xs transition">View analytics</Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="text-slate-500 text-sm">No orders yet.</p>
          ) : (
            <div className="flex flex-col divide-y divide-slate-800">
              {recentOrders.map((o, i) => (
                <div key={i} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-slate-200 text-xs font-medium truncate">{o.book.title}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{new Date(o.order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-emerald-400 text-xs font-bold">${(parseFloat(o.price) * o.quantity).toFixed(2)}</p>
                    <p className="text-slate-500 text-xs">{o.quantity} unit{o.quantity > 1 ? 's' : ''}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
