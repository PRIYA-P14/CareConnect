import { MapPin, Calendar } from 'lucide-react';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';

export default function RequestCard({ request, onClick, action }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-[0_1px_3px_0_rgb(0,0,0,0.07)] hover:shadow-[0_4px_6px_-1px_rgb(0,0,0,0.08)] hover:border-[#3730A3]/30 transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono text-[#64748B]">{request.id}</span>
            <PriorityBadge priority={request.priority} />
          </div>
          <h4 className="text-sm font-semibold text-[#172033] mt-1 truncate">{request.title}</h4>
          <p className="text-xs text-[#64748B] mt-1 line-clamp-2">{request.description}</p>
        </div>
        <StatusBadge status={request.status} />
      </div>
      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-[#F1F5F9]">
        <div className="flex items-center gap-1">
          <MapPin size={12} className="text-[#64748B]" />
          <span className="text-xs text-[#64748B]">{request.location}</span>
        </div>
        <div className="flex items-center gap-1">
          <Calendar size={12} className="text-[#64748B]" />
          <span className="text-xs text-[#64748B]">{request.requiredDate}</span>
        </div>
        <span className="text-xs text-[#64748B] ml-auto">{request.category}</span>
      </div>
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
