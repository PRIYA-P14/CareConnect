import { Bell, CalendarDays, CheckCircle2, ClipboardList, Clock3, FileUp, History, LayoutDashboard, Search, User, Wrench } from 'lucide-react';

const root = '/volunteer';

export const volunteerNav = [
  { to: `${root}/dashboard`, label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: `${root}/requests`, label: 'Available Opportunities', icon: Search },
  { to: `${root}/assignments`, label: 'My Assignments', icon: ClipboardList },
  { to: `${root}/tasks/REQ-002`, label: 'Active Tasks', icon: Clock3 },
  { to: `${root}/completed`, label: 'Completed Tasks', icon: CheckCircle2 },
  { to: `${root}/skills`, label: 'My Skills', icon: Wrench },
  { to: `${root}/availability`, label: 'Availability', icon: CalendarDays },
  { to: `${root}/tasks/REQ-002`, label: 'Upload Completion Evidence', icon: FileUp },
  { to: `${root}/history`, label: 'Contribution History', icon: History },
  { to: `${root}/notifications`, label: 'Notifications', icon: Bell },
  { to: `${root}/profile`, label: 'My Profile', icon: User },
];
