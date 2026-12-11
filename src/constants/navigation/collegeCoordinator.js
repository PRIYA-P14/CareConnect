import { Bell, BookOpenCheck, CalendarDays, ChartNoAxesCombined, ClipboardList, GraduationCap, HeartHandshake, Settings, UserCheck, Users, UsersRound } from 'lucide-react';

const root = '/college-coordinator';

export const collegeCoordinatorNav = [
  { to: `${root}/dashboard`, label: 'Dashboard', icon: ChartNoAxesCombined, end: true },
  { to: `${root}/profile`, label: 'College Profile', icon: GraduationCap },
  { to: `${root}/students`, label: 'Student Management', icon: Users },
  { to: `${root}/nss`, label: 'NSS Management', icon: BookOpenCheck },
  { to: `${root}/ncc`, label: 'NCC Management', icon: UserCheck },
  { to: `${root}/jrc`, label: 'JRC Management', icon: HeartHandshake },
  { to: `${root}/groups`, label: 'Volunteer Groups', icon: UsersRound },
  { to: `${root}/events`, label: 'Volunteering Events', icon: CalendarDays },
  { to: `${root}/opportunities`, label: 'Assistance Opportunities', icon: ClipboardList },
  { to: `${root}/assignments`, label: 'Student Assignments', icon: ClipboardList },
  { to: `${root}/attendance`, label: 'Attendance Management', icon: UserCheck },
  { to: `${root}/reports`, label: 'Activity Reports', icon: ChartNoAxesCombined },
  { to: `${root}/notifications`, label: 'Notifications', icon: Bell },
  { to: `${root}/settings`, label: 'Settings', icon: Settings },
];
