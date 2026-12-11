const PRIORITY_STYLES = {
  Urgent: 'bg-[#FEE2E2] text-[#DC2626]',
  High:   'bg-[#FEF3C7] text-[#D97706]',
  Medium: 'bg-[#EEF2FF] text-[#3730A3]',
  Low:    'bg-[#DCFCE7] text-[#16A34A]',
};

export default function PriorityBadge({ priority }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${PRIORITY_STYLES[priority] || 'bg-gray-100 text-gray-600'}`}>
      {priority}
    </span>
  );
}
