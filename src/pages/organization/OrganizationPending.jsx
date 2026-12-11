import { LogOut, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROLE_LABELS } from '../../constants/roles';

export default function OrganizationPending() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <main className="grid min-h-screen place-items-center bg-[#F8FAFC] p-5">
      <section className="w-full max-w-xl rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-[0_8px_24px_rgba(23,32,51,.06)] sm:p-9">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#EEF2FF] text-[#3730A3]"><ShieldCheck size={23} /></div>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-[#3730A3]">{ROLE_LABELS[user?.role]}</p>
        <h1 className="mt-2 text-2xl font-bold">Organization verification in progress</h1>
        <p className="mt-3 text-sm leading-6 text-[#64748B]">
          The application for <strong className="text-[#172033]">{user?.organizationName || 'your organization'}</strong> is recorded as pending in this local demo. Coordinator tools become available after an administrator verifies the organization.
        </p>
        <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <p className="text-xs font-medium text-[#64748B]">Application reference</p>
          <p className="mt-1 text-sm font-semibold text-[#172033]">{user?.organizationId || user?.id}</p>
          <p className="mt-3 text-xs text-[#64748B]">This frontend does not send the application for real review.</p>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button onClick={() => navigate('/')} className="flex-1 rounded-lg border border-[#E2E8F0] px-4 py-2.5 text-sm font-semibold text-[#64748B]">Return to home</button>
          <button onClick={() => { logout(); navigate('/login'); }} className="flex items-center justify-center gap-2 rounded-lg bg-[#3730A3] px-4 py-2.5 text-sm font-semibold text-white"><LogOut size={15} /> Sign out</button>
        </div>
      </section>
    </main>
  );
}
