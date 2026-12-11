import { useParams, Link } from 'react-router-dom';
import { FileText, MapPin, UserRound, ArrowLeft } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatusBadge from '../../components/ui/StatusBadge';
import PriorityBadge from '../../components/ui/PriorityBadge';
import ActivityTimeline from '../../components/ui/ActivityTimeline';
import { mockRequests } from '../../data/mockData';
import { helpSeekerNav as nav } from '../../constants/navigation';

export default function RequestDetail() {
  const { id } = useParams();
  const request = mockRequests.find((item) => item.id === id) || mockRequests[0];
  const timeline = [
    { title: 'Request submitted', description: 'The request was received for review.', time: request.submittedDate, icon: FileText },
    { title: 'Administrative review', description: 'The request is being validated.', time: 'Next step', icon: UserRound },
    { title: 'Volunteer assignment', description: request.assignedVolunteer ? `${request.assignedVolunteer.name} assigned` : 'No volunteer assigned yet', time: 'Pending', icon: MapPin },
  ];
  return (
    <DashboardLayout navItems={nav} title="Request Details">
      <div className="mx-auto max-w-6xl space-y-5">
        <Link to="/help-seeker/requests" className="inline-flex items-center gap-2 text-sm font-medium text-[#64748B] hover:text-[#172033]"><ArrowLeft size={15} /> Back to requests</Link>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div><p className="text-xs font-semibold text-[#64748B]">{request.id}</p><h1 className="mt-1 text-2xl font-bold">{request.title}</h1></div><div className="flex gap-2"><StatusBadge status={request.status} /><PriorityBadge priority={request.priority} /></div></div>
            <div className="mt-6 grid gap-4 border-y border-[#E2E8F0] py-5 sm:grid-cols-3"><div><p className="text-xs text-[#64748B]">Category</p><p className="mt-1 text-sm font-medium">{request.category}</p></div><div><p className="text-xs text-[#64748B]">Location</p><p className="mt-1 text-sm font-medium">{request.location}</p></div><div><p className="text-xs text-[#64748B]">Required date</p><p className="mt-1 text-sm font-medium">{request.requiredDate}</p></div></div>
            <div className="mt-5"><h2 className="text-sm font-semibold">Description</h2><p className="mt-2 text-sm leading-6 text-[#64748B]">{request.description}</p></div>
            {request.subtasks.length > 0 && <div className="mt-6"><h2 className="text-sm font-semibold">Subtask progress</h2><div className="mt-3 space-y-2">{request.subtasks.map((subtask) => <div key={subtask.id} className="flex items-center justify-between rounded-lg border border-[#E2E8F0] px-4 py-3"><div><p className="text-sm font-medium">{subtask.title}</p><p className="mt-0.5 text-xs text-[#64748B]">{subtask.assignedVolunteer || 'Awaiting assignment'}</p></div><StatusBadge status={subtask.status} /></div>)}</div></div>}
          </section>
          <aside className="space-y-5">
            <section className="rounded-xl border border-[#E2E8F0] bg-white p-5"><h2 className="font-semibold">Assigned volunteer</h2>{request.assignedVolunteer ? <div className="mt-4 flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-full bg-[#EEF2FF] text-sm font-semibold text-[#3730A3]">{request.assignedVolunteer.name.split(' ').map((part) => part[0]).join('')}</div><div><p className="text-sm font-medium">{request.assignedVolunteer.name}</p><p className="text-xs text-[#64748B]">Volunteer</p></div></div> : <p className="mt-3 text-sm text-[#64748B]">A volunteer has not been assigned yet.</p>}</section>
            <section className="rounded-xl border border-[#E2E8F0] bg-white p-5"><h2 className="font-semibold">Request timeline</h2><div className="mt-4"><ActivityTimeline items={timeline} /></div></section>
          </aside>
        </div>
      </div>
    </DashboardLayout>
  );
}
