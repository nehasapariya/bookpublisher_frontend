import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ROLE_COLORS = {
  admin: 'bg-red-950 text-red-300 border-red-800',
  author: 'bg-violet-950 text-violet-300 border-violet-800',
  vendor: 'bg-amber-950 text-amber-300 border-amber-800',
  user: 'bg-emerald-950 text-emerald-300 border-emerald-800',
};

const INFO_ITEMS = (user) => [
  { label: 'Full Name', value: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.name || '' },
  { label: 'Email Address', value: user.email },
  { label: 'Role', value: user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1).toLowerCase() : '' },
  { label: 'Member Since', value: 'January 2024' },
  { label: 'Account Status', value: 'Active' },
];

export default function MyProfile() {
  const { user } = useSelector((s) => s.auth);

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-white">
        <div className="text-center">
          <p className="text-slate-400 mb-4">Please login to view your profile</p>
          <Link to="/login" className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-lg text-sm transition">Sign In</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">My Profile</h1>
          <p className="text-slate-400 text-sm mt-1">View and manage your account information</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Avatar Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4">
              {user.firstName?.[0]}{user.lastName?.[0]}
            </div>
            <h2 className="text-white font-bold text-lg">{user.firstName} {user.lastName}</h2>
            <p className="text-slate-400 text-sm mt-1">{user.email}</p>
            <span className={`mt-3 text-xs px-3 py-1 rounded-full border capitalize font-medium ${ROLE_COLORS[user.role?.toLowerCase()]}`}>
              {user.role?.toLowerCase()}
            </span>
            <div className="flex flex-col gap-2 w-full mt-6">
              <Link to="/dashboard/profile/edit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium py-2 rounded-lg transition text-center">
                Edit Profile
              </Link>
              <Link to="/dashboard/profile/change-password"
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-sm font-medium py-2 rounded-lg transition text-center">
                Change Password
              </Link>
            </div>
          </div>

          {/* Info Card */}
          <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-semibold mb-5">Account Information</h3>
            <div className="flex flex-col divide-y divide-slate-800">
              {INFO_ITEMS(user).map((item) => (
                <div key={item.label} className="flex items-center justify-between py-3.5">
                  <span className="text-slate-400 text-sm">{item.label}</span>
                  <span className="text-slate-200 text-sm font-medium capitalize">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
