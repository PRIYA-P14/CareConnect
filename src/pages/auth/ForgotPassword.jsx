import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import AuthLayout from '../../components/layout/AuthLayout';
import FormInput from '../../components/ui/FormInput';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  return (
    <AuthLayout title="Reset your password" subtitle="Enter the email associated with your account.">
      {submitted ? (
        <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-5">
          <CheckCircle2 className="text-[#16A34A]" size={22} />
          <p className="mt-3 font-semibold">Reset instructions prepared</p>
          <p className="mt-1 text-sm leading-6 text-[#64748B]">If an account exists for {email}, password reset instructions would be sent there.</p>
          <Link to="/login" className="mt-4 inline-block text-sm font-semibold text-[#3730A3]">Return to sign in</Link>
        </div>
      ) : (
        <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} className="space-y-4">
          <FormInput label="Email address" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required />
          <button type="submit" className="w-full rounded-lg bg-[#3730A3] px-4 py-3 text-sm font-semibold text-white">Send reset instructions</button>
          <Link to="/login" className="block text-center text-sm font-medium text-[#64748B] hover:text-[#172033]">Back to sign in</Link>
        </form>
      )}
    </AuthLayout>
  );
}
