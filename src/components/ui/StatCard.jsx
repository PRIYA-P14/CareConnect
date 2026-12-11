export default function StatCard({ title, value, icon: Icon, trend, trendLabel, color = 'primary' }) {
  const colors = {
    primary:   { bg: 'bg-[#EEF2FF]', text: 'text-[#3730A3]', val: 'text-[#172033]' },
    secondary: { bg: 'bg-[#CCFBF1]', text: 'text-[#0F766E]', val: 'text-[#172033]' },
    success:   { bg: 'bg-[#DCFCE7]', text: 'text-[#16A34A]', val: 'text-[#172033]' },
    warning:   { bg: 'bg-[#FEF3C7]', text: 'text-[#D97706]', val: 'text-[#172033]' },
    danger:    { bg: 'bg-[#FEE2E2]', text: 'text-[#DC2626]', val: 'text-[#172033]' },
  };
  const c = colors[color] || colors.primary;
  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-[0_1px_3px_0_rgb(0,0,0,0.07)] hover:shadow-[0_4px_6px_-1px_rgb(0,0,0,0.08)] transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[#64748B]">{title}</p>
          <p className={`text-2xl font-bold mt-1 ${c.val}`}>{value}</p>
          {trendLabel && (
            <p className={`text-xs mt-1 font-medium ${trend >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
              {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}% {trendLabel}
            </p>
          )}
        </div>
        {Icon && (
          <div className={`p-2.5 rounded-lg ${c.bg}`}>
            <Icon size={20} className={c.text} />
          </div>
        )}
      </div>
    </div>
  );
}
