import { Bell, CircleDollarSign, ClipboardList, HandCoins, History, LayoutDashboard, Search, User } from 'lucide-react';

const root = '/donor';

export const donorNav = [
  { to: `${root}/dashboard`, label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: `${root}/opportunities`, label: 'Donation Opportunities', icon: Search },
  { to: `${root}/donate`, label: 'Make a Donation', icon: CircleDollarSign },
  { to: `${root}/resources`, label: 'Resource Contributions', icon: HandCoins },
  { to: `${root}/donations`, label: 'My Donations', icon: ClipboardList },
  { to: `${root}/tracking`, label: 'Donation Tracking', icon: ClipboardList },
  { to: `${root}/history`, label: 'Donation History', icon: History },
  { to: `${root}/notifications`, label: 'Notifications', icon: Bell },
  { to: `${root}/profile`, label: 'My Profile', icon: User },
];
