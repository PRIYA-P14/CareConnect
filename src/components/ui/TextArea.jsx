export default function TextArea({ label, error, required, className = '', rows = 4, ...props }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-[#172033]">
          {label}{required && <span className="text-[#DC2626] ml-0.5">*</span>}
        </label>
      )}
      <textarea
        rows={rows}
        {...props}
        className={`px-3 py-2 text-sm border rounded-lg bg-white text-[#172033] placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#3730A3]/20 focus:border-[#3730A3] transition-colors resize-none ${error ? 'border-[#DC2626]' : 'border-[#E2E8F0]'}`}
      />
      {error && <p className="text-xs text-[#DC2626]">{error}</p>}
    </div>
  );
}
