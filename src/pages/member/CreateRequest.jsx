import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import FormInput from '../../components/ui/FormInput';
import SelectInput from '../../components/ui/SelectInput';
import TextArea from '../../components/ui/TextArea';
import FileUpload from '../../components/ui/FileUpload';
import { CATEGORIES, PRIORITIES } from '../../data/mockData';
import { useToast } from '../../context/ToastContext';
import { helpSeekerNav as nav } from '../../constants/navigation';

export default function CreateRequest() {
  const [data, setData] = useState({ title: '', category: '', description: '', location: '', priority: 'Medium', requiredDate: '' });
  const [errors, setErrors] = useState({});
  const { addToast } = useToast();
  const navigate = useNavigate();
  const update = (field) => (event) => setData((current) => ({ ...current, [field]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!data.title.trim()) nextErrors.title = 'Request title is required.';
    if (!data.category) nextErrors.category = 'Select an assistance category.';
    if (!data.description.trim()) nextErrors.description = 'Provide a clear description.';
    if (!data.location.trim()) nextErrors.location = 'Location is required.';
    if (!data.requiredDate) nextErrors.requiredDate = 'Required date is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    addToast('Request submitted for review.', 'success');
    navigate('/help-seeker/requests');
  };

  return (
    <DashboardLayout navItems={nav} title="Create Request">
      <div className="mx-auto max-w-4xl">
        <div><p className="text-sm text-[#64748B]">Submit a new assistance request</p><h2 className="mt-1 text-2xl font-bold">Create request</h2></div>
        <form onSubmit={submit} className="mt-6 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_3px_rgba(23,32,51,.06)] sm:p-6">
          <div className="grid gap-5 md:grid-cols-2">
            <FormInput label="Request title" value={data.title} onChange={update('title')} placeholder="What help do you need?" required error={errors.title} className="md:col-span-2" />
            <SelectInput label="Assistance category" value={data.category} onChange={update('category')} options={CATEGORIES} placeholder="Select a category" required error={errors.category} />
            <SelectInput label="Priority" value={data.priority} onChange={update('priority')} options={PRIORITIES} />
            <TextArea label="Detailed description" value={data.description} onChange={update('description')} placeholder="Describe the situation and what assistance is needed." required error={errors.description} className="md:col-span-2" />
            <FormInput label="Location" value={data.location} onChange={update('location')} placeholder="Street, neighborhood, or district" required error={errors.location} />
            <FormInput label="Required date" type="date" value={data.requiredDate} onChange={update('requiredDate')} required error={errors.requiredDate} />
            <div className="md:col-span-2"><FileUpload label="Supporting image" /></div>
          </div>
          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:justify-end"><button type="button" onClick={() => navigate('/help-seeker/requests')} className="rounded-lg border border-[#E2E8F0] px-4 py-2.5 text-sm font-semibold text-[#64748B]">Cancel</button><button type="submit" className="rounded-lg bg-[#3730A3] px-5 py-2.5 text-sm font-semibold text-white">Submit request</button></div>
        </form>
      </div>
    </DashboardLayout>
  );
}
