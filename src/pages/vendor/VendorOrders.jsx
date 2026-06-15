import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { updateOrderStatus, setSelectedOrder } from '../../store/slices/vendorSlice';

const STATUS_STYLE = {
  pending: 'bg-slate-800 text-slate-300 border border-slate-700',
  processing: 'bg-amber-950 text-amber-400 border border-amber-800',
  shipped: 'bg-blue-950 text-blue-400 border border-blue-800',
  delivered: 'bg-emerald-950 text-emerald-400 border border-emerald-800',
};

const NEXT_STATUS = { pending: 'processing', processing: 'shipped', shipped: 'delivered' };
const NEXT_LABEL = { pending: 'Start Processing', processing: 'Mark as Shipped', shipped: 'Mark Delivered' };

const FILTERS = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered'];

export default function VendorOrders() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { orders, selectedOrder } = useSelector((s) => s.vendor);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = orders.filter((o) => {
    const matchFilter = filter === 'All' || o.status === filter.toLowerCase();
    const q = search.toLowerCase();
    const matchSearch = !q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  const handleOpen = (order) => {
    dispatch(setSelectedOrder(order.id));
    navigate(`/dashboard/vendor/orders/${order.id}`);
  };

  const handleAdvance = (orderId, currentStatus) => {
    const next = NEXT_STATUS[currentStatus];
    if (!next) return;
    dispatch(updateOrderStatus({ id: orderId, status: next }));
    toast.success(`Order ${orderId} marked as ${next}`);
  };

  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const processingCount = orders.filter((o) => o.status === 'processing').length;

  return (
    <div className="text-white space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Orders</h2>
          {(pendingCount + processingCount) > 0 && (
            <p className="text-amber-400 text-sm mt-0.5">{pendingCount + processingCount} orders need attention</p>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by order ID or customer..."
            className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-lg pl-10 pr-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-amber-500 transition" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition ${filter === f ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
              {f} {f !== 'All' && `(${orders.filter(o => o.status === f.toLowerCase()).length})`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-5">
        {/* Order List */}
        <div className="lg:col-span-2 flex flex-col gap-2">
          {filtered.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
              <p className="text-slate-500">No orders found</p>
            </div>
          ) : filtered.map((order) => (
            <button key={order.id} onClick={() => handleOpen(order)}
              className={`w-full text-left bg-slate-900 border rounded-xl p-4 hover:border-amber-500/40 transition ${selectedOrder?.id === order.id ? 'border-amber-500/60 bg-amber-950/10' : 'border-slate-800'}`}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-white font-semibold text-sm">{order.id}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{order.customer}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${STATUS_STYLE[order.status]}`}>{order.status}</span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-slate-500 text-xs">{order.date} &bull; {order.items.length} item{order.items.length > 1 ? 's' : ''}</p>
                <p className="text-amber-400 font-bold text-sm">${order.total.toFixed(2)}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Order Detail */}
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl">
          {selectedOrder ? (
            <div className="p-5 space-y-5">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-white font-bold text-lg">{selectedOrder.id}</h3>
                  <p className="text-slate-400 text-sm mt-0.5">Placed on {selectedOrder.date}</p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full capitalize ${STATUS_STYLE[selectedOrder.status]}`}>{selectedOrder.status}</span>
              </div>

              {/* Customer */}
              <div className="bg-slate-800/50 rounded-xl p-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-slate-500 text-xs mb-1">Customer</p>
                  <p className="text-slate-200 font-medium">{selectedOrder.customer}</p>
                  <p className="text-slate-400 text-xs">{selectedOrder.email}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-xs mb-1">Shipping Address</p>
                  <p className="text-slate-300 text-xs leading-relaxed">{selectedOrder.address}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-xs mb-1">Shipping Method</p>
                  <p className="text-slate-300">{selectedOrder.shipping}</p>
                </div>
                {selectedOrder.trackingId && (
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Tracking ID</p>
                    <p className="text-blue-400 font-mono text-xs">{selectedOrder.trackingId}</p>
                  </div>
                )}
              </div>

              {/* Items */}
              <div>
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-3">Items</p>
                <div className="flex flex-col gap-2">
                  {selectedOrder.items.map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                      <div>
                        <p className="text-slate-200 text-sm font-medium">{item.title}</p>
                        <p className="text-slate-500 text-xs">Qty: {item.qty}</p>
                      </div>
                      <p className="text-amber-400 font-bold text-sm">${(item.price * item.qty).toFixed(2)}</p>
                    </div>
                  ))}
                  <div className="flex justify-between pt-2">
                    <span className="text-slate-300 font-semibold">Total</span>
                    <span className="text-amber-400 font-bold text-lg">${selectedOrder.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Action */}
              {NEXT_STATUS[selectedOrder.status] && (
                <button onClick={() => handleAdvance(selectedOrder.id, selectedOrder.status)}
                  className="w-full bg-amber-600 hover:bg-amber-500 text-white font-semibold py-3 rounded-xl transition">
                  {NEXT_LABEL[selectedOrder.status]}
                </button>
              )}
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center h-64">
              <div className="text-center">
                <svg className="w-12 h-12 text-slate-700 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <p className="text-slate-500 text-sm">Select an order to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
