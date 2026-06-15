import { createSlice } from '@reduxjs/toolkit';

const MOCK_REVIEWS = [
  { id: 1, bookId: 1, bookTitle: 'The Art of Clean Code', bookCover: 'https://picsum.photos/seed/book1/300/420', rating: 5, comment: 'Absolutely life-changing for any developer. Must read!', date: '2024-11-20' },
  { id: 2, bookId: 2, bookTitle: 'Atomic Habits', bookCover: 'https://picsum.photos/seed/book2/300/420', rating: 4, comment: 'Great practical advice. Changed how I approach daily routines.', date: '2024-12-05' },
];

const reviewSlice = createSlice({
  name: 'reviews',
  initialState: { reviews: MOCK_REVIEWS },
  reducers: {
    addReview(state, { payload }) {
      state.reviews.unshift({ ...payload, id: Date.now(), date: new Date().toISOString().split('T')[0] });
    },
    updateReview(state, { payload }) {
      const idx = state.reviews.findIndex((r) => r.id === payload.id);
      if (idx >= 0) state.reviews[idx] = { ...state.reviews[idx], ...payload };
    },
    deleteReview(state, { payload }) {
      state.reviews = state.reviews.filter((r) => r.id !== payload);
    },
  },
});

export const { addReview, updateReview, deleteReview } = reviewSlice.actions;
export default reviewSlice.reducer;
