import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  BadgeCheck, BookOpen, CheckCircle2, ChevronDown, CircleDollarSign, Clock3, FileText,
  HeartHandshake, MapPin, Package, Search, ShieldCheck, Truck, UserRound, WalletCards,
} from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import FormInput from '../../components/ui/FormInput';
import Modal from '../../components/ui/Modal';
import StatusBadge from '../../components/ui/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { donorNav } from '../../constants/navigation';
import { demoDonationOpportunities } from '../../data/donorMockData';
import {
  changeDonorPassword, createDonation, createResourceContribution, fetchDonations,
  fetchDonorProfile, fetchNotifications, fetchOpportunities, markNotificationRead,
  updateDonorProfile, developmentDemoEnabled,
} from '../../services/donorApi';

const pageConfig = {
  opportunities: ['Donation Opportunities', 'Browse current requirements posted by verified community organizations.'],
  donate: ['Make a Donation', 'Choose a beneficiary and prepare a monetary contribution. Payment is confirmed only by the connected payment provider.'],
  resources: ['Resource Contributions', 'Offer useful items and coordinate a pickup or drop-off with a beneficiary organization.'],
  donations: ['My Donations', 'Review the status and details of every donation linked to your account.'],
  tracking: ['Donation Tracking', 'Follow the recorded progress of an individual contribution.'],
  history: ['Donation History', 'Review completed contributions and available receipts.'],
  notifications: ['Notifications', 'Keep up with contribution confirmations, payment updates, and organization messages.'],
  profile: ['My Profile', 'Manage the contact details and security settings on your donor account.'],
};

const panelClass = 'rounded-2xl border border-slate-200/80 bg-white shadow-sm';
const inputClass = 'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100';
const donationFilters = ['All', 'Monetary', 'Resources', 'Pending', 'In Progress', 'Completed'];
const money = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(value) || 0);

function donationDate(item) {
  return item.donation_date || item.created_at || item.date || item.submitted_at;
}

function readableDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function typeOf(item) {
  return item.type || item.donation_type || item.category || 'Donation';
}

function nameOf(item) {
  return item.name || item.title || item.campaign_name || 'Donation';
}

function organizationOf(item) {
  return item.organization_name || item.organization?.name || item.organization || 'Organization';
}

function isComplete(item) {
  return /complete|delivered|distributed/i.test(item.status || '');
}

function isMonetary(item) {
  const type = typeOf(item).toLowerCase();
  if (/resource|food|clothing|book|medical|supply|in-kind/.test(type)) return false;
  if (/monetary|money|financial|cash/.test(type)) return true;
  return [item.amount_inr, item.amount, item.total_amount].some((value) => value !== undefined && value !== null && value !== '');
}

function errorText(error, fallback) {
  if (error?.isValidation) return error.message;
  if (error?.code === 'ECONNABORTED') return 'The contribution service timed out. No contribution or payment was submitted. Please try again.';
  if (!error?.response) return 'The contribution service is unavailable. No contribution or payment was submitted. Start Django and ensure VITE_API_URL points to the DRF API, or enable VITE_DONOR_DEMO_MODE for development.';
  if (error.response.status === 400) {
    const data = error.response.data;
    if (data && typeof data === 'object') {
      const fieldErrors = Object.entries(data).flatMap(([field, messages]) => {
        const values = Array.isArray(messages) ? messages : [messages];
        return values.map((message) => `${field}: ${message}`);
      });
      if (fieldErrors.length) return fieldErrors.join(' ');
    }
  }
  if (error.response.status === 401 || error.response.status === 403) return 'Your session is not authorized to submit this contribution. Sign in again and retry.';
  if (error.response.status === 404) return 'The contribution API endpoint was not found. Verify the Django REST route for /api/donor/donations/.';
  if (error.response.status >= 500) return 'The contribution service failed while processing the request. No payment success should be assumed. Please try again.';
  return error?.response?.data?.detail || error?.response?.data?.message || fallback;
}

function useRemoteData(loader, fallback = null, dependency = '') {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    loader().then((result) => {
      if (active) {
        setData(result);
        setError('');
      }
    }).catch(() => {
      if (active) {
        setData(fallback);
        setError('');
      }
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [loader, fallback, dependency, retry]);
  return {
    data,
    loading,
    error,
    retry: () => {
      setLoading(true);
      setRetry((current) => current + 1);
    },
    setData,
  };
}

function PageSection({ title, description, children, action }) {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm font-medium text-teal-700">CommunityConnect · Donor</p><h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">{title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{description}</p></div>
        {action}
      </div>
      {children}
    </div>
  );
}

function LoadState({ loading, error, retry, empty, children }) {
  if (loading) return <div className={`${panelClass} grid min-h-48 place-items-center px-6 text-sm text-slate-500`} role="status">Loading…</div>;
  if (error) return <div className={`${panelClass} flex flex-col items-center gap-3 px-6 py-10 text-center`} role="alert"><p className="text-sm text-red-700">{error}</p><button onClick={retry} className="rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800">Try again</button></div>;
  if (empty) return <div className={`${panelClass} px-6 py-12 text-center`}><div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-slate-500"><FileText size={21} /></div><p className="mt-3 font-semibold text-slate-800">{empty}</p><p className="mt-1 text-sm text-slate-500">Information will appear here when it is available.</p></div>;
  return children;
}

function DonationDetails({ donation, onClose }) {
  return <Modal isOpen={!!donation} onClose={onClose} title="Donation details">
    {donation && <div className="space-y-5">
      <div><h3 className="text-lg font-bold text-slate-900">{nameOf(donation)}</h3><p className="mt-1 text-sm text-slate-500">{organizationOf(donation)}</p></div>
      <dl className="grid grid-cols-2 gap-4 text-sm">
        <div><dt className="text-slate-500">Donation ID</dt><dd className="mt-1 font-medium text-slate-800">{donation.id || '—'}</dd></div>
        <div><dt className="text-slate-500">Type</dt><dd className="mt-1 font-medium text-slate-800">{typeOf(donation)}</dd></div>
        <div><dt className="text-slate-500">Date</dt><dd className="mt-1 font-medium text-slate-800">{readableDate(donationDate(donation))}</dd></div>
        <div><dt className="text-slate-500">Amount / quantity</dt><dd className="mt-1 font-medium text-slate-800">{donation.amount_inr || donation.amount ? money(donation.amount_inr || donation.amount) : donation.quantity !== undefined ? `${donation.quantity} ${donation.unit || 'items'}` : '—'}</dd></div>
      </dl>
      {donation.description && <p className="text-sm leading-6 text-slate-600">{donation.description}</p>}
      <div className="flex items-center justify-between border-t border-slate-100 pt-4"><span className="text-sm text-slate-500">Status</span><StatusBadge status={donation.status || 'Unknown'} /></div>
      <Link to={`/donor/tracking?id=${encodeURIComponent(donation.id || '')}`} onClick={onClose} className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:underline"><MapPin size={15} /> Track this donation</Link>
    </div>}
  </Modal>;
}

function OpportunityPage() {
  const { organizations } = useAuth();
  const navigate = useNavigate();
  const { data, loading, error, retry } = useRemoteData(fetchOpportunities, demoDonationOpportunities);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All categories');
  const [location, setLocation] = useState('All locations');
  const [selected, setSelected] = useState(null);
  const verified = useMemo(() => new Set(organizations.filter((item) => /verified/i.test(item.status || '')).map((item) => item.name)), [organizations]);
  const list = data || (error ? demoDonationOpportunities.filter((item) => verified.has(item.organization)) : []);
  const locations = [...new Set(list.map((item) => item.location).filter(Boolean))];
  const filtered = list.filter((item) => {
    const org = item.organization_name || item.organization?.name || item.organization || '';
    const text = `${item.title || item.name || ''} ${org} ${item.category || ''} ${item.location || ''}`.toLowerCase();
    const categoryMatch = category === 'All categories' || item.category === category;
    const locationMatch = location === 'All locations' || item.location === location;
    const isVerified = item.verified === true || item.organization_verified === true || verified.has(org) || item.organizationStatus === 'Verified';
    return isVerified && categoryMatch && locationMatch && text.includes(query.toLowerCase());
  });
  return <PageSection title="Donation Opportunities" description="Browse available community requirements, search verified organizations, and choose a need to support.">
    <section className={`${panelClass} p-4 sm:p-5`}>
      <div className="grid gap-3 md:grid-cols-[minmax(220px,1fr)_190px_190px]">
        <label className="relative"><span className="sr-only">Search organizations and needs</span><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search organizations or needs" className={`${inputClass} pl-9`} /></label>
        <label><span className="sr-only">Filter by category</span><select value={category} onChange={(event) => setCategory(event.target.value)} className={inputClass}><option>All categories</option>{[...new Set(list.map((item) => item.category).filter(Boolean))].map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span className="sr-only">Filter by location</span><select value={location} onChange={(event) => setLocation(event.target.value)} className={inputClass}><option>All locations</option>{locations.map((item) => <option key={item}>{item}</option>)}</select></label>
      </div>
      {error && <p className="mt-3 text-xs text-amber-700">Showing clearly marked sample opportunities while live listings are unavailable.</p>}
    </section>
    <LoadState loading={loading} error={error ? '' : error} retry={retry} empty={!loading && !filtered.length ? 'No verified opportunities match these filters' : ''}>
      {filtered.length > 0 && <div className="grid gap-4 lg:grid-cols-2">
        {filtered.map((item) => {
          const org = item.organization_name || item.organization?.name || item.organization || 'Verified organization';
          return <article key={item.id} className={`${panelClass} p-5 transition hover:shadow-md`}>
            <div className="flex items-start justify-between gap-3"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-700"><HeartHandshake size={20} /></span><div><h2 className="font-bold text-slate-900">{item.title || item.name || 'Community need'}</h2><p className="mt-1 text-sm text-slate-500">{org}</p></div></div><span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700"><BadgeCheck size={14} /> Verified</span></div>
            <div className="mt-4 flex flex-wrap gap-2"><span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">{item.category || 'Community support'}</span>{item.location && <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"><MapPin size={13} />{item.location}</span>}{item.isDemo && <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">Sample listing</span>}</div>
            {item.description && <p className="mt-4 text-sm leading-6 text-slate-600">{item.description}</p>}
            {(item.target_amount || item.required_quantity) && <p className="mt-4 text-sm font-semibold text-slate-700">{item.target_amount ? `Target: ${money(item.target_amount)}` : `Required: ${item.required_quantity} ${item.unit || 'items'}`}</p>}
            {item.progress !== undefined && <div className="mt-3"><div className="mb-1 flex justify-between text-xs text-slate-500"><span>Current progress</span><span>{item.progress}%</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-teal-600" style={{ width: `${Math.min(100, Math.max(0, Number(item.progress) || 0))}%` }} /></div></div>}
            <div className="mt-5 flex gap-2"><button onClick={() => setSelected(item)} className="flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">View Details</button><button onClick={() => navigate(`/donor/donate?opportunity=${encodeURIComponent(item.id)}`)} className="flex-1 rounded-lg bg-indigo-700 px-3 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800">Contribute</button></div>
          </article>;
        })}
      </div>}
    </LoadState>
    <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Community need details">
      {selected && <div className="space-y-4"><div><h2 className="text-lg font-bold">{selected.title || selected.name}</h2><p className="mt-1 text-sm text-slate-500">{selected.organization_name || selected.organization?.name || selected.organization} · {selected.category}</p></div><p className="flex items-center gap-2 text-sm text-emerald-700"><ShieldCheck size={17} /> Verified organization</p><p className="text-sm leading-6 text-slate-600">{selected.description || 'Details will be provided by the organization.'}</p><button onClick={() => { const id = selected.id; setSelected(null); navigate(`/donor/donate?opportunity=${encodeURIComponent(id)}`); }} className="w-full rounded-xl bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800">Start contributing</button></div>}
    </Modal>
  </PageSection>;
}

function DonationFormPage({ resource = false }) {
  const { user, organizations } = useAuth();
  const [searchParams] = useSearchParams();
  const { addToast } = useToast();
  const [opportunities, setOpportunities] = useState([]);
  const [form, setForm] = useState(() => resource
    ? { category: '', item_name: '', quantity: '', condition: '', fulfillment_method: '', organization_id: '', notes: '' }
    : { opportunity_id: searchParams.get('opportunity') || '', organization_id: '', amount_inr: '', payment_method: '', message: '' });
  const [reviewOpen, setReviewOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState('');
  const [confirmation, setConfirmation] = useState(null);
  const verifiedOrganizations = organizations.filter((item) => /verified/i.test(item.status || ''));
  useEffect(() => {
    let active = true;
    fetchOpportunities().then((items) => {
      if (active) setOpportunities(items);
    }).catch(() => {
      if (active) {
        const verifiedNames = new Set(organizations.filter((item) => /verified/i.test(item.status || '')).map((item) => item.name));
        setOpportunities(demoDonationOpportunities.filter((item) => verifiedNames.has(item.organization)));
      }
    });
    return () => { active = false; };
  }, [organizations]);
  const availableOrganizations = [...new Map([
    ...verifiedOrganizations.map((item) => [item.id, { id: item.id, name: item.name }]),
    ...opportunities.filter((item) => item.verified || item.organization_verified || item.isDemo).map((item) => {
      const org = item.organization || {};
      const name = item.organization_name || org.name || item.organization;
      const verifiedMatch = verifiedOrganizations.find((organization) => organization.name === name);
      const id = item.organization_id || org.id || verifiedMatch?.id || item.id;
      return [id, { id, name }];
    }),
  ]).values()];
  const selectedOpportunity = opportunities.find((item) => String(item.id) === String(form.opportunity_id));
  const opportunityOrganizationName = selectedOpportunity?.organization_name || selectedOpportunity?.organization?.name || selectedOpportunity?.organization;
  const opportunityOrganization = organizations.find((item) => item.name === opportunityOrganizationName);
  const selectedOrganizationId = form.organization_id || selectedOpportunity?.organization_id || selectedOpportunity?.organization?.id || opportunityOrganization?.id || '';
  const setField = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  const submit = async () => {
    setSubmitting(true);
    setFailure('');
    try {
      const response = resource ? await createResourceContribution({
        ...form,
        organization_id: selectedOrganizationId,
        quantity: Number(form.quantity),
        organization_name: availableOrganizations.find((item) => String(item.id) === String(selectedOrganizationId))?.name,
      }) : await createDonation({
        ...form,
        organization_id: selectedOrganizationId,
        amount_inr: Number(form.amount_inr),
        donor_name: user?.name,
        donor_email: user?.email,
        organization_name: availableOrganizations.find((item) => String(item.id) === String(selectedOrganizationId))?.name,
      });
      setConfirmation({
        id: response?.id || response?.donation_id || 'Received',
        status: response?.payment_status || response?.status || 'Not confirmed',
        demo: response?.demo === true,
        message: resource
          ? response?.demo
            ? 'Development demo: the resource contribution was saved only as a temporary demo result. It was not submitted to Django or stored in the database.'
            : 'Your resource contribution was accepted by the connected service.'
          : response?.demo
            ? 'Development demo: a local demo reference was created. No Django donation record was created and no real payment was requested.'
            : `The connected service accepted your contribution request. Payment status: ${response?.payment_status || 'not confirmed'}.`,
      });
      setReviewOpen(false);
      if (response?.demo) {
        addToast(resource ? 'Development demo contribution completed locally.' : 'Development demo donation completed locally; no payment was requested.', 'warning');
      } else {
        addToast(resource ? 'Contribution submitted to the service.' : 'Donation request submitted; payment status is not confirmed.', resource ? 'success' : 'info');
      }
    } catch (error) {
      setFailure(errorText(error, 'We couldn’t submit this contribution. No payment was made.'));
    } finally {
      setSubmitting(false);
    }
  };
  const orgSelect = <label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Beneficiary organization <span className="text-red-600">*</span></span><select required value={selectedOrganizationId} onChange={setField('organization_id')} className={inputClass}><option value="">Select a verified organization</option>{availableOrganizations.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>{availableOrganizations.length === 0 && <span className="mt-1 block text-xs text-amber-700">Verified beneficiaries will appear when available.</span>}</label>;

  if (confirmation) return <PageSection title={resource ? 'Resource contribution submitted' : 'Donation request received'} description="The response below reflects the server response; this frontend does not process payments.">
    <div className={`${panelClass} mx-auto max-w-xl p-7 text-center sm:p-9`}>
      {confirmation.demo && <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-amber-800">Development demo mode</p>}
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-teal-50 text-teal-700"><CheckCircle2 size={26} /></div>
      <h2 className="mt-4 text-xl font-bold text-slate-900">{confirmation.demo ? 'Demo submission complete' : resource ? 'Contribution request received' : 'Donation request received'}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{confirmation.message}</p>
      <p className="mt-4 text-xs text-slate-500">Reference: {confirmation.id} · Status: {confirmation.status}</p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row"><Link to="/donor/donations" className="rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800">{confirmation.demo ? 'View Demo Context' : 'View My Donations'}</Link><Link to="/donor/dashboard" className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Back to dashboard</Link></div>
    </div>
  </PageSection>;

  return <PageSection title={resource ? 'Resource Contributions' : 'Make a Donation'} description={resource ? 'Tell an organization what you can contribute and how it can be delivered.' : 'Select a verified beneficiary, enter your amount, and review the request before submitting.'}>
    {developmentDemoEnabled() && <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900"><strong>Development/demo mode:</strong> submissions create only a temporary local demo reference. No Django record or real payment is created.</div>}
    {failure && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{failure}</div>}
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,.65fr)]">
      <form onSubmit={(event) => { event.preventDefault(); setFailure(''); setReviewOpen(true); }} className={`${panelClass} space-y-5 p-5 sm:p-6`}>
        {!resource && <label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Donation opportunity <span className="text-xs font-normal text-slate-400">Optional</span></span><select value={form.opportunity_id} onChange={(event) => { setForm((current) => ({ ...current, opportunity_id: event.target.value, organization_id: opportunities.find((item) => String(item.id) === event.target.value)?.organization_id || current.organization_id })); }} className={inputClass}><option value="">Choose an opportunity or donate generally</option>{opportunities.filter((item) => item.verified || item.organization_verified).map((item) => <option key={item.id} value={item.id}>{item.title || item.name} · {item.organization_name || item.organization?.name || item.organization}</option>)}</select></label>}
        {!resource ? <>{orgSelect}<div className="grid gap-5 sm:grid-cols-2"><FormInput label="Donation amount (INR)" type="number" min="1" step="1" value={form.amount_inr} onChange={setField('amount_inr')} placeholder="Enter amount in ₹" required /><label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Payment method <span className="text-red-600">*</span></span><select required value={form.payment_method} onChange={setField('payment_method')} className={inputClass}><option value="">Select payment method</option><option value="upi">UPI</option><option value="card">Debit / credit card</option><option value="net_banking">Net banking</option><option value="bank_transfer">Bank transfer</option></select></label></div><label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Message to organization <span className="text-xs font-normal text-slate-400">Optional</span></span><textarea rows="3" maxLength="500" value={form.message} onChange={setField('message')} className={inputClass} placeholder="Add a note with your contribution" /></label></>
          : <><div className="grid gap-5 sm:grid-cols-2"><label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Resource category <span className="text-red-600">*</span></span><select required value={form.category} onChange={setField('category')} className={inputClass}><option value="">Choose a category</option>{['Food', 'Clothing', 'Books', 'Medical Supplies', 'Household Items', 'Other'].map((item) => <option key={item}>{item}</option>)}</select></label><FormInput label="Item name" value={form.item_name} onChange={setField('item_name')} placeholder="e.g. packaged rice, school books" required /></div><div className="grid gap-5 sm:grid-cols-2"><FormInput label="Quantity" type="number" min="1" step="1" value={form.quantity} onChange={setField('quantity')} placeholder="Number of items" required /><label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Item condition <span className="text-red-600">*</span></span><select required value={form.condition} onChange={setField('condition')} className={inputClass}><option value="">Choose condition</option><option value="new">New</option><option value="good">Good</option><option value="usable">Usable</option></select></label></div><div className="grid gap-5 sm:grid-cols-2"><label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Pickup or delivery preference <span className="text-red-600">*</span></span><select required value={form.fulfillment_method} onChange={setField('fulfillment_method')} className={inputClass}><option value="">Choose preference</option><option value="pickup">Schedule pickup</option><option value="delivery">I can deliver</option></select></label>{orgSelect}</div><label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Additional details <span className="text-xs font-normal text-slate-400">Optional</span></span><textarea rows="3" maxLength="500" value={form.notes} onChange={setField('notes')} className={inputClass} placeholder="Availability, delivery notes, or other helpful details" /></label></>}
        <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between"><p className="text-xs leading-5 text-slate-500">{resource ? 'This contribution is not recorded until the connected service accepts the request.' : 'Submitting a request does not process a payment. Payment confirmation must come from an integrated gateway.'}</p><button type="submit" className="shrink-0 rounded-xl bg-indigo-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-800">{resource ? 'Review contribution' : 'Review donation'}</button></div>
      </form>
      <aside className={`${panelClass} h-fit bg-gradient-to-br from-indigo-50 to-teal-50 p-5 sm:p-6`}>
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-white text-indigo-700 shadow-sm">{resource ? <Package size={20} /> : <CircleDollarSign size={20} />}</div><h2 className="mt-4 font-bold text-slate-900">{resource ? 'Giving useful goods' : 'Giving with confidence'}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{resource ? 'Choose items in usable condition and add a pickup or drop-off preference so the organization can coordinate with you.' : 'Your donation request is sent to the service for review. Payment processing is unavailable until a payment gateway is connected.'}</p>
        {selectedOpportunity && <div className="mt-5 rounded-xl border border-indigo-100 bg-white/80 p-4"><p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">Selected need</p><p className="mt-1 font-semibold text-slate-900">{selectedOpportunity.title || selectedOpportunity.name}</p><p className="mt-1 text-xs text-slate-500">{selectedOpportunity.organization_name || selectedOpportunity.organization?.name || selectedOpportunity.organization}</p></div>}
        <div className="mt-5 space-y-3 text-xs text-slate-600"><p className="flex items-start gap-2"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal-700" /> Choose a verified beneficiary when available.</p><p className="flex items-start gap-2"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-teal-700" /> Review all details before sending your request.</p></div>
      </aside>
    </div>
    <Modal isOpen={reviewOpen} onClose={() => setReviewOpen(false)} title={resource ? 'Review resource contribution' : 'Review donation'} size="md">
      <div className="space-y-4"><p className="text-sm text-slate-600">Confirm that the details are correct before sending them to CommunityConnect.</p><dl className="space-y-3 rounded-xl bg-slate-50 p-4 text-sm">{resource ? <><div className="flex justify-between gap-4"><dt className="text-slate-500">Item</dt><dd className="text-right font-medium">{form.item_name} · {form.quantity}</dd></div><div className="flex justify-between gap-4"><dt className="text-slate-500">Category / condition</dt><dd className="text-right font-medium">{form.category} · {form.condition}</dd></div><div className="flex justify-between gap-4"><dt className="text-slate-500">Fulfillment</dt><dd className="text-right font-medium">{form.fulfillment_method}</dd></div></> : <><div className="flex justify-between gap-4"><dt className="text-slate-500">Amount</dt><dd className="text-right font-semibold">{money(form.amount_inr)}</dd></div><div className="flex justify-between gap-4"><dt className="text-slate-500">Payment method</dt><dd className="text-right font-medium">{form.payment_method.replace('_', ' ')}</dd></div></>}<div className="flex justify-between gap-4"><dt className="text-slate-500">Beneficiary</dt><dd className="text-right font-medium">{availableOrganizations.find((item) => String(item.id) === String(selectedOrganizationId))?.name || '—'}</dd></div></dl>{!resource && <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-800">No payment will be taken by this frontend. A gateway must confirm the payment status.</p>}<div className="flex justify-end gap-2"><button onClick={() => setReviewOpen(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">Edit details</button><button disabled={submitting} onClick={submit} className="rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{submitting ? 'Submitting…' : resource ? 'Submit contribution' : 'Submit donation request'}</button></div></div>
    </Modal>
  </PageSection>;
}

function DonationsPage({ history = false }) {
  const { data, loading, error, retry } = useRemoteData(fetchDonations);
  const [filter, setFilter] = useState(history ? 'Completed' : 'All');
  const [selected, setSelected] = useState(null);
  const donations = data || [];
  const filtered = donations.filter((item) => {
    if (history) return isComplete(item);
    if (filter === 'All') return true;
    if (filter === 'Monetary') return isMonetary(item);
    if (filter === 'Resources') return !isMonetary(item);
    if (filter === 'Pending') return /pending|awaiting|submitted/i.test(item.status || '');
    if (filter === 'In Progress') return /progress|confirmed|scheduled|received/i.test(item.status || '') && !isComplete(item);
    return isComplete(item);
  }).sort((a, b) => new Date(donationDate(b) || 0) - new Date(donationDate(a) || 0));
  return <PageSection title={history ? 'Donation History' : 'My Donations'} description={history ? 'A chronological record of completed contributions, with receipts when the service provides them.' : 'All monetary and resource contributions associated with your account.'} action={!history && <Link to="/donor/donate" className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800"><CircleDollarSign size={16} /> Make a Donation</Link>}>
    {!history && <div className="flex flex-wrap gap-2">{donationFilters.map((item) => <button key={item} onClick={() => setFilter(item)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filter === item ? 'bg-indigo-700 text-white' : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`}>{item}</button>)}</div>}
    {history && <div className="flex items-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm text-indigo-800"><BookOpen size={17} /> Only completed and delivered donations are shown in this history.</div>}
    {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}<button onClick={retry} className="ml-3 font-semibold underline">Try again</button></div>}
    <LoadState loading={loading} error="" retry={retry} empty={!loading && !filtered.length ? (history ? 'No completed donations are available yet' : 'No donations match this filter') : ''}>
      {!!filtered.length && <div className={`${panelClass} overflow-hidden`}>
        <div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr>{[...(history ? ['Donation ID'] : []), 'Donation', 'Type', 'Organization', 'Date', 'Amount or quantity', 'Status', 'Actions'].map((item) => <th key={item} className="px-4 py-3 font-semibold first:pl-6 last:pr-6">{item}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">
          {filtered.map((item) => <tr key={item.id} className="hover:bg-slate-50/60">
            {history && <td className="px-4 py-4 pl-6 font-mono text-xs text-slate-600">{item.id || '—'}</td>}
            <td className={`px-4 py-4 font-semibold text-slate-900 ${history ? '' : 'pl-6'}`}>{nameOf(item)}</td><td className="px-4 py-4 text-slate-600">{typeOf(item)}</td><td className="px-4 py-4 text-slate-600">{organizationOf(item)}</td><td className="px-4 py-4 text-slate-600">{readableDate(donationDate(item))}</td><td className="px-4 py-4 font-medium">{item.amount_inr || item.amount ? money(item.amount_inr || item.amount) : item.quantity !== undefined ? `${item.quantity} ${item.unit || 'items'}` : '—'}</td><td className="px-4 py-4"><StatusBadge status={item.status || 'Unknown'} /></td><td className="px-4 py-4 pr-6"><div className="flex items-center gap-3"><button onClick={() => setSelected(item)} className="font-semibold text-indigo-700 hover:underline">Details</button><Link to={`/donor/tracking?id=${encodeURIComponent(item.id || '')}`} className="font-semibold text-teal-700 hover:underline">Track</Link>{history && item.receipt_url && <a href={item.receipt_url} target="_blank" rel="noreferrer" className="font-semibold text-slate-600 hover:underline">Receipt</a>}</div></td>
          </tr>)}
        </tbody></table></div>
      </div>}
    </LoadState>
    <DonationDetails donation={selected} onClose={() => setSelected(null)} />
  </PageSection>;
}

function TrackingPage() {
  const { data, loading, error, retry } = useRemoteData(fetchDonations);
  const [searchParams, setSearchParams] = useSearchParams();
  const donations = data || [];
  const selected = donations.find((item) => String(item.id) === searchParams.get('id')) || null;
  const events = useMemo(() => {
    if (!selected) return [];
    if (Array.isArray(selected.timeline)) return selected.timeline.filter((item) => item.date || item.timestamp || item.completed_at);
    const result = [];
    const stages = [
      ['submitted_at', 'Donation Submitted'],
      ['confirmed_at', 'Commitment Confirmed'],
      ['payment_confirmed_at', 'Payment Confirmed'],
      ['pickup_scheduled_at', 'Resource Pickup Scheduled'],
      ['received_at', 'Donation Received by Organization'],
      ['distribution_at', 'Distribution or Delivery'],
      ['completed_at', 'Completed'],
    ];
    stages.forEach(([field, label]) => {
      if (selected[field]) result.push({ label, date: selected[field], status: 'Completed' });
    });
    if (!result.length && donationDate(selected)) result.push({ label: 'Donation Submitted', date: donationDate(selected), status: selected.status || 'Recorded' });
    return result;
  }, [selected]);
  const selectDonation = (id) => setSearchParams(id ? { id } : {});
  return <PageSection title="Donation Tracking" description="Select a donation to view its recorded status and supported timeline events.">
    <LoadState loading={loading} error={error} retry={retry} empty={!loading && !donations.length ? 'No donations are available to track' : ''}>
      {!!donations.length && <div className="grid gap-5 lg:grid-cols-[minmax(250px,.7fr)_minmax(0,1.3fr)]">
        <section className={`${panelClass} p-4`}><h2 className="mb-3 font-bold">Your donations</h2><div className="space-y-2">{donations.map((item) => <button key={item.id} onClick={() => selectDonation(item.id)} className={`w-full rounded-xl border p-3 text-left transition ${selected?.id === item.id ? 'border-indigo-300 bg-indigo-50' : 'border-slate-100 hover:bg-slate-50'}`}><span className="flex items-center justify-between gap-2"><span className="truncate text-sm font-semibold text-slate-800">{nameOf(item)}</span><ChevronDown size={15} className="-rotate-90 text-slate-400" /></span><span className="mt-1 block text-xs text-slate-500">{item.id} · {readableDate(donationDate(item))}</span></button>)}</div></section>
        <section className={`${panelClass} p-5 sm:p-6`}>{selected ? <><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-lg font-bold">{nameOf(selected)}</h2><p className="mt-1 text-sm text-slate-500">{selected.id} · {organizationOf(selected)}</p></div><StatusBadge status={selected.status || 'Unknown'} /></div>
          {events.length ? <ol className="mt-7 space-y-0">{events.map((event, index) => <li key={`${event.label}-${event.date}-${index}`} className="relative flex gap-4 pb-7 last:pb-0"><span className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full ${index === events.length - 1 ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'}`}>{index === events.length - 1 ? <Clock3 size={15} /> : <CheckCircle2 size={15} />}</span>{index < events.length - 1 && <span className="absolute left-4 top-8 h-full w-px bg-slate-200" />}<span className="min-w-0 flex-1"><span className="block font-semibold text-slate-800">{event.label || event.title || event.stage}</span><span className="mt-1 block text-xs text-slate-500">{readableDate(event.date || event.timestamp || event.completed_at)}{event.description ? ` · ${event.description}` : ''}</span></span></li>)}</ol> : <div className="mt-6 rounded-xl bg-slate-50 p-5 text-sm text-slate-600">No additional tracking milestones have been recorded for this donation.</div>}
          </> : <div className="grid min-h-64 place-items-center text-center"><div><MapPin size={24} className="mx-auto text-indigo-600" /><p className="mt-3 font-semibold text-slate-800">Choose a donation to track</p><p className="mt-1 text-sm text-slate-500">Only events present in your donation record are shown.</p></div></div>}</section>
      </div>}
    </LoadState>
  </PageSection>;
}

function NotificationsPage() {
  const { data, loading, error, retry, setData } = useRemoteData(fetchNotifications);
  const [busy, setBusy] = useState('');
  const { addToast } = useToast();
  const notifications = data || [];
  const markRead = async (item) => {
    setBusy(item.id);
    try {
      await markNotificationRead(item.id);
      setData((current) => current.map((notification) => notification.id === item.id ? { ...notification, read: true } : notification));
      addToast('Notification marked as read.', 'success');
    } catch (failure) {
      addToast(errorText(failure, 'Could not update this notification.'), 'error');
    } finally {
      setBusy('');
    }
  };
  return <PageSection title="Notifications" description="Donation confirmations, payment updates, pickup reminders, delivery confirmations, and organization updates.">
    <LoadState loading={loading} error={error} retry={retry} empty={!loading && !notifications.length ? 'You have no notifications yet' : ''}>
      {!!notifications.length && <section className={`${panelClass} divide-y divide-slate-100`}>
        {notifications.map((item) => <article key={item.id} className={`flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between ${item.read ? '' : 'bg-indigo-50/35'}`}><div className="flex gap-3"><span className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl ${item.read ? 'bg-slate-100 text-slate-500' : 'bg-indigo-100 text-indigo-700'}`}>{/payment/i.test(item.type || item.title || '') ? <WalletCards size={17} /> : /pickup/i.test(item.type || item.title || '') ? <Truck size={17} /> : /delivery|received/i.test(item.type || item.title || '') ? <Package size={17} /> : <HeartHandshake size={17} />}</span><div><p className="font-semibold text-slate-900">{item.title || item.type || 'Organization update'}</p><p className="mt-1 text-sm leading-6 text-slate-600">{item.message || item.description}</p><p className="mt-2 text-xs text-slate-500">{readableDate(item.created_at || item.date)}{item.read ? ' · Read' : ' · Unread'}</p></div></div>{!item.read && <button disabled={busy === item.id} onClick={() => markRead(item)} className="shrink-0 rounded-lg border border-indigo-200 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 disabled:opacity-50">{busy === item.id ? 'Updating…' : 'Mark as read'}</button>}</article>)}
      </section>}
    </LoadState>
  </PageSection>;
}

function ProfilePage() {
  const { user } = useAuth();
  const { addToast } = useToast();
  const profileFallback = useMemo(() => ({
    full_name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    profile_image: '',
  }), [user]);
  const { data, loading, error, retry } = useRemoteData(fetchDonorProfile, profileFallback);
  const [profileOverrides, setProfileOverrides] = useState({});
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [saving, setSaving] = useState(false);
  const [password, setPassword] = useState({ current_password: '', new_password: '', confirm_password: '' });
  const [passwordError, setPasswordError] = useState('');
  const profile = {
    full_name: data?.full_name || data?.name || user?.name || '',
    email: data?.email || user?.email || '',
    phone: data?.phone || '',
    address: data?.address || '',
    profile_image: data?.profile_image || data?.avatar || '',
    ...profileOverrides,
  };
  useEffect(() => {
    if (avatarPreview.startsWith('blob:')) return () => URL.revokeObjectURL(avatarPreview);
    return undefined;
  }, [avatarPreview]);
  const change = (field) => (event) => setProfileOverrides((current) => ({ ...current, [field]: event.target.value }));
  const save = async (event) => {
    event.preventDefault();
    if (!profile.full_name.trim() || !profile.email.trim()) return;
    setSaving(true);
    try {
      const body = new FormData();
      Object.entries(profile).forEach(([key, value]) => body.append(key, value));
      if (avatar) body.append('profile_image', avatar);
      await updateDonorProfile(body);
      addToast('Profile updated by the donor service.', 'success');
    } catch (failure) {
      addToast(errorText(failure, 'Could not save your profile.'), 'error');
    } finally {
      setSaving(false);
    }
  };
  const changePassword = async (event) => {
    event.preventDefault();
    setPasswordError('');
    if (password.new_password.length < 8) { setPasswordError('New password must contain at least 8 characters.'); return; }
    if (password.new_password !== password.confirm_password) { setPasswordError('New password and confirmation do not match.'); return; }
    try {
      await changeDonorPassword({ current_password: password.current_password, new_password: password.new_password });
      setPassword({ current_password: '', new_password: '', confirm_password: '' });
      addToast('Password updated by the donor service.', 'success');
    } catch (failure) {
      setPasswordError(errorText(failure, 'Could not update your password.'));
    }
  };
  return <PageSection title="My Profile" description="Update the contact details organizations use to coordinate with you and manage your account security.">
    {loading ? <div className={`${panelClass} grid min-h-48 place-items-center text-sm text-slate-500`}>Loading profile…</div>
      : <>{error && <div role="alert" className="flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"><span>{error} You can still edit your account details, but saving requires the donor service.</span><button onClick={retry} className="shrink-0 font-semibold underline">Retry</button></div>}
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.2fr)_minmax(290px,.8fr)]">
          <form onSubmit={save} className={`${panelClass} p-5 sm:p-6`}>
            <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
              <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">{avatarPreview || profile.profile_image ? <img src={avatarPreview || profile.profile_image} alt="Profile" className="h-full w-full object-cover" /> : <UserRound size={25} />}</div>
              <div className="flex-1"><p className="font-semibold text-slate-900">Profile image</p><p className="mt-1 text-xs text-slate-500">JPG or PNG, up to 5 MB.</p><label className="mt-2 inline-flex cursor-pointer text-sm font-semibold text-indigo-700 hover:underline">Choose image<input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(event) => { const file = event.target.files?.[0]; if (file && file.size <= 5 * 1024 * 1024) { setAvatar(file); setAvatarPreview(URL.createObjectURL(file)); } else if (file) addToast('Choose an image smaller than 5 MB.', 'warning'); }} /></label></div>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2"><FormInput label="Full name" value={profile.full_name} onChange={change('full_name')} required /><FormInput label="Email address" type="email" value={profile.email} onChange={change('email')} required /><FormInput label="Phone number" type="tel" value={profile.phone} onChange={change('phone')} placeholder="Enter phone number" /><FormInput label="Address" value={profile.address} onChange={change('address')} placeholder="Street, city, postal code" className="sm:col-span-2" /></div>
            <div className="mt-6 flex justify-end border-t border-slate-100 pt-5"><button disabled={saving} className="rounded-xl bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 disabled:opacity-50">{saving ? 'Saving…' : 'Save Profile'}</button></div>
          </form>
          <form onSubmit={changePassword} className={`${panelClass} h-fit p-5 sm:p-6`}><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700"><ShieldCheck size={19} /></span><div><h2 className="font-bold">Password & security</h2><p className="mt-1 text-xs text-slate-500">Update your account password securely.</p></div></div><div className="mt-5 space-y-4"><FormInput label="Current password" type="password" autoComplete="current-password" value={password.current_password} onChange={(event) => setPassword((current) => ({ ...current, current_password: event.target.value }))} required /><FormInput label="New password" type="password" autoComplete="new-password" value={password.new_password} onChange={(event) => setPassword((current) => ({ ...current, new_password: event.target.value }))} required /><FormInput label="Confirm new password" type="password" autoComplete="new-password" value={password.confirm_password} onChange={(event) => setPassword((current) => ({ ...current, confirm_password: event.target.value }))} required /></div>{passwordError && <p role="alert" className="mt-3 text-xs text-red-700">{passwordError}</p>}<button className="mt-5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Update Password</button><p className="mt-3 text-xs leading-5 text-slate-500">Security changes are sent to the donor service. This page does not store passwords locally.</p></form>
        </div></>}
  </PageSection>;
}

export default function DonorWorkspace({ section }) {
  const [title, description] = pageConfig[section] || ['Donor', 'Manage your giving activity.'];
  let content;
  if (section === 'opportunities') content = <OpportunityPage />;
  else if (section === 'donate') content = <DonationFormPage />;
  else if (section === 'resources') content = <DonationFormPage resource />;
  else if (section === 'donations') content = <DonationsPage />;
  else if (section === 'tracking') content = <TrackingPage />;
  else if (section === 'history') content = <DonationsPage history />;
  else if (section === 'notifications') content = <NotificationsPage />;
  else if (section === 'profile') content = <ProfilePage />;
  else content = <PageSection title={title} description={description} />;

  return <DashboardLayout navItems={donorNav} title={title}>{content}</DashboardLayout>;
}
