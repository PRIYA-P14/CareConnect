import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import DashboardLayout from '../../components/layout/DashboardLayout';
import ChartCard from '../../components/ui/ChartCard';
import StatCard from '../../components/ui/StatCard';
import { adminNav } from '../../constants/adminNav';
import { mockAnalytics } from '../../data/mockData';

export default function Analytics() {
  return (
    <DashboardLayout navItems={adminNav} title="Analytics & Reports">
      <div className="mx-auto max-w-[1500px] space-y-5"><div><p className="text-sm text-[#64748B]">Operational reporting</p><h2 className="mt-1 text-2xl font-bold">Analytics and reports</h2></div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard title="Completion rate" value="93%" color="success" /><StatCard title="Average resolution" value="2.4 days" color="primary" /><StatCard title="Volunteer participation" value="68%" color="secondary" /><StatCard title="Escalation rate" value="5.2%" color="danger" /></div>
        <div className="grid gap-5 xl:grid-cols-2"><ChartCard title="Monthly request trends" subtitle="Requests and completions"><div className="h-72"><ResponsiveContainer width="100%" height="100%"><AreaChart data={mockAnalytics.requestsOverTime} margin={{ left: -20 }}><CartesianGrid stroke="#E2E8F0" vertical={false} /><XAxis dataKey="month" tick={{ fill:'#64748B',fontSize:12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill:'#64748B',fontSize:12 }} axisLine={false} tickLine={false} /><Tooltip /><Area type="monotone" dataKey="requests" stroke="#3730A3" fill="#EEF2FF" /><Area type="monotone" dataKey="completed" stroke="#16A34A" fill="#DCFCE7" /></AreaChart></ResponsiveContainer></div></ChartCard>
          <ChartCard title="Category distribution" subtitle="Requests by assistance category"><div className="h-72"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={mockAnalytics.byCategory} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95} paddingAngle={3}>{mockAnalytics.byCategory.map((entry,index)=><Cell key={entry.name} fill={['#3730A3','#0F766E','#3B82F6','#D97706','#64748B','#16A34A'][index]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div></ChartCard>
          <ChartCard title="Volunteer participation" subtitle="Active volunteers and tasks"><div className="h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={mockAnalytics.volunteerActivity} margin={{ left:-20 }}><CartesianGrid stroke="#E2E8F0" vertical={false} /><XAxis dataKey="month" tick={{ fill:'#64748B',fontSize:12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill:'#64748B',fontSize:12 }} axisLine={false} tickLine={false} /><Tooltip /><Bar dataKey="tasks" fill="#3730A3" radius={[4,4,0,0]} /></BarChart></ResponsiveContainer></div></ChartCard>
          <ChartCard title="Priority distribution" subtitle="Escalation and resolution risk"><div className="h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={mockAnalytics.byPriority} margin={{ left:-20 }}><CartesianGrid stroke="#E2E8F0" vertical={false} /><XAxis dataKey="name" tick={{ fill:'#64748B',fontSize:12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill:'#64748B',fontSize:12 }} axisLine={false} tickLine={false} /><Tooltip /><Bar dataKey="value" radius={[4,4,0,0]}>{mockAnalytics.byPriority.map((entry)=><Cell key={entry.name} fill={entry.fill} />)}</Bar></BarChart></ResponsiveContainer></div></ChartCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
