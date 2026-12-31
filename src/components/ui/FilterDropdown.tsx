import React, { useState, useRef, useEffect } from 'react';
import { Filter, ChevronDown, Check } from 'lucide-react';

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface FilterDropdownProps {
  title: string;
  options: FilterOption[];
  selectedValues: string[];
  onChange: (values: string[]) => void;
  isMultiSelect?: boolean;
  className?: string;
}

export const FilterDropdown: React.FC<FilterDropdownProps> = ({
  title,
  options,
  selectedValues,
  onChange,
  isMultiSelect = true,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = (val: string) => {
    if (!isMultiSelect) {
      onChange([val]);
      setIsOpen(false);
      return;
    }

    if (selectedValues.includes(val)) {
      onChange(selectedValues.filter((v) => v !== val));
    } else {
      onChange([...selectedValues, val]);
    }
  };

  const handleClear = () => {
    onChange([]);
  };

  const activeCount = selectedValues.length;

  return (
    <div className={`relative inline-block ${className}`} ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
          activeCount > 0
            ? 'bg-[#FAF7F2] border-[#8C2D4A] text-[#8C2D4A]'
            : 'bg-white border-[#E8DFC8] text-stone-700 hover:border-stone-400'
        }`}
      >
        <Filter className="w-3.5 h-3.5 text-stone-500" />
        <span>{title}</span>
        {activeCount > 0 && (
          <span className="w-4 h-4 rounded-full bg-[#8C2D4A] text-white text-[10px] font-bold flex items-center justify-center">
            {activeCount}
          </span>
        )}
        <ChevronDown className="w-3.5 h-3.5 text-stone-400 ml-1" />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-2 w-56 bg-white border border-[#E8DFC8] rounded-2xl shadow-xl z-30 p-2 animate-fadeIn">
          <div className="flex items-center justify-between pb-2 mb-1 border-b border-[#F3EDE2] px-2 text-[11px]">
            <span className="font-bold text-stone-700">{title}</span>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="text-[#8C2D4A] hover:underline font-semibold"
              >
                Reset
              </button>
            )}
          </div>

          <div className="max-h-60 overflow-y-auto space-y-0.5">
            {options.map((opt) => {
              const isSelected = selectedValues.includes(opt.value);
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleToggle(opt.value)}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-colors text-left cursor-pointer ${
                    isSelected
                      ? 'bg-[#FAF7F2] text-[#8C2D4A] font-bold'
                      : 'text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    {opt.count !== undefined && (
                      <span className="text-[10px] text-stone-400">({opt.count})</span>
                    )}
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#8C2D4A]" />}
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
