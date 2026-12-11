import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BadgeCheck, BookOpen, Boxes, CalendarDays,
  CheckCircle2, CircleDollarSign, Clock3, HandHeart, HeartHandshake, MapPin, Package,
  Plus, Search, ShieldCheck, Users, WalletCards,
} from 'lucide-react';
import {
  Area, CartesianGrid, ComposedChart, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Modal from '../../components/ui/Modal';
import StatusBadge from '../../components/ui/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { donorNav } from '../../constants/navigation';
import { demoDonationOpportunities } from '../../data/donorMockData';
import { fetchDonations, fetchDonorDashboard, fetchOpportunities, updateDonationAction } from '../../services/donorApi';

const chartRanges = ['Last 6 Months', 'Last 12 Months', 'This Year'];
const primaryAction = {
  payment: { type: 'payment', label: 'Complete Payment', icon: WalletCards },
  pickup: { type: 'pickup', label: 'Schedule Pickup', icon: CalendarDays },
  details: { type: 'details', label: 'Update Details', to: '/donor/profile', icon: ArrowUpRight },
  track: { type: 'track', label: 'Track Donation', to: '/donor/tracking', icon: MapPin },
};

const money = (value) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
}).format(Number(value) || 0);

function donationDate(donation) {
  return donation.donation_date || donation.created_at || donation.date || donation.submitted_at;
}

function donationTitle(donation) {
  return donation.name || donation.title || donation.campaign_name || 'Donation';
}

function donationType(donation) {
  return donation.type || donation.donation_type || donation.category || 'Donation';
}

function donationOrganization(donation) {
  return donation.organization_name || donation.organization?.name || donation.organization || 'Organization';
}

function donationStatus(donation) {
  return donation.status || 'Unknown';
}

function isMonetaryDonation(donation) {
  const type = donationType(donation).toLowerCase();
  if (/resource|food|clothing|book|medical|supply|in-kind/.test(type)) return false;
  if (/monetary|money|financial|cash/.test(type)) return true;
  return [donation.amount_inr, donation.amount, donation.total_amount].some((value) => value !== undefined && value !== null && value !== '');
}

function isComplete(donation) {
  return /complete|delivered|distributed/i.test(donationStatus(donation));
}

function isPending(donation) {
  return !isComplete(donation) && /pending|awaiting|submitted|processing/i.test(donationStatus(donation));
}

function isActive(donation) {
  return !isComplete(donation) && !isPending(donation) && /progress|confirmed|scheduled|received|transit|committed|active/i.test(donationStatus(donation));
}

function actionFor(donation) {
  const action = donation.action_required || donation.pending_action;
  if (!action) return null;
  const value = typeof action === 'object' ? action.type || action.label : action;
  const normalized = String(value).toLowerCase();
  if (normalized.includes('payment')) return { ...primaryAction.payment, description: typeof action === 'object' ? action.label : 'Payment confirmation is needed.' };
  if (normalized.includes('pickup')) return { ...primaryAction.pickup, description: typeof action === 'object' ? action.label : 'Choose a pickup time for your contribution.' };
  if (normalized.includes('detail')) return { ...primaryAction.details, description: typeof action === 'object' ? action.label : 'Some donation details need your attention.' };
  return { ...primaryAction.track, description: typeof action === 'object' ? action.label : 'Review the latest donation status.' };
}

function contributionAmount(donation) {
  const amount = Number(donation.amount_inr ?? donation.amount ?? donation.total_amount);
  if (isMonetaryDonation(donation) && Number.isFinite(amount) && amount >= 0) return money(amount);
  const quantity = donation.quantity;
  const unit = donation.unit || donation.quantity_unit || 'items';
  return quantity !== undefined && quantity !== null ? `${quantity} ${unit}` : '—';
}

function getActivity(donations, range) {
  const now = new Date();
  const months = range === 'Last 6 Months' ? 6 : range === 'Last 12 Months' ? 12 : now.getMonth() + 1;
  const start = range === 'This Year'
    ? new Date(now.getFullYear(), 0, 1)
    : new Date(now.getFullYear(), now.getMonth() - months + 1, 1);
  const points = [];
  for (let offset = months - 1; offset >= 0; offset -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    if (date < start) continue;
    points.push({ key: `${date.getFullYear()}-${date.getMonth()}`, month: date.toLocaleString('en-IN', { month: 'short' }), monetary: 0, resources: 0 });
  }
  const pointsByKey = new Map(points.map((point) => [point.key, point]));
  donations.forEach((donation) => {
    const date = new Date(donationDate(donation));
    if (Number.isNaN(date.getTime()) || date < start) return;
    const point = pointsByKey.get(`${date.getFullYear()}-${date.getMonth()}`);
    if (!point) return;
    const amount = Number(donation.amount_inr ?? donation.amount ?? donation.total_amount);
    if (isMonetaryDonation(donation) && Number.isFinite(amount)) point.monetary += amount;
    else point.resources += Number(donation.quantity) || 1;
  });
  return points;
}

function Stat({ icon: Icon, label, value, note, tone }) {
  const tones = {
    indigo: 'bg-indigo-50 text-indigo-700',
    teal: 'bg-teal-50 text-teal-700',
    amber: 'bg-amber-50 text-amber-700',
    green: 'bg-emerald-50 text-emerald-700',
    blue: 'bg-sky-50 text-sky-700',
    violet: 'bg-violet-50 text-violet-700',
  };
  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
          <p className="mt-1 text-xs text-slate-500">{note}</p>
        </div>
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tones[tone]}`}>
          <Icon size={19} />
        </span>
      </div>
    </article>
  );
}

function dateLabel(value) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function DonorDashboard() {
  const { user, organizations } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [donations, setDonations] = useState(null);
  const [opportunities, setOpportunities] = useState([]);
  const [beneficiariesHelped, setBeneficiariesHelped] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [range, setRange] = useState(chartRanges[0]);
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [actionTarget, setActionTarget] = useState(null);
  const [actionDate, setActionDate] = useState('');
  const [actionError, setActionError] = useState('');
  const [actionBusy, setActionBusy] = useState(false);
  const [retry, setRetry] = useState(0);

  const submitPendingAction = async () => {
    if (!actionTarget) return;
    if (actionTarget.action.type === 'pickup' && !actionDate) {
      setActionError('Choose a pickup date before continuing.');
      return;
    }
    setActionBusy(true);
    setActionError('');
    try {
      const result = await updateDonationAction(actionTarget.donation.id, {
        action: actionTarget.action.type === 'payment' ? 'complete_payment' : 'schedule_pickup',
        ...(actionTarget.action.type === 'pickup' ? { scheduled_date: actionDate } : {}),
      });
      if (actionTarget.action.type === 'payment') {
        const checkoutUrl = result?.checkout_url || result?.payment_url;
        if (!checkoutUrl) {
          setActionError('The payment service did not return a checkout link. No payment was processed.');
          return;
        }
        const parsedUrl = new URL(checkoutUrl, window.location.origin);
        if (parsedUrl.protocol !== 'https:') {
          setActionError('The payment service returned an invalid checkout link. No payment was processed.');
          return;
        }
        window.location.assign(parsedUrl.href);
        return;
      }
      addToast('Pickup scheduling request sent to the organization.', 'success');
      setActionTarget(null);
      setActionDate('');
      setLoading(true);
      setRetry((value) => value + 1);
    } catch (failure) {
      setActionError(failure?.response?.data?.detail || 'Could not update this donation. Please try again.');
    } finally {
      setActionBusy(false);
    }
  };

  useEffect(() => {
    let active = true;
    Promise.allSettled([fetchDonations(), fetchDonorDashboard(), fetchOpportunities()]).then(([
      donationsResult, dashboardResult, opportunitiesResult,
    ]) => {
      if (!active) return;
      if (donationsResult.status === 'fulfilled') {
        setDonations(donationsResult.value);
        setError('');
      } else {
        setDonations([]);
        setError('');
      }
      if (dashboardResult.status === 'fulfilled') {
        const count = dashboardResult.value?.beneficiaries_helped ?? dashboardResult.value?.beneficiary_count;
        setBeneficiariesHelped(Number.isFinite(Number(count)) ? Number(count) : null);
      } else {
        setBeneficiariesHelped(null);
      }
      if (opportunitiesResult.status === 'fulfilled') {
        setOpportunities(opportunitiesResult.value);
      } else {
        setOpportunities([]);
      }
      setLoading(false);
    });
    return () => { active = false; };
  }, [retry]);

  const verifiedOrganizations = useMemo(
    () => new Set(organizations.filter((item) => /verified/i.test(item.status || item.organizationStatus || '')).map((item) => item.name)),
    [organizations],
  );
  const metrics = useMemo(() => {
    if (!donations) return null;
    const monetary = donations.reduce((total, donation) => {
      const amount = Number(donation.amount_inr ?? donation.amount ?? donation.total_amount);
      return total + (isMonetaryDonation(donation) && Number.isFinite(amount) ? amount : 0);
    }, 0);
    const resources = donations.reduce((total, donation) => {
      const amount = Number(donation.amount_inr ?? donation.amount ?? donation.total_amount);
      return total + (isMonetaryDonation(donation) && Number.isFinite(amount) ? 0 : Number(donation.quantity) || 0);
    }, 0);
    const supported = new Set(donations.filter((donation) => {
      const organization = donation.organization;
      return donation.organization_verified === true
        || organization?.verified === true
        || /verified/i.test(organization?.status || '')
        || verifiedOrganizations.has(donationOrganization(donation));
    }).map(donationOrganization).filter((name) => name !== 'Organization'));
    return {
      monetary,
      resources,
      pending: donations.filter(isPending).length,
      completed: donations.filter(isComplete).length,
      organizations: supported.size,
      active: donations.filter(isActive).length,
    };
  }, [donations, verifiedOrganizations]);
  const recommendations = opportunities.length
    ? opportunities.filter((item) => item.verified === true || item.organization_verified === true || verifiedOrganizations.has(item.organization_name || item.organization?.name || item.organization))
    : demoDonationOpportunities.filter((item) => verifiedOrganizations.has(item.organization));
  const recent = donations?.slice().sort((a, b) => new Date(donationDate(b) || 0) - new Date(donationDate(a) || 0)).slice(0, 5) || [];
  const pendingActions = donations?.filter((item) => actionFor(item) && !isComplete(item)) || [];
  const activity = useMemo(() => donations ? getActivity(donations, range) : [], [donations, range]);

  const statValue = (value, format = (item) => item) => loading ? '…' : metrics ? format(value) : '—';
  const resourceValue = metrics?.resources === 0 ? '0 items' : `${metrics?.resources ?? 0} items`;
  const chartTip = ({ active, payload, label }) => active && payload?.length ? (
    <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-lg">
      <p className="mb-2 font-semibold text-slate-800">{label}</p>
      <p className="text-indigo-700">Monetary: {money(payload.find((item) => item.dataKey === 'monetary')?.value || 0)}</p>
      <p className="mt-1 text-teal-700">Resources: {payload.find((item) => item.dataKey === 'resources')?.value || 0} items</p>
    </div>
  ) : null;

  return (
    <DashboardLayout navItems={donorNav} title="Donor Dashboard">
      <div className="mx-auto max-w-[1440px] space-y-7">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-teal-800 px-6 py-7 text-white shadow-lg sm:px-8 sm:py-9">
          <div className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full border-[34px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-36 right-1/4 h-64 w-64 rounded-full bg-teal-400/10 blur-2xl" />
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-indigo-100"><HandHeart size={14} /> Your giving dashboard</p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Welcome back, {user?.name || 'Donor'}!</h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">Your contributions make a difference. Here&apos;s an overview of your giving activity and community impact.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/donor/opportunities" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"><Search size={16} /> Explore Donation Needs</Link>
              <Link to="/donor/donate" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-indigo-900 shadow-sm transition hover:bg-indigo-50"><Plus size={16} /> Make a Donation</Link>
            </div>
          </div>
        </section>

        {error && <div role="alert" className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 sm:flex-row sm:items-center sm:justify-between"><span>{error}</span><button onClick={() => { setLoading(true); setRetry((value) => value + 1); }} className="font-semibold underline underline-offset-2">Try again</button></div>}

        <section aria-label="Donation statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <Stat icon={CircleDollarSign} label="Total Amount Donated" value={statValue(metrics?.monetary, money)} note="Lifetime monetary contributions" tone="indigo" />
          <Stat icon={Boxes} label="Resource Contributions" value={statValue(metrics?.resources, (value) => `${value} items`)} note="Items contributed in total" tone="teal" />
          <Stat icon={Clock3} label="Pending Donations" value={statValue(metrics?.pending, (value) => value)} note="Awaiting processing or delivery" tone="amber" />
          <Stat icon={CheckCircle2} label="Completed Donations" value={statValue(metrics?.completed, (value) => value)} note="Successfully delivered or completed" tone="green" />
          <Stat icon={Users} label="Organizations Supported" value={statValue(metrics?.organizations, (value) => value)} note="Unique organizations in your record" tone="blue" />
          <Stat icon={HeartHandshake} label="Active Commitments" value={statValue(metrics?.active, (value) => value)} note="Contributions currently in progress" tone="violet" />
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">Giving over time</p><h2 className="mt-1 text-xl font-bold">My Contribution Activity</h2><p className="mt-1 text-sm text-slate-500">Monthly monetary and resource contributions.</p></div>
            <label className="sr-only" htmlFor="contribution-range">Chart date range</label>
            <select id="contribution-range" value={range} onChange={(event) => setRange(event.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-auto">
              {chartRanges.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          {loading ? <div className="grid h-64 place-items-center text-sm text-slate-500">Loading contribution activity…</div>
            : donations?.length ? <div className="h-64 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={activity} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#E2E8F0" strokeDasharray="4 4" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                  <YAxis yAxisId="money" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 11 }} tickFormatter={(value) => `₹${value >= 1000 ? `${Math.round(value / 1000)}k` : value}`} />
                  <YAxis yAxisId="resources" orientation="right" hide />
                  <Tooltip content={chartTip} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                  <Area yAxisId="money" type="monotone" dataKey="monetary" name="Monetary (₹)" stroke="#4F46E5" fill="#E0E7FF" strokeWidth={2.5} />
                  <Area yAxisId="resources" type="monotone" dataKey="resources" name="Resources (items)" stroke="#0F766E" fill="#CCFBF1" strokeWidth={2.5} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            : <div className="grid h-56 place-items-center rounded-xl bg-slate-50 px-5 text-center"><div><div className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-indigo-50 text-indigo-700"><BookOpen size={20} /></div><p className="mt-3 font-semibold text-slate-800">Your activity will appear here</p><p className="mt-1 text-sm text-slate-500">Once you have contributions, monthly trends will be shown in this chart.</p></div></div>}
        </section>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,.8fr)]">
          <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6"><div><h2 className="font-bold">Recent Donation Activity</h2><p className="mt-1 text-xs text-slate-500">Your latest contributions</p></div><Link to="/donor/donations" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-900">View All Donations <ArrowRight size={15} /></Link></div>
            {loading ? <p className="px-6 py-10 text-center text-sm text-slate-500">Loading donations…</p> : recent.length ? <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500"><tr>{['Donation Name', 'Donation Type', 'Organization', 'Donation Date', 'Amount or Quantity', 'Status', 'Action'].map((item) => <th key={item} className="px-4 py-3 font-semibold first:pl-6 last:pr-6">{item}</th>)}</tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {recent.map((donation) => <tr key={donation.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3.5 pl-6 font-semibold text-slate-800">{donationTitle(donation)}</td>
                    <td className="px-4 py-3.5 text-slate-600">{donationType(donation)}</td>
                    <td className="px-4 py-3.5 text-slate-600">{donationOrganization(donation)}</td>
                    <td className="px-4 py-3.5 text-slate-600">{dateLabel(donationDate(donation))}</td>
                    <td className="px-4 py-3.5 font-medium text-slate-800">{contributionAmount(donation)}</td>
                    <td className="px-4 py-3.5"><StatusBadge status={donationStatus(donation)} /></td>
                    <td className="px-4 py-3.5 pr-6"><button onClick={() => setSelectedDonation(donation)} className="font-semibold text-indigo-700 hover:underline">Details</button></td>
                  </tr>)}
                </tbody>
              </table>
            </div> : <div className="px-6 py-10 text-center"><p className="font-semibold text-slate-800">No donations to show yet</p><p className="mt-1 text-sm text-slate-500">Your donation activity will appear here when available.</p></div>}
          </section>

          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-700">Needs your attention</p><h2 className="mt-1 text-lg font-bold">Pending Actions</h2></div><span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-50 text-amber-700"><Clock3 size={18} /></span></div>
            {loading ? <p className="py-8 text-center text-sm text-slate-500">Checking for pending actions…</p> : pendingActions.length ? <div className="mt-4 space-y-3">
              {pendingActions.slice(0, 4).map((donation) => {
                const action = actionFor(donation);
                const Icon = action.icon;
                return <article key={donation.id} className="rounded-xl border border-amber-100 bg-amber-50/50 p-4">
                  <p className="font-semibold text-slate-800">{donationTitle(donation)}</p><p className="mt-1 text-xs leading-5 text-slate-600">{action.description}</p>
                  {action.type === 'payment' || action.type === 'pickup'
                    ? <button onClick={() => { setActionTarget({ donation, action }); setActionError(''); }} className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:underline"><Icon size={14} /> {action.label}</button>
                    : <Link to={`${action.to}${action.type === 'track' && donation.id ? `?id=${encodeURIComponent(donation.id)}` : ''}`} className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:underline"><Icon size={14} /> {action.label}</Link>}
                </article>;
              })}
            </div> : <div className="mt-5 rounded-xl bg-slate-50 px-4 py-7 text-center"><div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-emerald-50 text-emerald-700"><CheckCircle2 size={19} /></div><p className="mt-3 text-sm font-semibold text-slate-800">You&apos;re all caught up</p><p className="mt-1 text-xs text-slate-500">No donations currently need your attention.</p></div>}
          </section>
        </div>

        <section>
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">Verified opportunities</p><h2 className="mt-1 text-xl font-bold">Community Needs You Can Support</h2><p className="mt-1 text-sm text-slate-500">Discover current needs shared by verified organizations.</p></div><Link to="/donor/opportunities" className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-900">View All Opportunities <ArrowRight size={15} /></Link></div>
          {loading ? <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">Loading current opportunities…</div> : recommendations.length ? <div className="grid gap-4 lg:grid-cols-2">
            {recommendations.slice(0, 2).map((item) => {
              const organization = item.organization_name || item.organization?.name || item.organization;
              const isDemo = item.isDemo === true;
              return <article key={item.id} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md">
                <div className="flex items-start justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700"><Package size={20} /></div><div className="min-w-0"><p className="truncate font-bold text-slate-900">{organization}</p><p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-700"><BadgeCheck size={14} /> Verified organization</p></div></div>{isDemo && <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-500">Sample</span>}</div>
                <h3 className="mt-4 font-semibold text-slate-900">{item.title || item.name || 'Community need'}</h3><div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500"><span className="rounded-full bg-indigo-50 px-2.5 py-1 font-medium text-indigo-700">{item.category || item.type || 'Community support'}</span>{item.location && <span className="inline-flex items-center gap-1"><MapPin size={13} />{item.location}</span>}</div>
                {item.description && <p className="mt-3 line-clamp-2 text-sm leading-5 text-slate-600">{item.description}</p>}
                {(item.target_amount || item.required_quantity) && <p className="mt-3 text-sm font-semibold text-slate-700">{item.target_amount ? `Target: ${money(item.target_amount)}` : `Required: ${item.required_quantity} ${item.unit || 'items'}`}</p>}
                {item.progress !== undefined && <div className="mt-3"><div className="mb-1 flex justify-between text-xs text-slate-500"><span>Progress</span><span>{item.progress}%</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-teal-600" style={{ width: `${Math.min(100, Math.max(0, Number(item.progress) || 0))}%` }} /></div></div>}
                <div className="mt-5 flex gap-2"><button onClick={() => setSelectedDonation({ ...item, isOpportunity: true })} className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">View Details</button><button onClick={() => navigate(`/donor/donate?opportunity=${encodeURIComponent(item.id)}`)} className="flex-1 rounded-lg bg-indigo-700 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-800">Contribute</button></div>
              </article>;
            })}
          </div> : <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-9 text-center"><p className="font-semibold text-slate-800">No verified opportunities available</p><p className="mt-1 text-sm text-slate-500">Check back soon for community needs from verified organizations.</p></div>}
        </section>

        <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-teal-800 to-indigo-900 p-6 text-white shadow-md sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-100">Every contribution matters</p><h2 className="mt-2 text-2xl font-bold">Your Community Impact</h2><p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100">A transparent view of the support recorded for your account.</p></div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:min-w-[600px]">
              <div className="rounded-xl bg-white/10 p-4"><CircleDollarSign size={17} className="text-teal-200" /><p className="mt-3 text-xs text-indigo-100">Monetary contributions</p><p className="mt-1 text-lg font-bold">{statValue(metrics?.monetary, money)}</p></div>
              <div className="rounded-xl bg-white/10 p-4"><Boxes size={17} className="text-teal-200" /><p className="mt-3 text-xs text-indigo-100">Resources contributed</p><p className="mt-1 text-lg font-bold">{loading ? '…' : metrics ? resourceValue : '—'}</p></div>
              <div className="rounded-xl bg-white/10 p-4"><Users size={17} className="text-teal-200" /><p className="mt-3 text-xs text-indigo-100">Organizations supported</p><p className="mt-1 text-lg font-bold">{statValue(metrics?.organizations, (value) => value)}</p></div>
              <div className="rounded-xl bg-white/10 p-4"><ShieldCheck size={17} className="text-teal-200" /><p className="mt-3 text-xs text-indigo-100">People helped</p><p className="mt-1 text-lg font-bold">{loading ? '…' : beneficiariesHelped === null ? 'Not available' : beneficiariesHelped}</p></div>
            </div>
          </div>
        </section>

        <section><div className="mb-4"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-700">Shortcuts</p><h2 className="mt-1 text-xl font-bold">Quick Actions</h2></div><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Make Monetary Donation', description: 'Support a need with a financial gift.', icon: CircleDollarSign, to: '/donor/donate', tone: 'indigo' },
            { label: 'Donate Resources', description: 'Contribute useful goods and supplies.', icon: Boxes, to: '/donor/resources', tone: 'teal' },
            { label: 'Explore Opportunities', description: 'Find verified community needs.', icon: Search, to: '/donor/opportunities', tone: 'amber' },
            { label: 'Track My Donations', description: 'Follow contributions through delivery.', icon: MapPin, to: '/donor/tracking', tone: 'blue' },
          ].map(({ label, description, icon: Icon, to, tone }) => <Link key={to} to={to} className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"><span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone === 'indigo' ? 'bg-indigo-50 text-indigo-700' : tone === 'teal' ? 'bg-teal-50 text-teal-700' : tone === 'amber' ? 'bg-amber-50 text-amber-700' : 'bg-sky-50 text-sky-700'}`}><Icon size={20} /></span><span className="min-w-0 flex-1"><span className="block text-sm font-bold text-slate-800">{label}</span><span className="mt-1 block text-xs text-slate-500">{description}</span></span><ArrowRight size={16} className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-700" /></Link>)}
        </div></section>
      </div>

      <Modal isOpen={!!selectedDonation} onClose={() => setSelectedDonation(null)} title={selectedDonation?.isOpportunity ? 'Opportunity details' : 'Donation details'} size="md">
        {selectedDonation?.isOpportunity ? <div className="space-y-4">
          <div><p className="text-lg font-bold text-slate-900">{selectedDonation.title}</p><p className="mt-1 text-sm text-slate-500">{selectedDonation.organization_name || selectedDonation.organization?.name || selectedDonation.organization} · {selectedDonation.category}</p></div>
          {selectedDonation.description && <p className="text-sm leading-6 text-slate-600">{selectedDonation.description}</p>}
          <p className="flex items-center gap-2 text-sm font-medium text-emerald-700"><BadgeCheck size={17} /> Verified organization</p>
          <button onClick={() => { const id = selectedDonation.id; setSelectedDonation(null); navigate(`/donor/donate?opportunity=${encodeURIComponent(id)}`); }} className="w-full rounded-xl bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800">Contribute to this need</button>
        </div> : selectedDonation && <div className="space-y-4">
          <div><p className="text-lg font-bold text-slate-900">{donationTitle(selectedDonation)}</p><p className="mt-1 text-sm text-slate-500">{donationOrganization(selectedDonation)}</p></div>
          <dl className="grid grid-cols-2 gap-4 text-sm"><div><dt className="text-slate-500">Reference</dt><dd className="mt-1 font-medium text-slate-800">{selectedDonation.id || '—'}</dd></div><div><dt className="text-slate-500">Type</dt><dd className="mt-1 font-medium text-slate-800">{donationType(selectedDonation)}</dd></div><div><dt className="text-slate-500">Date</dt><dd className="mt-1 font-medium text-slate-800">{dateLabel(donationDate(selectedDonation))}</dd></div><div><dt className="text-slate-500">Amount or quantity</dt><dd className="mt-1 font-medium text-slate-800">{contributionAmount(selectedDonation)}</dd></div></dl>
          <div className="flex items-center justify-between border-t border-slate-100 pt-4"><span className="text-sm text-slate-500">Status</span><StatusBadge status={donationStatus(selectedDonation)} /></div>
          <Link to={`/donor/tracking?id=${encodeURIComponent(selectedDonation.id || '')}`} onClick={() => setSelectedDonation(null)} className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:underline"><MapPin size={15} /> View tracking</Link>
        </div>}
      </Modal>
      <Modal isOpen={!!actionTarget} onClose={() => { if (!actionBusy) setActionTarget(null); }} title={actionTarget?.action.label || 'Donation action'} size="sm">
        {actionTarget && <div className="space-y-4">
          <div><p className="font-semibold text-slate-900">{donationTitle(actionTarget.donation)}</p><p className="mt-1 text-sm text-slate-500">{actionTarget.action.description}</p></div>
          {actionTarget.action.type === 'payment' ? <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-800">Payment only continues if the donor service returns a secure checkout link. This dashboard does not process payments.</p>
            : <label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Preferred pickup date</span><input type="date" min={new Date().toISOString().slice(0, 10)} value={actionDate} onChange={(event) => setActionDate(event.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" required /></label>}
          {actionError && <p role="alert" className="text-sm text-red-700">{actionError}</p>}
          <div className="flex justify-end gap-2"><button disabled={actionBusy} onClick={() => setActionTarget(null)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50">Cancel</button><button disabled={actionBusy} onClick={submitPendingAction} className="rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{actionBusy ? 'Working…' : actionTarget.action.type === 'payment' ? 'Continue securely' : 'Request pickup'}</button></div>
        </div>}
      </Modal>
    </DashboardLayout>
  );
}
