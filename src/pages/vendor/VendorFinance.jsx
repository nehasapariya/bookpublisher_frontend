import { useState } from 'react';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import useEChart from '../../hooks/useEChart';

const BG = 'transparent';
const GRID = '#1e293b';
const TEXT = '#94a3b8';

function RevenueSplitChart() {
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    legend: { top: 0, right: 0, textStyle: { color: TEXT, fontSize: 11 }, itemWidth: 12, itemHeight: 8 },
    grid: { top: 35, right: 20, bottom: 30, left: 60 },
    xAxis: { type: 'category', data: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], axisLine: { lineStyle: { color: GRID } }, axisTick: { show: false }, axisLabel: { color: TEXT, fontSize: 11 } },
    yAxis: { type: 'value', axisLabel: { color: TEXT, fontSize: 11, formatter: '${value}' }, splitLine: { lineStyle: { color: GRID } } },
    series: [
      { name: 'Gross Revenue', data: [3240, 4820, 3960, 6140, 5380, 7920], type: 'bar', barMaxWidth: 28, itemStyle: { color: '#f59e0b', borderRadius: [0, 0, 0, 0] } },
      { name: 'Net Payout', data: [2592, 3856, 3168, 4912, 4304, 6336], type: 'bar', barMaxWidth: 28, itemStyle: { color: '#10b981', borderRadius: [4, 4, 0, 0] } },
    ],
  }, []);
  return <div ref={ref} style={{ height: 240 }} />;
}

function MonthlyOrdersChart() {
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    grid: { top: 20, right: 20, bottom: 30, left: 45 },
    xAxis: { type: 'category', data: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], axisLine: { lineStyle: { color: GRID } }, axisTick: { show: false }, axisLabel: { color: TEXT, fontSize: 11 } },
    yAxis: { type: 'value', axisLabel: { color: TEXT, fontSize: 11 }, splitLine: { lineStyle: { color: GRID } } },
    series: [{
      data: [58, 86, 71, 110, 96, 142],
      type: 'line', smooth: true, symbol: 'circle', symbolSize: 7,
      lineStyle: { color: '#6366f1', width: 2.5 },
      itemStyle: { color: '#6366f1', borderColor: '#fff', borderWidth: 2 },
      areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(99,102,241,0.3)' }, { offset: 1, color: 'rgba(99,102,241,0)' }] } },
    }],
  }, []);
  return <div ref={ref} style={{ height: 240 }} />;
}

const STATUS_STYLE = {
  paid: 'bg-emerald-950 text-emerald-400 border border-emerald-800',
  pending: 'bg-amber-950 text-amber-400 border border-amber-800',
};

export default function VendorFinance() {
  const { earnings } = useSelector((s) => s.vendor);
  const [requesting, setRequesting] = useState(false);
  const [loading, setLoading] = useState(false);

  const totalRevenue = earnings.reduce((a, e) => a + e.revenue, 0);
  const totalPaid = earnings.filter((e) => e.status === 'paid').reduce((a, e) => a + e.revenue, 0);
  const pending = earnings.filter((e) => e.status === 'pending').reduce((a, e) => a + e.revenue, 0);
  const netPayout = totalPaid * 0.8;

  const handlePayoutRequest = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setRequesting(false);
    toast.success('Payout request submitted! Processing within 3-5 business days.');
  };

  return (
    <div className="text-white space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Finance</h2>
        <button onClick={() => setRequesting(true)} className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          Request Payout
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Gross Revenue', value: `$${totalRevenue.toLocaleString()}`, color: 'text-amber-400', sub: 'All time' },
          { label: 'Net Payout (80%)', value: `$${netPayout.toLocaleString()}`, color: 'text-emerald-400', sub: 'After platform fee' },
          { label: 'Total Paid', value: `$${totalPaid.toLocaleString()}`, color: 'text-indigo-400', sub: 'Settled' },
          { label: 'Pending', value: `$${pending.toLocaleString()}`, color: 'text-amber-400', sub: 'Awaiting payout' },
        ].map((c) => (
          <div key={c.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <p className={`text-2xl font-bold ${c.color}`}>{c.value}</p>
            <p className="text-slate-400 text-sm mt-1">{c.label}</p>
            <p className="text-slate-600 text-xs mt-0.5">{c.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-1">Revenue vs Payout</h3>
          <p className="text-slate-500 text-xs mb-4">Gross revenue vs net payout (80%) per month</p>
          <RevenueSplitChart />
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-1">Monthly Orders</h3>
          <p className="text-slate-500 text-xs mb-4">Total orders fulfilled per month</p>
          <MonthlyOrdersChart />
        </div>
      </div>

      {/* Payout History */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <h3 className="text-white font-semibold mb-4">Payout History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-800">
              <tr>
                <th className="text-left text-slate-400 font-medium pb-3 pr-4">Month</th>
                <th className="text-right text-slate-400 font-medium pb-3 pr-4">Orders</th>
                <th className="text-right text-slate-400 font-medium pb-3 pr-4">Gross Revenue</th>
                <th className="text-right text-slate-400 font-medium pb-3 pr-4">Net Payout</th>
                <th className="text-right text-slate-400 font-medium pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {earnings.map((e) => (
                <tr key={e.id} className="hover:bg-slate-800/50 transition">
                  <td className="py-3.5 pr-4 text-slate-200 font-medium">{e.month}</td>
                  <td className="py-3.5 pr-4 text-slate-400 text-right">{e.orders}</td>
                  <td className="py-3.5 pr-4 text-amber-400 font-bold text-right">${e.revenue.toLocaleString()}</td>
                  <td className="py-3.5 pr-4 text-emerald-400 font-bold text-right">${(e.revenue * 0.8).toLocaleString()}</td>
                  <td className="py-3.5 text-right">
                    <span className={`text-xs px-2.5 py-1 rounded-full ${STATUS_STYLE[e.status]}`}>{e.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payout Request Modal */}
      {requesting && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-white font-semibold">Request Payout</h3>
              <button onClick={() => setRequesting(false)} className="text-slate-400 hover:text-white transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="bg-amber-950/30 border border-amber-800 rounded-xl p-4 mb-5">
              <p className="text-amber-300 text-sm font-medium">Available for payout</p>
              <p className="text-amber-400 text-3xl font-bold mt-1">${(pending * 0.8).toLocaleString()}</p>
              <p className="text-slate-500 text-xs mt-1">After 20% platform fee</p>
            </div>
            <form onSubmit={handlePayoutRequest} className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm text-slate-400">Bank Account</label>
                <input defaultValue="**** **** **** 4242" readOnly
                  className="bg-slate-800 border border-slate-700 text-slate-300 rounded-lg px-4 py-2.5 text-sm" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm text-slate-400">Payment Method</label>
                <select className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 transition">
                  <option>Bank Transfer</option>
                  <option>PayPal</option>
                  <option>Stripe</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={loading} className="flex-1 bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white font-semibold py-2.5 rounded-xl transition">
                  {loading ? 'Submitting...' : 'Submit Request'}
                </button>
                <button type="button" onClick={() => setRequesting(false)} className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-semibold py-2.5 rounded-xl transition">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
