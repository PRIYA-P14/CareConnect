import { Activity, BadgeCheck, Bell, ChartNoAxesCombined, ClipboardList, Copy, FileText, GitBranch, HeartHandshake, Settings, Users, Wallet } from 'lucide-react';

const root = '/ngo-coordinator';

export const ngoCoordinatorNav = [
  { to: `${root}/dashboard`, label: 'Dashboard', icon: ChartNoAxesCombined, end: true },
  { to: `${root}/profile`, label: 'NGO Profile', icon: HeartHandshake },
  { to: `${root}/requests`, label: 'Assistance Requests', icon: FileText },
  { to: `${root}/breakdown`, label: 'Request Breakdown', icon: GitBranch },
  { to: `${root}/volunteers`, label: 'Volunteer Management', icon: Users },
  { to: `${root}/assignments`, label: 'Volunteer Assignments', icon: ClipboardList },
  { to: `${root}/donations`, label: 'Donation Management', icon: Wallet },
  { to: `${root}/activities`, label: 'Assistance Activities', icon: Activity },
  { to: `${root}/duplicates`, label: 'Duplicate Detection', icon: Copy },
  { to: `${root}/escalations`, label: 'Escalation Management', icon: FileText },
  { to: `${root}/verification`, label: 'Completion Verification', icon: BadgeCheck },
  { to: `${root}/analytics`, label: 'Reports & Analytics', icon: ChartNoAxesCombined },
  { to: `${root}/notifications`, label: 'Notifications', icon: Bell },
  { to: `${root}/settings`, label: 'Settings', icon: Settings },
];
