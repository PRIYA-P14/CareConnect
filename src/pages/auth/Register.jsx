import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BadgeDollarSign, Building2, GraduationCap, HandHeart, HeartHandshake, ShieldCheck, UsersRound } from 'lucide-react';
import AuthLayout from '../../components/layout/AuthLayout';
import FormInput from '../../components/ui/FormInput';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { ROLE_LABELS, ROLES, isOrganizationRole } from '../../constants/roles';

const roleOptions = [
  { role: ROLES.HELP_SEEKER, icon: HandHeart, description: 'Request and track community assistance.' },
  { role: ROLES.NGO_COORDINATOR, icon: HeartHandshake, description: 'Coordinate NGO programs and volunteers.' },
  { role: ROLES.COLLEGE_COORDINATOR, icon: GraduationCap, description: 'Organize student and campus volunteering.' },
  { role: ROLES.CORPORATE_COORDINATOR, icon: Building2, description: 'Manage company CSR programs and teams.' },
  { role: ROLES.VOLUNTEER, icon: UsersRound, description: 'Take part in local assistance activities.' },
  { role: ROLES.DONOR, icon: BadgeDollarSign, description: 'Contribute money or useful resources.' },
];

export default function Register() {
  const [data, setData] = useState({
    name: '', email: '', phone: '', role: ROLES.HELP_SEEKER, password: '', confirmPassword: '',
    location: '', skills: '', organizationName: '', organizationType: '', registrationNumber: '',
  });
  const [errors, setErrors] = useState({});
  const { register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const organizationRegistration = isOrganizationRole(data.role);
  const update = (field) => (event) => setData((current) => ({ ...current, [field]: event.target.value }));
  const selectRole = (role) => {
    setData((current) => ({ ...current, role }));
    setErrors({});
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!data.name.trim()) nextErrors.name = 'Full name is required.';
    if (!data.email.trim()) nextErrors.email = 'Email is required.';
    if (!data.location.trim()) nextErrors.location = 'Location is required.';
    if (data.password.length < 8) nextErrors.password = 'Use at least 8 characters.';
    if (data.password !== data.confirmPassword) nextErrors.confirmPassword = 'Passwords do not match.';
    if (organizationRegistration && !data.organizationName.trim()) nextErrors.organizationName = 'Organization name is required.';
    if (organizationRegistration && !data.registrationNumber.trim()) nextErrors.registrationNumber = 'Registration or affiliation ID is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const result = register(data);
    if (!result.success) {
      addToast(result.message, 'error');
      return;
    }
    if (result.organizationPending) {
      addToast('Application saved in this demo. Organization verification is pending.', 'info');
      navigate(`/${result.role}/verification-pending`);
      return;
    }
    addToast('Demo account created.', 'success');
    navigate(result.destination);
  };

  return (
    <AuthLayout title="Join CommunityConnect" subtitle="Choose how you would like to take part.">
      <form onSubmit={handleSubmit} className="space-y-5">
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">I am joining as a</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {roleOptions.map(({ role, icon: Icon, description }) => (
              <button
                type="button"
                key={role}
                onClick={() => selectRole(role)}
                aria-pressed={data.role === role}
                className={`flex min-h-[92px] items-start gap-3 rounded-xl border p-3 text-left transition-colors ${data.role === role ? 'border-[#3730A3] bg-[#EEF2FF]' : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'}`}
              >
                <span className={`grid h-9 w-9 flex-none place-items-center rounded-lg ${data.role === role ? 'bg-white text-[#3730A3]' : 'bg-[#F8FAFC] text-[#64748B]'}`}><Icon size={18} /></span>
                <span><span className="block text-xs font-semibold">{ROLE_LABELS[role]}</span><span className="mt-1 block text-[11px] leading-4 text-[#64748B]">{description}</span></span>
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-[#64748B]">Super Admin accounts are provisioned through a controlled process and cannot be created here.</p>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput label={organizationRegistration ? 'Coordinator name' : 'Full name'} value={data.name} onChange={update('name')} placeholder="Alex Morgan" required error={errors.name} className="sm:col-span-2" />
          <FormInput label="Email address" type="email" value={data.email} onChange={update('email')} placeholder="alex@example.com" required error={errors.email} />
          <FormInput label="Phone number" type="tel" value={data.phone} onChange={update('phone')} placeholder="+1 555 0100" />

          {organizationRegistration ? (
            <>
              <FormInput label="Organization name" value={data.organizationName} onChange={update('organizationName')} placeholder="Registered organization name" required error={errors.organizationName} className="sm:col-span-2" />
              <FormInput label="Registration / affiliation ID" value={data.registrationNumber} onChange={update('registrationNumber')} placeholder="Enter organization identifier" required error={errors.registrationNumber} />
              <FormInput label="City or service area" value={data.location} onChange={update('location')} placeholder="City, district, or campus" required error={errors.location} />
              {data.role === ROLES.COLLEGE_COORDINATOR && <FormInput label="College / university type" value={data.organizationType} onChange={update('organizationType')} placeholder="College, university, institute" />}
              {data.role === ROLES.NGO_COORDINATOR && <FormInput label="Primary service area" value={data.organizationType} onChange={update('organizationType')} placeholder="Community services, health, education" />}
              {data.role === ROLES.CORPORATE_COORDINATOR && <FormInput label="Industry / CSR focus" value={data.organizationType} onChange={update('organizationType')} placeholder="Industry and CSR focus" />}
            </>
          ) : (
            <>
              <FormInput label="Location" value={data.location} onChange={update('location')} placeholder="District or neighborhood" required error={errors.location} />
              {data.role === ROLES.VOLUNTEER && <FormInput label="Skills and expertise" value={data.skills} onChange={update('skills')} placeholder="Transportation, healthcare" className="sm:col-span-2" />}
              {data.role === ROLES.DONOR && <FormInput label="Contribution interests" value={data.skills} onChange={update('skills')} placeholder="Food, books, monetary support" className="sm:col-span-2" />}
            </>
          )}

          <FormInput label="Password" type="password" value={data.password} onChange={update('password')} placeholder="At least 8 characters" required error={errors.password} />
          <FormInput label="Confirm password" type="password" value={data.confirmPassword} onChange={update('confirmPassword')} placeholder="Repeat password" required error={errors.confirmPassword} />
        </div>

        {organizationRegistration && (
          <div className="flex gap-3 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] p-3 text-xs leading-5 text-[#92400E]">
            <ShieldCheck size={16} className="mt-0.5 flex-none" />
            Organization coordinator access is pending Super Admin verification. This demonstration does not submit documents or verify registrations with an external service.
          </div>
        )}

        <label className="flex gap-2 text-xs leading-5 text-[#64748B]">
          <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[#3730A3]" />
          I agree to the community conduct and privacy guidelines.
        </label>
        <button type="submit" className="w-full rounded-lg bg-[#3730A3] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#2e2799]">Create demo account</button>
      </form>
      <p className="mt-6 text-center text-sm text-[#64748B]">Already have an account? <Link to="/login" className="font-semibold text-[#3730A3] hover:underline">Sign in</Link></p>
    </AuthLayout>
  );
}
