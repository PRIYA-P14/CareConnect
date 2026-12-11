import { LogOut, Settings, User } from 'lucide-react';

export default function ProfileDropdown({ user, onProfile, onSettings, onLogout }) {
  return (
    <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl border border-[#E2E8F0] shadow-lg z-50 overflow-hidden py-1">
      <div className="px-3 py-2 border-b border-[#E2E8F0]">
        <p className="text-xs font-semibold text-[#172033]">{user?.name}</p>
        <p className="text-xs text-[#64748B] truncate">{user?.email}</p>
      </div>
      <button onClick={onProfile} className="flex items-center gap-2 w-full px-3 py-2 text-sm text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#172033] transition-colors">
        <User size={14} /> Profile
      </button>
      <button onClick={onSettings} className="flex items-center gap-2 w-full px-3 py-2 text-sm text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#172033] transition-colors">
        <Settings size={14} /> Settings
      </button>
      <div className="border-t border-[#E2E8F0] mt-1 pt-1">
        <button onClick={onLogout} className="flex items-center gap-2 w-full px-3 py-2 text-sm text-[#DC2626] hover:bg-[#FEE2E2] transition-colors">
          <LogOut size={14} /> Sign Out
        </button>
      </div>
    </div>
  );
}
