import { createSlice } from '@reduxjs/toolkit';

const MOCK_ORDERS = [
  {
    id: 'ORD-1001', date: '2024-12-01', status: 'Delivered', total: 49.97,
    items: [
      { id: 1, title: 'The Art of Clean Code', author: 'Robert C. Martin', price: 29.99, qty: 1, cover: 'https://picsum.photos/seed/book1/300/420' },
      { id: 2, title: 'Atomic Habits', author: 'James Clear', price: 19.99, qty: 1, cover: 'https://picsum.photos/seed/book2/300/420' },
    ],
    address: '123 Main St, New York, NY 10001',
    payment: 'Visa ending in 4242',
  },
  {
    id: 'ORD-1002', date: '2024-12-10', status: 'Processing', total: 14.99,
    items: [
      { id: 3, title: 'Dune', author: 'Frank Herbert', price: 14.99, qty: 1, cover: 'https://picsum.photos/seed/book3/300/420' },
    ],
    address: '123 Main St, New York, NY 10001',
    payment: 'Visa ending in 4242',
  },
  {
    id: 'ORD-1003', date: '2024-12-18', status: 'Shipped', total: 34.98,
    items: [
      { id: 4, title: 'Sapiens', author: 'Yuval Noah Harari', price: 17.99, qty: 1, cover: 'https://picsum.photos/seed/book4/300/420' },
      { id: 8, title: 'The Alchemist', author: 'Paulo Coelho', price: 12.99, qty: 1, cover: 'https://picsum.photos/seed/book8/300/420' },
    ],
    address: '123 Main St, New York, NY 10001',
    payment: 'Mastercard ending in 1234',
  },
];

const STATUS_STEPS = { Processing: 1, Shipped: 2, Delivered: 3 };

const orderSlice = createSlice({
  name: 'orders',
  initialState: { orders: MOCK_ORDERS, selectedOrder: null },
  reducers: {
    setSelectedOrder(state, { payload }) {
      state.selectedOrder = state.orders.find((o) => o.id === payload) || null;
    },
    placeOrder(state, { payload }) {
      state.orders.unshift(payload);
    },
  },
});

export const { setSelectedOrder, placeOrder } = orderSlice.actions;
export { STATUS_STEPS };
export default orderSlice.reducer;
