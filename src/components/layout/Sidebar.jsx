import { NavLink, useNavigate } from 'react-router-dom';
import { X, LogOut, Heart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ROLE_LABELS } from '../../constants/roles';

export default function Sidebar({ navItems, isOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={onClose} />}

      <aside className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-[#E2E8F0] z-40 flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:z-auto`}>
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#3730A3] rounded-lg flex items-center justify-center">
              <Heart size={14} className="text-white fill-white" />
            </div>
            <span className="text-sm font-bold text-[#172033]">CommunityConnect</span>
          </div>
          <button onClick={onClose} className="lg:hidden p-1 rounded text-[#64748B] hover:bg-[#F8FAFC]">
            <X size={18} />
          </button>
        </div>

        {/* User info */}
        <div className="px-4 py-3 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#EEF2FF] flex items-center justify-center text-xs font-semibold text-[#3730A3]">
              {user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#172033] truncate">{user?.name}</p>
              <p className="text-xs text-[#64748B]">{ROLE_LABELS[user?.role] || user?.role}</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-[#EEF2FF] text-[#3730A3]' : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#172033]'}`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon size={16} className={isActive ? 'text-[#3730A3]' : 'text-[#64748B]'} />
                  {item.label}
                  {item.badge && (
                    <span className="ml-auto bg-[#DC2626] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{item.badge}</span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-3 py-3 border-t border-[#E2E8F0]">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium text-[#64748B] hover:bg-[#FEE2E2] hover:text-[#DC2626] transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
