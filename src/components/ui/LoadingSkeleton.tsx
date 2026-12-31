import React from 'react';

export interface SkeletonProps {
  className?: string;
  count?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '', count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`animate-pulse bg-stone-200/70 rounded-xl ${className}`}
        />
      ))}
    </>
  );
};

export const CardSkeleton: React.FC = () => {
  return (
    <div className="p-6 bg-white rounded-2xl border border-[#E8DFC8] space-y-4 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="w-1/3 h-4 bg-stone-200 rounded-md" />
        <div className="w-16 h-4 bg-stone-100 rounded-md" />
      </div>
      <div className="w-2/3 h-6 bg-stone-200 rounded-md" />
      <div className="space-y-2 pt-2">
        <div className="w-full h-3 bg-stone-100 rounded-md" />
        <div className="w-4/5 h-3 bg-stone-100 rounded-md" />
      </div>
      <div className="pt-4 border-t border-stone-100 flex justify-between items-center">
        <div className="w-20 h-4 bg-stone-200 rounded-md" />
        <div className="w-24 h-8 bg-stone-200 rounded-xl" />
      </div>
    </div>
  );
};

export const TableRowSkeleton: React.FC<{ columnsCount?: number }> = ({ columnsCount = 5 }) => {
  return (
    <tr className="animate-pulse">
      {Array.from({ length: columnsCount }).map((_, i) => (
        <td key={i} className="p-4">
          <div className="h-4 bg-stone-200 rounded-md w-4/5" />
        </td>
      ))}
    </tr>
  );
};
