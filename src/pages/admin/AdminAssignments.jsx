import DashboardLayout from '../../components/layout/DashboardLayout';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import { adminNav } from '../../constants/adminNav';
import { mockRequests } from '../../data/mockData';

export default function AdminAssignments() {
  const rows = mockRequests.filter((request) => request.assignedVolunteer);
  const columns = [
    { key: 'title', label: 'Request', render: (value, row) => <div><p className="font-medium">{value}</p><p className="mt-0.5 text-xs text-[#64748B]">{row.id}</p></div> },
    { key: 'assignedVolunteer', label: 'Volunteer', render: (value) => value?.name || 'Unassigned' },
    { key: 'requiredDate', label: 'Required date' },
    { key: 'status', label: 'Status', render: (value) => <StatusBadge status={value} /> },
  ];
  return (
    <DashboardLayout navItems={adminNav} title="Assignments">
      <div className="mx-auto max-w-7xl space-y-5"><div><p className="text-sm text-[#64748B]">Volunteer assignments</p><h2 className="mt-1 text-2xl font-bold">Assignments</h2></div><div className="rounded-xl border border-[#E2E8F0] bg-white"><DataTable columns={columns} data={rows} /></div></div>
    </DashboardLayout>
  );
}
