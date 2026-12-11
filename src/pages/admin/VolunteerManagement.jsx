import { useMemo, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import SearchBar from '../../components/ui/SearchBar';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import { adminNav } from '../../constants/adminNav';
import { mockVolunteers } from '../../data/mockData';

export default function VolunteerManagement() {
  const [search, setSearch] = useState('');
  const filtered = useMemo(() => mockVolunteers.filter((volunteer) => `${volunteer.name} ${volunteer.location} ${volunteer.skills.join(' ')}`.toLowerCase().includes(search.toLowerCase())), [search]);
  const columns = [
    { key: 'name', label: 'Volunteer', render: (value, row) => <div><p className="font-medium">{value}</p><p className="mt-0.5 text-xs text-[#64748B]">{row.email}</p></div> },
    { key: 'location', label: 'Location' }, { key: 'skills', label: 'Skills', render: (value) => value.slice(0, 3).join(', ') }, { key: 'activeAssignments', label: 'Active' }, { key: 'completedTasks', label: 'Completed' }, { key: 'status', label: 'Status', render: (value) => <StatusBadge status={value} /> },
  ];
  return (
    <DashboardLayout navItems={adminNav} title="Volunteer Management">
      <div className="mx-auto max-w-7xl space-y-5"><div><p className="text-sm text-[#64748B]">Volunteer directory</p><h2 className="mt-1 text-2xl font-bold">Volunteer management</h2></div><div className="rounded-xl border border-[#E2E8F0] bg-white"><div className="border-b border-[#E2E8F0] p-4"><SearchBar value={search} onChange={setSearch} placeholder="Search volunteers..." className="max-w-md" /></div><DataTable columns={columns} data={filtered} /></div></div>
    </DashboardLayout>
  );
}
