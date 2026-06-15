import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axiosInstance';

const loadFromStorage = () => {
  try {
    return {
      user: JSON.parse(localStorage.getItem('user')) || null,
      token: localStorage.getItem('token') || null,
    };
  } catch {
    return { user: null, token: null };
  }
};

const saveToStorage = (user, token) => {
  localStorage.setItem('user', JSON.stringify(user));
  localStorage.setItem('token', token);
};

const clearStorage = () => {
  localStorage.removeItem('user');
  localStorage.removeItem('token');
};

// ─── Thunks ───────────────────────────────────────────────────────────────────

export const login = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/login', credentials);
    const [firstName = '', ...rest] = (data.user.name || '').split(' ');
    const lastName = rest.join(' ');
    const user = { ...data.user, firstName, lastName };
    saveToStorage(user, data.accessToken);
    return { user, token: data.accessToken, message: `Welcome back, ${firstName}!` };
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Login failed');
  }
});

export const signUp = createAsyncThunk('auth/signUp', async (formData, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/register', formData);
    return { message: data.message };
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Registration failed');
  }
});

export const forgotPassword = createAsyncThunk('auth/forgotPassword', async ({ email }, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/forgot-password', { email });
    return { message: data.message };
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Something went wrong');
  }
});

export const resetPassword = createAsyncThunk('auth/resetPassword', async ({ token, password }, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/reset-password', { token, password });
    return { message: data.message };
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Reset failed');
  }
});

export const logoutUser = createAsyncThunk('auth/logout', async (_, { rejectWithValue }) => {
  try {
    await api.post('/auth/logout');
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Logout failed');
  }
});

// ─── Slice ────────────────────────────────────────────────────────────────────

const { user, token } = loadFromStorage();

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user,
    token,
    loading: false,
    apiResponse: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.apiResponse = null;
      clearStorage();
    },
    clearApiResponse(state) {
      state.apiResponse = null;
    },
    updateProfile(state, { payload }) {
      state.user = { ...state.user, ...payload };
      localStorage.setItem('user', JSON.stringify(state.user));
    },
  },
  extraReducers: (builder) => {
    const pending = (state) => { state.loading = true; state.apiResponse = null; };

    builder
      .addCase(login.pending, pending)
      .addCase(login.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.user = payload.user;
        state.token = payload.token;
        state.apiResponse = { success: true, ...payload };
      })
      .addCase(login.rejected, (state, { payload }) => {
        state.loading = false;
        state.apiResponse = { success: false, message: payload };
      })

      .addCase(signUp.pending, pending)
      .addCase(signUp.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.apiResponse = { success: true, ...payload };
      })
      .addCase(signUp.rejected, (state, { payload }) => {
        state.loading = false;
        state.apiResponse = { success: false, message: payload };
      })

      .addCase(forgotPassword.pending, pending)
      .addCase(forgotPassword.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.apiResponse = { success: true, ...payload };
      })
      .addCase(forgotPassword.rejected, (state, { payload }) => {
        state.loading = false;
        state.apiResponse = { success: false, message: payload };
      })

      .addCase(resetPassword.pending, pending)
      .addCase(resetPassword.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.apiResponse = { success: true, ...payload };
      })
      .addCase(resetPassword.rejected, (state, { payload }) => {
        state.loading = false;
        state.apiResponse = { success: false, message: payload };
      })

      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.apiResponse = null;
        clearStorage();
      });
  },
});

export const { logout, clearApiResponse, updateProfile } = authSlice.actions;
export default authSlice.reducer;
