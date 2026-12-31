import React from 'react';
import { AlertCircle } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isRequired?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  helperText,
  errorMessage,
  leftIcon,
  rightIcon,
  isRequired = false,
  className = '',
  id,
  disabled,
  ...props
}) => {
  const inputId = id || (label ? `inp-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);
  const hasError = !!errorMessage;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-bold uppercase tracking-wider text-stone-700"
        >
          {label} {isRequired && <span className="text-rose-500">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <div className="absolute left-3.5 text-stone-400 pointer-events-none flex items-center">
            {leftIcon}
          </div>
        )}

        <input
          id={inputId}
          disabled={disabled}
          className={`w-full text-xs text-stone-900 bg-white border rounded-xl py-2.5 transition-all outline-none disabled:bg-stone-100 disabled:cursor-not-allowed ${
            leftIcon ? 'pl-10' : 'pl-3.5'
          } ${rightIcon || hasError ? 'pr-10' : 'pr-3.5'} ${
            hasError
              ? 'border-rose-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200'
              : 'border-[#E8DFC8] focus:border-[#8C2D4A] focus:ring-2 focus:ring-[#8C2D4A]/10'
          } ${className}`}
          {...props}
        />

        {hasError ? (
          <div className="absolute right-3.5 text-rose-500 pointer-events-none">
            <AlertCircle className="w-4 h-4" />
          </div>
        ) : (
          rightIcon && (
            <div className="absolute right-3.5 text-stone-400 flex items-center">
              {rightIcon}
            </div>
          )
        )}
      </div>

      {hasError ? (
        <p className="text-[11px] text-rose-600 font-medium flex items-center gap-1 mt-1">
          {errorMessage}
        </p>
      ) : helperText ? (
        <p className="text-[11px] text-stone-400 leading-relaxed mt-1">{helperText}</p>
      ) : null}
    </div>
  );
};
