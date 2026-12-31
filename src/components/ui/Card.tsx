import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  padded?: boolean;
  luxuryBorder?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  hoverEffect = false,
  padded = true,
  luxuryBorder = true,
  className = '',
  ...props
}) => {
  const borderClass = luxuryBorder ? 'border border-[#E8DFC8]' : 'border border-stone-200';
  const hoverClass = hoverEffect
    ? 'hover:border-[#8C2D4A]/40 hover:shadow-md transition-all duration-200'
    : '';
  const padClass = padded ? 'p-6' : '';

  return (
    <div
      className={`bg-white rounded-2xl shadow-xs ${borderClass} ${hoverClass} ${padClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div className={`mb-4 flex items-center justify-between gap-4 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <h3
      className={`font-serif font-bold text-lg text-stone-900 tracking-tight ${className}`}
      {...props}
    >
      {children}
    </h3>
  );
};

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <p className={`text-xs text-stone-500 leading-relaxed mt-1 ${className}`} {...props}>
      {children}
    </p>
  );
};

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div className={`space-y-3 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`mt-6 pt-4 border-t border-[#F3EDE2] flex items-center justify-between text-xs text-stone-500 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
