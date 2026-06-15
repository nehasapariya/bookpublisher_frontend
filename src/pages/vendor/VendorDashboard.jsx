import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import useEChart from '../../hooks/useEChart';

const BG = 'transparent';
const GRID = '#1e293b';
const TEXT = '#94a3b8';

// ── Revenue Trend ─────────────────────────────────────────────────────────────
function RevenueTrendChart() {
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' }, formatter: (p) => `${p[0].name}<br/><b>$${p[0].value.toLocaleString()}</b>` },
    grid: { top: 20, right: 20, bottom: 30, left: 60 },
    xAxis: { type: 'category', data: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], axisLine: { lineStyle: { color: GRID } }, axisTick: { show: false }, axisLabel: { color: TEXT, fontSize: 11 } },
    yAxis: { type: 'value', axisLabel: { color: TEXT, fontSize: 11, formatter: '${value}' }, splitLine: { lineStyle: { color: GRID } } },
    series: [{
      data: [3240, 4820, 3960, 6140, 5380, 7920],
      type: 'line', smooth: true, symbol: 'circle', symbolSize: 8,
      lineStyle: { color: '#f59e0b', width: 3 },
      itemStyle: { color: '#f59e0b', borderColor: '#fff', borderWidth: 2 },
      areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(245,158,11,0.35)' }, { offset: 1, color: 'rgba(245,158,11,0)' }] } },
      label: { show: true, position: 'top', color: '#f59e0b', fontSize: 10, formatter: (p) => `$${(p.value / 1000).toFixed(1)}k` },
    }],
  }, []);
  return <div ref={ref} style={{ height: 210 }} />;
}

// ── Orders Bar ────────────────────────────────────────────────────────────────
function OrdersBarChart() {
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    legend: { top: 0, right: 0, textStyle: { color: TEXT, fontSize: 11 }, itemWidth: 12, itemHeight: 8 },
    grid: { top: 35, right: 20, bottom: 30, left: 45 },
    xAxis: { type: 'category', data: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], axisLine: { lineStyle: { color: GRID } }, axisTick: { show: false }, axisLabel: { color: TEXT, fontSize: 11 } },
    yAxis: { type: 'value', axisLabel: { color: TEXT, fontSize: 11 }, splitLine: { lineStyle: { color: GRID } } },
    series: [
      { name: 'Delivered', data: [42, 68, 55, 82, 70, 98], type: 'bar', stack: 'total', barMaxWidth: 28, itemStyle: { color: '#10b981' } },
      { name: 'Shipped', data: [10, 12, 10, 18, 16, 28], type: 'bar', stack: 'total', barMaxWidth: 28, itemStyle: { color: '#3b82f6' } },
      { name: 'Processing', data: [6, 6, 6, 10, 10, 16], type: 'bar', stack: 'total', barMaxWidth: 28, itemStyle: { color: '#f59e0b', borderRadius: [4, 4, 0, 0] } },
    ],
  }, []);
  return <div ref={ref} style={{ height: 210 }} />;
}

// ── Stock Status Donut ────────────────────────────────────────────────────────
function StockDonut({ inventory }) {
  const inStock = inventory.filter((i) => i.status === 'in_stock').length;
  const lowStock = inventory.filter((i) => i.status === 'low_stock').length;
  const outOfStock = inventory.filter((i) => i.status === 'out_of_stock').length;
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'item', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    legend: { orient: 'vertical', right: 0, top: 'center', textStyle: { color: TEXT, fontSize: 11 }, itemWidth: 10, itemHeight: 10 },
    series: [{
      type: 'pie', radius: ['45%', '70%'], center: ['38%', '50%'],
      label: { show: false },
      emphasis: { label: { show: true, fontSize: 13, fontWeight: 'bold', color: '#fff' } },
      data: [
        { value: inStock, name: 'In Stock', itemStyle: { color: '#10b981' } },
        { value: lowStock, name: 'Low Stock', itemStyle: { color: '#f59e0b' } },
        { value: outOfStock, name: 'Out of Stock', itemStyle: { color: '#ef4444' } },
      ],
    }],
  }, [inStock, lowStock, outOfStock]);
  return <div ref={ref} style={{ height: 210 }} />;
}

// ── Top Selling Books Bar ─────────────────────────────────────────────────────
function TopBooksChart({ inventory }) {
  const top5 = [...inventory].sort((a, b) => b.sold - a.sold).slice(0, 5);
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    grid: { top: 10, right: 20, bottom: 30, left: 130 },
    xAxis: { type: 'value', axisLabel: { color: TEXT, fontSize: 11 }, splitLine: { lineStyle: { color: GRID } } },
    yAxis: { type: 'category', data: top5.map((b) => b.title.length > 18 ? b.title.slice(0, 18) + '...' : b.title), axisLine: { lineStyle: { color: GRID } }, axisTick: { show: false }, axisLabel: { color: TEXT, fontSize: 11 } },
    series: [{
      data: top5.map((b) => b.sold),
      type: 'bar', barMaxWidth: 20,
      itemStyle: { borderRadius: [0, 4, 4, 0], color: { type: 'linear', x: 0, y: 0, x2: 1, y2: 0, colorStops: [{ offset: 0, color: '#f59e0b' }, { offset: 1, color: '#fbbf24' }] } },
      label: { show: true, position: 'right', color: TEXT, fontSize: 11 },
    }],
  }, []);
  return <div ref={ref} style={{ height: 210 }} />;
}

// ── Delivery Status Gauge ─────────────────────────────────────────────────────
function DeliveryGauge() {
  const ref = useEChart({
    backgroundColor: BG,
    series: [{
      type: 'gauge',
      startAngle: 200, endAngle: -20,
      min: 0, max: 100,
      radius: '85%',
      pointer: { show: true, length: '55%', width: 4, itemStyle: { color: '#10b981' } },
      progress: { show: true, width: 10, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 1, y2: 0, colorStops: [{ offset: 0, color: '#10b981' }, { offset: 1, color: '#34d399' }] } } },
      axisLine: { lineStyle: { width: 10, color: [[1, '#1e293b']] } },
      axisTick: { show: false }, splitLine: { show: false }, axisLabel: { show: false },
      anchor: { show: true, size: 10, itemStyle: { color: '#10b981' } },
      detail: { valueAnimation: true, formatter: '{value}%', color: '#fff', fontSize: 22, fontWeight: 'bold', offsetCenter: [0, '30%'] },
      title: { offsetCenter: [0, '55%'], color: TEXT, fontSize: 11 },
      data: [{ value: 94, name: 'On-Time Rate' }],
    }],
  }, []);
  return <div ref={ref} style={{ height: 210 }} />;
}

// ── Stat Card ─────────────────────────────────────────────────────────────────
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

const ORDER_STATUS_STYLE = {
  pending: 'bg-slate-800 text-slate-300 border border-slate-700',
  processing: 'bg-amber-950 text-amber-400 border border-amber-800',
  shipped: 'bg-blue-950 text-blue-400 border border-blue-800',
  delivered: 'bg-emerald-950 text-emerald-400 border border-emerald-800',
};

const STOCK_STYLE = {
  in_stock: 'bg-emerald-950 text-emerald-400 border border-emerald-800',
  low_stock: 'bg-amber-950 text-amber-400 border border-amber-800',
  out_of_stock: 'bg-red-950 text-red-400 border border-red-800',
};

export default function VendorDashboard() {
  const { user } = useSelector((s) => s.auth);
  const { inventory, orders, earnings } = useSelector((s) => s.vendor);

  const totalRevenue = earnings.reduce((a, e) => a + e.revenue, 0);
  const pendingPayout = earnings.filter((e) => e.status === 'pending').reduce((a, e) => a + e.revenue, 0);
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;
  const processingOrders = orders.filter((o) => o.status === 'processing').length;
  const lowStockCount = inventory.filter((i) => i.status === 'low_stock' || i.status === 'out_of_stock').length;
  const recentOrders = orders.slice(0, 4);
  const alertItems = inventory.filter((i) => i.status !== 'in_stock').slice(0, 4);

  return (
    <div className="text-white space-y-6">

      {/* Welcome Banner */}
      <div className="relative bg-gradient-to-r from-amber-950 via-slate-900 to-slate-900 border border-amber-800/40 rounded-2xl p-6 overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <circle cx="160" cy="40" r="80" fill="#f59e0b" />
            <circle cx="40" cy="160" r="60" fill="#d97706" />
          </svg>
        </div>
        <div className="relative flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-amber-300 text-sm font-medium mb-1">Vendor Dashboard</p>
            <h2 className="text-2xl font-bold text-white">{user?.firstName} {user?.lastName}</h2>
            <p className="text-slate-400 text-sm mt-1">
              <span className="text-amber-400 font-semibold">{pendingOrders + processingOrders} orders</span> need attention &bull;{' '}
              <span className="text-red-400 font-semibold">{lowStockCount} items</span> need restocking &bull;{' '}
              <span className="text-emerald-400 font-semibold">${pendingPayout.toLocaleString()}</span> pending payout
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/dashboard/vendor/orders" className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition shadow-lg shadow-amber-500/20">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
              View Orders
            </Link>
            <Link to="/dashboard/vendor/inventory" className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-sm font-semibold px-4 py-2.5 rounded-xl transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
              Inventory
            </Link>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Revenue" value={`$${(totalRevenue / 1000).toFixed(1)}k`} sub="+$7.9k this month" to="/dashboard/vendor/finance"
          gradient="bg-gradient-to-br from-amber-600 to-amber-800"
          icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <StatCard label="Total Orders" value={orders.length} sub={`${pendingOrders} pending`} to="/dashboard/vendor/orders"
          gradient="bg-gradient-to-br from-indigo-600 to-indigo-800"
          icon="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        <StatCard label="Catalog Items" value={inventory.length} sub={`${lowStockCount} need restock`} to="/dashboard/vendor/inventory"
          gradient="bg-gradient-to-br from-violet-600 to-violet-800"
          icon="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        <StatCard label="Pending Payout" value={`$${pendingPayout.toLocaleString()}`} sub="Dec 2024" to="/dashboard/vendor/finance"
          gradient="bg-gradient-to-br from-emerald-600 to-emerald-800"
          icon="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </div>

      {/* Row 1: Revenue + Orders */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-white font-semibold">Revenue Trend</h3>
            <span className="text-xs text-slate-500">Last 6 months</span>
          </div>
          <p className="text-slate-500 text-xs mb-3">Monthly revenue performance</p>
          <RevenueTrendChart />
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-white font-semibold">Orders Summary</h3>
            <span className="text-xs text-slate-500">Last 6 months</span>
          </div>
          <p className="text-slate-500 text-xs mb-3">Orders by fulfillment status</p>
          <OrdersBarChart />
        </div>
      </div>

      {/* Row 2: Stock + Top Books + Delivery */}
      <div className="grid lg:grid-cols-3 gap-5">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-1">Stock Status</h3>
          <p className="text-slate-500 text-xs mb-3">Current inventory health</p>
          <StockDonut inventory={inventory} />
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-1">Top Selling Books</h3>
          <p className="text-slate-500 text-xs mb-3">By total units sold</p>
          <TopBooksChart inventory={inventory} />
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-1">On-Time Delivery</h3>
          <p className="text-slate-500 text-xs mb-3">Delivery success rate</p>
          <DeliveryGauge />
        </div>
      </div>

      {/* Row 3: Recent Orders + Stock Alerts */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Recent Orders */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Recent Orders</h3>
            <Link to="/dashboard/vendor/orders" className="text-amber-400 hover:text-amber-300 text-xs transition">View all</Link>
          </div>
          <div className="flex flex-col gap-2">
            {recentOrders.map((order) => (
              <Link key={order.id} to={`/dashboard/vendor/orders/${order.id}`}
                className="flex items-center justify-between p-3 bg-slate-800/50 rounded-xl hover:bg-slate-800 transition">
                <div>
                  <p className="text-slate-200 text-sm font-medium">{order.id}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{order.customer} &bull; {order.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${ORDER_STATUS_STYLE[order.status]}`}>{order.status}</span>
                  <span className="text-amber-400 font-bold text-sm">${order.total.toFixed(2)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Stock Alerts */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Stock Alerts</h3>
            <Link to="/dashboard/vendor/inventory" className="text-amber-400 hover:text-amber-300 text-xs transition">Manage</Link>
          </div>
          <div className="flex flex-col gap-3">
            {alertItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl">
                <img src={item.cover} alt={item.title} className="w-10 h-14 object-cover rounded-lg flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-slate-200 text-sm font-medium line-clamp-1">{item.title}</p>
                  <p className="text-slate-500 text-xs mt-0.5">SKU: {item.sku}</p>
                  <p className="text-slate-400 text-xs mt-0.5">Stock: <span className={item.stock === 0 ? 'text-red-400' : 'text-amber-400'}>{item.stock} units</span></p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${STOCK_STYLE[item.status]}`}>
                  {item.status.replace('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
