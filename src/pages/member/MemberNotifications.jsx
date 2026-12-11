import { useState } from 'react';
import { Check } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { mockNotifications } from '../../data/mockData';
import { helpSeekerNav as nav } from '../../constants/navigation';

export default function MemberNotifications() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const markAll = () => setNotifications((items) => items.map((item) => ({ ...item, read: true })));
  return (
    <DashboardLayout navItems={nav} title="Notifications">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-end justify-between"><div><p className="text-sm text-[#64748B]">Updates and reminders</p><h2 className="mt-1 text-2xl font-bold">Notifications</h2></div><button onClick={markAll} className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm font-semibold text-[#64748B]"><Check size={15} /> Mark all read</button></div>
        <div className="mt-6 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
          {notifications.map((item) => (
            <button key={item.id} onClick={() => setNotifications((items) => items.map((entry) => entry.id === item.id ? { ...entry, read: true } : entry))} className={`flex w-full gap-3 border-b border-[#F1F5F9] px-5 py-4 text-left last:border-b-0 ${item.read ? '' : 'bg-[#F8FAFC]'}`}>
              <span className={`mt-1.5 h-2 w-2 flex-none rounded-full ${item.read ? 'bg-[#E2E8F0]' : 'bg-[#3730A3]'}`} />
              <div><p className="text-sm font-semibold">{item.title}</p><p className="mt-1 text-sm text-[#64748B]">{item.message}</p><p className="mt-2 text-xs text-[#64748B]">{item.time}</p></div>
            </button>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
