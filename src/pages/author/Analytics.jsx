import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAnalytics, fetchSales } from '../../store/slices/authorSlice';
import useEChart from '../../hooks/useEChart';

const BG = 'transparent';
const GRID = '#1e293b';
const TEXT = '#94a3b8';
const BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace('/api', '') || 'http://localhost:5000';

function TopBooksChart({ topBooks }) {
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    grid: { top: 15, right: 20, bottom: 30, left: 120 },
    xAxis: { type: 'value', axisLabel: { color: TEXT, fontSize: 11 }, splitLine: { lineStyle: { color: GRID } } },
    yAxis: { type: 'category', data: topBooks.map((b) => b.title?.slice(0, 18) || ''), axisLine: { lineStyle: { color: GRID } }, axisTick: { show: false }, axisLabel: { color: TEXT, fontSize: 11 } },
    series: [{ data: topBooks.map((b) => b.unitsSold || 0), type: 'bar', barMaxWidth: 20, itemStyle: { borderRadius: [0, 4, 4, 0], color: '#6366f1' }, label: { show: true, position: 'right', color: TEXT, fontSize: 11 } }],
  }, [topBooks]);
  return <div ref={ref} style={{ height: Math.max(180, topBooks.length * 44) }} />;
}

function SalesTrendChart({ sales }) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const now = new Date();
  const labels = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    return months[d.getMonth()];
  });
  const counts = Array(6).fill(0);
  sales.forEach((s) => {
    const d = new Date(s.order.createdAt);
    const diff = (now.getFullYear() - d.getFullYear()) * 12 + now.getMonth() - d.getMonth();
    if (diff >= 0 && diff < 6) counts[5 - diff] += s.quantity;
  });

  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    grid: { top: 20, right: 20, bottom: 30, left: 45 },
    xAxis: { type: 'category', data: labels, axisLine: { lineStyle: { color: GRID } }, axisTick: { show: false }, axisLabel: { color: TEXT, fontSize: 11 } },
    yAxis: { type: 'value', axisLabel: { color: TEXT, fontSize: 11 }, splitLine: { lineStyle: { color: GRID } } },
    series: [{ name: 'Units Sold', data: counts, type: 'bar', barMaxWidth: 32, itemStyle: { borderRadius: [6, 6, 0, 0], color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#6366f1' }, { offset: 1, color: '#4338ca' }] } } }],
  }, [sales]);
  return <div ref={ref} style={{ height: 240 }} />;
}

export default function Analytics() {
  const dispatch = useDispatch();
  const { analytics, sales, totalRevenue, loading } = useSelector((s) => s.author);

  useEffect(() => {
    dispatch(fetchAnalytics());
    dispatch(fetchSales());
  }, [dispatch]);

  const topBooks = analytics?.topBooks ?? [];
  const totalBooks = analytics?.totalBooks ?? 0;
  const totalSoldUnits = analytics?.totalSoldUnits ?? 0;
  const avgRating = analytics?.ratingStats?.length
    ? (analytics.ratingStats.reduce((a, r) => a + (r._avg?.rating ?? 0), 0) / analytics.ratingStats.length).toFixed(1)
    : '—';

  return (
    <div className="text-white space-y-6">
      <h2 className="text-xl font-bold">Analytics</h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Books', value: totalBooks, color: 'text-violet-400' },
          { label: 'Units Sold', value: totalSoldUnits.toLocaleString(), color: 'text-indigo-400' },
          { label: 'Total Revenue', value: `$${parseFloat(totalRevenue || 0).toFixed(2)}`, color: 'text-emerald-400' },
          { label: 'Avg Rating', value: avgRating, color: 'text-amber-400' },
        ].map((c) => (
          <div key={c.label} className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <p className={`text-2xl font-bold ${c.color}`}>{c.value}</p>
            <p className="text-slate-400 text-sm mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-white font-semibold">Sales Report</h3>
          <span className="text-xs text-slate-500">Last 6 months</span>
        </div>
        <p className="text-slate-500 text-xs mb-4">Monthly units sold</p>
        {loading ? <p className="text-slate-500 text-sm">Loading...</p> : <SalesTrendChart sales={sales} />}
      </div>

      {topBooks.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-1">Top Books by Sales</h3>
          <p className="text-slate-500 text-xs mb-4">Units sold per title</p>
          <TopBooksChart topBooks={topBooks} />
        </div>
      )}

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <h3 className="text-white font-semibold mb-4">Sales History</h3>
        {sales.length === 0 ? (
          <p className="text-slate-500 text-sm">No sales yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="text-left text-slate-400 font-medium pb-3 pr-4">Book</th>
                  <th className="text-right text-slate-400 font-medium pb-3 pr-4">Qty</th>
                  <th className="text-right text-slate-400 font-medium pb-3 pr-4">Revenue</th>
                  <th className="text-right text-slate-400 font-medium pb-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {sales.map((s, i) => (
                  <tr key={i} className="hover:bg-slate-800/50 transition">
                    <td className="py-3 pr-4 text-slate-200 font-medium">{s.book.title}</td>
                    <td className="py-3 pr-4 text-slate-400 text-right">{s.quantity}</td>
                    <td className="py-3 pr-4 text-emerald-400 font-bold text-right">${(parseFloat(s.price) * s.quantity).toFixed(2)}</td>
                    <td className="py-3 text-slate-500 text-right">{new Date(s.order.createdAt).toLocaleDateString()}</td>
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
