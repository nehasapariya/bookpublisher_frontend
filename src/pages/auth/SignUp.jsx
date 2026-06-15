import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { signUp, clearApiResponse } from '../../store/slices/authSlice';
import AuthCard from '../../components/common/AuthCard';
import InputField from '../../components/common/InputField';

const ROLES = ['user', 'author', 'vendor', 'admin'];

export default function SignUp() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, apiResponse } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', role: 'user' });

  useEffect(() => { dispatch(clearApiResponse()); }, [dispatch]);

  useEffect(() => {
    if (!apiResponse) return;
    if (apiResponse.success) {
      toast.success(apiResponse.message);
      navigate('/login');
    } else {
      toast.error(apiResponse.message);
    }
  }, [apiResponse, navigate]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(signUp(form));
  };

  return (
    <AuthCard title="Create an account" subtitle="Join BookPublisher today">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <InputField label="First Name" name="firstName" value={form.firstName} onChange={handleChange} placeholder="John" required />
          <InputField label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} placeholder="Doe" required />
        </div>

        <InputField label="Email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@example.com" required />
        <InputField label="Password" type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••" required />

        <div className="flex flex-col gap-1">
          <label className="text-sm text-slate-400 font-medium">Role</label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg py-2.5 text-sm transition"
        >
          {loading ? 'Creating account...' : 'Create Account'}
        </button>

        <p className="text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-400 hover:text-indigo-300 transition">Sign in</Link>
        </p>
      </form>
    </AuthCard>
  );
}
