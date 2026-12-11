import { useMemo, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import SearchBar from '../../components/ui/SearchBar';
import FilterDropdown from '../../components/ui/FilterDropdown';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import { adminNav } from '../../constants/adminNav';
import { mockUsers } from '../../data/mockData';

export default function UserManagement() {
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const filtered = useMemo(() => mockUsers.filter((user) => (!role || user.role === role) && `${user.name} ${user.email}`.toLowerCase().includes(search.toLowerCase())), [search, role]);
  const columns = [
    { key: 'name', label: 'User', render: (value, row) => <div><p className="font-medium">{value}</p><p className="mt-0.5 text-xs text-[#64748B]">{row.email}</p></div> },
    { key: 'role', label: 'Role', render: (value) => <span className="capitalize">{value}</span> }, { key: 'joinedDate', label: 'Joined' }, { key: 'requests', label: 'Requests' }, { key: 'status', label: 'Status', render: (value) => <StatusBadge status={value} /> },
  ];
  return (
    <DashboardLayout navItems={adminNav} title="User Management">
      <div className="mx-auto max-w-7xl space-y-5"><div><p className="text-sm text-[#64748B]">Account administration</p><h2 className="mt-1 text-2xl font-bold">User management</h2></div><div className="rounded-xl border border-[#E2E8F0] bg-white"><div className="flex gap-3 border-b border-[#E2E8F0] p-4"><SearchBar value={search} onChange={setSearch} placeholder="Search users..." className="w-72" /><FilterDropdown label="Role" value={role} options={[{ value: 'member', label: 'Member' }, { value: 'volunteer', label: 'Volunteer' }, { value: 'admin', label: 'Administrator' }]} onChange={setRole} /></div><DataTable columns={columns} data={filtered} /></div></div>
    </DashboardLayout>
  );
}
