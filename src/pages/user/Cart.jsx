import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { removeFromCart, updateQty, clearCart, selectCartTotal } from '../../store/slices/cartSlice';

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector((s) => s.cart);
  const total = useSelector(selectCartTotal);

  const handleRemove = (item) => {
    dispatch(removeFromCart(item.id));
    toast.success(`"${item.title}" removed from cart`);
  };

  if (items.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
      <div className="w-16 h-16 bg-amber-600/20 rounded-2xl flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">Your cart is empty</h3>
      <p className="text-slate-400 text-sm mb-6">Add books to your cart to get started</p>
      <Link to="/dashboard/browse" className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-lg text-sm transition">Browse Books</Link>
    </div>
  );

  return (
    <div className="text-white space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">My Cart</h2>
        <button onClick={() => { dispatch(clearCart()); toast.success('Cart cleared'); }} className="text-sm text-red-400 hover:text-red-300 transition">
          Clear all
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          {items.map((item) => (
            <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex gap-4">
              <img src={item.cover} alt={item.title} className="w-16 rounded-lg object-cover flex-shrink-0" style={{ height: '88px' }} />
              <div className="flex-1 min-w-0">
                <h3 className="text-slate-100 font-semibold text-sm line-clamp-1">{item.title}</h3>
                <p className="text-slate-500 text-xs mt-0.5">{item.author}</p>
                <p className="text-indigo-400 font-bold text-sm mt-1">${item.price}</p>
                <div className="flex items-center gap-2 mt-2">
                  <button onClick={() => dispatch(updateQty({ id: item.id, qty: item.qty - 1 }))}
                    className="w-7 h-7 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:bg-slate-700 transition flex items-center justify-center text-sm font-bold">
                    -
                  </button>
                  <span className="text-slate-200 text-sm w-6 text-center">{item.qty}</span>
                  <button onClick={() => dispatch(updateQty({ id: item.id, qty: item.qty + 1 }))}
                    className="w-7 h-7 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:bg-slate-700 transition flex items-center justify-center text-sm font-bold">
                    +
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-end justify-between">
                <button onClick={() => handleRemove(item)} className="text-slate-500 hover:text-red-400 transition">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <p className="text-white font-bold text-sm">${(item.price * item.qty).toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 h-fit">
          <h3 className="text-white font-semibold mb-4">Order Summary</h3>
          <div className="flex flex-col gap-2 text-sm">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-slate-400">
                <span className="truncate max-w-[160px]">{item.title} x{item.qty}</span>
                <span>${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-800 mt-4 pt-4 flex justify-between">
            <span className="text-slate-300 font-medium">Total</span>
            <span className="text-indigo-400 font-bold text-lg">${total.toFixed(2)}</span>
          </div>
          <button onClick={() => navigate('/dashboard/checkout')}
            className="w-full mt-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl transition">
            Proceed to Checkout
          </button>
          <Link to="/dashboard/browse" className="block text-center text-slate-400 hover:text-slate-200 text-sm mt-3 transition">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
