import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchDashboard } from '../../store/slices/adminSlice';
import useEChart from '../../hooks/useEChart';

const BG = 'transparent'; const GRID = '#1e293b'; const TEXT = '#94a3b8';

function RevenueChart({ monthlyRevenue = [] }) {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const sorted = [...monthlyRevenue].sort((a, b) => new Date(a.month) - new Date(b.month));
  const labels = sorted.map((r) => months[new Date(r.month).getMonth()]);
  const values = sorted.map((r) => parseFloat(r.revenue || 0));
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' }, formatter: (p) => `${p[0].name}<br/><b>$${p[0].value.toLocaleString()}</b>` },
    grid: { top: 20, right: 20, bottom: 30, left: 65 },
    xAxis: { type: 'category', data: labels, axisLine: { lineStyle: { color: GRID } }, axisTick: { show: false }, axisLabel: { color: TEXT, fontSize: 10 } },
    yAxis: { type: 'value', axisLabel: { color: TEXT, fontSize: 11, formatter: '${value}' }, splitLine: { lineStyle: { color: GRID } } },
    series: [{ data: values, type: 'line', smooth: true, symbol: 'circle', symbolSize: 7, lineStyle: { color: '#6366f1', width: 3 }, itemStyle: { color: '#6366f1', borderColor: '#fff', borderWidth: 2 }, areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(99,102,241,0.35)' }, { offset: 1, color: 'rgba(99,102,241,0)' }] } } }],
  }, [monthlyRevenue]);
  return <div ref={ref} style={{ height: 220 }} />;
}

function UsersByRoleChart({ usersByRole = [] }) {
  const COLORS = { USER: '#6366f1', AUTHOR: '#8b5cf6', VENDOR: '#f59e0b', ADMIN: '#ef4444' };
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'item', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    legend: { orient: 'vertical', right: 0, top: 'center', textStyle: { color: TEXT, fontSize: 11 }, itemWidth: 10, itemHeight: 10 },
    series: [{ type: 'pie', radius: ['45%', '70%'], center: ['38%', '50%'], label: { show: false }, emphasis: { label: { show: true, fontSize: 13, fontWeight: 'bold', color: '#fff' } }, data: usersByRole.map((r) => ({ value: r.count, name: r.role, itemStyle: { color: COLORS[r.role] || '#6366f1' } })) }],
  }, [usersByRole]);
  return <div ref={ref} style={{ height: 220 }} />;
}

const StatCard = ({ label, value, sub, icon, gradient, to }) => (
  <Link to={to} className="relative bg-slate-900 border border-slate-800 rounded-2xl p-5 overflow-hidden hover:border-slate-700 transition group">
    <div className={`absolute inset-0 opacity-10 ${gradient}`} />
    <div className="relative flex items-start justify-between mb-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${gradient}`}>
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={icon} /></svg>
      </div>
      <svg className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
    </div>
    <p className="relative text-3xl font-bold text-white">{value}</p>
    <p className="relative text-slate-400 text-sm mt-1">{label}</p>
    {sub && <p className="relative text-xs mt-1 text-emerald-400">{sub}</p>}
  </Link>
);

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const { dashboard, loading } = useSelector((s) => s.admin);

  useEffect(() => { dispatch(fetchDashboard()); }, [dispatch]);

  const totalUsers = dashboard?.totalUsers ?? 0;
  const totalBooks = dashboard?.totalBooks ?? 0;
  const pendingBooks = dashboard?.pendingBooks ?? 0;
  const totalOrders = dashboard?.totalOrders ?? 0;
  const totalRevenue = parseFloat(dashboard?.totalRevenue ?? 0);
  const pendingPublisherOrders = dashboard?.pendingPublisherOrders ?? 0;
  const recentOrders = dashboard?.recentOrders ?? [];
  const usersByRole = dashboard?.usersByRole ?? [];

  return (
    <div className="text-white space-y-6">
      {/* Welcome Banner */}
      <div className="relative bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-900 border border-indigo-800/40 rounded-2xl p-6 overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none"><circle cx="160" cy="40" r="80" fill="#6366f1" /><circle cx="40" cy="160" r="60" fill="#8b5cf6" /></svg>
        </div>
        <div className="relative flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-indigo-300 text-sm font-medium mb-1">Super Admin</p>
            <h2 className="text-2xl font-bold text-white">{user?.firstName} {user?.lastName}</h2>
            <p className="text-slate-400 text-sm mt-1">
              <span className="text-amber-400 font-semibold">{pendingBooks} books</span> awaiting approval &bull;{' '}
              <span className="text-blue-400 font-semibold">{pendingPublisherOrders} publisher orders</span> pending
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/dashboard/admin/books" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition shadow-lg shadow-indigo-500/20">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Review Books
            </Link>
            <Link to="/dashboard/admin/users" className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-sm font-semibold px-4 py-2.5 rounded-xl transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              Manage Users
            </Link>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Users" value={totalUsers} to="/dashboard/admin/users" gradient="bg-gradient-to-br from-indigo-600 to-indigo-800" icon="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        <StatCard label="Approved Books" value={totalBooks} sub={`${pendingBooks} pending`} to="/dashboard/admin/books" gradient="bg-gradient-to-br from-violet-600 to-violet-800" icon="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        <StatCard label="Total Revenue" value={`$${(totalRevenue / 1000).toFixed(1)}k`} to="/dashboard/admin/finance" gradient="bg-gradient-to-br from-emerald-600 to-emerald-800" icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <StatCard label="Total Orders" value={totalOrders} to="/dashboard/admin/orders" gradient="bg-gradient-to-br from-amber-600 to-amber-800" icon="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-1">Platform Revenue</h3>
          <p className="text-slate-500 text-xs mb-3">Monthly delivered order revenue</p>
          {loading && !dashboard ? <p className="text-slate-500 text-sm">Loading...</p> : <RevenueChart monthlyRevenue={[]} />}
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-1">Users by Role</h3>
          <p className="text-slate-500 text-xs mb-3">Distribution of registered users</p>
          {usersByRole.length > 0 ? <UsersByRoleChart usersByRole={usersByRole} /> : <p className="text-slate-500 text-sm mt-4">No data yet.</p>}
        </div>
      </div>

      {/* Recent Orders + Pending Books */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Recent Orders</h3>
            <Link to="/dashboard/admin/orders" className="text-indigo-400 hover:text-indigo-300 text-xs transition">View all</Link>
          </div>
          {recentOrders.length === 0 ? <p className="text-slate-500 text-sm">No orders yet.</p> : (
            <div className="flex flex-col divide-y divide-slate-800">
              {recentOrders.map((o) => (
                <div key={o.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-slate-200 text-xs font-medium truncate">{o.user.name}</p>
                    <p className="text-slate-500 text-xs">{o.user.email}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-emerald-400 text-xs font-bold">${parseFloat(o.totalAmount).toFixed(2)}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${o.status === 'DELIVERED' ? 'bg-emerald-950 text-emerald-400' : o.status === 'PENDING' ? 'bg-amber-950 text-amber-400' : 'bg-blue-950 text-blue-400'}`}>{o.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h3 className="text-white font-semibold">Pending Books</h3>
              {pendingBooks > 0 && <span className="bg-amber-600 text-white text-xs px-1.5 py-0.5 rounded-full">{pendingBooks}</span>}
            </div>
            <Link to="/dashboard/admin/books" className="text-indigo-400 hover:text-indigo-300 text-xs transition">Review all</Link>
          </div>
          {pendingBooks === 0 ? <p className="text-slate-500 text-sm">No pending books.</p> : (
            <p className="text-slate-400 text-sm">
              <span className="text-amber-400 font-semibold">{pendingBooks}</span> book{pendingBooks > 1 ? 's' : ''} waiting for your review.{' '}
              <Link to="/dashboard/admin/books?status=PENDING" className="text-indigo-400 hover:text-indigo-300 transition">Review now →</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
