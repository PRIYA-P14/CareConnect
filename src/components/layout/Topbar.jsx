import { useState, useRef, useEffect } from 'react';
import { Menu, Bell, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { mockNotifications } from '../../data/mockData';
import NotificationPanel from '../ui/NotificationPanel';
import ProfileDropdown from '../ui/ProfileDropdown';
import { ROLE_HOME, ROLES, isOrganizationRole } from '../../constants/roles';

export default function Topbar({ onMenuClick, title }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const profileRef = useRef();
  const notifRef = useRef();

  const unread = mockNotifications.filter(n => !n.read).length;

  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifs(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <header className="h-14 bg-white border-b border-[#E2E8F0] flex items-center justify-between px-4 gap-4 sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="lg:hidden p-1.5 rounded-lg text-[#64748B] hover:bg-[#F8FAFC]">
          <Menu size={20} />
        </button>
        {title && <h1 className="text-sm font-semibold text-[#172033] hidden sm:block">{title}</h1>}
      </div>

      <div className="flex items-center gap-2">
        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button onClick={() => { setShowNotifs(v => !v); setShowProfile(false); }} className="relative p-2 rounded-lg text-[#64748B] hover:bg-[#F8FAFC] transition-colors">
            <Bell size={18} />
            {unread > 0 && <span className="absolute top-1 right-1 w-2 h-2 bg-[#DC2626] rounded-full" />}
          </button>
          {showNotifs && (
            <NotificationPanel
              notifications={mockNotifications}
              unreadCount={unread}
              onClose={() => setShowNotifs(false)}
            />
          )}
        </div>

        {/* Profile */}
        <div ref={profileRef} className="relative">
          <button onClick={() => { setShowProfile(v => !v); setShowNotifs(false); }} className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[#F8FAFC] transition-colors">
            <div className="w-7 h-7 rounded-full bg-[#EEF2FF] flex items-center justify-center text-xs font-semibold text-[#3730A3]">
              {user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
            <span className="text-sm font-medium text-[#172033] hidden sm:block">{user?.name?.split(' ')[0]}</span>
            <ChevronDown size={14} className="text-[#64748B] hidden sm:block" />
          </button>
          {showProfile && (
            <ProfileDropdown
              user={user}
              onProfile={() => {
                const profilePath = user?.role === 'super-admin'
                  ? '/super-admin/settings'
                  : `${ROLE_HOME[user?.role]?.replace('/dashboard', '')}/profile`;
                navigate(profilePath || '/login');
                setShowProfile(false);
              }}
              onSettings={() => {
                const hasSettings = user?.role === ROLES.SUPER_ADMIN || isOrganizationRole(user?.role);
                const destination = hasSettings
                  ? `${ROLE_HOME[user?.role]?.replace('/dashboard', '')}/settings`
                  : `${ROLE_HOME[user?.role]?.replace('/dashboard', '')}/profile`;
                navigate(destination);
                setShowProfile(false);
              }}
              onLogout={handleLogout}
            />
          )}
        </div>
      </div>
    </header>
  );
}
