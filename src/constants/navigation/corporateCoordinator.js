import { Activity, Bell, BriefcaseBusiness, CalendarCheck, ChartNoAxesCombined, ClipboardList, HandCoins, Settings, Users, UsersRound } from 'lucide-react';

const root = '/corporate-coordinator';

export const corporateCoordinatorNav = [
  { to: `${root}/dashboard`, label: 'Dashboard', icon: ChartNoAxesCombined, end: true },
  { to: `${root}/profile`, label: 'Company Profile', icon: BriefcaseBusiness },
  { to: `${root}/employees`, label: 'Employee Management', icon: Users },
  { to: `${root}/campaigns`, label: 'CSR Campaigns', icon: HandCoins },
  { to: `${root}/opportunities`, label: 'Volunteering Opportunities', icon: CalendarCheck },
  { to: `${root}/assignments`, label: 'Employee Assignments', icon: ClipboardList },
  { to: `${root}/contributions`, label: 'Donations & Contributions', icon: HandCoins },
  { to: `${root}/activities`, label: 'CSR Activities', icon: Activity },
  { to: `${root}/participation`, label: 'Participation Tracking', icon: UsersRound },
  { to: `${root}/analytics`, label: 'Reports & Analytics', icon: ChartNoAxesCombined },
  { to: `${root}/notifications`, label: 'Notifications', icon: Bell },
  { to: `${root}/settings`, label: 'Settings', icon: Settings },
];
