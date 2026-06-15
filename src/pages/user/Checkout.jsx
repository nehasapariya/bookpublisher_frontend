import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { clearCart, selectCartTotal } from '../../store/slices/cartSlice';
import { placeOrder } from '../../store/slices/orderSlice';
import InputField from '../../components/common/InputField';

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector((s) => s.cart);
  const total = useSelector(selectCartTotal);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ fullName: '', email: '', address: '', city: '', zip: '', cardNumber: '', expiry: '', cvv: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (items.length === 0) { toast.error('Your cart is empty'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    const orderId = `ORD-${Date.now().toString().slice(-4)}`;
    dispatch(placeOrder({
      id: orderId,
      date: new Date().toISOString().split('T')[0],
      status: 'Processing',
      total: total + 2.99,
      items: items.map(({ id, title, author, price, qty, cover }) => ({ id, title, author, price, qty, cover })),
      address: `${form.address}, ${form.city} ${form.zip}`,
      payment: `Card ending in ${form.cardNumber.slice(-4)}`,
    }));
    dispatch(clearCart());
    setLoading(false);
    toast.success('Order placed successfully!');
    navigate(`/dashboard/orders/${orderId}`);
  };

  if (items.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
      <p className="text-slate-400 mb-4">Your cart is empty</p>
      <Link to="/dashboard/browse" className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-lg text-sm transition">Browse Books</Link>
    </div>
  );

  return (
    <div className="text-white space-y-5">
      <h2 className="text-xl font-bold">Checkout</h2>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Form */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-2 space-y-5">
          {/* Shipping */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="text-white font-semibold mb-4">Shipping Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <InputField label="Full Name" name="fullName" value={form.fullName} onChange={handleChange} placeholder="John Doe" required />
              <InputField label="Email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@example.com" required />
            </div>
            <div className="mt-4">
              <InputField label="Address" name="address" value={form.address} onChange={handleChange} placeholder="123 Main Street" required />
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <InputField label="City" name="city" value={form.city} onChange={handleChange} placeholder="New York" required />
              <InputField label="ZIP Code" name="zip" value={form.zip} onChange={handleChange} placeholder="10001" required />
            </div>
          </div>

          {/* Payment */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="text-white font-semibold mb-4">Payment Details</h3>
            <div className="flex flex-col gap-4">
              <InputField label="Card Number" name="cardNumber" value={form.cardNumber} onChange={handleChange} placeholder="1234 5678 9012 3456" required />
              <div className="grid grid-cols-2 gap-4">
                <InputField label="Expiry Date" name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM/YY" required />
                <InputField label="CVV" name="cvv" value={form.cvv} onChange={handleChange} placeholder="123" required />
              </div>
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition">
            {loading ? 'Placing Order...' : `Place Order - $${(total + 2.99).toFixed(2)}`}
          </button>
        </form>

        {/* Summary */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 h-fit">
          <h3 className="text-white font-semibold mb-4">Order Summary</h3>
          <div className="flex flex-col gap-3 mb-4">
            {items.map((item) => (
              <div key={item.id} className="flex gap-3">
                <img src={item.cover} alt={item.title} className="w-10 h-14 object-cover rounded" />
                <div className="min-w-0">
                  <p className="text-slate-200 text-xs font-medium line-clamp-2">{item.title}</p>
                  <p className="text-slate-500 text-xs">x{item.qty}</p>
                  <p className="text-indigo-400 text-xs font-bold">${(item.price * item.qty).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-800 pt-3 space-y-2 text-sm">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal</span><span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Shipping</span><span>$2.99</span>
            </div>
            <div className="flex justify-between text-white font-bold pt-2 border-t border-slate-800">
              <span>Total</span><span className="text-indigo-400">${(total + 2.99).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
