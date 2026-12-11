import { useMemo, useState } from 'react';
import { Plus, ShieldCheck } from 'lucide-react';
import DashboardLayout from '../layout/DashboardLayout';
import DataTable from '../ui/DataTable';
import StatusBadge from '../ui/StatusBadge';
import SearchBar from '../ui/SearchBar';
import Modal from '../ui/Modal';
import FormInput from '../ui/FormInput';
import ConfirmationDialog from '../ui/ConfirmationDialog';
import { useToast } from '../../context/ToastContext';
import { ROLE_LABELS, ROLES } from '../../constants/roles';
import { roleNavigation } from '../../constants/navigation';
import { getRoleWorkspace } from '../../data/roleWorkspaceData';
import { useAuth } from '../../context/AuthContext';

export default function RoleWorkspace({ role, section }) {
  const config = getRoleWorkspace(role, section);
  const navItems = roleNavigation[role] || [];
  const [items, setItems] = useState(config.items || []);
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [form, setForm] = useState({});
  const { addToast } = useToast();
  const { organizations, updateOrganizationStatus } = useAuth();
  const organizationReview = role === ROLES.SUPER_ADMIN && section === 'organization-verification';
  const fields = config.formFields || [{ key: 'title', label: config.itemLabel || 'Name', placeholder: 'Enter a name' }];
  const displayedItems = organizationReview ? organizations : items;
  const filtered = useMemo(() => displayedItems.filter((item) => `${item.title || item.name || ''} ${item.id || ''} ${item.category || item.type || ''} ${item.status || ''}`.toLowerCase().includes(query.toLowerCase())), [displayedItems, query]);
  const editable = ['Save profile', 'Save settings'].includes(config.action);

  const submit = (event) => {
    event.preventDefault();
    const firstValue = Object.values(form).find((value) => value?.trim());
    if (!firstValue && fields.length) {
      addToast('Complete at least one field before submitting.', 'warning');
      return;
    }
    if (!editable) {
      const title = fields.map((field) => form[field.key]?.trim()).filter(Boolean).join(' · ');
      setItems((current) => [{ id: `DEMO-${Date.now()}`, title, category: config.title, status: 'Recorded', updated: 'Just now' }, ...current]);
    }
    setForm({});
    setModalOpen(false);
    addToast(`${config.action || 'Changes'} saved in this demo view. No backend data was changed.`, 'success');
  };

  const updateReview = (item, status) => {
    if (role === ROLES.SUPER_ADMIN && section === 'organization-verification') {
      updateOrganizationStatus(item.id, status);
    } else {
      setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, status } : entry));
    }
    setConfirmation(null);
    addToast(`Demo status updated to ${status}.`, 'success');
  };

  const columns = [
    { key: 'id', label: 'Reference', render: (_, item) => <span className="font-mono text-xs text-[#64748B]">{item.id || '—'}</span> },
    { key: 'title', label: 'Name / record', render: (value, item) => <div><p className="font-medium">{value || item.name || 'Untitled record'}</p>{item.contact && <p className="mt-0.5 text-xs text-[#64748B]">{item.contact}</p>}</div> },
    { key: 'category', label: 'Type', render: (value, item) => value || item.type || item.location || '—' },
    { key: 'status', label: 'Status', render: (value) => <StatusBadge status={value || 'Pending'} /> },
    { key: 'updated', label: 'Updated', render: (value, item) => value || item.submittedAt || '—' },
    ...(config.review ? [{
      key: 'actions',
      label: 'Review',
      render: (_, item) => ['Pending Verification', 'Under Review', 'Pending review'].includes(item.status)
        ? <div className="flex gap-2"><button onClick={() => setConfirmation({ item, status: 'Verified' })} className="text-xs font-semibold text-[#16A34A]">Approve</button><button onClick={() => setConfirmation({ item, status: 'Rejected' })} className="text-xs font-semibold text-[#DC2626]">Reject</button></div>
        : <span className="text-xs text-[#64748B]">Reviewed</span>,
    }] : []),
  ];

  return (
    <DashboardLayout navItems={navItems} title={config.title}>
      <div className="mx-auto max-w-7xl space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-[#64748B]">{ROLE_LABELS[role]} workspace</p>
            <h1 className="mt-1 text-2xl font-bold">{config.title}</h1>
            <p className="mt-2 max-w-2xl text-sm text-[#64748B]">{config.description}</p>
          </div>
          {config.action && <button onClick={() => setModalOpen(true)} className="flex items-center justify-center gap-2 rounded-lg bg-[#3730A3] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2e2799]"><Plus size={16} />{config.action}</button>}
        </div>

        {config.review && <div className="flex gap-3 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] p-4 text-sm text-[#3730A3]"><ShieldCheck size={18} className="mt-0.5 flex-none" /><p>Verify submitted organization details before changing the demo status. Backend verification and access control are not connected.</p></div>}
        <div className="rounded-xl border border-[#E2E8F0] bg-white shadow-[0_1px_3px_rgba(23,32,51,.06)]">
          <div className="flex flex-col gap-3 border-b border-[#E2E8F0] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div><h2 className="font-semibold">{config.listTitle || 'Records'}</h2><p className="mt-1 text-xs text-[#64748B]">{filtered.length} demonstration records</p></div>
            <SearchBar value={query} onChange={setQuery} placeholder="Search records..." className="sm:w-72" />
          </div>
          <DataTable columns={columns} data={filtered} emptyMessage="No records match this search" />
        </div>
        <p className="text-xs text-[#64748B]">Demo interface only. Actions update temporary local page state; connect an authorized API before using real organization or user data.</p>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={config.action || 'Add record'}>
        <form onSubmit={submit} className="space-y-4">
          {fields.map((field) => <FormInput key={field.key} label={field.label} type={field.type || 'text'} value={form[field.key] || ''} onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))} placeholder={field.placeholder} required={field.required} />)}
          <p className="text-xs text-[#64748B]">This demo form does not submit data to a backend.</p>
          <div className="flex justify-end gap-2 pt-2"><button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-[#E2E8F0] px-4 py-2 text-sm font-medium text-[#64748B]">Cancel</button><button type="submit" className="rounded-lg bg-[#3730A3] px-4 py-2 text-sm font-semibold text-white">Save demo entry</button></div>
        </form>
      </Modal>
      <ConfirmationDialog isOpen={!!confirmation} title="Confirm organization review" message={`${confirmation?.status === 'Verified' ? 'Approve' : 'Reject'} ${confirmation?.item?.name || 'this organization'}? This only changes local demo state.`} confirmLabel={confirmation?.status === 'Verified' ? 'Approve' : 'Reject'} variant={confirmation?.status === 'Verified' ? 'primary' : 'danger'} onClose={() => setConfirmation(null)} onConfirm={() => updateReview(confirmation.item, confirmation.status)} />
    </DashboardLayout>
  );
}
