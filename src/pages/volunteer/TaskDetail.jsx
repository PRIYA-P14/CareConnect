import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatusBadge from '../../components/ui/StatusBadge';
import PriorityBadge from '../../components/ui/PriorityBadge';
import TextArea from '../../components/ui/TextArea';
import FileUpload from '../../components/ui/FileUpload';
import ProgressTracker from '../../components/ui/ProgressTracker';
import { mockRequests } from '../../data/mockData';
import { useToast } from '../../context/ToastContext';
import { volunteerNav as nav } from '../../constants/navigation';

export default function TaskDetail() {
  const { id } = useParams();
  const request = mockRequests.find((item) => item.id === id) || mockRequests[0];
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { addToast } = useToast();
  const submitEvidence = (event) => {
    event.preventDefault();
    if (!description.trim()) return addToast('Add a completion description.', 'warning');
    setSubmitted(true);
    addToast('Completion evidence submitted for review.', 'success');
  };
  return (
    <DashboardLayout navItems={nav} title="Task Details">
      <div className="mx-auto max-w-6xl space-y-5">
        <Link to="/volunteer/requests" className="inline-flex items-center gap-2 text-sm text-[#64748B]"><ArrowLeft size={15} /> Back to requests</Link>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div><p className="text-xs font-semibold text-[#64748B]">{request.id}</p><h1 className="mt-1 text-2xl font-bold">{request.title}</h1></div><div className="flex gap-2"><PriorityBadge priority={request.priority} /><StatusBadge status={request.status} /></div></div>
            <div className="mt-6 grid gap-4 border-y border-[#E2E8F0] py-5 sm:grid-cols-3"><div><p className="text-xs text-[#64748B]">Category</p><p className="mt-1 text-sm font-medium">{request.category}</p></div><div><p className="text-xs text-[#64748B]">Location</p><p className="mt-1 text-sm font-medium">{request.location}</p></div><div><p className="text-xs text-[#64748B]">Required date</p><p className="mt-1 text-sm font-medium">{request.requiredDate}</p></div></div>
            <p className="mt-5 text-sm leading-6 text-[#64748B]">{request.description}</p>
            <div className="mt-6"><h2 className="text-sm font-semibold">Task progress</h2><div className="mt-5 overflow-x-auto"><div className="min-w-[520px]"><ProgressTracker steps={[{ label: 'Assigned' }, { label: 'Accepted' }, { label: 'In progress' }, { label: 'Evidence' }, { label: 'Verified' }]} currentStep={2} /></div></div></div>
          </section>
          <aside className="rounded-xl border border-[#E2E8F0] bg-white p-5"><h2 className="font-semibold">Completion evidence</h2>{submitted ? <div className="mt-4 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] p-4"><p className="text-sm font-semibold text-[#16A34A]">Submitted for verification</p><p className="mt-1 text-xs text-[#64748B]">An administrator will review the evidence.</p></div> : <form onSubmit={submitEvidence} className="mt-4 space-y-4"><TextArea label="Completion description" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Describe the work completed." rows={5} /><FileUpload label="Evidence image" /><button type="submit" className="w-full rounded-lg bg-[#3730A3] px-4 py-2.5 text-sm font-semibold text-white">Submit evidence</button></form>}</aside>
        </div>
      </div>
    </DashboardLayout>
  );
}
