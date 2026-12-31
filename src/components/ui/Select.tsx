import React from 'react';
import { ChevronDown, AlertCircle } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  helperText?: string;
  errorMessage?: string;
  isRequired?: boolean;
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  helperText,
  errorMessage,
  isRequired = false,
  className = '',
  id,
  disabled,
  ...props
}) => {
  const selectId = id || (label ? `sel-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);
  const hasError = !!errorMessage;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-xs font-bold uppercase tracking-wider text-stone-700"
        >
          {label} {isRequired && <span className="text-rose-500">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        <select
          id={selectId}
          disabled={disabled}
          className={`w-full text-xs text-stone-900 bg-white border rounded-xl py-2.5 pl-3.5 pr-10 appearance-none transition-all outline-none disabled:bg-stone-100 disabled:cursor-not-allowed cursor-pointer ${
            hasError
              ? 'border-rose-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200'
              : 'border-[#E8DFC8] focus:border-[#8C2D4A] focus:ring-2 focus:ring-[#8C2D4A]/10'
          } ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>

        <div className="absolute right-3.5 text-stone-400 pointer-events-none flex items-center">
          {hasError ? <AlertCircle className="w-4 h-4 text-rose-500" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </div>

      {hasError ? (
        <p className="text-[11px] text-rose-600 font-medium mt-1">{errorMessage}</p>
      ) : helperText ? (
        <p className="text-[11px] text-stone-400 leading-relaxed mt-1">{helperText}</p>
      ) : null}
    </div>
  );
};
