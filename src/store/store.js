import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import bookReducer from './slices/bookSlice';
import cartReducer from './slices/cartSlice';
import wishlistReducer from './slices/wishlistSlice';
import orderReducer from './slices/orderSlice';
import reviewReducer from './slices/reviewSlice';
import notificationReducer from './slices/notificationSlice';
import authorReducer from './slices/authorSlice';
import vendorReducer from './slices/vendorSlice';
import adminReducer from './slices/adminSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    books: bookReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    orders: orderReducer,
    reviews: reviewReducer,
    notifications: notificationReducer,
    author: authorReducer,
    vendor: vendorReducer,
    admin: adminReducer,
  },
});

export default store;
