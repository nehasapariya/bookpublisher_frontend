import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axiosInstance';

// ─── Thunks ───────────────────────────────────────────────────────────────────

export const fetchDashboard = createAsyncThunk('admin/fetchDashboard', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/admin/dashboard');
    return data;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to load dashboard'); }
});

export const fetchUsers = createAsyncThunk('admin/fetchUsers', async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString();
    const { data } = await api.get(`/admin/users${query ? `?${query}` : ''}`);
    return data;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to load users'); }
});

export const blockUser = createAsyncThunk('admin/blockUser', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.patch(`/admin/users/${id}/block`);
    return data.user;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to update user'); }
});

export const changeUserRole = createAsyncThunk('admin/changeUserRole', async ({ id, role }, { rejectWithValue }) => {
  try {
    const { data } = await api.patch(`/admin/users/${id}/role`, { role });
    return data.user;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to update role'); }
});

export const fetchBooks = createAsyncThunk('admin/fetchBooks', async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString();
    const { data } = await api.get(`/admin/books${query ? `?${query}` : ''}`);
    return data;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to load books'); }
});

export const approveBook = createAsyncThunk('admin/approveBook', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.patch(`/admin/books/${id}/approve`);
    return data.book;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to approve book'); }
});

export const rejectBook = createAsyncThunk('admin/rejectBook', async ({ id, reason }, { rejectWithValue }) => {
  try {
    const { data } = await api.patch(`/admin/books/${id}/reject`, { reason });
    return data.book;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to reject book'); }
});

export const deleteBook = createAsyncThunk('admin/deleteBook', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/admin/books/${id}`);
    return id;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to delete book'); }
});

export const fetchOrders = createAsyncThunk('admin/fetchOrders', async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString();
    const { data } = await api.get(`/admin/orders${query ? `?${query}` : ''}`);
    return data;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to load orders'); }
});

export const fetchRevenue = createAsyncThunk('admin/fetchRevenue', async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString();
    const { data } = await api.get(`/admin/revenue${query ? `?${query}` : ''}`);
    return data;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to load revenue'); }
});

export const fetchCommissions = createAsyncThunk('admin/fetchCommissions', async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString();
    const { data } = await api.get(`/admin/commissions${query ? `?${query}` : ''}`);
    return data;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to load commissions'); }
});

export const fetchReviews = createAsyncThunk('admin/fetchReviews', async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString();
    const { data } = await api.get(`/admin/reviews${query ? `?${query}` : ''}`);
    return data;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to load reviews'); }
});

export const removeReview = createAsyncThunk('admin/removeReview', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/admin/reviews/${id}`);
    return id;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to delete review'); }
});

export const fetchPublisherOrders = createAsyncThunk('admin/fetchPublisherOrders', async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString();
    const { data } = await api.get(`/admin/publisher-orders${query ? `?${query}` : ''}`);
    return data;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to load publisher orders'); }
});

export const acceptPublisherOrder = createAsyncThunk('admin/acceptPublisherOrder', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.patch(`/admin/publisher-orders/${id}/accept`);
    return data.order;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to accept order'); }
});

export const rejectPublisherOrder = createAsyncThunk('admin/rejectPublisherOrder', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.patch(`/admin/publisher-orders/${id}/reject`);
    return data.order;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to reject order'); }
});

export const printPublisherOrder = createAsyncThunk('admin/printPublisherOrder', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.patch(`/admin/publisher-orders/${id}/print`);
    return data.order;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to update order'); }
});

export const dispatchPublisherOrder = createAsyncThunk('admin/dispatchPublisherOrder', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.patch(`/admin/publisher-orders/${id}/dispatch`);
    return data.order;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to dispatch order'); }
});

export const fetchAdminCategories = createAsyncThunk('admin/fetchAdminCategories', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/admin/categories');
    return data.categories;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to load categories'); }
});

export const createCategory = createAsyncThunk('admin/createCategory', async (name, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/admin/categories', { name });
    return data.category;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to create category'); }
});

export const updateCategory = createAsyncThunk('admin/updateCategory', async ({ id, name }, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/admin/categories/${id}`, { name });
    return data.category;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to update category'); }
});

export const deleteCategory = createAsyncThunk('admin/deleteCategory', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/admin/categories/${id}`);
    return id;
  } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to delete category'); }
});

// ─── Helpers ──────────────────────────────────────────────────────────────────

const pending = (state) => { state.loading = true; state.error = null; };
const rejected = (state, { payload }) => { state.loading = false; state.error = payload; };
const updateOrderInList = (state, order) => {
  const idx = state.publisherOrders.findIndex((o) => o.id === order.id);
  if (idx >= 0) state.publisherOrders[idx] = order;
};

// ─── Slice ────────────────────────────────────────────────────────────────────

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    dashboard: null,
    users: [], totalUsers: 0,
    books: [], totalBooks: 0,
    orders: [], totalOrders: 0,
    revenue: null,
    commissions: [], totalCommissions: 0,
    reviews: [], totalReviews: 0,
    publisherOrders: [], totalPublisherOrders: 0,
    categories: [],
    // local-only settings (no backend endpoint)
    settings: {
      platformName: 'BookPublisher',
      supportEmail: 'support@bookpublisher.com',
      commissionRate: 10,
      maxFileSize: 50,
      allowedFormats: 'PDF, EPUB, MOBI',
      maintenanceMode: false,
      emailNotifications: true,
      autoApproveBooks: false,
      autoApproveVendors: false,
    },
    loading: false,
    error: null,
  },
  reducers: {
    clearError(state) { state.error = null; },
    updateSettings(state, { payload }) { state.settings = { ...state.settings, ...payload }; },
  },
  extraReducers: (builder) => {
    builder
      // Dashboard
      .addCase(fetchDashboard.pending, pending)
      .addCase(fetchDashboard.fulfilled, (state, { payload }) => { state.loading = false; state.dashboard = payload; })
      .addCase(fetchDashboard.rejected, rejected)

      // Users
      .addCase(fetchUsers.pending, pending)
      .addCase(fetchUsers.fulfilled, (state, { payload }) => { state.loading = false; state.users = payload.users; state.totalUsers = payload.total; })
      .addCase(fetchUsers.rejected, rejected)
      .addCase(blockUser.fulfilled, (state, { payload }) => {
        const idx = state.users.findIndex((u) => u.id === payload.id);
        if (idx >= 0) state.users[idx] = { ...state.users[idx], ...payload };
      })
      .addCase(changeUserRole.fulfilled, (state, { payload }) => {
        const idx = state.users.findIndex((u) => u.id === payload.id);
        if (idx >= 0) state.users[idx] = { ...state.users[idx], ...payload };
      })

      // Books
      .addCase(fetchBooks.pending, pending)
      .addCase(fetchBooks.fulfilled, (state, { payload }) => { state.loading = false; state.books = payload.books; state.totalBooks = payload.total; })
      .addCase(fetchBooks.rejected, rejected)
      .addCase(approveBook.fulfilled, (state, { payload }) => {
        const idx = state.books.findIndex((b) => b.id === payload.id);
        if (idx >= 0) state.books[idx] = payload;
      })
      .addCase(rejectBook.fulfilled, (state, { payload }) => {
        const idx = state.books.findIndex((b) => b.id === payload.id);
        if (idx >= 0) state.books[idx] = payload;
      })
      .addCase(deleteBook.fulfilled, (state, { payload }) => {
        state.books = state.books.filter((b) => b.id !== payload);
        state.totalBooks -= 1;
      })

      // Orders
      .addCase(fetchOrders.pending, pending)
      .addCase(fetchOrders.fulfilled, (state, { payload }) => { state.loading = false; state.orders = payload.orders; state.totalOrders = payload.total; })
      .addCase(fetchOrders.rejected, rejected)

      // Revenue
      .addCase(fetchRevenue.pending, pending)
      .addCase(fetchRevenue.fulfilled, (state, { payload }) => { state.loading = false; state.revenue = payload; })
      .addCase(fetchRevenue.rejected, rejected)

      // Commissions
      .addCase(fetchCommissions.pending, pending)
      .addCase(fetchCommissions.fulfilled, (state, { payload }) => { state.loading = false; state.commissions = payload.commissions; state.totalCommissions = payload.totalCommission; })
      .addCase(fetchCommissions.rejected, rejected)

      // Reviews
      .addCase(fetchReviews.pending, pending)
      .addCase(fetchReviews.fulfilled, (state, { payload }) => { state.loading = false; state.reviews = payload.reviews; state.totalReviews = payload.total; })
      .addCase(fetchReviews.rejected, rejected)
      .addCase(removeReview.fulfilled, (state, { payload }) => { state.reviews = state.reviews.filter((r) => r.id !== payload); state.totalReviews -= 1; })

      // Publisher Orders
      .addCase(fetchPublisherOrders.pending, pending)
      .addCase(fetchPublisherOrders.fulfilled, (state, { payload }) => { state.loading = false; state.publisherOrders = payload.orders; state.totalPublisherOrders = payload.total; })
      .addCase(fetchPublisherOrders.rejected, rejected)
      .addCase(acceptPublisherOrder.fulfilled, (state, { payload }) => updateOrderInList(state, payload))
      .addCase(rejectPublisherOrder.fulfilled, (state, { payload }) => updateOrderInList(state, payload))
      .addCase(printPublisherOrder.fulfilled, (state, { payload }) => updateOrderInList(state, payload))
      .addCase(dispatchPublisherOrder.fulfilled, (state, { payload }) => updateOrderInList(state, payload))

      // Categories
      .addCase(fetchAdminCategories.pending, pending)
      .addCase(fetchAdminCategories.fulfilled, (state, { payload }) => { state.loading = false; state.categories = payload; })
      .addCase(fetchAdminCategories.rejected, rejected)
      .addCase(createCategory.fulfilled, (state, { payload }) => { state.categories.push(payload); state.categories.sort((a, b) => a.name.localeCompare(b.name)); })
      .addCase(updateCategory.fulfilled, (state, { payload }) => {
        const idx = state.categories.findIndex((c) => c.id === payload.id);
        if (idx >= 0) state.categories[idx] = { ...state.categories[idx], ...payload };
      })
      .addCase(deleteCategory.fulfilled, (state, { payload }) => { state.categories = state.categories.filter((c) => c.id !== payload); });
  },
});

export const { clearError, updateSettings } = adminSlice.actions;
export default adminSlice.reducer;
