import { Search, CheckCircle2, Star, Clock3, ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/ui/StatCard';
import RequestCard from '../../components/ui/RequestCard';
import StatusBadge from '../../components/ui/StatusBadge';
import { mockRequests } from '../../data/mockData';
import { volunteerNav as nav } from '../../constants/navigation';

export default function VolunteerDashboard() {
  const available = mockRequests.filter((request) => request.status === 'Pending' || request.status === 'Approved');
  return (
    <DashboardLayout navItems={nav} title="Volunteer Dashboard">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm text-[#64748B]">Good morning, Emily</p><h2 className="mt-1 text-2xl font-bold">Your volunteer overview</h2></div><Link to="/volunteer/requests" className="flex items-center justify-center gap-2 rounded-lg bg-[#3730A3] px-4 py-2.5 text-sm font-semibold text-white"><Search size={16} /> Find requests</Link></div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Total Contributions" value="24" icon={CheckCircle2} color="success" />
          <StatCard title="Active Assignments" value="3" icon={Clock3} color="secondary" />
          <StatCard title="Completed Tasks" value="24" icon={ClipboardList} color="primary" />
          <StatCard title="Volunteer Rating" value="4.9" icon={Star} color="warning" />
        </div>
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
          <section>
            <div className="mb-3 flex items-center justify-between"><h3 className="font-semibold">Recommended requests</h3><Link to="/volunteer/requests" className="text-xs font-semibold text-[#3730A3]">View all</Link></div>
            <div className="grid gap-4 md:grid-cols-2">{available.slice(0, 4).map((request) => <RequestCard key={request.id} request={request} onClick={() => undefined} action={<Link to={`/volunteer/tasks/${request.id}`} className="block text-center rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs font-semibold text-[#3730A3] hover:bg-[#EEF2FF]">View details</Link>} />)}</div>
          </section>
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-5"><h3 className="font-semibold">Upcoming assignments</h3><div className="mt-4 space-y-3">{mockRequests.filter((request) => request.assignedVolunteer?.name === 'Emily Torres').map((request) => <div key={request.id} className="rounded-lg border border-[#E2E8F0] p-3"><div className="flex items-start justify-between gap-2"><p className="text-sm font-medium">{request.title}</p><StatusBadge status={request.status} /></div><p className="mt-2 text-xs text-[#64748B]">Due {request.requiredDate}</p></div>)}</div></section>
        </div>
      </div>
    </DashboardLayout>
  );
}
