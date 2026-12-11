import { useState } from 'react';
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/ui/StatCard';
import ChartCard from '../../components/ui/ChartCard';
import StatusBadge from '../../components/ui/StatusBadge';
import PriorityBadge from '../../components/ui/PriorityBadge';
import { adminNav } from '../../constants/adminNav';
import { mockRequests, mockAnalytics, mockNotifications } from '../../data/mockData';
import { mockOrganizations } from '../../data/organizationMockData';

export default function AdminDashboard() {
  const [period, setPeriod] = useState('6 months');
  const stats = [
    { title: 'Registered Users', value: '1,248', color: 'primary' },
    { title: 'Verified Organizations', value: mockOrganizations.filter((organization) => organization.status === 'Verified').length, color: 'success' },
    { title: 'Pending Verification', value: mockOrganizations.filter((organization) => organization.status !== 'Verified').length, color: 'warning' },
    { title: 'Assistance Requests', value: '152', color: 'secondary' },
    { title: 'Active Volunteers', value: '146', color: 'primary' },
    { title: 'Total Donations', value: '$42.6K', color: 'success' },
  ];
  return (
    <DashboardLayout navItems={adminNav} title="Super Admin Overview">
      <div className="mx-auto max-w-[1500px] space-y-6">
        <div><p className="text-sm text-[#64748B]">Platform-wide operations · demonstration data</p><h2 className="mt-1 text-2xl font-bold">Platform overview</h2></div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">{stats.map((stat) => <StatCard key={stat.title} {...stat} />)}</div>
        <div className="grid gap-5 xl:grid-cols-2">
          <ChartCard title="Requests over time" subtitle="Submitted and completed requests" action={<select value={period} onChange={(event) => setPeriod(event.target.value)} className="rounded-lg border border-[#E2E8F0] bg-white px-2 py-1.5 text-xs text-[#64748B]"><option>6 months</option><option>3 months</option></select>}>
            <div className="h-72"><ResponsiveContainer width="100%" height="100%"><LineChart data={period === '3 months' ? mockAnalytics.requestsOverTime.slice(-3) : mockAnalytics.requestsOverTime} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}><CartesianGrid stroke="#E2E8F0" vertical={false} /><XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} /><Tooltip /><Line type="monotone" dataKey="requests" stroke="#3730A3" strokeWidth={2} dot={false} /><Line type="monotone" dataKey="completed" stroke="#16A34A" strokeWidth={2} dot={false} /></LineChart></ResponsiveContainer></div>
          </ChartCard>
          <ChartCard title="Requests by priority" subtitle="Current distribution">
            <div className="h-72"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={mockAnalytics.byPriority} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={3}>{mockAnalytics.byPriority.map((entry) => <Cell key={entry.name} fill={entry.fill} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
          </ChartCard>
          <ChartCard title="Requests by category" subtitle="All active and recent requests">
            <div className="h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={mockAnalytics.byCategory} layout="vertical" margin={{ top: 0, right: 20, left: 30, bottom: 0 }}><CartesianGrid stroke="#E2E8F0" horizontal={false} /><XAxis type="number" hide /><YAxis type="category" dataKey="name" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} width={115} /><Tooltip /><Bar dataKey="value" fill="#3730A3" radius={[0, 4, 4, 0]} /></BarChart></ResponsiveContainer></div>
          </ChartCard>
          <ChartCard title="Request status" subtitle="Current lifecycle distribution">
            <div className="h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={mockAnalytics.byStatus}><CartesianGrid stroke="#E2E8F0" vertical={false} /><XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} /><Tooltip /><Bar dataKey="value" radius={[4,4,0,0]}>{mockAnalytics.byStatus.map((entry) => <Cell key={entry.name} fill={entry.fill} />)}</Bar></BarChart></ResponsiveContainer></div>
          </ChartCard>
        </div>
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
          <section className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white"><div className="border-b border-[#E2E8F0] px-5 py-4"><h3 className="font-semibold">Recent requests</h3></div><div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-[#E2E8F0] text-left"><th className="px-5 py-3 text-xs text-[#64748B]">Request</th><th className="px-5 py-3 text-xs text-[#64748B]">Priority</th><th className="px-5 py-3 text-xs text-[#64748B]">Status</th></tr></thead><tbody className="divide-y divide-[#F1F5F9]">{mockRequests.slice(0, 6).map((request) => <tr key={request.id}><td className="px-5 py-3"><p className="font-medium">{request.title}</p><p className="text-xs text-[#64748B]">{request.id}</p></td><td className="px-5 py-3"><PriorityBadge priority={request.priority} /></td><td className="px-5 py-3"><StatusBadge status={request.status} /></td></tr>)}</tbody></table></div></section>
          <aside className="space-y-5"><section className="rounded-xl border border-[#E2E8F0] bg-white p-5"><h3 className="font-semibold">Urgent alerts</h3><div className="mt-3 space-y-3">{mockRequests.filter((request) => request.priority === 'Urgent').map((request) => <div key={request.id} className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] p-3"><p className="text-sm font-medium">{request.title}</p><p className="mt-1 text-xs text-[#64748B]">{request.location}</p></div>)}</div></section><section className="rounded-xl border border-[#E2E8F0] bg-white p-5"><h3 className="font-semibold">Recent activity</h3><div className="mt-3 divide-y divide-[#F1F5F9]">{mockNotifications.slice(0, 3).map((item) => <div key={item.id} className="py-3"><p className="text-sm font-medium">{item.title}</p><p className="mt-1 text-xs text-[#64748B]">{item.time}</p></div>)}</div></section></aside>
        </div>
      </div>
    </DashboardLayout>
  );
}
