import { Bell, FileText, HeartHandshake, LayoutDashboard, MapPin, MessageSquare, PlusCircle, User } from 'lucide-react';

const root = '/help-seeker';

export const helpSeekerNav = [
  { to: `${root}/dashboard`, label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: `${root}/requests/create`, label: 'Create Assistance Request', icon: PlusCircle },
  { to: `${root}/requests`, label: 'My Requests', icon: FileText },
  { to: `${root}/track/REQ-001`, label: 'Track Assistance', icon: MapPin },
  { to: `${root}/volunteers`, label: 'Assigned Volunteers', icon: HeartHandshake },
  { to: `${root}/notifications`, label: 'Notifications', icon: Bell },
  { to: `${root}/profile`, label: 'My Profile', icon: User },
  { to: `${root}/feedback`, label: 'Feedback', icon: MessageSquare },
];
