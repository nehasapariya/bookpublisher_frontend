import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import store from './store/store';

import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './routes/ProtectedRoute';
import GuestRoute from './routes/GuestRoute';

// Public pages
import Home from './pages/public/Home';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import BookListing from './pages/public/BookListing';
import BookDetails from './pages/public/BookDetails';
import SearchFilter from './pages/public/SearchFilter';

// Auth pages
import Login from './pages/auth/Login';
import SignUp from './pages/auth/SignUp';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

// Dashboard (admin only)
import Dashboard from './pages/dashboard/Dashboard';
import ComingSoon from './pages/dashboard/ComingSoon';

// Profile (all roles)
import MyProfile from './pages/profile/MyProfile';
import EditProfile from './pages/profile/EditProfile';
import ChangePassword from './pages/profile/ChangePassword';

// ── USER pages ──
import UserDashboard from './pages/user/UserDashboard';
import BrowseBooks from './pages/user/BrowseBooks';
import BookDetail from './pages/user/BookDetail';
import Wishlist from './pages/user/Wishlist';
import Cart from './pages/user/Cart';
import Checkout from './pages/user/Checkout';
import MyOrders from './pages/user/MyOrders';
import OrderDetails from './pages/user/OrderDetails';
import Invoice from './pages/user/Invoice';
import GiveReview from './pages/user/GiveReview';
import MyReviews from './pages/user/MyReviews';
import Notifications from './pages/user/Notifications';
import Support from './pages/user/Support';

// ── AUTHOR pages ──
import AuthorDashboard from './pages/author/AuthorDashboard';
import MyBooks from './pages/author/MyBooks';
import CreateBook from './pages/author/CreateBook';
import EditBook from './pages/author/EditBook';
import Analytics from './pages/author/Analytics';
import Earnings from './pages/author/Earnings';
import Messages from './pages/author/Messages';

// ── VENDOR pages ──
import VendorDashboard from './pages/vendor/VendorDashboard';
import Inventory from './pages/vendor/Inventory';
import VendorOrders from './pages/vendor/VendorOrders';
import VendorFinance from './pages/vendor/VendorFinance';
import Logistics from './pages/vendor/Logistics';

// ── ADMIN pages ──
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import BookManagement from './pages/admin/BookManagement';
import AdminOrders from './pages/admin/AdminOrders';
import AdminFinance from './pages/admin/AdminFinance';
import ContentModeration from './pages/admin/ContentModeration';
import AdminSettings from './pages/admin/AdminSettings';
import CategoryManagement from './pages/admin/CategoryManagement';

const TOAST_OPTIONS = {
  duration: 3500,
  style: { background: '#1e293b', color: '#f1f5f9', border: '1px solid #334155', fontSize: '14px' },
  success: { iconTheme: { primary: '#6366f1', secondary: '#fff' } },
  error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
};

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={TOAST_OPTIONS} />
        <Routes>

          {/* ── Public (Navbar + Footer) ── */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/books" element={<BookListing />} />
            <Route path="/books/:id" element={<BookDetails />} />
            <Route path="/search" element={<SearchFilter />} />
          </Route>

          {/* ── Auth (blocked if already logged in) ── */}
          <Route element={<GuestRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
          </Route>

          {/* ── Protected Dashboard (Sidebar + Header) ── */}
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>

              {/* ── ADMIN ── */}
              <Route path="/dashboard" element={<AdminDashboard />} />
              <Route path="/dashboard/admin/users" element={<UserManagement />} />
              <Route path="/dashboard/admin/books" element={<BookManagement />} />
              <Route path="/dashboard/admin/orders" element={<AdminOrders />} />
              <Route path="/dashboard/admin/finance" element={<AdminFinance />} />
              <Route path="/dashboard/admin/moderation" element={<ContentModeration />} />
              <Route path="/dashboard/admin/settings" element={<AdminSettings />} />
              <Route path="/dashboard/admin/categories" element={<CategoryManagement />} />

              {/* ── USER ── */}
              <Route path="/dashboard/user" element={<UserDashboard />} />
              <Route path="/dashboard/browse" element={<BrowseBooks />} />
              <Route path="/dashboard/books/:id" element={<BookDetail />} />
              <Route path="/dashboard/wishlist" element={<Wishlist />} />
              <Route path="/dashboard/cart" element={<Cart />} />
              <Route path="/dashboard/checkout" element={<Checkout />} />
              <Route path="/dashboard/orders" element={<MyOrders />} />
              <Route path="/dashboard/orders/:id" element={<OrderDetails />} />
              <Route path="/dashboard/orders/:id/invoice" element={<Invoice />} />
              <Route path="/dashboard/my-reviews" element={<MyReviews />} />
              <Route path="/dashboard/reviews/give/:bookId" element={<GiveReview />} />
              <Route path="/dashboard/notifications" element={<Notifications />} />
              <Route path="/dashboard/support" element={<Support />} />

              {/* ── AUTHOR ── */}
              <Route path="/dashboard/author" element={<AuthorDashboard />} />
              <Route path="/dashboard/author/books" element={<MyBooks />} />
              <Route path="/dashboard/author/books/create" element={<CreateBook />} />
              <Route path="/dashboard/author/books/:id/edit" element={<EditBook />} />
              <Route path="/dashboard/author/analytics" element={<Analytics />} />
              <Route path="/dashboard/author/earnings" element={<Earnings />} />
              <Route path="/dashboard/author/messages" element={<Messages />} />
              <Route path="/dashboard/author/messages/:id" element={<Messages />} />

              {/* ── VENDOR ── */}
              <Route path="/dashboard/vendor" element={<VendorDashboard />} />
              <Route path="/dashboard/vendor/inventory" element={<Inventory />} />
              <Route path="/dashboard/vendor/orders" element={<VendorOrders />} />
              <Route path="/dashboard/vendor/orders/:id" element={<VendorOrders />} />
              <Route path="/dashboard/vendor/finance" element={<VendorFinance />} />
              <Route path="/dashboard/vendor/logistics" element={<Logistics />} />

              {/* ── ADMIN (old stubs removed) ── */}

              {/* ── Profile (all roles) ── */}
              <Route path="/dashboard/profile" element={<MyProfile />} />
              <Route path="/dashboard/profile/edit" element={<EditProfile />} />
              <Route path="/dashboard/profile/change-password" element={<ChangePassword />} />

            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}
