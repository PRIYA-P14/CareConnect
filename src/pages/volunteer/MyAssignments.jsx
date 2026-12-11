import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, XCircle } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatusBadge from '../../components/ui/StatusBadge';
import PriorityBadge from '../../components/ui/PriorityBadge';
import ConfirmationDialog from '../../components/ui/ConfirmationDialog';
import { mockRequests } from '../../data/mockData';
import { volunteerNav as nav } from '../../constants/navigation';

export default function MyAssignments() {
  const [tab, setTab] = useState('Active');
  const [confirm, setConfirm] = useState(null);
  const active = mockRequests.filter((request) => request.status === 'Active' || request.status === 'Approved');
  const completed = mockRequests.filter((request) => request.status === 'Completed');
  const rows = tab === 'Active' ? active : completed;
  return (
    <DashboardLayout navItems={nav} title="My Assignments">
      <div className="mx-auto max-w-6xl space-y-5">
        <div><p className="text-sm text-[#64748B]">Assignments and task status</p><h2 className="mt-1 text-2xl font-bold">My assignments</h2></div>
        <div className="flex gap-1 border-b border-[#E2E8F0]">{['Active','Completed'].map((item) => <button key={item} onClick={() => setTab(item)} className={`px-4 py-2.5 text-sm font-medium ${tab === item ? 'border-b-2 border-[#3730A3] text-[#3730A3]' : 'text-[#64748B]'}`}>{item}</button>)}</div>
        <div className="grid gap-4">{rows.map((request) => <section key={request.id} className="rounded-xl border border-[#E2E8F0] bg-white p-5"><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div><p className="text-xs text-[#64748B]">{request.id}</p><h3 className="mt-1 font-semibold">{request.title}</h3><p className="mt-1 text-sm text-[#64748B]">{request.location}</p></div><div className="flex gap-2"><PriorityBadge priority={request.priority} /><StatusBadge status={request.status} /></div></div>{tab === 'Active' && <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-4"><Link to={`/volunteer/tasks/${request.id}`} className="rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs font-semibold text-[#3730A3]">Open task</Link><button onClick={() => setConfirm({ title: 'Accept assignment', request, message: 'Confirm that you can complete this assistance task.' })} className="flex items-center gap-1.5 rounded-lg bg-[#3730A3] px-3 py-2 text-xs font-semibold text-white"><CheckCircle2 size={14} /> Accept</button><button onClick={() => setConfirm({ title: 'Reject assignment', request, message: 'Confirm that you do not want to accept this task.' })} className="flex items-center gap-1.5 rounded-lg border border-[#FECACA] px-3 py-2 text-xs font-semibold text-[#DC2626]"><XCircle size={14} /> Reject</button></div>}</section>)}</div>
      </div>
      <ConfirmationDialog isOpen={!!confirm} title={confirm?.title} message={confirm?.message} confirmLabel={confirm?.title === 'Reject assignment' ? 'Reject' : 'Accept'} variant={confirm?.title === 'Reject assignment' ? 'danger' : 'primary'} onClose={() => setConfirm(null)} onConfirm={() => setConfirm(null)} />
    </DashboardLayout>
  );
}
