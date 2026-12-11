import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import ProgressTracker from '../../components/ui/ProgressTracker';
import StatusBadge from '../../components/ui/StatusBadge';
import { mockRequests } from '../../data/mockData';
import { helpSeekerNav as nav } from '../../constants/navigation';

export default function TrackRequest() {
  const { id } = useParams();
  const request = mockRequests.find((item) => item.id === id) || mockRequests[0];
  const statuses = { Pending: 0, Approved: 1, Active: 3, Completed: 5, Escalated: 2 };
  const currentStep = statuses[request.status] ?? 0;
  const steps = [
    { label: 'Submitted', date: request.submittedDate }, { label: 'Admin review' }, { label: 'Volunteer matched' }, { label: 'Assistance' }, { label: 'Evidence review' }, { label: 'Completed' },
  ];
  return (
    <DashboardLayout navItems={nav} title="Track Assistance">
      <div className="mx-auto max-w-5xl space-y-5">
        <Link to={`/help-seeker/requests/${request.id}`} className="inline-flex items-center gap-2 text-sm font-medium text-[#64748B]"><ArrowLeft size={15} /> Request details</Link>
        <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-8">
          <div className="flex flex-col gap-3 border-b border-[#E2E8F0] pb-5 sm:flex-row sm:items-start sm:justify-between"><div><p className="text-xs font-semibold text-[#64748B]">{request.id}</p><h1 className="mt-1 text-2xl font-bold">{request.title}</h1></div><StatusBadge status={request.status} /></div>
          <div className="mt-8 overflow-x-auto pb-2"><div className="min-w-[620px]"><ProgressTracker steps={steps} currentStep={currentStep} /></div></div>
        </section>
        <div className="grid gap-5 md:grid-cols-2">
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-5"><h2 className="font-semibold">Current stage</h2><p className="mt-2 text-sm text-[#64748B]">{steps[currentStep]?.label || 'Submitted'}{request.status === 'Escalated' ? ' — escalation review in progress' : ''}</p></section>
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-5"><h2 className="font-semibold">Volunteer</h2><p className="mt-2 text-sm text-[#64748B]">{request.assignedVolunteer?.name || 'Not assigned yet'}</p></section>
        </div>
      </div>
    </DashboardLayout>
  );
}
