import EmptyState from './EmptyState';
import { FileText } from 'lucide-react';

export default function DataTable({ columns, data, emptyMessage = 'No data found' }) {
  if (!data.length) return <EmptyState icon={FileText} title={emptyMessage} />;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#E2E8F0]">
            {columns.map(col => (
              <th key={col.key} className="text-left py-3 px-4 text-xs font-semibold text-[#64748B] uppercase tracking-wide whitespace-nowrap">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F1F5F9]">
          {data.map((row, i) => (
            <tr key={i} className="hover:bg-[#F8FAFC] transition-colors">
              {columns.map(col => (
                <td key={col.key} className="py-3 px-4 text-[#172033] whitespace-nowrap">
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
