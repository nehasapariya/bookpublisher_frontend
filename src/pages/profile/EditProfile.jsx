import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { updateProfile } from '../../store/slices/authSlice';
import InputField from '../../components/common/InputField';

export default function EditProfile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);

  const [form, setForm] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    bio: user?.bio || '',
    phone: user?.phone || '',
    location: user?.location || '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    dispatch(updateProfile(form));
    setLoading(false);
    toast.success('Profile updated successfully!');
    navigate('/dashboard/profile');
  };

  if (!user) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Link to="/login" className="text-indigo-400 hover:text-indigo-300 transition">Please login first</Link>
    </div>
  );

  return (
    <div className="text-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-3 mb-8">
          <Link to="/dashboard/profile" className="text-slate-400 hover:text-slate-200 transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">Edit Profile</h1>
            <p className="text-slate-400 text-sm mt-0.5">Update your personal information</p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
          {/* Avatar */}
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-800">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
              {user.firstName?.[0]}{user.lastName?.[0]}
            </div>
            <div>
              <p className="text-white font-medium">{user.firstName} {user.lastName}</p>
              <p className="text-slate-400 text-sm capitalize">{user.role?.toLowerCase()}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <InputField label="First Name" name="firstName" value={form.firstName} onChange={handleChange} required />
              <InputField label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} required />
            </div>
            <InputField label="Email Address" type="email" name="email" value={form.email} onChange={handleChange} required />
            <InputField label="Phone Number" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
            <InputField label="Location" name="location" value={form.location} onChange={handleChange} placeholder="New York, USA" />
            <div className="flex flex-col gap-1">
              <label className="text-sm text-slate-400 font-medium">Bio</label>
              <textarea name="bio" value={form.bio} onChange={handleChange} rows={3} placeholder="Tell us a little about yourself..."
                className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition resize-none" />
            </div>

            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={loading}
                className="flex-1 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg py-2.5 text-sm transition">
                {loading ? 'Saving...' : 'Save Changes'}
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
