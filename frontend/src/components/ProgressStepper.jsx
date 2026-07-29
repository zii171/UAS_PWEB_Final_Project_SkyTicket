import { Check } from 'lucide-react';

export default function ProgressStepper({ steps, currentStep }) {
  return (
    <div className="flex items-center w-full mb-6">
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isActive = index === currentStep;
        return (
          <div key={step} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-ui text-xs font-bold border-2 transition-colors ${
                  isCompleted
                    ? 'bg-ocean border-ocean text-white'
                    : isActive
                      ? 'border-ocean text-ocean bg-cyan-light'
                      : 'border-border-light text-gray-pale bg-white'
                }`}
              >
                {isCompleted ? <Check size={15} /> : index + 1}
              </div>
              <span
                className={`font-ui text-[11px] font-semibold text-center whitespace-nowrap ${
                  isActive || isCompleted ? 'text-charcoal' : 'text-gray-pale'
                }`}
              >
                {step}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`h-[2px] flex-1 mx-2 mb-4 transition-colors ${isCompleted ? 'bg-ocean' : 'bg-border-light'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}