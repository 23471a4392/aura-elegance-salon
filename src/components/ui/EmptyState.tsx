import React from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from './Button';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center p-12 bg-white rounded-2xl border border-dashed border-[#E8DFC8] space-y-4 ${className}`}
    >
      <div className="w-14 h-14 rounded-full bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-center text-[#8C2D4A] shadow-xs">
        {icon || <Sparkles className="w-6 h-6" />}
      </div>

      <div className="space-y-1 max-w-sm">
        <h4 className="font-serif font-bold text-base text-stone-900">{title}</h4>
        <p className="text-xs text-stone-500 leading-relaxed">{description}</p>
      </div>

      {actionLabel && onAction && (
        <div className="pt-2">
          <Button variant="primary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
};
