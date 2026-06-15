import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axiosInstance';

// ─── Thunks ───────────────────────────────────────────────────────────────────

export const fetchDashboard = createAsyncThunk('author/fetchDashboard', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/author/dashboard');
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load dashboard');
  }
});

export const fetchMyBooks = createAsyncThunk('author/fetchMyBooks', async ({ page = 1, limit = 20 } = {}, { rejectWithValue }) => {
  try {
    const { data } = await api.get(`/author/books?page=${page}&limit=${limit}`);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load books');
  }
});

export const fetchBookById = createAsyncThunk('author/fetchBookById', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.get(`/author/books/${id}`);
    return data.book;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Book not found');
  }
});

export const fetchCategories = createAsyncThunk('author/fetchCategories', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/books/categories');
    return data.categories;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load categories');
  }
});

export const createBook = createAsyncThunk('author/createBook', async (formData, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/author/books', formData);
    return data.book;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to create book');
  }
});

export const updateBook = createAsyncThunk('author/updateBook', async ({ id, ...fields }, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/author/books/${id}`, fields);
    return data.book;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to update book');
  }
});

export const deleteBook = createAsyncThunk('author/deleteBook', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/author/books/${id}`);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to delete book');
  }
});

export const uploadCoverImage = createAsyncThunk('author/uploadCoverImage', async (file, { rejectWithValue }) => {
  try {
    const formData = new FormData();
    formData.append('coverImage', file);
    const { data } = await api.post('/upload/cover-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data.url;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Cover upload failed');
  }
});

export const uploadBookFile = createAsyncThunk('author/uploadBookFile', async (file, { rejectWithValue }) => {
  try {
    const formData = new FormData();
    formData.append('bookFile', file);
    const { data } = await api.post('/upload/book-file', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data.url;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'File upload failed');
  }
});

export const fetchAnalytics = createAsyncThunk('author/fetchAnalytics', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/author/analytics');
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load analytics');
  }
});

export const fetchSales = createAsyncThunk('author/fetchSales', async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString();
    const { data } = await api.get(`/author/sales${query ? `?${query}` : ''}`);
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load sales');
  }
});

export const fetchEarnings = createAsyncThunk('author/fetchEarnings', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/author/earnings');
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load earnings');
  }
});

export const fetchPayouts = createAsyncThunk('author/fetchPayouts', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/author/payouts');
    return data.payouts;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load payouts');
  }
});

// ─── Slice ────────────────────────────────────────────────────────────────────

const authorSlice = createSlice({
  name: 'author',
  initialState: {
    // books
    books: [],
    totalBooks: 0,
    selectedBook: null,
    categories: [],
    // dashboard
    dashboard: null,
    // analytics
    analytics: null,
    sales: [],
    totalRevenue: 0,
    // earnings
    earnings: null,
    payouts: [],
    // uploads
    coverUrl: null,
    bookFileUrl: null,
    // messages (static — no backend endpoint)
    messages: [],
    selectedMessage: null,
    // ui
    loading: false,
    uploadingCover: false,
    uploadingFile: false,
    error: null,
  },
  reducers: {
    clearError(state) { state.error = null; },
    clearSelectedBook(state) { state.selectedBook = null; },
    clearUploads(state) { state.coverUrl = null; state.bookFileUrl = null; },
    setSelectedMessage(state, { payload }) {
      state.selectedMessage = state.messages.find((m) => m.id === payload) || null;
      const msg = state.messages.find((m) => m.id === payload);
      if (msg) msg.read = true;
    },
    sendMessage(state, { payload }) {
      state.messages.unshift({ ...payload, id: Date.now(), time: 'Just now', read: true });
    },
  },
  extraReducers: (builder) => {
    const pending = (state) => { state.loading = true; state.error = null; };
    const rejected = (state, { payload }) => { state.loading = false; state.error = payload; };

    builder
      // Dashboard
      .addCase(fetchDashboard.pending, pending)
      .addCase(fetchDashboard.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.dashboard = payload;
      })
      .addCase(fetchDashboard.rejected, rejected)

      // My Books
      .addCase(fetchMyBooks.pending, pending)
      .addCase(fetchMyBooks.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.books = payload.books;
        state.totalBooks = payload.total;
      })
      .addCase(fetchMyBooks.rejected, rejected)

      // Book by ID
      .addCase(fetchBookById.pending, pending)
      .addCase(fetchBookById.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.selectedBook = payload;
      })
      .addCase(fetchBookById.rejected, rejected)

      // Categories
      .addCase(fetchCategories.fulfilled, (state, { payload }) => {
        state.categories = payload;
      })

      // Create Book
      .addCase(createBook.pending, pending)
      .addCase(createBook.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.books.unshift(payload);
        state.totalBooks += 1;
        state.coverUrl = null;
        state.bookFileUrl = null;
      })
      .addCase(createBook.rejected, rejected)

      // Update Book
      .addCase(updateBook.pending, pending)
      .addCase(updateBook.fulfilled, (state, { payload }) => {
        state.loading = false;
        const idx = state.books.findIndex((b) => b.id === payload.id);
        if (idx >= 0) state.books[idx] = payload;
        if (state.selectedBook?.id === payload.id) state.selectedBook = payload;
      })
      .addCase(updateBook.rejected, rejected)

      // Delete Book
      .addCase(deleteBook.pending, pending)
      .addCase(deleteBook.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.books = state.books.filter((b) => b.id !== payload);
        state.totalBooks -= 1;
      })
      .addCase(deleteBook.rejected, rejected)

      // Upload Cover
      .addCase(uploadCoverImage.pending, (state) => { state.uploadingCover = true; })
      .addCase(uploadCoverImage.fulfilled, (state, { payload }) => {
        state.uploadingCover = false;
        state.coverUrl = payload;
      })
      .addCase(uploadCoverImage.rejected, (state, { payload }) => {
        state.uploadingCover = false;
        state.error = payload;
      })

      // Upload Book File
      .addCase(uploadBookFile.pending, (state) => { state.uploadingFile = true; })
      .addCase(uploadBookFile.fulfilled, (state, { payload }) => {
        state.uploadingFile = false;
        state.bookFileUrl = payload;
      })
      .addCase(uploadBookFile.rejected, (state, { payload }) => {
        state.uploadingFile = false;
        state.error = payload;
      })

      // Analytics
      .addCase(fetchAnalytics.pending, pending)
      .addCase(fetchAnalytics.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.analytics = payload;
      })
      .addCase(fetchAnalytics.rejected, rejected)

      // Sales
      .addCase(fetchSales.pending, pending)
      .addCase(fetchSales.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.sales = payload.sales;
        state.totalRevenue = payload.totalRevenue;
      })
      .addCase(fetchSales.rejected, rejected)

      // Earnings
      .addCase(fetchEarnings.pending, pending)
      .addCase(fetchEarnings.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.earnings = payload;
      })
      .addCase(fetchEarnings.rejected, rejected)

      // Payouts
      .addCase(fetchPayouts.pending, pending)
      .addCase(fetchPayouts.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.payouts = payload;
      })
      .addCase(fetchPayouts.rejected, rejected);
  },
});

export const { clearError, clearSelectedBook, clearUploads, setSelectedMessage, sendMessage } = authorSlice.actions;
export const selectUnreadMessages = (s) => s.author.messages.filter((m) => !m.read).length;
export default authorSlice.reducer;
