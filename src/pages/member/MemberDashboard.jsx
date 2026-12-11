import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/ui/StatCard';
import StatusBadge from '../../components/ui/StatusBadge';
import ActivityTimeline from '../../components/ui/ActivityTimeline';
import { FileText, PlusCircle, User, Clock3, CheckCircle2, CircleDot, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockRequests, mockNotifications } from '../../data/mockData';
import { helpSeekerNav as nav } from '../../constants/navigation';

export default function MemberDashboard() {
  const memberRequests = mockRequests.filter((request) => request.memberId === 'MEM-001');
  const stats = [
    { title: 'Total Requests', value: memberRequests.length, icon: FileText, color: 'primary' },
    { title: 'Pending', value: memberRequests.filter((item) => item.status === 'Pending').length, icon: Clock3, color: 'warning' },
    { title: 'Approved', value: memberRequests.filter((item) => item.status === 'Approved').length, icon: CircleDot, color: 'secondary' },
    { title: 'Completed', value: memberRequests.filter((item) => item.status === 'Completed').length, icon: CheckCircle2, color: 'success' },
  ];
  const timeline = [
    { title: 'Request submitted', description: 'Transportation to Hospital Appointment', time: 'Jan 20, 2025', icon: FileText },
    { title: 'Volunteer assigned', description: 'Emily Torres accepted the assignment', time: 'Jan 22, 2025', icon: User },
    { title: 'Assistance completed', description: 'Completion evidence was verified', time: 'Jan 30, 2025', icon: CheckCircle2, color: 'bg-[#DCFCE7]', iconColor: 'text-[#16A34A]' },
  ];

  return (
    <DashboardLayout navItems={nav} title="Help Seeker Dashboard">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="text-sm text-[#64748B]">Good morning, Sarah</p><h2 className="mt-1 text-2xl font-bold">Your assistance overview</h2></div>
          <Link to="/help-seeker/requests/create" className="flex items-center justify-center gap-2 rounded-lg bg-[#3730A3] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2e2799]"><PlusCircle size={16} /> Create request</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map((stat) => <StatCard key={stat.title} {...stat} />)}</div>
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
          <section className="rounded-xl border border-[#E2E8F0] bg-white shadow-[0_1px_3px_rgba(23,32,51,.06)]">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4"><h3 className="font-semibold">Recent requests</h3><Link to="/help-seeker/requests" className="flex items-center gap-1 text-xs font-semibold text-[#3730A3]">View all <ArrowRight size={13} /></Link></div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm"><thead><tr className="border-b border-[#E2E8F0] text-left"><th className="px-5 py-3 text-xs font-semibold uppercase text-[#64748B]">Request</th><th className="px-5 py-3 text-xs font-semibold uppercase text-[#64748B]">Status</th><th className="px-5 py-3 text-xs font-semibold uppercase text-[#64748B]">Required</th><th className="px-5 py-3" /></tr></thead>
                <tbody className="divide-y divide-[#F1F5F9]">{mockRequests.slice(0, 5).map((request) => <tr key={request.id} className="hover:bg-[#F8FAFC]"><td className="px-5 py-3"><p className="font-medium">{request.title}</p><p className="mt-0.5 text-xs text-[#64748B]">{request.id}</p></td><td className="px-5 py-3"><StatusBadge status={request.status} /></td><td className="whitespace-nowrap px-5 py-3 text-[#64748B]">{request.requiredDate}</td><td className="px-5 py-3"><Link to={`/help-seeker/requests/${request.id}`} className="text-xs font-semibold text-[#3730A3]">Details</Link></td></tr>)}</tbody>
              </table>
            </div>
          </section>
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_3px_rgba(23,32,51,.06)]"><h3 className="font-semibold">Assistance activity</h3><div className="mt-5"><ActivityTimeline items={timeline} /></div></section>
        </div>
        <section className="rounded-xl border border-[#E2E8F0] bg-white p-5"><div className="flex items-center justify-between"><h3 className="font-semibold">Recent notifications</h3><Link to="/help-seeker/notifications" className="text-xs font-semibold text-[#3730A3]">View all</Link></div><div className="mt-3 divide-y divide-[#F1F5F9]">{mockNotifications.slice(0, 3).map((item) => <div key={item.id} className="flex items-start gap-3 py-3"><span className={`mt-1 h-2 w-2 rounded-full ${item.read ? 'bg-[#E2E8F0]' : 'bg-[#3730A3]'}`} /><div><p className="text-sm font-medium">{item.title}</p><p className="mt-0.5 text-xs text-[#64748B]">{item.message}</p></div></div>)}</div></section>
      </div>
    </DashboardLayout>
  );
}
