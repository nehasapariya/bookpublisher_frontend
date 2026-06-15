import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { selectCartCount } from '../../store/slices/cartSlice';
import useEChart from '../../hooks/useEChart';

// ─── Chart theme base ────────────────────────────────────────────────────────
const BG = 'transparent';
const GRID_COLOR = '#1e293b';
const TEXT_COLOR = '#94a3b8';
const LABEL_COLOR = '#cbd5e1';

// ─── Stat Card ───────────────────────────────────────────────────────────────
const StatCard = ({ label, value, sub, icon, gradient, to }) => (
  <Link to={to}
    className="relative bg-slate-900 border border-slate-800 rounded-2xl p-5 overflow-hidden hover:border-slate-700 transition group">
    <div className={`absolute inset-0 opacity-10 ${gradient}`} />
    <div className="relative flex items-start justify-between mb-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${gradient} bg-opacity-20`}>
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

// ─── Spending Line Chart ──────────────────────────────────────────────────────
function SpendingChart() {
  const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const spending = [18, 34, 22, 48, 29, 62];
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    grid: { top: 20, right: 20, bottom: 30, left: 45 },
    xAxis: {
      type: 'category', data: months,
      axisLine: { lineStyle: { color: GRID_COLOR } },
      axisTick: { show: false },
      axisLabel: { color: TEXT_COLOR, fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: TEXT_COLOR, fontSize: 11, formatter: '${value}' },
      splitLine: { lineStyle: { color: GRID_COLOR } },
    },
    series: [{
      data: spending, type: 'line', smooth: true, symbol: 'circle', symbolSize: 7,
      lineStyle: { color: '#6366f1', width: 3 },
      itemStyle: { color: '#6366f1', borderColor: '#fff', borderWidth: 2 },
      areaStyle: {
        color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [{ offset: 0, color: 'rgba(99,102,241,0.35)' }, { offset: 1, color: 'rgba(99,102,241,0)' }] },
      },
    }],
  }, []);
  return <div ref={ref} style={{ height: 200 }} />;
}

// ─── Genre Donut Chart ────────────────────────────────────────────────────────
function GenreChart() {
  const data = [
    { value: 8, name: 'Fiction' },
    { value: 5, name: 'Technology' },
    { value: 4, name: 'Self-Help' },
    { value: 3, name: 'History' },
    { value: 2, name: 'Business' },
    { value: 2, name: 'Psychology' },
  ];
  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'item', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    legend: { orient: 'vertical', right: 0, top: 'center', textStyle: { color: TEXT_COLOR, fontSize: 11 }, itemWidth: 10, itemHeight: 10 },
    series: [{
      type: 'pie', radius: ['45%', '72%'], center: ['38%', '50%'],
      avoidLabelOverlap: false,
      label: { show: false },
      emphasis: { label: { show: true, fontSize: 13, fontWeight: 'bold', color: '#fff' } },
      data: data.map((d, i) => ({ ...d, itemStyle: { color: COLORS[i] } })),
    }],
  }, []);
  return <div ref={ref} style={{ height: 200 }} />;
}

// ─── Order Status Bar Chart ───────────────────────────────────────────────────
function OrderStatusChart() {
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    grid: { top: 15, right: 15, bottom: 30, left: 50 },
    xAxis: {
      type: 'category', data: ['Oct', 'Nov', 'Dec'],
      axisLine: { lineStyle: { color: GRID_COLOR } },
      axisTick: { show: false },
      axisLabel: { color: TEXT_COLOR, fontSize: 11 },
    },
    yAxis: {
      type: 'value', minInterval: 1,
      axisLabel: { color: TEXT_COLOR, fontSize: 11 },
      splitLine: { lineStyle: { color: GRID_COLOR } },
    },
    series: [
      { name: 'Delivered', type: 'bar', stack: 'total', data: [1, 2, 1], barMaxWidth: 32, itemStyle: { color: '#10b981', borderRadius: [0, 0, 0, 0] } },
      { name: 'Shipped', type: 'bar', stack: 'total', data: [0, 1, 1], barMaxWidth: 32, itemStyle: { color: '#3b82f6' } },
      { name: 'Processing', type: 'bar', stack: 'total', data: [1, 0, 1], barMaxWidth: 32, itemStyle: { color: '#f59e0b', borderRadius: [4, 4, 0, 0] } },
    ],
  }, []);
  return <div ref={ref} style={{ height: 200 }} />;
}

// ─── Reading Activity Heatmap-style Area ─────────────────────────────────────
function ReadingActivityChart() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const pages = [42, 65, 30, 80, 55, 120, 95];
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: {
      trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155',
      textStyle: { color: '#f1f5f9' },
      formatter: (p) => `${p[0].name}<br/><b>${p[0].value} pages</b>`,
    },
    grid: { top: 15, right: 15, bottom: 30, left: 45 },
    xAxis: {
      type: 'category', data: days,
      axisLine: { lineStyle: { color: GRID_COLOR } },
      axisTick: { show: false },
      axisLabel: { color: TEXT_COLOR, fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: TEXT_COLOR, fontSize: 11 },
      splitLine: { lineStyle: { color: GRID_COLOR } },
    },
    series: [{
      data: pages, type: 'bar', barMaxWidth: 28,
      itemStyle: {
        borderRadius: [6, 6, 0, 0],
        color: (p) => {
          const v = p.value;
          if (v >= 100) return '#6366f1';
          if (v >= 70) return '#8b5cf6';
          if (v >= 50) return '#a78bfa';
          return '#c4b5fd';
        },
      },
      emphasis: { itemStyle: { color: '#4f46e5' } },
      label: { show: false },
    }],
  }, []);
  return <div ref={ref} style={{ height: 200 }} />;
}

// ─── Rating Radar Chart ───────────────────────────────────────────────────────
function RatingRadarChart() {
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    radar: {
      indicator: [
        { name: 'Fiction', max: 10 },
        { name: 'Tech', max: 10 },
        { name: 'Self-Help', max: 10 },
        { name: 'History', max: 10 },
        { name: 'Business', max: 10 },
      ],
      splitLine: { lineStyle: { color: GRID_COLOR } },
      splitArea: { areaStyle: { color: ['rgba(99,102,241,0.03)', 'rgba(99,102,241,0.06)'] } },
      axisLine: { lineStyle: { color: '#334155' } },
      axisName: { color: TEXT_COLOR, fontSize: 11 },
    },
    series: [{
      type: 'radar',
      data: [{
        value: [8, 5, 4, 3, 2],
        name: 'Books Read',
        areaStyle: { color: 'rgba(99,102,241,0.25)' },
        lineStyle: { color: '#6366f1', width: 2 },
        itemStyle: { color: '#6366f1' },
      }],
    }],
  }, []);
  return <div ref={ref} style={{ height: 200 }} />;
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
const STATUS_COLOR = {
  Delivered: 'bg-emerald-950 text-emerald-400 border border-emerald-800',
  Shipped: 'bg-blue-950 text-blue-400 border border-blue-800',
  Processing: 'bg-amber-950 text-amber-400 border border-amber-800',
};

export default function UserDashboard() {
  const { user } = useSelector((s) => s.auth);
  const { orders } = useSelector((s) => s.orders);
  const { items: wishlistItems } = useSelector((s) => s.wishlist);
  const { reviews } = useSelector((s) => s.reviews);
  const { items: notifItems } = useSelector((s) => s.notifications);
  const cartCount = useSelector(selectCartCount);
  const { books } = useSelector((s) => s.books);

  const recentOrders = orders.slice(0, 3);
  const unread = notifItems.filter((n) => !n.read).length;
  const totalSpent = orders.reduce((a, o) => a + o.total, 0);

  return (
    <div className="text-white space-y-6">

      {/* ── Welcome Banner ── */}
      <div className="relative bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-900 border border-indigo-800/40 rounded-2xl p-6 overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <circle cx="160" cy="40" r="80" fill="#6366f1" />
            <circle cx="40" cy="160" r="60" fill="#8b5cf6" />
          </svg>
        </div>
        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-indigo-300 text-sm font-medium mb-1">Good day,</p>
            <h2 className="text-2xl font-bold text-white">{user?.firstName} {user?.lastName}</h2>
            <p className="text-slate-400 text-sm mt-1">You have <span className="text-indigo-400 font-semibold">{unread} unread</span> notifications and <span className="text-amber-400 font-semibold">{cartCount} items</span> in your cart.</p>
          </div>
          <Link to="/dashboard/browse"
            className="hidden sm:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition shadow-lg shadow-indigo-500/20">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Browse Books
          </Link>
        </div>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Orders" value={orders.length} sub="+1 this month" to="/dashboard/orders"
          gradient="bg-gradient-to-br from-indigo-600 to-indigo-800"
          icon="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        <StatCard label="Wishlist" value={wishlistItems.length} sub="Save for later" to="/dashboard/wishlist"
          gradient="bg-gradient-to-br from-rose-600 to-rose-800"
          icon="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        <StatCard label="Total Spent" value={`$${totalSpent.toFixed(0)}`} sub="Lifetime" to="/dashboard/orders"
          gradient="bg-gradient-to-br from-emerald-600 to-emerald-800"
          icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <StatCard label="Reviews Given" value={reviews.length} sub="Keep sharing!" to="/dashboard/my-reviews"
          gradient="bg-gradient-to-br from-violet-600 to-violet-800"
          icon="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </div>

      {/* ── Row 1: Spending + Genre ── */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-white font-semibold">Monthly Spending</h3>
            <span className="text-xs text-slate-500">Last 6 months</span>
          </div>
          <p className="text-slate-500 text-xs mb-3">Track how much you spend on books each month</p>
          <SpendingChart />
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-white font-semibold">Books by Genre</h3>
            <span className="text-xs text-slate-500">All time</span>
          </div>
          <p className="text-slate-500 text-xs mb-3">Distribution of books you have purchased</p>
          <GenreChart />
        </div>
      </div>

      {/* ── Row 2: Reading Activity + Order Status ── */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-white font-semibold">Reading Activity</h3>
            <span className="text-xs text-slate-500">This week</span>
          </div>
          <p className="text-slate-500 text-xs mb-3">Pages read per day this week</p>
          <ReadingActivityChart />
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-white font-semibold">Order Status</h3>
            <span className="text-xs text-slate-500">Last 3 months</span>
          </div>
          <p className="text-slate-500 text-xs mb-3">Breakdown of your order statuses</p>
          <OrderStatusChart />
        </div>
      </div>

      {/* ── Row 3: Radar + Recent Orders + Top Books ── */}
      <div className="grid lg:grid-cols-3 gap-5">

        {/* Radar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-1">Genre Interests</h3>
          <p className="text-slate-500 text-xs mb-3">Your reading preference radar</p>
          <RatingRadarChart />
        </div>

        {/* Recent Orders */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Recent Orders</h3>
            <Link to="/dashboard/orders" className="text-indigo-400 hover:text-indigo-300 text-xs transition">View all</Link>
          </div>
          <div className="flex flex-col gap-3">
            {recentOrders.map((order) => (
              <Link key={order.id} to={`/dashboard/orders/${order.id}`}
                className="flex items-center justify-between p-3 bg-slate-800/50 rounded-xl hover:bg-slate-800 transition">
                <div>
                  <p className="text-slate-200 text-sm font-medium">{order.id}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{order.date}</p>
                </div>
                <div className="text-right flex flex-col items-end gap-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_COLOR[order.status]}`}>{order.status}</span>
                  <p className="text-indigo-400 text-xs font-bold">${order.total.toFixed(2)}</p>
                </div>
              </Link>
            ))}
            {recentOrders.length === 0 && (
              <p className="text-slate-500 text-sm text-center py-6">No orders yet</p>
            )}
          </div>
        </div>

        {/* Top Picks */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Top Picks</h3>
            <Link to="/dashboard/browse" className="text-indigo-400 hover:text-indigo-300 text-xs transition">Browse all</Link>
          </div>
          <div className="flex flex-col gap-3">
            {books.slice(0, 4).map((book) => (
              <Link key={book.id} to={`/dashboard/books/${book.id}`}
                className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800 transition group">
                <img src={book.cover} alt={book.title} className="w-10 h-14 object-cover rounded-lg flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-slate-200 text-xs font-medium line-clamp-2 group-hover:text-indigo-300 transition">{book.title}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{book.author}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <svg className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-slate-400 text-xs">{book.rating}</span>
                    <span className="text-indigo-400 text-xs font-bold ml-auto">${book.price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
