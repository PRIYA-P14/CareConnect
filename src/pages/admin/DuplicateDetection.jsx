import { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import ConfirmationDialog from '../../components/ui/ConfirmationDialog';
import StatusBadge from '../../components/ui/StatusBadge';
import { adminNav } from '../../constants/adminNav';
import { mockDuplicates } from '../../data/mockData';

export default function DuplicateDetection() {
  const [confirm, setConfirm] = useState(null);
  return (
    <DashboardLayout navItems={adminNav} title="Duplicate Detection">
      <div className="mx-auto max-w-7xl space-y-5"><div><p className="text-sm text-[#64748B]">Possible duplicate review</p><h2 className="mt-1 text-2xl font-bold">Duplicate detection</h2></div>
        <div className="grid gap-5">{mockDuplicates.map((pair) => <section key={pair.id} className="rounded-xl border border-[#E2E8F0] bg-white p-5"><div className="flex items-center justify-between"><p className="text-xs font-semibold text-[#64748B]">{pair.id}</p><div className="text-right"><p className="text-lg font-bold text-[#3730A3]">{pair.similarityScore}%</p><p className="text-xs text-[#64748B]">Similarity</p></div></div><div className="mt-4 grid gap-4 md:grid-cols-2"><div className="rounded-lg border border-[#E2E8F0] p-4"><div className="flex items-center justify-between"><p className="text-xs font-semibold text-[#64748B]">Original</p><StatusBadge status={pair.original.status} /></div><h3 className="mt-2 font-semibold">{pair.original.title}</h3><p className="mt-2 text-sm leading-6 text-[#64748B]">{pair.original.description}</p></div><div className="rounded-lg border border-[#E2E8F0] p-4"><div className="flex items-center justify-between"><p className="text-xs font-semibold text-[#64748B]">Possible duplicate</p><StatusBadge status={pair.duplicate.status} /></div><h3 className="mt-2 font-semibold">{pair.duplicate.title}</h3><p className="mt-2 text-sm leading-6 text-[#64748B]">{pair.duplicate.description}</p></div></div><div className="mt-4 flex flex-wrap gap-2"><button onClick={() => setConfirm({ title: 'Confirm duplicate', message: `Mark ${pair.id} as a confirmed duplicate?` })} className="rounded-lg bg-[#3730A3] px-3 py-2 text-xs font-semibold text-white">Confirm duplicate</button><button onClick={() => setConfirm({ title: 'Merge requests', message: `Merge the possible duplicate pair ${pair.id}?` })} className="rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs font-semibold text-[#3730A3]">Merge requests</button><button onClick={() => setConfirm({ title: 'Mark not duplicate', message: `Mark ${pair.id} as not duplicate?` })} className="rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs font-semibold text-[#64748B]">Mark as not duplicate</button></div></section>)}</div>
      </div>
      <ConfirmationDialog isOpen={!!confirm} title={confirm?.title} message={confirm?.message} confirmLabel="Confirm" variant="primary" onClose={() => setConfirm(null)} onConfirm={() => setConfirm(null)} />
    </DashboardLayout>
  );
}
