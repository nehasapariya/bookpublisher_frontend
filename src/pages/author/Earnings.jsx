import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchEarnings, fetchPayouts } from '../../store/slices/authorSlice';
import useEChart from '../../hooks/useEChart';

const BG = 'transparent';
const GRID = '#1e293b';
const TEXT = '#94a3b8';

function EarningsByBookChart({ breakdown }) {
  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'item', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    legend: { orient: 'vertical', right: 0, top: 'center', textStyle: { color: TEXT, fontSize: 11 }, itemWidth: 10, itemHeight: 10 },
    series: [{
      type: 'pie', radius: ['45%', '70%'], center: ['38%', '50%'],
      label: { show: false },
      emphasis: { label: { show: true, fontSize: 13, fontWeight: 'bold', color: '#fff' } },
      data: breakdown.map((b, i) => ({ value: parseFloat(b.totalRevenue || 0), name: b.title?.slice(0, 20) || 'Unknown', itemStyle: { color: COLORS[i % COLORS.length] } })),
    }],
  }, [breakdown]);
  return <div ref={ref} style={{ height: 240 }} />;
}

const STATUS_STYLE = {
  PAID:    'bg-emerald-950 text-emerald-400 border border-emerald-800',
  PENDING: 'bg-amber-950 text-amber-400 border border-amber-800',
};

export default function Earnings() {
  const dispatch = useDispatch();
  const { earnings, payouts, loading } = useSelector((s) => s.author);

  useEffect(() => {
    dispatch(fetchEarnings());
    dispatch(fetchPayouts());
  }, [dispatch]);

  const totalEarnings = parseFloat(earnings?.totalEarnings ?? 0);
  const pendingPayout = parseFloat(earnings?.pendingPayout ?? 0);
  const paidOut = parseFloat(earnings?.paidOut ?? 0);
  const breakdown = earnings?.earningsBreakdown ?? [];

  return (
    <div className="text-white space-y-6">
      <h2 className="text-xl font-bold">Earnings</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Earned', value: `$${totalEarnings.toFixed(2)}`, color: 'text-white', bg: 'bg-gradient-to-br from-emerald-600 to-emerald-800' },
          { label: 'Total Paid Out', value: `$${paidOut.toFixed(2)}`, color: 'text-emerald-400', bg: 'bg-slate-900' },
          { label: 'Pending Payout', value: `$${pendingPayout.toFixed(2)}`, color: 'text-amber-400', bg: 'bg-slate-900' },
        ].map((c) => (
          <div key={c.label} className={`${c.bg} border border-slate-800 rounded-2xl p-5`}>
            <p className={`text-3xl font-bold ${c.color}`}>{c.value}</p>
            <p className="text-slate-400 text-sm mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      {breakdown.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-1">Earnings by Book</h3>
          <p className="text-slate-500 text-xs mb-4">Revenue contribution per title</p>
          <EarningsByBookChart breakdown={breakdown} />
        </div>
      )}

      {breakdown.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-4">Earnings Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="text-left text-slate-400 font-medium pb-3 pr-4">Book</th>
                  <th className="text-right text-slate-400 font-medium pb-3 pr-4">Units Sold</th>
                  <th className="text-right text-slate-400 font-medium pb-3">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {breakdown.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-800/50 transition">
                    <td className="py-3.5 pr-4 text-slate-200 font-medium">{b.title}</td>
                    <td className="py-3.5 pr-4 text-slate-400 text-right">{b.unitsSold}</td>
                    <td className="py-3.5 text-emerald-400 font-bold text-right">${parseFloat(b.totalRevenue || 0).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <h3 className="text-white font-semibold mb-4">Payout History</h3>
        {loading ? (
          <p className="text-slate-500 text-sm">Loading...</p>
        ) : payouts.length === 0 ? (
          <p className="text-slate-500 text-sm">No payouts yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="text-left text-slate-400 font-medium pb-3 pr-4">Date</th>
                  <th className="text-right text-slate-400 font-medium pb-3 pr-4">Amount</th>
                  <th className="text-right text-slate-400 font-medium pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {payouts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-800/50 transition">
                    <td className="py-3.5 pr-4 text-slate-200">{new Date(p.createdAt).toLocaleDateString()}</td>
                    <td className="py-3.5 pr-4 text-emerald-400 font-bold text-right">${parseFloat(p.amount).toFixed(2)}</td>
                    <td className="py-3.5 text-right">
                      <span className={`text-xs px-2.5 py-1 rounded-full ${STATUS_STYLE[p.status] || STATUS_STYLE.PENDING}`}>{p.status}</span>
                    </td>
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
