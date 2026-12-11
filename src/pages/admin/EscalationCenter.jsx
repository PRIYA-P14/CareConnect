import { useMemo, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import FilterDropdown from '../../components/ui/FilterDropdown';
import PriorityBadge from '../../components/ui/PriorityBadge';
import StatusBadge from '../../components/ui/StatusBadge';
import { adminNav } from '../../constants/adminNav';
import { mockEscalations, PRIORITIES } from '../../data/mockData';

export default function EscalationCenter() {
  const [priority, setPriority] = useState('');
  const [level, setLevel] = useState('');
  const rows = useMemo(() => mockEscalations.filter((row) => (!priority || row.priority === priority) && (!level || row.escalationLevel === Number(level))), [priority, level]);
  return (
    <DashboardLayout navItems={adminNav} title="Escalation Center">
      <div className="mx-auto max-w-7xl space-y-5"><div><p className="text-sm text-[#64748B]">Overdue and unresolved requests</p><h2 className="mt-1 text-2xl font-bold">Escalation center</h2></div>
        <div className="flex flex-wrap gap-2 rounded-xl border border-[#E2E8F0] bg-white p-4"><FilterDropdown label="Priority" value={priority} options={PRIORITIES} onChange={setPriority} /><FilterDropdown label="Escalation level" value={level} options={[{ value: '1', label: 'Level 1' }, { value: '2', label: 'Level 2' }]} onChange={setLevel} /></div>
        <div className="grid gap-4">{rows.map((row) => <section key={row.id} className={`rounded-xl border bg-white p-5 ${row.hoursUnassigned >= 168 ? 'border-[#FECACA]' : 'border-[#E2E8F0]'}`}><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div><p className="text-xs font-semibold text-[#64748B]">{row.requestId}</p><h3 className="mt-1 font-semibold">{row.title}</h3></div><div className="flex gap-2"><PriorityBadge priority={row.priority} /><StatusBadge status={row.status} /></div></div><div className="mt-4 grid gap-3 border-t border-[#E2E8F0] pt-4 text-sm sm:grid-cols-3"><div><p className="text-xs text-[#64748B]">Time unassigned</p><p className="mt-1 font-medium">{Math.floor(row.hoursUnassigned / 24)} days</p></div><div><p className="text-xs text-[#64748B]">Escalation level</p><p className="mt-1 font-medium">Level {row.escalationLevel}</p></div><div><p className="text-xs text-[#64748B]">Category</p><p className="mt-1 font-medium">{row.category}</p></div></div></section>)}</div>
      </div>
    </DashboardLayout>
  );
}
