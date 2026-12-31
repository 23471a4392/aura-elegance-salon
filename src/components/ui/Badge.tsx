import React from 'react';

export type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'gold' | 'stone';
export type BadgeSize = 'xs' | 'sm' | 'md';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  withDot?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'stone',
  size = 'sm',
  withDot = false,
  className = '',
}) => {
  const sizeClasses: Record<BadgeSize, string> = {
    xs: 'px-1.5 py-0.5 text-[9px] gap-1 rounded',
    sm: 'px-2 py-0.5 text-[10px] gap-1.5 rounded-md font-semibold',
    md: 'px-2.5 py-1 text-xs gap-1.5 rounded-lg font-bold',
  };

  const variantClasses: Record<BadgeVariant, { container: string; dot: string }> = {
    success: {
      container: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80',
      dot: 'bg-emerald-500',
    },
    warning: {
      container: 'bg-amber-50 text-amber-700 border border-amber-200/80',
      dot: 'bg-amber-500',
    },
    danger: {
      container: 'bg-rose-50 text-rose-700 border border-rose-200/80',
      dot: 'bg-rose-500',
    },
    info: {
      container: 'bg-sky-50 text-sky-700 border border-sky-200/80',
      dot: 'bg-sky-500',
    },
    purple: {
      container: 'bg-purple-50 text-purple-700 border border-purple-200/80',
      dot: 'bg-purple-500',
    },
    gold: {
      container: 'bg-amber-100/60 text-amber-900 border border-[#D4AF37]/40',
      dot: 'bg-[#D4AF37]',
    },
    stone: {
      container: 'bg-stone-100 text-stone-700 border border-stone-200',
      dot: 'bg-stone-400',
    },
  };

  const currentTheme = variantClasses[variant];

  return (
    <span
      className={`inline-flex items-center uppercase tracking-wider ${sizeClasses[size]} ${currentTheme.container} ${className}`}
    >
      {withDot && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${currentTheme.dot}`} />}
      <span>{children}</span>
    </span>
  );
};
