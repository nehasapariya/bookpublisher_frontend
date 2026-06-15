import { useLocation } from 'react-router-dom';

const PAGE_LABELS = {
  '/dashboard/books': 'Books Management',
  '/dashboard/users': 'User Management',
  '/dashboard/orders': 'Orders',
  '/dashboard/analytics': 'Analytics',
  '/dashboard/reviews': 'Reviews',
  '/dashboard/settings': 'Settings',
  '/dashboard/publish': 'Publish Book',
  '/dashboard/library': 'My Library',
  '/dashboard/inventory': 'Inventory',
};

export default function ComingSoon() {
  const { pathname } = useLocation();
  const label = PAGE_LABELS[pathname] || 'This Page';

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-16 h-16 bg-indigo-600/20 rounded-2xl flex items-center justify-center mb-5">
        <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      </div>
      <h2 className="text-xl font-bold text-white mb-2">{label}</h2>
      <p className="text-slate-400 text-sm max-w-xs">This section is under construction and will be available soon.</p>
    </div>
  );
}
