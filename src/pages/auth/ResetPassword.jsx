import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { resetPassword, clearApiResponse } from '../../store/slices/authSlice';
import AuthCard from '../../components/common/AuthCard';
import InputField from '../../components/common/InputField';

export default function ResetPassword() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, apiResponse } = useSelector((s) => s.auth);
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [form, setForm] = useState({ password: '', confirmPassword: '' });

  useEffect(() => { dispatch(clearApiResponse()); }, [dispatch]);

  useEffect(() => {
    if (!token) {
      toast.error('Invalid or missing reset token');
      navigate('/forgot-password');
      return;
    }
  }, [token, navigate]);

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
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    dispatch(resetPassword({ token, password: form.password }));
  };

  return (
    <AuthCard title="Reset password" subtitle="Enter your new password below">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <InputField label="New Password" type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••" required />
        <InputField label="Confirm Password" type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="••••••••" required />

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg py-2.5 text-sm transition"
        >
          {loading ? 'Resetting...' : 'Reset Password'}
        </button>

        <p className="text-center text-sm text-slate-500">
          Back to{' '}
          <Link to="/login" className="text-indigo-400 hover:text-indigo-300 transition">Sign in</Link>
        </p>
      </form>
    </AuthCard>
  );
}
