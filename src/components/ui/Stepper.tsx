import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface StepperProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export const Stepper: React.FC<StepperProps> = ({ label, value, onChange, min = 0, max = 999 }) => {
  const handleDecrement = () => {
    if (value > min) onChange(value - 1);
  };

  const handleIncrement = () => {
    if (value < max) onChange(value + 1);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    
    // Only allow digits
    if (!/^\d*$/.test(newValue)) {
      return;
    }
    
    // Handle empty input
    if (newValue === '') {
      onChange(min);
      return;
    }

    const parsedValue = parseInt(newValue, 10);

    if (!isNaN(parsedValue)) {
      if (parsedValue >= min && parsedValue <= max) {
        onChange(parsedValue);
      } else if (parsedValue > max) {
        onChange(max);
      } else {
        onChange(min);
      }
    }
  };

  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
      <span className="text-xl font-medium text-gray-900">{label}</span>
      <div className="flex items-center space-x-4">
        <button
          type="button"
          onClick={handleDecrement}
          disabled={value <= min}
          className="w-12 h-12 flex items-center justify-center rounded-full bg-red-100 text-red-700 hover:bg-red-200 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
          aria-label="Decrease"
        >
          <Minus size={24} strokeWidth={3} />
        </button>
        <div className="w-16 relative">
          <input 
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={value}
            onChange={handleInputChange}
            onFocus={(e) => e.target.select()}
            className="w-full text-2xl font-bold text-center border-none focus:ring-2 focus:ring-red-600 rounded-md py-1 px-0 appearance-none [-moz-appearance:_textfield] [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none"
            min={min}
            max={max}
            aria-label={`${label} count`}
          />
        </div>
        <button
          type="button"
          onClick={handleIncrement}
          disabled={value >= max}
          className="w-12 h-12 flex items-center justify-center rounded-full bg-red-700 text-white hover:bg-red-800 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
          aria-label="Increase"
        >
          <Plus size={24} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
};
