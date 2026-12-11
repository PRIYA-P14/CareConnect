import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import FormInput from '../../components/ui/FormInput';
import { useToast } from '../../context/ToastContext';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (password.length < 8) return setError('Use at least 8 characters.');
    if (password !== confirmPassword) return setError('Passwords do not match.');
    addToast('Password reset successfully.', 'success');
    navigate('/login');
  };

  return (
    <AuthLayout title="Choose a new password" subtitle="Use a strong password that you do not use elsewhere.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput label="New password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        <FormInput label="Confirm new password" type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required />
        {error && <p className="text-xs text-[#DC2626]">{error}</p>}
        <button type="submit" className="w-full rounded-lg bg-[#3730A3] px-4 py-3 text-sm font-semibold text-white">Reset password</button>
        <Link to="/login" className="block text-center text-sm font-medium text-[#64748B]">Back to sign in</Link>
      </form>
    </AuthLayout>
  );
}
