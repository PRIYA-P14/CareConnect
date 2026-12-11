import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import FormInput from '../../components/ui/FormInput';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { helpSeekerNav as nav } from '../../constants/navigation';

export default function MemberProfile() {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [profile, setProfile] = useState({ name: user?.name || 'Sarah Johnson', email: user?.email || 'member@demo.com', phone: '+1 555-0108', location: 'Maple Street, District 4' });
  const update = (field) => (event) => setProfile((current) => ({ ...current, [field]: event.target.value }));
  return (
    <DashboardLayout navItems={nav} title="My Profile">
      <div className="mx-auto max-w-4xl space-y-5">
        <div><p className="text-sm text-[#64748B]">Account information</p><h2 className="mt-1 text-2xl font-bold">My profile</h2></div>
        <form onSubmit={(event) => { event.preventDefault(); addToast('Profile updated.', 'success'); }} className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
          <div className="flex items-center gap-4 border-b border-[#E2E8F0] pb-5"><div className="grid h-16 w-16 place-items-center rounded-full bg-[#EEF2FF] text-lg font-bold text-[#3730A3]">{profile.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</div><div><p className="font-semibold">{profile.name}</p><p className="mt-1 text-sm capitalize text-[#64748B]">Community member</p></div></div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2"><FormInput label="Full name" value={profile.name} onChange={update('name')} /><FormInput label="Email address" type="email" value={profile.email} onChange={update('email')} /><FormInput label="Phone number" value={profile.phone} onChange={update('phone')} /><FormInput label="Location" value={profile.location} onChange={update('location')} /></div>
          <div className="mt-6 flex justify-end border-t border-[#E2E8F0] pt-5"><button type="submit" className="rounded-lg bg-[#3730A3] px-5 py-2.5 text-sm font-semibold text-white">Save changes</button></div>
        </form>
      </div>
    </DashboardLayout>
  );
}
