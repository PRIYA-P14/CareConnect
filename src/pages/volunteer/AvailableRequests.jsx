import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import SearchBar from '../../components/ui/SearchBar';
import FilterDropdown from '../../components/ui/FilterDropdown';
import RequestCard from '../../components/ui/RequestCard';
import { mockRequests, CATEGORIES, PRIORITIES } from '../../data/mockData';
import { volunteerNav as nav } from '../../constants/navigation';

export default function AvailableRequests() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [location, setLocation] = useState('');
  const available = useMemo(() => mockRequests.filter((request) => ['Pending', 'Approved'].includes(request.status) && (!category || request.category === category) && (!priority || request.priority === priority) && (!location || request.location.includes(location)) && (!search || `${request.title} ${request.description}`.toLowerCase().includes(search.toLowerCase()))), [search, category, priority, location]);
  return (
    <DashboardLayout navItems={nav} title="Available Requests">
      <div className="mx-auto max-w-7xl space-y-5">
        <div><p className="text-sm text-[#64748B]">Request discovery</p><h2 className="mt-1 text-2xl font-bold">Available requests</h2></div>
        <div className="flex flex-col gap-3 rounded-xl border border-[#E2E8F0] bg-white p-4 lg:flex-row lg:items-center"><SearchBar value={search} onChange={setSearch} placeholder="Search requests..." className="lg:w-72" /><div className="flex flex-wrap gap-2"><FilterDropdown label="Category" value={category} options={CATEGORIES} onChange={setCategory} /><FilterDropdown label="Priority" value={priority} options={PRIORITIES} onChange={setPriority} /><FilterDropdown label="District" value={location} options={['District 1','District 2','District 3','District 4','District 5','District 7']} onChange={setLocation} /></div></div>
        {available.length ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{available.map((request) => <RequestCard key={request.id} request={request} action={<Link to={`/volunteer/tasks/${request.id}`} className="block w-full rounded-lg bg-[#3730A3] px-3 py-2 text-center text-xs font-semibold text-white">View details</Link>} />)}</div> : <div className="rounded-xl border border-[#E2E8F0] bg-white p-10 text-center text-sm text-[#64748B]">No requests match these filters.</div>}
      </div>
    </DashboardLayout>
  );
}
