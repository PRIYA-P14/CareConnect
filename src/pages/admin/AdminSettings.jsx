import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import FormInput from '../../components/ui/FormInput';
import { adminNav } from '../../constants/adminNav';
import { useToast } from '../../context/ToastContext';

export default function AdminSettings() {
  const [organization, setOrganization] = useState('CommunityConnect');
  const [email, setEmail] = useState('admin@communityconnect.org');
  const { addToast } = useToast();
  return (
    <DashboardLayout navItems={adminNav} title="Settings">
      <div className="mx-auto max-w-3xl space-y-5"><div><p className="text-sm text-[#64748B]">Platform configuration</p><h2 className="mt-1 text-2xl font-bold">Settings</h2></div><form onSubmit={(event) => { event.preventDefault(); addToast('Settings saved.', 'success'); }} className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"><div className="grid gap-5 sm:grid-cols-2"><FormInput label="Organization name" value={organization} onChange={(event) => setOrganization(event.target.value)} /><FormInput label="Operations email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></div><div className="mt-6 flex justify-end border-t border-[#E2E8F0] pt-5"><button type="submit" className="rounded-lg bg-[#3730A3] px-5 py-2.5 text-sm font-semibold text-white">Save settings</button></div></form></div>
    </DashboardLayout>
  );
}
