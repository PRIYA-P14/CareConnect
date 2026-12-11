export default function ActivityTimeline({ items }) {
  return (
    <div className="relative">
      <div className="absolute left-3.5 top-0 bottom-0 w-px bg-[#E2E8F0]" />
      <div className="space-y-4">
        {items.map((item, i) => (
          <div key={i} className="flex gap-4 relative">
            <div className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${item.color || 'bg-[#EEF2FF]'}`}>
              {item.icon && <item.icon size={13} className={item.iconColor || 'text-[#3730A3]'} />}
            </div>
            <div className="flex-1 pb-1">
              <p className="text-sm font-medium text-[#172033]">{item.title}</p>
              {item.description && <p className="text-xs text-[#64748B] mt-0.5">{item.description}</p>}
              <p className="text-xs text-[#64748B] mt-1">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
