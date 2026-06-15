import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Icons as inline SVG components
const Icon = ({ d, d2 }) => (
  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    {d && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={d} />}
    {d2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={d2} />}
  </svg>
);

const ICONS = {
  dashboard: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
  books: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
  users: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
  orders: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01',
  analytics: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  profile: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
  settings: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z',
  vendor: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z',
  publish: 'M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12',
  reviews: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z',
  earnings: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  messages: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z',
  logistics: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4',
  category: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z',
  notifications: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
  wishlist: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
  cart: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z',
  support: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z',
};

// Role-based nav config
const NAV_CONFIG = {
  admin: [
    { label: 'Dashboard', to: '/dashboard', icon: 'dashboard' },
    { label: 'User Management', to: '/dashboard/admin/users', icon: 'users' },
    { label: 'Book Management', to: '/dashboard/admin/books', icon: 'books' },
    { label: 'Categories', to: '/dashboard/admin/categories', icon: 'category' },
    { label: 'All Orders', to: '/dashboard/admin/orders', icon: 'orders' },
    { label: 'Finance', to: '/dashboard/admin/finance', icon: 'earnings' },
    { label: 'Moderation', to: '/dashboard/admin/moderation', icon: 'reviews' },
    { label: 'Settings', to: '/dashboard/admin/settings', icon: 'settings' },
  ],
  author: [
    { label: 'Dashboard', to: '/dashboard/author', icon: 'dashboard' },
    { label: 'My Books', to: '/dashboard/author/books', icon: 'books' },
    { label: 'Create Book', to: '/dashboard/author/books/create', icon: 'publish' },
    { label: 'Analytics', to: '/dashboard/author/analytics', icon: 'analytics' },
    { label: 'Earnings', to: '/dashboard/author/earnings', icon: 'earnings' },
    { label: 'Messages', to: '/dashboard/author/messages', icon: 'messages' },
    { label: 'Notifications', to: '/dashboard/notifications', icon: 'notifications' },
  ],
  vendor: [
    { label: 'Dashboard', to: '/dashboard/vendor', icon: 'dashboard' },
    { label: 'Inventory', to: '/dashboard/vendor/inventory', icon: 'vendor' },
    { label: 'Orders', to: '/dashboard/vendor/orders', icon: 'orders' },
    { label: 'Finance', to: '/dashboard/vendor/finance', icon: 'earnings' },
    { label: 'Logistics', to: '/dashboard/vendor/logistics', icon: 'logistics' },
    { label: 'Notifications', to: '/dashboard/notifications', icon: 'notifications' },
  ],
  user: [
    { label: 'Dashboard', to: '/dashboard/user', icon: 'dashboard' },
    { label: 'Browse Books', to: '/dashboard/browse', icon: 'books' },
    { label: 'Wishlist', to: '/dashboard/wishlist', icon: 'wishlist' },
    { label: 'Cart', to: '/dashboard/cart', icon: 'cart' },
    { label: 'My Orders', to: '/dashboard/orders', icon: 'orders' },
    { label: 'My Reviews', to: '/dashboard/my-reviews', icon: 'reviews' },
    { label: 'Notifications', to: '/dashboard/notifications', icon: 'notifications' },
    { label: 'Support', to: '/dashboard/support', icon: 'support' },
  ],
};

const PROFILE_LINKS = [
  { label: 'My Profile', to: '/dashboard/profile', icon: 'profile' },
  { label: 'Settings', to: '/dashboard/settings', icon: 'settings' },
];

export default function Sidebar({ collapsed, onToggle }) {
  const { user } = useSelector((s) => s.auth);
  const role = user?.role?.toLowerCase() || 'user';
  const navItems = NAV_CONFIG[role] || NAV_CONFIG.user;

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 group
    ${isActive
      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'}`;

  return (
    <aside
      className={`h-screen sticky top-0 bg-slate-900 border-r border-slate-800 flex flex-col transition-all duration-300 ease-in-out flex-shrink-0
        ${collapsed ? 'w-16' : 'w-60'}`}
    >
      {/* Logo */}
      <div className={`flex items-center h-16 border-b border-slate-800 px-4 ${collapsed ? 'justify-center' : 'gap-3'}`}>
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
          </svg>
        </div>
        {!collapsed && <span className="text-white font-bold text-base tracking-tight">BookPublisher</span>}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 flex flex-col gap-1">
        {!collapsed && (
          <p className="text-slate-600 text-xs font-semibold uppercase tracking-widest px-3 mb-2">
            {role} menu
          </p>
        )}
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.to === '/dashboard' || item.to === '/dashboard/user' || item.to === '/dashboard/author' || item.to === '/dashboard/vendor'} className={linkClass}>
            <Icon d={ICONS[item.icon]} />
            {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
          </NavLink>
        ))}

        <div className="border-t border-slate-800 mt-3 pt-3 flex flex-col gap-1">
          {!collapsed && (
            <p className="text-slate-600 text-xs font-semibold uppercase tracking-widest px-3 mb-2">Account</p>
          )}
          {PROFILE_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              <Icon d={ICONS[item.icon]} />
              {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* User info at bottom */}
      {!collapsed && user && (
        <div className="border-t border-slate-800 p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {user.firstName?.[0]}{user.lastName?.[0]}
            </div>
            <div className="min-w-0">
              <p className="text-slate-200 text-sm font-medium truncate">{user.firstName} {user.lastName}</p>
              <p className="text-slate-500 text-xs capitalize">{user.role?.toLowerCase()}</p>
            </div>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="border-t border-slate-800 p-3 flex items-center justify-center text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition"
      >
        <svg className={`w-4 h-4 transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
        </svg>
      </button>
    </aside>
  );
}
