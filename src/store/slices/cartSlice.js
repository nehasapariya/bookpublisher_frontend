import { createSlice } from '@reduxjs/toolkit';

const load = () => { try { return JSON.parse(localStorage.getItem('cart')) || []; } catch { return []; } };
const save = (items) => localStorage.setItem('cart', JSON.stringify(items));

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: load() },
  reducers: {
    addToCart(state, { payload }) {
      const existing = state.items.find((i) => i.id === payload.id);
      if (existing) { existing.qty += 1; }
      else { state.items.push({ ...payload, qty: 1 }); }
      save(state.items);
    },
    removeFromCart(state, { payload }) {
      state.items = state.items.filter((i) => i.id !== payload);
      save(state.items);
    },
    updateQty(state, { payload: { id, qty } }) {
      const item = state.items.find((i) => i.id === id);
      if (item) { item.qty = qty <= 0 ? 1 : qty; }
      save(state.items);
    },
    clearCart(state) {
      state.items = [];
      save([]);
    },
  },
});

export const { addToCart, removeFromCart, updateQty, clearCart } = cartSlice.actions;
export const selectCartCount = (s) => s.cart.items.reduce((acc, i) => acc + i.qty, 0);
export const selectCartTotal = (s) => s.cart.items.reduce((acc, i) => acc + i.price * i.qty, 0);
export default cartSlice.reducer;
