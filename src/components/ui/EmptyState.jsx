export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {Icon && (
        <div className="p-4 rounded-full bg-[#EEF2FF] mb-4">
          <Icon size={28} className="text-[#3730A3]" />
        </div>
      )}
      <h3 className="text-base font-semibold text-[#172033]">{title}</h3>
      {description && <p className="text-sm text-[#64748B] mt-1 max-w-xs">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
