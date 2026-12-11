const STATUS_STYLES = {
  Pending:   'bg-[#FEF3C7] text-[#D97706]',
  Approved:  'bg-[#EEF2FF] text-[#3730A3]',
  Active:    'bg-[#CCFBF1] text-[#0F766E]',
  Completed: 'bg-[#DCFCE7] text-[#16A34A]',
  Rejected:  'bg-[#FEE2E2] text-[#DC2626]',
  Escalated: 'bg-[#FEE2E2] text-[#DC2626]',
  Verified:  'bg-[#DCFCE7] text-[#16A34A]',
  Unverified:'bg-[#FEF3C7] text-[#D97706]',
};

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLES[status] || 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  );
}
