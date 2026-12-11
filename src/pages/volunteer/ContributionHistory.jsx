import { History, Award, CheckCircle2 } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import StatCard from '../../components/ui/StatCard';
import { mockRequests } from '../../data/mockData';
import { volunteerNav as nav } from '../../constants/navigation';

export default function ContributionHistory() {
  const completed = mockRequests.filter((request) => request.status === 'Completed');
  const columns = [
    { key: 'title', label: 'Task', render: (value, row) => <div><p className="font-medium">{value}</p><p className="mt-0.5 text-xs text-[#64748B]">{row.id}</p></div> },
    { key: 'category', label: 'Category' }, { key: 'requiredDate', label: 'Completed date' }, { key: 'location', label: 'Location' }, { key: 'status', label: 'Status', render: (value) => <StatusBadge status={value} /> },
  ];
  return (
    <DashboardLayout navItems={nav} title="Contribution History">
      <div className="mx-auto max-w-6xl space-y-5">
        <div><p className="text-sm text-[#64748B]">Community impact</p><h2 className="mt-1 text-2xl font-bold">Contribution history</h2></div>
        <div className="grid gap-4 sm:grid-cols-3"><StatCard title="Completed tasks" value="24" icon={CheckCircle2} color="success" /><StatCard title="Volunteer rating" value="4.9" icon={Award} color="warning" /><StatCard title="Community hours" value="86" icon={History} color="primary" /></div>
        <div className="rounded-xl border border-[#E2E8F0] bg-white"><DataTable columns={columns} data={completed.length ? completed : mockRequests.slice(3, 4)} emptyMessage="No completed tasks yet" /></div>
      </div>
    </DashboardLayout>
  );
}
