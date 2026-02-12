import React from 'react';
import { Check } from 'lucide-react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  maxReachedStep: number;
  onStepClick: (step: number) => void;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps, maxReachedStep, onStepClick }) => {
  return (
    <div className="w-full mb-12 px-4">
      <div className="relative flex justify-between items-center z-0">
        {/* Background Line */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-4 bg-gray-200 rounded-full" />
        
        {/* Progress Line */}
         <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-4 bg-red-600 rounded-full transition-all duration-300" 
            style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
        />

        {Array.from({ length: totalSteps }).map((_, idx) => {
          const stepNum = idx + 1;
          const isCompleted = stepNum < currentStep;
          const isCurrent = stepNum === currentStep;
          const isAccessible = stepNum <= maxReachedStep;

          return (
            <button
               key={stepNum}
               onClick={() => isAccessible && onStepClick(stepNum)}
               disabled={!isAccessible}
               className={`
                 relative flex items-center justify-center w-8 h-8 rounded-full border-2 font-bold text-sm transition-all duration-200 z-10
                 ${isCompleted 
                    ? 'bg-red-600 border-red-600 text-white cursor-pointer hover:bg-red-700' 
                    : isCurrent
                        ? 'bg-white border-red-600 text-red-600 cursor-default scale-110'
                        : isAccessible 
                            ? 'bg-white border-red-600 text-gray-500 cursor-pointer hover:border-red-400' 
                            : 'bg-white border-gray-300 text-gray-300 cursor-not-allowed'
                 }
               `}
               type="button"
            >
              {isCompleted ? <Check size={16} /> : stepNum}
            </button>
          );
        })}
      </div>
    </div>
  );
};
