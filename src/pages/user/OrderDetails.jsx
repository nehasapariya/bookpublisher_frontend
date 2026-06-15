import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedOrder, STATUS_STEPS } from '../../store/slices/orderSlice';

const STATUS_COLOR = {
  Delivered: 'bg-emerald-950 text-emerald-400 border-emerald-800',
  Shipped: 'bg-blue-950 text-blue-400 border-blue-800',
  Processing: 'bg-amber-950 text-amber-400 border-amber-800',
};

const STEPS = ['Processing', 'Shipped', 'Delivered'];

export default function OrderDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedOrder: order } = useSelector((s) => s.orders);

  useEffect(() => { dispatch(setSelectedOrder(id)); }, [id, dispatch]);

  if (!order) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
      <p className="text-slate-400 mb-4">Order not found</p>
      <Link to="/dashboard/orders" className="text-indigo-400 hover:text-indigo-300 transition">Back to Orders</Link>
    </div>
  );

  const currentStep = STATUS_STEPS[order.status] || 1;

  return (
    <div className="text-white space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link to="/dashboard/orders" className="text-slate-400 hover:text-slate-200 transition">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <div className="flex-1">
          <h2 className="text-xl font-bold">Order {order.id}</h2>
          <p className="text-slate-400 text-sm">Placed on {order.date}</p>
        </div>
        <span className={`text-xs px-3 py-1 rounded-full border ${STATUS_COLOR[order.status]}`}>{order.status}</span>
      </div>

      {/* Status Tracker */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <h3 className="text-white font-semibold mb-6">Order Status</h3>
        <div className="flex items-center">
          {STEPS.map((step, idx) => {
            const done = idx + 1 <= currentStep;
            const active = idx + 1 === currentStep;
            return (
              <div key={step} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition ${done ? 'bg-indigo-600 border-indigo-600' : 'bg-slate-800 border-slate-700'}`}>
                    {done ? (
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-slate-600" />
                    )}
                  </div>
                  <p className={`text-xs mt-2 font-medium ${active ? 'text-indigo-400' : done ? 'text-slate-300' : 'text-slate-600'}`}>{step}</p>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 mb-5 ${idx + 1 < currentStep ? 'bg-indigo-600' : 'bg-slate-700'}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Items */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <h3 className="text-white font-semibold mb-4">Items Ordered</h3>
          <div className="flex flex-col gap-3">
            {order.items.map((item) => (
              <div key={item.id} className="flex gap-3">
                <img src={item.cover} alt={item.title} className="w-12 h-16 object-cover rounded-lg flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-slate-200 text-sm font-medium line-clamp-2">{item.title}</p>
                  <p className="text-slate-500 text-xs">{item.author}</p>
                  <p className="text-slate-400 text-xs mt-0.5">Qty: {item.qty}</p>
                </div>
                <p className="text-indigo-400 font-bold text-sm flex-shrink-0">${(item.price * item.qty).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-800 mt-4 pt-4 flex justify-between">
            <span className="text-slate-300 font-medium">Total</span>
            <span className="text-indigo-400 font-bold">${order.total.toFixed(2)}</span>
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="text-white font-semibold mb-3">Shipping Address</h3>
            <p className="text-slate-400 text-sm">{order.address}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="text-white font-semibold mb-3">Payment Method</h3>
            <p className="text-slate-400 text-sm">{order.payment}</p>
          </div>
          <Link to={`/dashboard/orders/${order.id}/invoice`}
            className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white font-medium py-3 rounded-xl transition">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Invoice
          </Link>
        </div>
      </div>
    </div>
  );
}
