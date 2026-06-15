import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import { selectCartCount } from '../../store/slices/cartSlice';
import { selectUnreadCount, markAllRead } from '../../store/slices/notificationSlice';
import toast from 'react-hot-toast';

const BREADCRUMB_MAP = {
  '/dashboard': 'Dashboard',
  '/dashboard/user': 'Dashboard',
  '/dashboard/admin/users': 'User Management',
  '/dashboard/admin/books': 'Book Management',
  '/dashboard/admin/orders': 'All Orders',
  '/dashboard/admin/finance': 'Finance',
  '/dashboard/admin/moderation': 'Content Moderation',
  '/dashboard/admin/settings': 'Settings',
  '/dashboard/admin/categories': 'Categories',
  '/dashboard/author': 'Dashboard',
  '/dashboard/vendor': 'Dashboard',
  '/dashboard/vendor/inventory': 'Inventory',
  '/dashboard/vendor/orders': 'Orders',
  '/dashboard/vendor/finance': 'Finance',
  '/dashboard/vendor/logistics': 'Logistics',
  '/dashboard/browse': 'Browse Books',
  '/dashboard/wishlist': 'Wishlist',
  '/dashboard/cart': 'Cart',
  '/dashboard/checkout': 'Checkout',
  '/dashboard/orders': 'My Orders',
  '/dashboard/my-reviews': 'My Reviews',
  '/dashboard/notifications': 'Notifications',
  '/dashboard/support': 'Support',
  '/dashboard/author/books': 'My Books',
  '/dashboard/author/books/create': 'Create Book',
  '/dashboard/author/analytics': 'Analytics',
  '/dashboard/author/earnings': 'Earnings',
  '/dashboard/author/messages': 'Messages',
  '/dashboard/books': 'Books',
  '/dashboard/users': 'Users',
  '/dashboard/analytics': 'Analytics',
  '/dashboard/reviews': 'Reviews',
  '/dashboard/settings': 'Settings',
  '/dashboard/publish': 'Publish Book',
  '/dashboard/library': 'My Library',
  '/dashboard/inventory': 'Inventory',
  '/dashboard/profile': 'My Profile',
  '/dashboard/profile/edit': 'Edit Profile',
  '/dashboard/profile/change-password': 'Change Password',
};

const getPageTitle = (pathname) => {
  if (BREADCRUMB_MAP[pathname]) return BREADCRUMB_MAP[pathname];
  if (pathname.match(/^\/dashboard\/orders\/[^/]+\/invoice$/)) return 'Invoice';
  if (pathname.match(/^\/dashboard\/orders\/[^/]+$/)) return 'Order Details';
  if (pathname.match(/^\/dashboard\/books\/[^/]+$/)) return 'Book Details';
  if (pathname.match(/^\/dashboard\/reviews\/give\/[^/]+$/)) return 'Write Review';
  if (pathname.match(/^\/dashboard\/author\/books\/[^/]+\/edit$/)) return 'Edit Book';
  if (pathname.match(/^\/dashboard\/author\/books\/[^/]+$/)) return 'Book Details';
  if (pathname.match(/^\/dashboard\/author\/messages\/[^/]+$/)) return 'Messages';
  if (pathname.match(/^\/dashboard\/vendor\/orders\/[^/]+$/)) return 'Order Details';
  return 'Dashboard';
};

export default function Header({ onMenuToggle }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((s) => s.auth);
  const { items: notifications } = useSelector((s) => s.notifications);
  const cartCount = useSelector(selectCartCount);
  const unreadCount = useSelector(selectUnreadCount);

  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const pageTitle = getPageTitle(location.pathname);
  const dashboardHome = user?.role?.toLowerCase() === 'user' ? '/dashboard/user'
    : user?.role?.toLowerCase() === 'author' ? '/dashboard/author'
    : user?.role?.toLowerCase() === 'vendor' ? '/dashboard/vendor'
    : '/dashboard';

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const recentNotifs = notifications.slice(0, 4);

  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 sm:px-6 flex-shrink-0 sticky top-0 z-10">
      {/* Left: hamburger + breadcrumb */}
      <div className="flex items-center gap-4">
        <button onClick={onMenuToggle} className="text-slate-400 hover:text-slate-200 transition lg:hidden">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div>
          <h1 className="text-white font-semibold text-base">{pageTitle}</h1>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Link to={dashboardHome} className="hover:text-slate-300 transition">Dashboard</Link>
            <span>/</span>
            <span className="text-slate-400">{pageTitle}</span>
          </div>
        </div>
      </div>

      {/* Right: cart + notifications + user */}
      <div className="flex items-center gap-2">
        {/* Cart — user role only */}
        {user?.role?.toLowerCase() === 'user' && (
          <Link to="/dashboard/cart"
            className="relative w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 bg-indigo-600 text-white text-xs rounded-full flex items-center justify-center font-bold px-0.5">
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </Link>
        )}

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(!notifOpen); setUserOpen(false); }}
            className="relative w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 bg-indigo-600 text-white text-xs rounded-full flex items-center justify-center font-bold px-0.5">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700">
                <span className="text-white font-semibold text-sm">Notifications</span>
                {unreadCount > 0 && (
                  <button onClick={() => dispatch(markAllRead())} className="text-xs text-indigo-400 hover:text-indigo-300 transition">
                    Mark all read
                  </button>
                )}
              </div>
              <div className="divide-y divide-slate-700 max-h-64 overflow-y-auto">
                {recentNotifs.length === 0 ? (
                  <p className="text-slate-500 text-xs text-center py-6">No notifications</p>
                ) : recentNotifs.map((n) => (
                  <div key={n.id} className={`px-4 py-3 flex gap-3 ${n.read ? 'opacity-60' : ''}`}>
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.read ? 'bg-slate-600' : 'bg-indigo-400'}`} />
                    <div className="min-w-0">
                      <p className="text-slate-200 text-xs font-medium">{n.title}</p>
                      <p className="text-slate-400 text-xs mt-0.5 leading-relaxed truncate">{n.message}</p>
                      <p className="text-slate-600 text-xs mt-1">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2.5 border-t border-slate-700">
                <Link to="/dashboard/notifications" onClick={() => setNotifOpen(false)}
                  className="text-indigo-400 hover:text-indigo-300 text-xs transition">
                  View all notifications
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* User dropdown */}
        <div className="relative">
          <button
            onClick={() => { setUserOpen(!userOpen); setNotifOpen(false); }}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg px-3 py-1.5 transition"
          >
            <div className="w-7 h-7 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </div>
            <span className="text-slate-200 text-sm hidden sm:block">{user?.firstName}</span>
            <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {userOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl py-1 z-50">
              <div className="px-4 py-3 border-b border-slate-700">
                <p className="text-white text-sm font-medium">{user?.firstName} {user?.lastName}</p>
                <p className="text-slate-400 text-xs mt-0.5">{user?.email}</p>
                <span className="text-xs bg-indigo-900 text-indigo-300 px-2 py-0.5 rounded-full capitalize mt-1.5 inline-block">{user?.role?.toLowerCase()}</span>
              </div>
              {[
                { to: '/dashboard/profile', label: 'My Profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
                { to: '/dashboard/profile/edit', label: 'Edit Profile', icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' },
                { to: '/dashboard/profile/change-password', label: 'Change Password', icon: 'M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z' },
              ].map((item) => (
                <Link key={item.to} to={item.to} onClick={() => setUserOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                  </svg>
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-slate-700 mt-1">
                <button onClick={handleLogout}
                  className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-red-400 hover:bg-slate-700 hover:text-red-300 transition">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
