import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Activity, BriefcaseBusiness, ChartNoAxesCombined, CircleDollarSign, Users, UsersRound } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/ui/StatCard';
import ChartCard from '../../components/ui/ChartCard';
import StatusBadge from '../../components/ui/StatusBadge';
import { corporateCoordinatorNav } from '../../constants/navigation';
import { mockCorporateCampaigns } from '../../data/organizationMockData';

const csrTrend = [{ month: 'Jul', contributions: 14 }, { month: 'Aug', contributions: 23 }, { month: 'Sep', contributions: 19 }, { month: 'Oct', contributions: 32 }, { month: 'Nov', contributions: 41 }];

export default function CorporateCoordinatorDashboard() {
  return (
    <DashboardLayout navItems={corporateCoordinatorNav} title="Corporate Coordinator Dashboard">
      <div className="mx-auto max-w-7xl space-y-6">
        <div><p className="text-sm text-[#64748B]">BrightPath Group · CSR operations</p><h1 className="mt-1 text-2xl font-bold">Corporate impact overview</h1><p className="mt-2 text-sm text-[#64748B]">Coordinate employee volunteering, CSR campaigns, and contributions.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"><StatCard title="Registered Employees" value="820" icon={BriefcaseBusiness} color="primary" /><StatCard title="Active Volunteers" value="146" icon={Users} color="secondary" /><StatCard title="Ongoing CSR Campaigns" value="3" icon={Activity} color="warning" /><StatCard title="Completed CSR Activities" value="21" icon={ChartNoAxesCombined} color="success" /><StatCard title="Company Contributions" value="$42,600" icon={CircleDollarSign} color="primary" /><StatCard title="Employee Participation" value="31%" icon={UsersRound} color="secondary" /></div>
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
          <ChartCard title="Employee participation" subtitle="Volunteer signups across recent months"><div className="h-72"><ResponsiveContainer width="100%" height="100%"><AreaChart data={csrTrend}><CartesianGrid stroke="#E2E8F0" vertical={false} /><XAxis dataKey="month" tick={{ fill:'#64748B',fontSize:12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill:'#64748B',fontSize:12 }} axisLine={false} tickLine={false} /><Tooltip /><Area type="monotone" dataKey="contributions" stroke="#0F766E" fill="#CCFBF1" /></AreaChart></ResponsiveContainer></div></ChartCard>
          <section className="rounded-xl border border-[#E2E8F0] bg-white"><div className="border-b border-[#E2E8F0] px-5 py-4"><h2 className="font-semibold">CSR campaigns</h2></div><div className="divide-y divide-[#F1F5F9]">{mockCorporateCampaigns.map((campaign)=><div key={campaign.id} className="px-5 py-4"><div className="flex items-start justify-between gap-2"><p className="text-sm font-medium">{campaign.title}</p><StatusBadge status={campaign.status} /></div><p className="mt-1 text-xs text-[#64748B]">{campaign.category} · {campaign.updated}</p></div>)}</div><div className="border-t border-[#E2E8F0] px-5 py-4 text-xs text-[#64748B]">Demo campaign metrics; connect a backend to persist participant records.</div></section>
        </div>
      </div>
    </DashboardLayout>
  );
}
