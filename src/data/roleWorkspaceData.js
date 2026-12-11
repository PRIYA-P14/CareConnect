import { ROLES } from '../constants/roles';
import { mockDonationHistory, mockDonationOpportunities, mockOrganizations, mockCollegePrograms, mockCorporateCampaigns } from './organizationMockData';

const row = (id, title, category, status, updated) => ({ id, title, category, status, updated });

const workspaces = {
  [ROLES.SUPER_ADMIN]: {
    'organization-verification': {
      title: 'Organization Verification', description: 'Review organization applications before coordinator access is enabled.', items: mockOrganizations, review: true,
    },
    ngos: { title: 'NGO Management', description: 'Review verified and pending NGO partners.', items: mockOrganizations.filter((item) => item.type === 'NGO') },
    colleges: { title: 'College Management', description: 'Manage participating colleges and campus programs.', items: mockOrganizations.filter((item) => item.type === 'College / NSS') },
    corporates: { title: 'Corporate Management', description: 'Manage corporate partners and CSR participation.', items: mockOrganizations.filter((item) => item.type === 'Corporate') },
    users: { title: 'User Management', description: 'Platform-wide member, coordinator, donor, and volunteer directory.', items: [row('USR-201', 'Sarah Johnson', 'Help Seeker', 'Active', 'Today'), row('USR-202', 'Emily Torres', 'Volunteer', 'Active', 'Today'), row('USR-203', 'Jordan Lee', 'Donor', 'Active', 'Yesterday')] },
    requests: { title: 'All Assistance Requests', description: 'Monitor assistance requests across organizations.', items: [row('REQ-014', 'Accessible transport support', 'Transportation', 'Active', 'Today'), row('REQ-013', 'Emergency pantry supplies', 'Food', 'Pending', 'Yesterday')] },
    volunteers: { title: 'Volunteer Management', description: 'Monitor platform-wide volunteer participation.', items: [row('VOL-101', 'Emily Torres', 'Asha Community Network', 'Active', 'Today'), row('VOL-102', 'NSS Unit A', 'Northstar College', 'Active', 'Yesterday')] },
    donations: { title: 'Donation Management', description: 'Track platform-wide donations and fulfillment status.', items: mockDonationHistory },
    reports: { title: 'Reports & Analytics', description: 'Platform-wide participation, assistance, and donation reporting.', items: [row('RPT-2026-11', 'November platform summary', 'Monthly report', 'Ready', 'Nov 27, 2026'), row('RPT-ORG', 'Organization verification overview', 'Organizations', 'Ready', 'Nov 26, 2026')] },
    settings: { title: 'Platform Settings', description: 'Manage platform-wide preferences and operational defaults.', action: 'Save settings', items: [row('SET-01', 'Organization verification policy', 'Review workflow', 'Enabled', 'Updated today'), row('SET-02', 'Volunteer evidence review', 'Completion workflow', 'Enabled', 'Updated today')] },
    activity: { title: 'Platform Activity', description: 'Recent activity across the CommunityConnect platform.', items: [row('ACT-902', 'New NGO application submitted', 'Asha Community Network', 'Needs review', '2 hours ago'), row('ACT-901', 'Assistance request completed', 'REQ-014', 'Verified', '5 hours ago')] },
    notifications: { title: 'Platform Notifications', description: 'Important system and organization updates.', items: [row('NTF-103', 'Organization verification needed', 'Asha Community Network', 'Unread', '2 hours ago'), row('NTF-102', 'Monthly report is ready', 'Reports', 'Read', 'Yesterday')] },
  },
  [ROLES.NGO_COORDINATOR]: {
    profile: { title: 'NGO Profile', description: 'Maintain your organization details and community service areas.', action: 'Save profile', items: [row('ORG-NGO-001', 'Asha Community Network', 'Organization profile', 'Verified', 'Updated today')] },
    requests: { title: 'Assistance Requests', description: 'Process community needs assigned to your NGO.', action: 'Create request', items: [row('REQ-014', 'Accessible transport support', 'Transportation', 'Active', 'Today'), row('REQ-013', 'Emergency pantry supplies', 'Food', 'Pending', 'Yesterday')] },
    breakdown: { title: 'Request Breakdown', description: 'Organize larger requests into trackable assistance tasks.', action: 'Add subtask', items: [row('SUB-041', 'Source pantry items', 'REQ-013', 'Assigned', 'Today'), row('SUB-042', 'Arrange delivery route', 'REQ-013', 'Pending', 'Today')] },
    volunteers: { title: 'Volunteer Management', description: 'Coordinate volunteer skills, availability, and participation.', items: [row('VOL-101', 'Emily Torres', 'Transportation, Food support', 'Active', 'Today'), row('VOL-104', 'Samira Khan', 'Healthcare', 'Available', 'Yesterday')] },
    assignments: { title: 'Volunteer Assignments', description: 'Review task assignments and current workload.', action: 'Assign volunteer', items: [row('ASN-301', 'REQ-014 · Transport support', 'Emily Torres', 'In progress', 'Today'), row('ASN-299', 'REQ-013 · Pantry delivery', 'Unassigned', 'Pending', 'Yesterday')] },
    donations: { title: 'Donation Management', description: 'Record donations received by your organization.', action: 'Record donation', items: mockDonationHistory },
    activities: { title: 'Assistance Activities', description: 'Monitor active and completed local assistance work.', items: [row('ACT-301', 'Pantry restock', 'Food support', 'In progress', 'Today'), row('ACT-298', 'Home safety visit', 'Community care', 'Completed', 'Nov 24')] },
    duplicates: { title: 'Duplicate Detection', description: 'Review similar assistance requests submitted to your organization.', action: 'Review matches', items: [row('DUP-012', 'Pantry request · REQ-013/REQ-009', '88% similarity', 'Needs review', 'Today')] },
    escalations: { title: 'Escalation Management', description: 'Prioritize assistance requests that remain unassigned or overdue.', items: [row('ESC-004', 'Accessible transport support', 'REQ-014 · 36h unassigned', 'Level 1', 'Today')] },
    verification: { title: 'Completion Verification', description: 'Review submitted volunteer completion evidence.', review: true, items: [row('VER-029', 'Pantry delivery completion', 'Emily Torres', 'Pending review', 'Today')] },
    analytics: { title: 'NGO Reports & Analytics', description: 'Review organization-specific activity, fulfillment, and donations.', items: [row('NGO-RPT-11', 'Monthly assistance summary', 'November 2026', 'Ready', 'Today')] },
    notifications: { title: 'NGO Notifications', description: 'Updates about requests, volunteers, and donations.', items: [row('NGO-NTF-09', 'New request requires review', 'REQ-014', 'Unread', '2 hours ago')] },
    settings: { title: 'NGO Settings', description: 'Manage coordinator preferences and organization workflows.', action: 'Save settings', items: [row('NGO-SET-02', 'Volunteer evidence review', 'Workflow', 'Enabled', 'Updated today')] },
  },
  [ROLES.COLLEGE_COORDINATOR]: {
    profile: { title: 'College Profile', description: 'Manage campus information used for volunteering programs.', action: 'Save profile', items: [row('ORG-COL-001', 'Northstar College', 'Campus profile', 'Verified', 'Updated today')] },
    students: { title: 'Student Management', description: 'Manage student volunteer profiles and participation.', action: 'Add student', items: [row('STU-101', 'Anika Rao', 'Year 2 · NSS Unit A', 'Active', 'Today'), row('STU-102', 'Rohan Das', 'Year 3 · NCC Cadets', 'Active', 'Yesterday')] },
    nss: { title: 'NSS Management', description: 'Coordinate NSS units, projects, and service hours.', items: mockCollegePrograms.filter((item) => item.category === 'NSS') },
    ncc: { title: 'NCC Management', description: 'Coordinate NCC cadets and community service participation.', items: mockCollegePrograms.filter((item) => item.category === 'NCC') },
    jrc: { title: 'JRC Management', description: 'Organize Junior Red Cross members and health initiatives.', items: mockCollegePrograms.filter((item) => item.category === 'JRC') },
    groups: { title: 'Volunteer Groups', description: 'Manage campus service groups and their coordinators.', action: 'Create group', items: mockCollegePrograms },
    events: { title: 'Volunteering Events', description: 'Plan events, publish availability, and monitor student sign-ups.', action: 'Create event', items: [row('EVT-028', 'Community pantry weekend', 'Dec 05 · 18 seats', 'Open', 'Today'), row('EVT-027', 'Neighborhood health camp', 'Dec 12 · 24 seats', 'Planning', 'Yesterday')] },
    opportunities: { title: 'Assistance Opportunities', description: 'Publish vetted assistance opportunities to campus volunteers.', items: [row('OPP-021', 'Pantry distribution day', 'Asha Community Network', 'Open', 'Today')] },
    assignments: { title: 'Student Assignments', description: 'Assign students to service activities and track completion.', action: 'Assign students', items: [row('ASG-051', 'Pantry distribution', 'NSS Unit A · 8 students', 'Confirmed', 'Today')] },
    attendance: { title: 'Attendance Management', description: 'Record attendance for volunteering events and activities.', action: 'Record attendance', items: [row('ATT-020', 'Community pantry weekend', '18 students expected', 'Upcoming', 'Dec 05')] },
    reports: { title: 'Activity Reports', description: 'Summarize service hours, activity completion, and student participation.', items: [row('COL-RPT-04', 'NSS participation report', 'Term 1', 'Ready', 'Today')] },
    notifications: { title: 'College Notifications', description: 'Campus program, event, and assignment updates.', items: [row('COL-NTF-08', 'Event registration opened', 'Pantry distribution day', 'Unread', '2 hours ago')] },
    settings: { title: 'College Settings', description: 'Manage campus program settings and coordinator preferences.', action: 'Save settings', items: [row('COL-SET-01', 'Service hour tracking', 'Student participation', 'Enabled', 'Updated today')] },
  },
  [ROLES.CORPORATE_COORDINATOR]: {
    profile: { title: 'Company Profile', description: 'Maintain company information and CSR contact details.', action: 'Save profile', items: [row('ORG-CORP-001', 'BrightPath Group', 'Company profile', 'Verified', 'Updated today')] },
    employees: { title: 'Employee Management', description: 'Manage employee volunteer profiles and team participation.', action: 'Add employee', items: [row('EMP-201', 'Alex Morgan', 'People Operations', 'Active', 'Today'), row('EMP-202', 'Jamie Chen', 'Engineering', 'Active', 'Yesterday')] },
    campaigns: { title: 'CSR Campaigns', description: 'Create campaigns with clear goals, timelines, and beneficiaries.', action: 'Create campaign', items: mockCorporateCampaigns },
    opportunities: { title: 'Volunteering Opportunities', description: 'Publish vetted community opportunities for employees.', items: [row('CSR-OPP-12', 'Skills mentoring day', 'Education', 'Open', 'Dec 09')] },
    assignments: { title: 'Employee Assignments', description: 'Coordinate employee participation in community activities.', action: 'Assign employees', items: [row('EMP-ASG-44', 'Skills mentoring day', '8 employees', 'Confirmed', 'Today')] },
    contributions: { title: 'Donations & Contributions', description: 'Track corporate monetary and resource contributions.', action: 'Record contribution', items: mockDonationHistory },
    activities: { title: 'CSR Activities', description: 'Review completed and scheduled corporate community activities.', items: mockCorporateCampaigns },
    participation: { title: 'Participation Tracking', description: 'Monitor signups, attendance, and employee service hours.', action: 'Record participation', items: [row('PART-032', 'Winter Essentials Drive', '42 employees', 'In progress', 'Today')] },
    analytics: { title: 'CSR Reports & Analytics', description: 'Summarize CSR impact, employee engagement, and contributions.', items: [row('CSR-RPT-09', 'Annual CSR impact summary', '2026', 'Ready', 'Today')] },
    notifications: { title: 'Corporate Notifications', description: 'Updates for campaigns, contributions, and employee participation.', items: [row('CORP-NTF-08', 'New opportunity published', 'Skills mentoring day', 'Unread', 'Today')] },
    settings: { title: 'Corporate Settings', description: 'Manage CSR preferences and company program defaults.', action: 'Save settings', items: [row('CORP-SET-03', 'Employee participation tracking', 'CSR program', 'Enabled', 'Updated today')] },
  },
  [ROLES.DONOR]: {
    opportunities: { title: 'Donation Opportunities', description: 'Browse current community requirements and verified beneficiaries.', items: mockDonationOpportunities },
    donate: { title: 'Make a Donation', description: 'Create a demo pledge. Payments are not processed in this frontend.', action: 'Record pledge', formFields: [{ key: 'amount', label: 'Amount or item', placeholder: 'e.g. 25.00 or 10 blankets' }, { key: 'beneficiary', label: 'Beneficiary', placeholder: 'Choose or enter an organization' }], items: mockDonationHistory },
    resources: { title: 'Resource Contributions', description: 'Pledge food, books, clothing, and other useful resources.', action: 'Pledge resources', formFields: [{ key: 'resource', label: 'Resource and quantity', placeholder: 'e.g. 20 school books' }, { key: 'availability', label: 'Availability', placeholder: 'Pickup time or drop-off location' }], items: mockDonationHistory },
    donations: { title: 'My Donations', description: 'Review your recorded monetary and in-kind contributions.', items: mockDonationHistory },
    tracking: { title: 'Donation Tracking', description: 'Follow pledge and delivery status in this demo interface.', items: mockDonationHistory },
    history: { title: 'Donation History', description: 'Your contribution record. Receipts require backend/payment integration.', items: mockDonationHistory },
    notifications: { title: 'Donor Notifications', description: 'Updates about your pledges and community opportunities.', items: [row('DON-NTF-03', 'Your pantry contribution was received', 'GFT-012', 'Read', 'Oct 29')] },
    profile: { title: 'Donor Profile', description: 'Manage your contact details and contribution preferences.', action: 'Save profile', items: [row('DON-001', 'Jordan Lee', 'Donor profile', 'Active', 'Updated today')] },
  },
};

const DEFAULT_DETAILS = {
  [ROLES.SUPER_ADMIN]: ['Platform records and status are presented as demonstration data.', 'Add record'],
  [ROLES.NGO_COORDINATOR]: ['Organization-scoped activity shown for the demo partner.', 'Create activity'],
  [ROLES.COLLEGE_COORDINATOR]: ['Campus participation shown for the demo college.', 'Add record'],
  [ROLES.CORPORATE_COORDINATOR]: ['Company-scoped CSR activity shown for the demo partner.', 'Add record'],
  [ROLES.DONOR]: ['Pledges are recorded locally for demonstration; payment processing is not connected.', 'Add pledge'],
};

export function getRoleWorkspace(role, section) {
  const config = workspaces[role]?.[section];
  if (config) return config;
  const title = section.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  const [description, action] = DEFAULT_DETAILS[role] || ['Demonstration workspace.', 'Add record'];
  return {
    title,
    description,
    action,
    items: [row(`${role.slice(0, 3).toUpperCase()}-001`, `Current ${title.toLowerCase()}`, 'Demo record', 'Active', 'Today')],
  };
}
