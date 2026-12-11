import { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { Bell, CalendarDays, CheckCircle2, GraduationCap, Users, UsersRound } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/ui/StatCard';
import ChartCard from '../../components/ui/ChartCard';
import StatusBadge from '../../components/ui/StatusBadge';
import { collegeCoordinatorNav } from '../../constants/navigation';

const participation = [{ month: 'Jul', students: 38 }, { month: 'Aug', students: 46 }, { month: 'Sep', students: 52 }, { month: 'Oct', students: 48 }, { month: 'Nov', students: 67 }];

export default function CollegeCoordinatorDashboard() {
  const [period, setPeriod] = useState('Term');
  return (
    <DashboardLayout navItems={collegeCoordinatorNav} title="College Coordinator Dashboard">
      <div className="mx-auto max-w-7xl space-y-6">
        <div><p className="text-sm text-[#64748B]">Northstar College · Campus service</p><h1 className="mt-1 text-2xl font-bold">Student volunteering</h1><p className="mt-2 text-sm text-[#64748B]">Manage NSS, NCC, JRC, student groups, service events, and attendance.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"><StatCard title="Registered Students" value="286" icon={GraduationCap} color="primary" /><StatCard title="Active Volunteers" value="114" icon={Users} color="secondary" /><StatCard title="NSS / NCC / JRC Members" value="172" icon={UsersRound} color="primary" /><StatCard title="Upcoming Events" value="4" icon={CalendarDays} color="warning" /><StatCard title="Completed Activities" value="32" icon={CheckCircle2} color="success" /><StatCard title="This Term Participation" value="67%" icon={Users} color="secondary" /></div>
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
          <ChartCard title="Student participation" subtitle="Students taking part in volunteering activity" action={<select value={period} onChange={(event) => setPeriod(event.target.value)} className="rounded-lg border border-[#E2E8F0] px-2 py-1 text-xs"><option>Term</option><option>Year</option></select>}><div className="h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={participation}><CartesianGrid stroke="#E2E8F0" vertical={false} /><XAxis dataKey="month" tick={{ fill:'#64748B',fontSize:12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill:'#64748B',fontSize:12 }} axisLine={false} tickLine={false} /><Tooltip /><Bar dataKey="students" fill="#3730A3" radius={[4,4,0,0]} /></BarChart></ResponsiveContainer></div></ChartCard>
          <section className="rounded-xl border border-[#E2E8F0] bg-white"><div className="border-b border-[#E2E8F0] px-5 py-4"><h2 className="font-semibold">Next campus events</h2></div><div className="divide-y divide-[#F1F5F9]">{[{name:'Community pantry weekend',date:'Dec 05 · NSS Unit A',status:'Open'},{name:'Neighborhood health camp',date:'Dec 12 · JRC',status:'Planning'},{name:'Accessible campus clean-up',date:'Dec 19 · NCC',status:'Open'}].map((event)=><div key={event.name} className="px-5 py-4"><div className="flex items-start justify-between gap-2"><p className="text-sm font-medium">{event.name}</p><StatusBadge status={event.status} /></div><p className="mt-1 text-xs text-[#64748B]">{event.date}</p></div>)}</div><div className="flex items-center gap-2 border-t border-[#E2E8F0] px-5 py-4 text-xs text-[#64748B]"><Bell size={14} /> Attendance reminder due for 2 groups</div></section>
        </div>
      </div>
    </DashboardLayout>
  );
}
