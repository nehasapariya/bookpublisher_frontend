import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                </svg>
              </div>
              <span className="text-white font-bold text-lg">BookPublisher</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              The premier platform connecting authors, vendors, and readers in one seamless publishing ecosystem.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-slate-200 font-semibold text-sm mb-4">Explore</h4>
            <ul className="flex flex-col gap-2">
              {[['/', 'Home'], ['/books', 'Browse Books'], ['/about', 'About Us'], ['/contact', 'Contact']].map(([to, label]) => (
                <li key={to}><Link to={to} className="text-slate-400 hover:text-slate-200 text-sm transition">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-slate-200 font-semibold text-sm mb-4">Account</h4>
            <ul className="flex flex-col gap-2">
              {[['/login', 'Sign In'], ['/signup', 'Sign Up'], ['/profile', 'My Profile'], ['/profile/edit', 'Edit Profile']].map(([to, label]) => (
                <li key={to}><Link to={to} className="text-slate-400 hover:text-slate-200 text-sm transition">{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-slate-500 text-xs">© {new Date().getFullYear()} BookPublisher. All rights reserved.</p>
          <p className="text-slate-600 text-xs">Built with React + Vite + Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
