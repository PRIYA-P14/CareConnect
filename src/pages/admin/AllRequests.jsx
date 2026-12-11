import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import SearchBar from '../../components/ui/SearchBar';
import FilterDropdown from '../../components/ui/FilterDropdown';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import PriorityBadge from '../../components/ui/PriorityBadge';
import Pagination from '../../components/ui/Pagination';
import ConfirmationDialog from '../../components/ui/ConfirmationDialog';
import { adminNav } from '../../constants/adminNav';
import { mockRequests, CATEGORIES, PRIORITIES, STATUSES } from '../../data/mockData';

export default function AllRequests() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [page, setPage] = useState(1);
  const [confirm, setConfirm] = useState(null);
  const filtered = useMemo(() => mockRequests.filter((request) => (!status || request.status === status) && (!category || request.category === category) && (!priority || request.priority === priority) && (!search || `${request.id} ${request.title} ${request.memberName}`.toLowerCase().includes(search.toLowerCase()))), [search, status, category, priority]);
  const columns = [
    { key: 'title', label: 'Request', render: (value, row) => <div><p className="font-medium">{value}</p><p className="mt-0.5 text-xs text-[#64748B]">{row.id} • {row.memberName}</p></div> },
    { key: 'category', label: 'Category' }, { key: 'priority', label: 'Priority', render: (value) => <PriorityBadge priority={value} /> }, { key: 'status', label: 'Status', render: (value) => <StatusBadge status={value} /> },
    { key: 'requiredDate', label: 'Required' },
    { key: 'actions', label: 'Actions', render: (_, row) => <div className="flex gap-2"><Link to={`/member/requests/${row.id}`} className="text-xs font-semibold text-[#3730A3]">View</Link><button onClick={() => setConfirm({ title: 'Approve request', message: `Approve ${row.id}?`, row })} className="text-xs font-semibold text-[#16A34A]">Approve</button><button onClick={() => setConfirm({ title: 'Reject request', message: `Reject ${row.id}?`, row })} className="text-xs font-semibold text-[#DC2626]">Reject</button></div> },
  ];
  return (
    <DashboardLayout navItems={adminNav} title="All Requests">
      <div className="mx-auto max-w-[1500px] space-y-5"><div><p className="text-sm text-[#64748B]">Request operations</p><h2 className="mt-1 text-2xl font-bold">All requests</h2></div>
        <div className="rounded-xl border border-[#E2E8F0] bg-white"><div className="flex flex-col gap-3 border-b border-[#E2E8F0] p-4 xl:flex-row xl:items-center"><SearchBar value={search} onChange={setSearch} placeholder="Search requests or members..." className="xl:w-72" /><div className="flex flex-wrap gap-2"><FilterDropdown label="Status" value={status} options={STATUSES} onChange={setStatus} /><FilterDropdown label="Category" value={category} options={CATEGORIES} onChange={setCategory} /><FilterDropdown label="Priority" value={priority} options={PRIORITIES} onChange={setPriority} /></div></div><DataTable columns={columns} data={filtered} /><div className="px-4"><Pagination page={page} totalPages={1} onPageChange={setPage} /></div></div>
      </div>
      <ConfirmationDialog isOpen={!!confirm} title={confirm?.title} message={confirm?.message} confirmLabel={confirm?.title === 'Reject request' ? 'Reject' : 'Approve'} variant={confirm?.title === 'Reject request' ? 'danger' : 'primary'} onClose={() => setConfirm(null)} onConfirm={() => setConfirm(null)} />
    </DashboardLayout>
  );
}
