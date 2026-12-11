import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import AuthLayout from '../../components/layout/AuthLayout';
import FormInput from '../../components/ui/FormInput';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Enter both your email and password.');
      return;
    }
    const result = login(email.trim(), password);
    if (!result.success) {
      setError(result.message);
      return;
    }
    addToast('Signed in successfully.', 'success');
    navigate(result.destination);
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to manage community support.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput label="Email address" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required error={error && !email ? 'Email is required.' : ''} />
        <div className="relative">
          <FormInput label="Password" type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required error={error && !password ? 'Password is required.' : ''} />
          <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-[38px] text-[#64748B]" aria-label={showPassword ? 'Hide password' : 'Show password'}>
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {error && email && password && <p className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-xs text-[#DC2626]">{error}</p>}
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-[#64748B]"><input type="checkbox" className="h-4 w-4 accent-[#3730A3]" /> Remember me</label>
          <Link to="/forgot-password" className="font-medium text-[#3730A3] hover:underline">Forgot password?</Link>
        </div>
        <button type="submit" className="w-full rounded-lg bg-[#3730A3] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#2e2799]">Sign in</button>
      </form>
      <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-white p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">Demo accounts</p>
        <div className="mt-2 grid gap-1 text-xs text-[#64748B] sm:grid-cols-2">
          <span>Super Admin: admin@demo.com</span>
          <span>Help Seeker: member@demo.com</span>
          <span>NGO: ngo@demo.com</span>
          <span>College: college@demo.com</span>
          <span>Corporate: corporate@demo.com</span>
          <span>Volunteer: volunteer@demo.com</span>
          <span>Donor: donor@demo.com</span>
        </div>
        <p className="mt-2 text-[11px] text-[#64748B]">Demo account passwords are not validated. New organization signups remain pending verification.</p>
      </div>
      <p className="mt-6 text-center text-sm text-[#64748B]">New to CommunityConnect? <Link to="/register" className="font-semibold text-[#3730A3] hover:underline">Create an account</Link></p>
    </AuthLayout>
  );
}
