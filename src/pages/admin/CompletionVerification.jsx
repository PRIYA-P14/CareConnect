import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import ConfirmationDialog from '../../components/ui/ConfirmationDialog';
import StatusBadge from '../../components/ui/StatusBadge';
import { adminNav } from '../../constants/adminNav';
import { mockRequests } from '../../data/mockData';

export default function CompletionVerification() {
  const request = mockRequests.find((item) => item.status === 'Completed') || mockRequests[3];
  const [confirm, setConfirm] = useState(null);
  return (
    <DashboardLayout navItems={adminNav} title="Completion Verification">
      <div className="mx-auto max-w-6xl space-y-5"><div><p className="text-sm text-[#64748B]">Evidence review</p><h2 className="mt-1 text-2xl font-bold">Completion verification</h2></div>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]"><section className="rounded-xl border border-[#E2E8F0] bg-white p-5"><p className="text-xs font-semibold text-[#64748B]">{request.id}</p><h3 className="mt-1 text-lg font-semibold">{request.title}</h3><p className="mt-3 text-sm leading-6 text-[#64748B]">{request.description}</p><div className="mt-5 grid gap-4 border-y border-[#E2E8F0] py-4 sm:grid-cols-2"><div><p className="text-xs text-[#64748B]">Assigned volunteer</p><p className="mt-1 text-sm font-medium">{request.assignedVolunteer?.name || 'Emily Torres'}</p></div><div><p className="text-xs text-[#64748B]">Submission time</p><p className="mt-1 text-sm font-medium">Jan 30, 2025 • 3:42 PM</p></div></div><div className="mt-5"><h4 className="text-sm font-semibold">Completion description</h4><p className="mt-2 text-sm leading-6 text-[#64748B]">Assistance was completed and the assigned service recipient confirmed receipt.</p></div><div className="mt-5"><h4 className="text-sm font-semibold">Uploaded evidence</h4><div className="mt-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 text-center text-sm text-[#64748B]">Evidence image preview</div></div></section>
          <aside className="space-y-4"><section className="rounded-xl border border-[#E2E8F0] bg-white p-5"><h3 className="font-semibold">Review status</h3><div className="mt-3"><StatusBadge status="Pending" /></div><div className="mt-5 grid gap-2"><button onClick={() => setConfirm({ title: 'Approve completion', message: 'Approve this completion evidence?' })} className="rounded-lg bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white">Approve completion</button><button onClick={() => setConfirm({ title: 'Reject evidence', message: 'Reject this evidence and return it for correction?' })} className="rounded-lg border border-[#FECACA] px-4 py-2.5 text-sm font-semibold text-[#DC2626]">Reject evidence</button><button onClick={() => setConfirm({ title: 'Request additional information', message: 'Request more information from the volunteer?' })} className="rounded-lg border border-[#E2E8F0] px-4 py-2.5 text-sm font-semibold text-[#3730A3]">Request additional information</button></div></section></aside>
        </div>
      </div>
      <ConfirmationDialog isOpen={!!confirm} title={confirm?.title} message={confirm?.message} confirmLabel="Confirm" variant="primary" onClose={() => setConfirm(null)} onConfirm={() => setConfirm(null)} />
    </DashboardLayout>
  );
}
