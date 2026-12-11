import { Bell } from 'lucide-react';

export default function NotificationPanel({ notifications, unreadCount, onClose }) {
  return (
    <div className="absolute right-0 top-full mt-1 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-xl border border-[#E2E8F0] shadow-lg z-50 overflow-hidden">
      <div className="px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between">
        <span className="text-sm font-semibold text-[#172033]">Notifications</span>
        {unreadCount > 0 && (
          <span className="text-xs text-[#3730A3] font-medium">{unreadCount} unread</span>
        )}
      </div>
      {notifications.length === 0 ? (
        <div className="px-6 py-8 text-center">
          <Bell size={20} className="mx-auto text-[#64748B]" />
          <p className="mt-2 text-sm text-[#64748B]">No notifications</p>
        </div>
      ) : (
        <div className="max-h-72 overflow-y-auto divide-y divide-[#F1F5F9]">
          {notifications.map((notification) => (
            <button
              key={notification.id}
              type="button"
              onClick={onClose}
              className={`w-full text-left px-4 py-3 hover:bg-[#F8FAFC] transition-colors ${!notification.read ? 'bg-[#F8FAFC]' : ''}`}
            >
              <div className="flex items-start gap-2">
                <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${!notification.read ? 'bg-[#3730A3]' : 'bg-transparent'}`} />
                <div>
                  <p className="text-xs font-semibold text-[#172033]">{notification.title}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">{notification.message}</p>
                  <p className="text-xs text-[#64748B] mt-1">{notification.time}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
