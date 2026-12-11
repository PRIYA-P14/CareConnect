import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import SearchBar from '../../components/ui/SearchBar';
import FilterDropdown from '../../components/ui/FilterDropdown';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import PriorityBadge from '../../components/ui/PriorityBadge';
import Pagination from '../../components/ui/Pagination';
import { mockRequests, CATEGORIES, STATUSES } from '../../data/mockData';
import { helpSeekerNav as nav } from '../../constants/navigation';

export default function MyRequests() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => mockRequests.filter((item) => (!status || item.status === status) && (!category || item.category === category) && (!search || `${item.title} ${item.id} ${item.location}`.toLowerCase().includes(search.toLowerCase()))), [search, status, category]);
  const columns = [
    { key: 'title', label: 'Request', render: (value, row) => <div><p className="font-medium">{value}</p><p className="mt-0.5 text-xs text-[#64748B]">{row.id}</p></div> },
    { key: 'category', label: 'Category' },
    { key: 'priority', label: 'Priority', render: (value) => <PriorityBadge priority={value} /> },
    { key: 'status', label: 'Status', render: (value) => <StatusBadge status={value} /> },
    { key: 'requiredDate', label: 'Required date' },
    { key: 'actions', label: '', render: (_, row) => <Link to={`/help-seeker/requests/${row.id}`} className="text-xs font-semibold text-[#3730A3]">View details</Link> },
  ];
  return (
    <DashboardLayout navItems={nav} title="My Requests">
      <div className="mx-auto max-w-7xl space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm text-[#64748B]">Assistance requests</p><h2 className="mt-1 text-2xl font-bold">My requests</h2></div><Link to="/help-seeker/requests/create" className="flex items-center justify-center gap-2 rounded-lg bg-[#3730A3] px-4 py-2.5 text-sm font-semibold text-white"><PlusCircle size={16} /> New request</Link></div>
        <div className="rounded-xl border border-[#E2E8F0] bg-white">
          <div className="flex flex-col gap-3 border-b border-[#E2E8F0] p-4 lg:flex-row lg:items-center"><SearchBar value={search} onChange={setSearch} placeholder="Search requests..." className="lg:w-72" /><div className="flex flex-wrap gap-2"><FilterDropdown label="All statuses" value={status} options={STATUSES} onChange={setStatus} /><FilterDropdown label="All categories" value={category} options={CATEGORIES} onChange={setCategory} /></div></div>
          <DataTable columns={columns} data={filtered} emptyMessage="No requests match these filters" />
          <div className="px-4"><Pagination page={page} totalPages={1} onPageChange={setPage} /></div>
        </div>
      </div>
    </DashboardLayout>
  );
}
