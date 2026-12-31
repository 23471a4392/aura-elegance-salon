import React from 'react';
import { Loader2 } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'gold' | 'champagne';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseClasses =
    'inline-flex items-center justify-center font-bold tracking-wider uppercase transition-all duration-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none';

  const sizeClasses: Record<ButtonSize, string> = {
    xs: 'px-2.5 py-1 text-[10px] gap-1 rounded-lg',
    sm: 'px-3.5 py-1.5 text-xs gap-1.5 rounded-lg',
    md: 'px-5 py-2.5 text-xs gap-2 rounded-xl shadow-xs',
    lg: 'px-7 py-3.5 text-sm gap-2.5 rounded-2xl shadow-sm',
  };

  const variantClasses: Record<ButtonVariant, string> = {
    primary:
      'bg-[#8C2D4A] hover:bg-[#702139] active:bg-[#58182b] text-white focus:ring-[#8C2D4A]/50 shadow-[#8C2D4A]/20',
    secondary:
      'bg-stone-900 hover:bg-black active:bg-stone-800 text-white focus:ring-stone-900/50 shadow-stone-900/20',
    outline:
      'bg-transparent border border-[#E8DFC8] hover:border-[#8C2D4A] hover:bg-[#FAF7F2] text-stone-800 focus:ring-[#8C2D4A]/30',
    ghost:
      'bg-transparent hover:bg-stone-100/70 text-stone-700 hover:text-stone-900 focus:ring-stone-200',
    danger:
      'bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white focus:ring-rose-500/50 shadow-rose-600/20',
    gold:
      'bg-gradient-to-r from-[#D4AF37] to-[#B89628] hover:from-[#C5A028] hover:to-[#A3831D] text-stone-950 font-extrabold focus:ring-[#D4AF37]/50 shadow-[#D4AF37]/25',
    champagne:
      'bg-[#FAF7F2] hover:bg-[#F3EDE2] text-[#8C2D4A] border border-[#E8DFC8] focus:ring-[#8C2D4A]/20',
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${widthClass} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
      ) : (
        leftIcon && <span className="shrink-0">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
};
