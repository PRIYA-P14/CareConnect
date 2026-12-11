import { AlertTriangle } from 'lucide-react';

export default function ConfirmationDialog({ isOpen, onClose, onConfirm, title, message, confirmLabel = 'Confirm', variant = 'danger' }) {
  if (!isOpen) return null;
  const btnStyles = {
    danger:  'bg-[#DC2626] hover:bg-[#b91c1c] text-white',
    primary: 'bg-[#3730A3] hover:bg-[#2e2799] text-white',
    warning: 'bg-[#D97706] hover:bg-[#b45309] text-white',
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-sm p-6">
        <div className="flex items-start gap-4">
          <div className="p-2 rounded-full bg-[#FEE2E2]">
            <AlertTriangle size={20} className="text-[#DC2626]" />
          </div>
          <div className="flex-1">
            <h3 className="text-base font-semibold text-[#172033]">{title}</h3>
            <p className="text-sm text-[#64748B] mt-1">{message}</p>
          </div>
        </div>
        <div className="flex gap-3 mt-6 justify-end">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-[#64748B] border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] transition-colors">
            Cancel
          </button>
          <button onClick={() => { onConfirm(); onClose(); }} className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${btnStyles[variant]}`}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
