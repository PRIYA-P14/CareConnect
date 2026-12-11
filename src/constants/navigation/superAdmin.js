import { Activity, Bell, Building2, ChartNoAxesCombined, CircleDollarSign, FileCheck2, FileText, GraduationCap, HeartHandshake, Settings, Users, UsersRound } from 'lucide-react';

const root = '/super-admin';

export const superAdminNav = [
  { to: `${root}/dashboard`, label: 'Dashboard', icon: ChartNoAxesCombined, end: true },
  { to: `${root}/organization-verification`, label: 'Organization Verification', icon: FileCheck2 },
  { to: `${root}/ngos`, label: 'NGO Management', icon: HeartHandshake },
  { to: `${root}/colleges`, label: 'College Management', icon: GraduationCap },
  { to: `${root}/corporates`, label: 'Corporate Management', icon: Building2 },
  { to: `${root}/users`, label: 'User Management', icon: UsersRound },
  { to: `${root}/requests`, label: 'All Assistance Requests', icon: FileText },
  { to: `${root}/volunteers`, label: 'Volunteer Management', icon: Users },
  { to: `${root}/donations`, label: 'Donation Management', icon: CircleDollarSign },
  { to: `${root}/reports`, label: 'Reports & Analytics', icon: ChartNoAxesCombined },
  { to: `${root}/settings`, label: 'Platform Settings', icon: Settings },
  { to: `${root}/notifications`, label: 'Notifications', icon: Bell },
  { to: `${root}/activity`, label: 'Platform Activity', icon: Activity },
];
