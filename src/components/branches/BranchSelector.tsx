import React, { useState, useRef, useEffect } from 'react';
import { SalonBranchDetailed } from '../../types/branch';
import { LUXURY_BRANCHES } from '../../data/branchesData';
import { MapPin, ChevronDown, Check, Phone, Clock } from 'lucide-react';

export interface BranchSelectorProps {
  currentBranchId: string;
  onSelectBranch: (branch: SalonBranchDetailed) => void;
  className?: string;
}

export const BranchSelector: React.FC<BranchSelectorProps> = ({
  currentBranchId,
  onSelectBranch,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeBranch =
    LUXURY_BRANCHES.find((b) => b.id === currentBranchId) || LUXURY_BRANCHES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`relative inline-block ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-[#FAF7F2] border border-[#E8DFC8] text-xs font-semibold text-stone-800 transition-all shadow-2xs cursor-pointer group"
      >
        <div className="w-6 h-6 rounded-lg bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-center text-[#8C2D4A] group-hover:scale-105 transition-transform">
          <MapPin className="w-3.5 h-3.5" />
        </div>
        <div className="text-left">
          <span className="block text-[9px] uppercase font-bold text-stone-400 leading-none">
            Salon Location
          </span>
          <span className="block font-bold text-stone-900 leading-tight truncate max-w-[140px] sm:max-w-[180px]">
            {activeBranch.locality} Branch
          </span>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-stone-400 ml-1 shrink-0" />
      </button>

      {isOpen && (
        <div className="absolute right-0 sm:left-0 mt-2 w-72 sm:w-80 bg-white border border-[#E8DFC8] rounded-2xl shadow-2xl z-40 p-2 animate-fadeIn">
          <div className="px-3 py-2 border-b border-[#F3EDE2] mb-1">
            <span className="text-[10px] uppercase font-bold text-stone-400 block">
              Choose Salon Branch
            </span>
            <span className="text-xs font-bold text-stone-900">
              5 Luxury Sanctuaries across Bengaluru
            </span>
          </div>

          <div className="space-y-1 max-h-80 overflow-y-auto">
            {LUXURY_BRANCHES.map((b) => {
              const isCurrent = b.id === activeBranch.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    onSelectBranch(b);
                    setIsOpen(false);
                  }}
                  className={`w-full p-2.5 rounded-xl text-left transition-all flex items-start justify-between gap-2 cursor-pointer ${
                    isCurrent
                      ? 'bg-[#FAF7F2] border border-[#8C2D4A]/30 text-stone-900'
                      : 'hover:bg-stone-50 text-stone-700'
                  }`}
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-xs truncate text-stone-900">
                        {b.name}
                      </span>
                      {isCurrent && <Check className="w-3.5 h-3.5 text-[#8C2D4A] shrink-0" />}
                    </div>
                    <p className="text-[10px] text-stone-500 truncate">{b.landmark}</p>
                    <div className="flex items-center gap-3 text-[10px] text-stone-400 font-mono pt-1">
                      <span className="flex items-center gap-1">
                        <Phone className="w-2.5 h-2.5" />
                        {b.contactNumber}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" />
                        {b.workingHours.weekdays.split(' - ')[0]}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
