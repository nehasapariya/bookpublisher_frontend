import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedOrder } from '../../store/slices/orderSlice';

export default function Invoice() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedOrder: order } = useSelector((s) => s.orders);
  const { user } = useSelector((s) => s.auth);

  useEffect(() => { dispatch(setSelectedOrder(id)); }, [id, dispatch]);

  if (!order) return (
    <div className="flex items-center justify-center min-h-[60vh] text-white">
      <p className="text-slate-400">Order not found</p>
    </div>
  );

  return (
    <div className="text-white space-y-5">
      <div className="flex items-center justify-between">
        <Link to={`/dashboard/orders/${order.id}`} className="flex items-center gap-2 text-slate-400 hover:text-slate-200 transition text-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Order
        </Link>
        <button onClick={() => window.print()} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Print Invoice
        </button>
      </div>

      {/* Invoice Card */}
      <div id="invoice" className="bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
              </svg>
            </div>
            <span className="text-white font-bold text-lg">BookPublisher</span>
          </div>
          <div className="text-right">
            <p className="text-white font-bold text-lg">INVOICE</p>
            <p className="text-slate-400 text-sm">{order.id}</p>
            <p className="text-slate-400 text-sm">{order.date}</p>
          </div>
        </div>

        {/* Bill To */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div>
            <p className="text-slate-500 text-xs uppercase tracking-wider mb-2">Bill To</p>
            <p className="text-white font-medium">{user?.firstName} {user?.lastName}</p>
            <p className="text-slate-400 text-sm">{user?.email}</p>
            <p className="text-slate-400 text-sm mt-1">{order.address}</p>
          </div>
          <div>
            <p className="text-slate-500 text-xs uppercase tracking-wider mb-2">Payment</p>
            <p className="text-slate-300 text-sm">{order.payment}</p>
            <p className="text-slate-500 text-xs mt-1">Status: <span className="text-emerald-400">Paid</span></p>
          </div>
        </div>

        {/* Items Table */}
        <div className="border border-slate-800 rounded-xl overflow-hidden mb-6">
          <table className="w-full text-sm">
            <thead className="bg-slate-800">
              <tr>
                <th className="text-left text-slate-400 font-medium px-4 py-3">Book</th>
                <th className="text-center text-slate-400 font-medium px-4 py-3">Qty</th>
                <th className="text-right text-slate-400 font-medium px-4 py-3">Price</th>
                <th className="text-right text-slate-400 font-medium px-4 py-3">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {order.items.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3">
                    <p className="text-slate-200 font-medium">{item.title}</p>
                    <p className="text-slate-500 text-xs">{item.author}</p>
                  </td>
                  <td className="px-4 py-3 text-center text-slate-300">{item.qty}</td>
                  <td className="px-4 py-3 text-right text-slate-300">${item.price.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right text-slate-200 font-medium">${(item.price * item.qty).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-56 space-y-2 text-sm">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal</span><span>${(order.total - 2.99).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Shipping</span><span>$2.99</span>
            </div>
            <div className="flex justify-between text-white font-bold text-base pt-2 border-t border-slate-700">
              <span>Total</span><span className="text-indigo-400">${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <p className="text-center text-slate-600 text-xs mt-8">Thank you for your purchase! - BookPublisher</p>
      </div>
    </div>
  );
}
