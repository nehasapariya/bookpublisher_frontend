import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { forgotPassword, clearApiResponse } from '../../store/slices/authSlice';
import AuthCard from '../../components/common/AuthCard';
import InputField from '../../components/common/InputField';

export default function ForgotPassword() {
  const dispatch = useDispatch();
  const { loading, apiResponse } = useSelector((s) => s.auth);
  const [email, setEmail] = useState('');

  useEffect(() => { dispatch(clearApiResponse()); }, [dispatch]);

  useEffect(() => {
    if (!apiResponse) return;
    if (apiResponse.success) toast.success(apiResponse.message);
    else toast.error(apiResponse.message);
  }, [apiResponse]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(forgotPassword({ email }));
  };

  return (
    <AuthCard title="Forgot password?" subtitle="Enter your email and we'll send you a reset link">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <InputField
          label="Email"
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="john@example.com"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg py-2.5 text-sm transition"
        >
          {loading ? 'Sending...' : 'Send Reset Link'}
        </button>

        <p className="text-center text-sm text-slate-500">
          Remember your password?{' '}
          <Link to="/login" className="text-indigo-400 hover:text-indigo-300 transition">Sign in</Link>
        </p>
      </form>
    </AuthCard>
  );
}
