import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { login, clearApiResponse } from '../../store/slices/authSlice';
import AuthCard from '../../components/common/AuthCard';
import InputField from '../../components/common/InputField';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, apiResponse } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ email: '', password: '' });

  useEffect(() => { dispatch(clearApiResponse()); }, [dispatch]);

  useEffect(() => {
    if (!apiResponse) return;
    if (apiResponse.success) {
      toast.success(apiResponse.message);
      const role = apiResponse.user?.role?.toLowerCase();
      const roleHome = role === 'user' ? '/dashboard/user'
        : role === 'author' ? '/dashboard/author'
        : role === 'vendor' ? '/dashboard/vendor'
        : '/dashboard';
      navigate(roleHome, { replace: true });
    } else {
      toast.error(apiResponse.message);
    }
  }, [apiResponse, navigate]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(form));
  };

  return (
    <AuthCard title="Welcome back" subtitle="Sign in to your account">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <InputField label="Email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@example.com" required />
        <InputField label="Password" type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••" required />

        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-sm text-indigo-400 hover:text-indigo-300 transition">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg py-2.5 text-sm transition"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <p className="text-center text-sm text-slate-500">
          Don't have an account?{' '}
          <Link to="/signup" className="text-indigo-400 hover:text-indigo-300 transition">Sign up</Link>
        </p>
      </form>
    </AuthCard>
  );
}
