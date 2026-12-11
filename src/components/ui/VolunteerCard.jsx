import { MapPin, Star, CheckCircle, Clock } from 'lucide-react';

export default function VolunteerCard({ volunteer, action, showScore, score }) {
  const initials = volunteer.name.split(' ').map(n => n[0]).join('').slice(0, 2);
  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-[0_1px_3px_0_rgb(0,0,0,0.07)] hover:shadow-[0_4px_6px_-1px_rgb(0,0,0,0.08)] transition-shadow">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-[#EEF2FF] flex items-center justify-center text-sm font-semibold text-[#3730A3] flex-shrink-0">
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-[#172033] truncate">{volunteer.name}</p>
            {volunteer.verified && <CheckCircle size={13} className="text-[#16A34A] flex-shrink-0" />}
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <MapPin size={11} className="text-[#64748B]" />
            <span className="text-xs text-[#64748B]">{volunteer.location}</span>
          </div>
          <div className="flex items-center gap-3 mt-1.5">
            <div className="flex items-center gap-1">
              <Star size={11} className="text-[#D97706] fill-[#D97706]" />
              <span className="text-xs font-medium text-[#172033]">{volunteer.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle size={11} className="text-[#16A34A]" />
              <span className="text-xs text-[#64748B]">{volunteer.completedTasks} tasks</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={11} className="text-[#3730A3]" />
              <span className="text-xs text-[#64748B]">{volunteer.activeAssignments} active</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {volunteer.skills.slice(0, 3).map(s => (
              <span key={s} className="px-2 py-0.5 bg-[#EEF2FF] text-[#3730A3] text-xs rounded-full">{s}</span>
            ))}
          </div>
          {showScore && score !== undefined && (
            <div className="mt-2">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-[#64748B]">Compatibility</span>
                <span className="text-xs font-semibold text-[#3730A3]">{score}%</span>
              </div>
              <div className="h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                <div className="h-full bg-[#3730A3] rounded-full transition-all" style={{ width: `${score}%` }} />
              </div>
            </div>
          )}
        </div>
      </div>
      {action && <div className="mt-3 pt-3 border-t border-[#E2E8F0]">{action}</div>}
    </div>
  );
}
