import { Activity, BadgeCheck, Bell, ChartNoAxesCombined, Clock3, HeartHandshake, Users, Wallet } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/ui/StatCard';
import StatusBadge from '../../components/ui/StatusBadge';
import { ngoCoordinatorNav } from '../../constants/navigation';
import { mockRequests } from '../../data/mockData';

export default function NgoCoordinatorDashboard() {
  return (
    <DashboardLayout navItems={ngoCoordinatorNav} title="NGO Dashboard">
      <div className="mx-auto max-w-7xl space-y-6">
        <div><p className="text-sm text-[#64748B]">Asha Community Network · Verified partner</p><h1 className="mt-1 text-2xl font-bold">Organization overview</h1><p className="mt-2 text-sm text-[#64748B]">Coordinate local requests, volunteer teams, donations, and assistance programs.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard title="NGO Volunteers" value="42" icon={Users} color="primary" />
          <StatCard title="Active Assistance" value="12" icon={HeartHandshake} color="secondary" />
          <StatCard title="Completed Activities" value="86" icon={BadgeCheck} color="success" />
          <StatCard title="Pending Requests" value="7" icon={Clock3} color="warning" />
          <StatCard title="Donations Received" value="$8,420" icon={Wallet} color="primary" />
          <StatCard title="Community Programs" value="5" icon={Activity} color="secondary" />
        </div>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(300px,.7fr)]">
          <section className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white"><div className="border-b border-[#E2E8F0] px-5 py-4"><h2 className="font-semibold">Requests needing coordination</h2></div><div className="divide-y divide-[#F1F5F9]">{mockRequests.slice(0, 4).map((request) => <div key={request.id} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-sm font-medium">{request.title}</p><p className="mt-1 text-xs text-[#64748B]">{request.id} · {request.category} · {request.location}</p></div><StatusBadge status={request.status} /></div>)}</div></section>
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-5"><div className="flex items-center justify-between"><div><h2 className="font-semibold">Program snapshot</h2><p className="mt-1 text-xs text-[#64748B]">Demo data · November 2026</p></div><ChartNoAxesCombined size={18} className="text-[#3730A3]" /></div><div className="mt-5 space-y-4">{[['Food support','72%'],['Transport access','54%'],['Home safety','38%']].map(([label, percent])=><div key={label}><div className="flex justify-between text-xs"><span className="font-medium">{label}</span><span className="text-[#64748B]">{percent}</span></div><div className="mt-2 h-1.5 rounded-full bg-[#E2E8F0]"><div className="h-full rounded-full bg-[#0F766E]" style={{ width: percent }} /></div></div>)}</div><div className="mt-6 rounded-lg bg-[#F8FAFC] p-3"><p className="flex items-center gap-2 text-xs font-medium text-[#172033]"><Bell size={14} className="text-[#3730A3]" /> One completion needs review</p></div></section>
        </div>
      </div>
    </DashboardLayout>
  );
}
