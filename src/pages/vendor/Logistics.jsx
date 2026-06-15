import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { addShipment } from '../../store/slices/vendorSlice';
import useEChart from '../../hooks/useEChart';

const BG = 'transparent';
const GRID = '#1e293b';
const TEXT = '#94a3b8';

function DeliveryTimelineChart() {
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    legend: { top: 0, right: 0, textStyle: { color: TEXT, fontSize: 11 }, itemWidth: 12, itemHeight: 8 },
    grid: { top: 35, right: 20, bottom: 30, left: 45 },
    xAxis: { type: 'category', data: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], axisLine: { lineStyle: { color: GRID } }, axisTick: { show: false }, axisLabel: { color: TEXT, fontSize: 11 } },
    yAxis: { type: 'value', axisLabel: { color: TEXT, fontSize: 11 }, splitLine: { lineStyle: { color: GRID } } },
    series: [
      { name: 'On Time', data: [40, 62, 52, 78, 68, 92], type: 'bar', stack: 'total', barMaxWidth: 28, itemStyle: { color: '#10b981' } },
      { name: 'Delayed', data: [2, 4, 3, 4, 2, 6], type: 'bar', stack: 'total', barMaxWidth: 28, itemStyle: { color: '#ef4444', borderRadius: [4, 4, 0, 0] } },
    ],
  }, []);
  return <div ref={ref} style={{ height: 220 }} />;
}

function CarrierPieChart() {
  const ref = useEChart({
    backgroundColor: BG,
    tooltip: { trigger: 'item', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    legend: { orient: 'vertical', right: 0, top: 'center', textStyle: { color: TEXT, fontSize: 11 }, itemWidth: 10, itemHeight: 10 },
    series: [{
      type: 'pie', radius: ['45%', '70%'], center: ['38%', '50%'],
      label: { show: false },
      emphasis: { label: { show: true, fontSize: 12, fontWeight: 'bold', color: '#fff' } },
      data: [
        { value: 48, name: 'FedEx', itemStyle: { color: '#6366f1' } },
        { value: 32, name: 'UPS', itemStyle: { color: '#f59e0b' } },
        { value: 20, name: 'USPS', itemStyle: { color: '#10b981' } },
      ],
    }],
  }, []);
  return <div ref={ref} style={{ height: 220 }} />;
}

const SHIPMENT_STATUS = {
  in_transit: 'bg-blue-950 text-blue-400 border border-blue-800',
  delivered: 'bg-emerald-950 text-emerald-400 border border-emerald-800',
  pending: 'bg-slate-800 text-slate-300 border border-slate-700',
};

const TRACKING_STEPS = ['Order Placed', 'Processing', 'Shipped', 'In Transit', 'Delivered'];
const STEP_INDEX = { pending: 1, processing: 2, shipped: 3, in_transit: 4, delivered: 5 };

export default function Logistics() {
  const dispatch = useDispatch();
  const { shipments, orders } = useSelector((s) => s.vendor);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [createForm, setCreateForm] = useState({ orderId: '', carrier: 'FedEx', trackingId: '' });
  const [loading, setLoading] = useState(false);

  const unshippedOrders = orders.filter((o) => o.status === 'processing');

  const handleCreateShipment = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const order = orders.find((o) => o.id === createForm.orderId);
    dispatch(addShipment({
      orderId: createForm.orderId,
      customer: order?.customer || 'Unknown',
      carrier: createForm.carrier,
      trackingId: createForm.trackingId || `TRK-${Date.now().toString().slice(-5)}`,
      status: 'in_transit',
      origin: 'Boston, MA',
      destination: order?.address || 'Unknown',
      estimatedDelivery: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
      lastUpdate: 'Shipment created and picked up',
    }));
    setLoading(false);
    setShowCreate(false);
    toast.success('Shipment created successfully!');
  };

  const currentStep = selectedShipment ? (STEP_INDEX[selectedShipment.status] || 1) : 0;

  return (
    <div className="text-white space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Logistics</h2>
        <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Create Shipment
        </button>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-1">Delivery Performance</h3>
          <p className="text-slate-500 text-xs mb-4">On-time vs delayed deliveries per month</p>
          <DeliveryTimelineChart />
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-1">Carrier Distribution</h3>
          <p className="text-slate-500 text-xs mb-4">Shipments by carrier</p>
          <CarrierPieChart />
        </div>
      </div>

      {/* Shipments */}
      <div className="grid lg:grid-cols-5 gap-5">
        {/* List */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-800">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Shipments ({shipments.length})</p>
          </div>
          <div className="divide-y divide-slate-800">
            {shipments.map((s) => (
              <button key={s.id} onClick={() => setSelectedShipment(s)}
                className={`w-full text-left px-4 py-4 hover:bg-slate-800 transition ${selectedShipment?.id === s.id ? 'bg-slate-800' : ''}`}>
                <div className="flex items-start justify-between mb-1">
                  <p className="text-white text-sm font-semibold">{s.id}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${SHIPMENT_STATUS[s.status]}`}>
                    {s.status.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-slate-400 text-xs">{s.customer} &bull; {s.carrier}</p>
                <p className="text-slate-500 text-xs mt-0.5 font-mono">{s.trackingId}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Detail */}
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl p-5">
          {selectedShipment ? (
            <div className="space-y-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-white font-bold">{selectedShipment.id}</h3>
                  <p className="text-slate-400 text-sm mt-0.5">Order: {selectedShipment.orderId}</p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full capitalize ${SHIPMENT_STATUS[selectedShipment.status]}`}>
                  {selectedShipment.status.replace('_', ' ')}
                </span>
              </div>

              {/* Tracking Steps */}
              <div className="bg-slate-800/50 rounded-xl p-4">
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-4">Tracking Progress</p>
                <div className="flex items-center">
                  {TRACKING_STEPS.map((step, idx) => {
                    const done = idx + 1 <= currentStep;
                    const active = idx + 1 === currentStep;
                    return (
                      <div key={step} className="flex items-center flex-1 last:flex-none">
                        <div className="flex flex-col items-center">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition ${done ? 'bg-amber-600 border-amber-600' : 'bg-slate-800 border-slate-700'}`}>
                            {done ? (
                              <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                            ) : (
                              <div className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                            )}
                          </div>
                          <p className={`text-xs mt-1.5 text-center leading-tight ${active ? 'text-amber-400' : done ? 'text-slate-300' : 'text-slate-600'}`} style={{ fontSize: '10px', maxWidth: '52px' }}>{step}</p>
                        </div>
                        {idx < TRACKING_STEPS.length - 1 && (
                          <div className={`flex-1 h-0.5 mx-1 mb-5 ${idx + 1 < currentStep ? 'bg-amber-600' : 'bg-slate-700'}`} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  ['Carrier', selectedShipment.carrier],
                  ['Tracking ID', selectedShipment.trackingId],
                  ['Origin', selectedShipment.origin],
                  ['Destination', selectedShipment.destination],
                  ['Est. Delivery', selectedShipment.estimatedDelivery],
                  ['Last Update', selectedShipment.lastUpdate],
                ].map(([label, value]) => (
                  <div key={label} className="bg-slate-800/50 rounded-lg p-3">
                    <p className="text-slate-500 text-xs">{label}</p>
                    <p className="text-slate-200 text-xs font-medium mt-0.5">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <svg className="w-12 h-12 text-slate-700 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                <p className="text-slate-500 text-sm">Select a shipment to track</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create Shipment Modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-white font-semibold">Create Shipment</h3>
              <button onClick={() => setShowCreate(false)} className="text-slate-400 hover:text-white transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleCreateShipment} className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm text-slate-400">Order</label>
                <select value={createForm.orderId} onChange={(e) => setCreateForm({ ...createForm, orderId: e.target.value })} required
                  className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 transition">
                  <option value="">Select order...</option>
                  {unshippedOrders.map((o) => (
                    <option key={o.id} value={o.id}>{o.id} — {o.customer}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm text-slate-400">Carrier</label>
                <select value={createForm.carrier} onChange={(e) => setCreateForm({ ...createForm, carrier: e.target.value })}
                  className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 transition">
                  <option>FedEx</option>
                  <option>UPS</option>
                  <option>USPS</option>
                  <option>DHL</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm text-slate-400">Tracking ID (optional)</label>
                <input value={createForm.trackingId} onChange={(e) => setCreateForm({ ...createForm, trackingId: e.target.value })}
                  placeholder="Auto-generated if empty"
                  className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-amber-500 transition" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={loading} className="flex-1 bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white font-semibold py-2.5 rounded-xl transition">
                  {loading ? 'Creating...' : 'Create Shipment'}
                </button>
                <button type="button" onClick={() => setShowCreate(false)} className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-semibold py-2.5 rounded-xl transition">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
