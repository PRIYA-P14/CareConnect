import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import FormInput from '../../components/ui/FormInput';
import StatusBadge from '../../components/ui/StatusBadge';
import { adminNav } from '../../constants/adminNav';
import { mockRequests } from '../../data/mockData';
import { Plus, Trash2 } from 'lucide-react';

export default function RequestBreakdown() {
  const request = mockRequests[2];
  const [subtasks, setSubtasks] = useState(request.subtasks);
  const [title, setTitle] = useState('');
  const addSubtask = () => {
    if (!title.trim()) return;
    setSubtasks((items) => [...items, { id: `SUB-${Date.now()}`, title: title.trim(), status: 'Pending', assignedVolunteer: null }]);
    setTitle('');
  };
  return (
    <DashboardLayout navItems={adminNav} title="Request Breakdown">
      <div className="mx-auto max-w-6xl space-y-5"><div><p className="text-sm text-[#64748B]">Smart request breakdown</p><h2 className="mt-1 text-2xl font-bold">Request subtasks</h2></div>
        <div className="grid gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-5"><p className="text-xs font-semibold text-[#64748B]">{request.id}</p><h3 className="mt-1 font-semibold">{request.title}</h3><p className="mt-3 text-sm leading-6 text-[#64748B]">{request.description}</p><div className="mt-5 border-t border-[#E2E8F0] pt-4 text-sm"><p className="text-[#64748B]">Location</p><p className="mt-1 font-medium">{request.location}</p></div></section>
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-5"><h3 className="font-semibold">Subtasks</h3><div className="mt-4 flex gap-2"><FormInput value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Add a subtask" className="flex-1" /><button onClick={addSubtask} className="mt-[22px] h-9 rounded-lg bg-[#3730A3] px-3 text-white"><Plus size={16} /></button></div><div className="mt-4 space-y-2">{subtasks.map((subtask) => <div key={subtask.id} className="flex items-center gap-3 rounded-lg border border-[#E2E8F0] p-3"><div className="flex-1"><p className="text-sm font-medium">{subtask.title}</p><p className="mt-0.5 text-xs text-[#64748B]">{subtask.assignedVolunteer || 'Unassigned'}</p></div><StatusBadge status={subtask.status} /><button onClick={() => setSubtasks((items) => items.filter((item) => item.id !== subtask.id))} className="rounded-lg p-2 text-[#DC2626] hover:bg-[#FEE2E2]" aria-label="Remove subtask"><Trash2 size={15} /></button></div>)}</div></section>
        </div>
      </div>
    </DashboardLayout>
  );
}
