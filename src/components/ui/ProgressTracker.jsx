import { Check } from 'lucide-react';

export default function ProgressTracker({ steps, currentStep }) {
  return (
    <div className="w-full">
      <div className="flex items-start">
        {steps.map((step, i) => {
          const done = i < currentStep;
          const active = i === currentStep;
          return (
            <div key={i} className="flex-1 flex flex-col items-center relative">
              {i < steps.length - 1 && (
                <div className={`absolute top-4 left-1/2 w-full h-0.5 ${done ? 'bg-[#3730A3]' : 'bg-[#E2E8F0]'}`} />
              )}
              <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border-2 transition-colors ${done ? 'bg-[#3730A3] border-[#3730A3] text-white' : active ? 'bg-white border-[#3730A3] text-[#3730A3]' : 'bg-white border-[#E2E8F0] text-[#64748B]'}`}>
                {done ? <Check size={14} /> : i + 1}
              </div>
              <div className="mt-2 text-center px-1">
                <p className={`text-xs font-medium ${active ? 'text-[#3730A3]' : done ? 'text-[#172033]' : 'text-[#64748B]'}`}>{step.label}</p>
                {step.date && <p className="text-xs text-[#64748B] mt-0.5">{step.date}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
