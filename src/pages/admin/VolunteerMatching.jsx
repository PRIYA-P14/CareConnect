import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import VolunteerCard from '../../components/ui/VolunteerCard';
import ConfirmationDialog from '../../components/ui/ConfirmationDialog';
import PriorityBadge from '../../components/ui/PriorityBadge';
import { adminNav } from '../../constants/adminNav';
import { mockRequests, mockVolunteers } from '../../data/mockData';

export default function VolunteerMatching() {
  const request = mockRequests[2];
  const [confirm, setConfirm] = useState(null);
  const scores = [94, 88, 82];
  return (
    <DashboardLayout navItems={adminNav} title="Volunteer Matching">
      <div className="mx-auto max-w-7xl space-y-5"><div><p className="text-sm text-[#64748B]">Backend-ready compatibility matching</p><h2 className="mt-1 text-2xl font-bold">Volunteer matching</h2></div>
        <div className="grid gap-5 lg:grid-cols-[360px_minmax(0,1fr)]"><section className="rounded-xl border border-[#E2E8F0] bg-white p-5"><p className="text-xs font-semibold text-[#64748B]">{request.id}</p><h3 className="mt-1 font-semibold">{request.title}</h3><div className="mt-4"><PriorityBadge priority={request.priority} /></div><p className="mt-4 text-sm leading-6 text-[#64748B]">{request.description}</p><div className="mt-5 space-y-3 border-t border-[#E2E8F0] pt-4 text-sm"><div><p className="text-xs text-[#64748B]">Location</p><p className="mt-1 font-medium">{request.location}</p></div><div><p className="text-xs text-[#64748B]">Required skills</p><p className="mt-1 font-medium">Home Repair</p></div></div></section>
          <section><div className="mb-3 flex items-center justify-between"><h3 className="font-semibold">Recommended volunteers</h3><span className="text-xs text-[#64748B]">{mockVolunteers.length} available</span></div><div className="grid gap-4 md:grid-cols-2">{mockVolunteers.slice(3).concat(mockVolunteers.slice(0, 2)).slice(0, 4).map((volunteer, index) => <VolunteerCard key={volunteer.id} volunteer={volunteer} showScore score={scores[index] || 76} action={<button onClick={() => setConfirm({ volunteer })} className="w-full rounded-lg bg-[#3730A3] px-3 py-2 text-xs font-semibold text-white">Assign volunteer</button>} />)}</div></section>
        </div>
      </div>
      <ConfirmationDialog isOpen={!!confirm} title="Assign volunteer" message={`Assign ${confirm?.volunteer?.name} to ${request.id}?`} confirmLabel="Assign" variant="primary" onClose={() => setConfirm(null)} onConfirm={() => setConfirm(null)} />
    </DashboardLayout>
  );
}
