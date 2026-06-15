import { createSlice } from '@reduxjs/toolkit';

const MOCK_NOTIFICATIONS = [
  { id: 1, type: 'order', title: 'Order Shipped', message: 'Your order ORD-1003 has been shipped and is on its way.', time: '2 hours ago', read: false },
  { id: 2, type: 'review', title: 'Review Approved', message: 'Your review for "Atomic Habits" has been approved.', time: '1 day ago', read: false },
  { id: 3, type: 'promo', title: 'Weekend Sale', message: 'Get 20% off on all Self-Help books this weekend!', time: '2 days ago', read: true },
  { id: 4, type: 'order', title: 'Order Delivered', message: 'Your order ORD-1001 has been delivered successfully.', time: '3 days ago', read: true },
  { id: 5, type: 'system', title: 'Profile Updated', message: 'Your profile information was updated successfully.', time: '5 days ago', read: true },
];

const notificationSlice = createSlice({
  name: 'notifications',
  initialState: { items: MOCK_NOTIFICATIONS },
  reducers: {
    markRead(state, { payload }) {
      const n = state.items.find((i) => i.id === payload);
      if (n) n.read = true;
    },
    markAllRead(state) {
      state.items.forEach((n) => { n.read = true; });
    },
    deleteNotification(state, { payload }) {
      state.items = state.items.filter((i) => i.id !== payload);
    },
  },
});

export const { markRead, markAllRead, deleteNotification } = notificationSlice.actions;
export const selectUnreadCount = (s) => s.notifications.items.filter((n) => !n.read).length;
export default notificationSlice.reducer;
