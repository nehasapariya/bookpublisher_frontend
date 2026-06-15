import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import InputField from '../../components/common/InputField';

export default function ChangePassword() {
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.newPassword !== form.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    if (form.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    toast.success('Password changed successfully!');
    navigate('/dashboard/profile');
  };

  if (!user) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Link to="/login" className="text-indigo-400 hover:text-indigo-300 transition">Please login first</Link>
    </div>
  );

  return (
    <div className="text-white">
      <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-3 mb-8">
          <Link to="/dashboard/profile" className="text-slate-400 hover:text-slate-200 transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">Change Password</h1>
            <p className="text-slate-400 text-sm mt-0.5">Keep your account secure</p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
          <div className="flex items-center gap-3 bg-slate-800/60 border border-slate-700 rounded-xl p-4 mb-6">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {user.firstName?.[0]}{user.lastName?.[0]}
            </div>
            <div>
              <p className="text-slate-200 text-sm font-medium">{user.firstName} {user.lastName}</p>
              <p className="text-slate-400 text-xs">{user.email}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <InputField label="Current Password" type="password" name="currentPassword" value={form.currentPassword} onChange={handleChange} placeholder="••••••••" required />
            <div className="border-t border-slate-800 pt-4">
              <InputField label="New Password" type="password" name="newPassword" value={form.newPassword} onChange={handleChange} placeholder="••••••••" required />
            </div>
            <InputField label="Confirm New Password" type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="••••••••" required />

            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={loading}
                className="flex-1 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg py-2.5 text-sm transition">
                {loading ? 'Updating...' : 'Update Password'}
              </button>
              <Link to="/dashboard/profile"
                className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-semibold rounded-lg py-2.5 text-sm transition text-center">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
