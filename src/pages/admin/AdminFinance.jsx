import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchRevenue, fetchCommissions } from '../../store/slices/adminSlice';
import useEChart from '../../hooks/useEChart';

const BG = 'transparent'; const GRID = '#1e293b'; const TEXT = '#94a3b8';

function MonthlyRevenueChart({ monthlyRevenue = [] }) {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const sorted = [...monthlyRevenue].sort((a, b) => new Date(a.month) - new Date(b.month)).slice(-12);
  const labels = sorted.map((r) => months[new Date(r.month).getMonth()]);
  const gross = sorted.map((r) => parseFloat(r.revenue || 0));
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    legend: { top: 0, right: 0, textStyle: { color: TEXT, fontSize: 11 }, itemWidth: 12, itemHeight: 8 },
    grid: { top: 35, right: 20, bottom: 30, left: 65 },
    xAxis: { type: 'category', data: labels, axisLine: { lineStyle: { color: GRID } }, axisTick: { show: false }, axisLabel: { color: TEXT, fontSize: 10 } },
    yAxis: { type: 'value', axisLabel: { color: TEXT, fontSize: 11, formatter: '${value}' }, splitLine: { lineStyle: { color: GRID } } },
    series: [
      { name: 'Gross Revenue', data: gross, type: 'bar', barMaxWidth: 20, itemStyle: { color: '#6366f1', borderRadius: [4,4,0,0] } },
    ],
  }, [monthlyRevenue]);
  return <div ref={ref} style={{ height: 240 }} />;
}

function RevenueByStatusChart({ revenueByStatus = [] }) {
  const COLORS = { DELIVERED: '#10b981', SHIPPED: '#3b82f6', CONFIRMED: '#f59e0b', PENDING: '#6366f1', CANCELLED: '#ef4444' };
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'item', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    legend: { orient: 'vertical', right: 0, top: 'center', textStyle: { color: TEXT, fontSize: 11 }, itemWidth: 10, itemHeight: 10 },
    series: [{ type: 'pie', radius: ['45%', '70%'], center: ['38%', '50%'], label: { show: false }, emphasis: { label: { show: true, fontSize: 13, fontWeight: 'bold', color: '#fff' } }, data: revenueByStatus.map((r) => ({ value: parseFloat(r.revenue || 0), name: r.status, itemStyle: { color: COLORS[r.status] || '#6366f1' } })) }],
  }, [revenueByStatus]);
  return <div ref={ref} style={{ height: 240 }} />;
}

export default function AdminFinance() {
  const dispatch = useDispatch();
  const { revenue, commissions, totalCommissions, loading } = useSelector((s) => s.admin);

  useEffect(() => {
    dispatch(fetchRevenue());
    dispatch(fetchCommissions());
  }, [dispatch]);

  const totalRevenue = parseFloat(revenue?.totalRevenue ?? 0);
  const totalOrders = revenue?.totalOrders ?? 0;
  const topBooks = revenue?.topBooks ?? [];
  const monthlyRevenue = revenue?.monthlyRevenue ?? [];
  const revenueByStatus = revenue?.revenueByStatus ?? [];

  return (
    <div className="text-white space-y-6">
      <h2 className="text-xl font-bold">Finance</h2>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue (Delivered)', value: `$${(totalRevenue / 1000).toFixed(1)}k`, color: 'text-white' },
          { label: 'Delivered Orders', value: totalOrders, color: 'text-emerald-400' },
          { label: 'Total Commissions', value: `$${parseFloat(totalCommissions || 0).toFixed(2)}`, color: 'text-indigo-400' },
          { label: 'Commission Records', value: commissions.length, color: 'text-violet-400' },
        ].map((s) => (
          <div key={s.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-slate-400 text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-1">Monthly Revenue</h3>
          <p className="text-slate-500 text-xs mb-4">Delivered order revenue per month</p>
          {loading && !revenue ? <p className="text-slate-500 text-sm">Loading...</p> : <MonthlyRevenueChart monthlyRevenue={monthlyRevenue} />}
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-1">Revenue by Order Status</h3>
          <p className="text-slate-500 text-xs mb-4">Distribution across order statuses</p>
          {revenueByStatus.length > 0 ? <RevenueByStatusChart revenueByStatus={revenueByStatus} /> : <p className="text-slate-500 text-sm mt-4">No data yet.</p>}
        </div>
      </div>

      {/* Top Books */}
      {topBooks.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-4">Top Revenue Books</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-slate-800">
                <th className="text-left text-slate-400 font-medium pb-3 pr-4">Book</th>
                <th className="text-left text-slate-400 font-medium pb-3 pr-4">Author</th>
                <th className="text-right text-slate-400 font-medium pb-3 pr-4">Units Sold</th>
                <th className="text-right text-slate-400 font-medium pb-3">Revenue</th>
              </tr></thead>
              <tbody className="divide-y divide-slate-800">
                {topBooks.map((b, i) => (
                  <tr key={i} className="hover:bg-slate-800/50 transition">
                    <td className="py-3 pr-4 text-slate-200 font-medium">{b.title}</td>
                    <td className="py-3 pr-4 text-slate-400">{b.authorName}</td>
                    <td className="py-3 pr-4 text-slate-300 text-right">{b.unitsSold}</td>
                    <td className="py-3 text-emerald-400 font-bold text-right">${parseFloat(b.totalRevenue || 0).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Commissions */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <h3 className="text-white font-semibold mb-4">Commission Records</h3>
        {commissions.length === 0 ? (
          <p className="text-slate-500 text-sm">No commissions yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-slate-800">
                <th className="text-left text-slate-400 font-medium pb-3 pr-4">Vendor</th>
                <th className="text-left text-slate-400 font-medium pb-3 pr-4">Order</th>
                <th className="text-right text-slate-400 font-medium pb-3 pr-4">Rate</th>
                <th className="text-right text-slate-400 font-medium pb-3 pr-4">Amount</th>
                <th className="text-right text-slate-400 font-medium pb-3">Date</th>
              </tr></thead>
              <tbody className="divide-y divide-slate-800">
                {commissions.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-800/50 transition">
                    <td className="py-3 pr-4 text-slate-200 font-medium">{c.vendor?.name}</td>
                    <td className="py-3 pr-4 text-indigo-400 font-mono text-xs">{c.publisherOrderId.slice(0, 8)}...</td>
                    <td className="py-3 pr-4 text-slate-400 text-right">{parseFloat(c.rate).toFixed(0)}%</td>
                    <td className="py-3 pr-4 text-emerald-400 font-bold text-right">${parseFloat(c.amount).toFixed(2)}</td>
                    <td className="py-3 text-slate-500 text-right">{new Date(c.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
