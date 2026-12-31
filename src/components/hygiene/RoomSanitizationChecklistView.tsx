import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { CheckCircle2, ShieldCheck, Clock, Check } from 'lucide-react';

export interface RoomSanitizationChecklistViewProps {
  roomName?: string;
  onRoomReady?: (roomName: string) => void;
}

export const RoomSanitizationChecklistView: React.FC<RoomSanitizationChecklistViewProps> = ({
  roomName = 'Dermal Aesthetic Suite #1',
  onRoomReady,
}) => {
  const [checkedItems, setCheckedItems] = useState<number[]>([]);

  const checklist = [
    'Discard all single-use paper covers, nitrile gloves, and applicators into biohazard bin.',
    'Disinfect treatment bed surface and leather headrest with Virex II medical solution.',
    'Sanitize diode laser crystal handpiece or facial wand with 70% optic alcohol wipe.',
    'Drape pristine fresh Egyptian cotton towel and sterile paper runner on bed.',
    'Restock sterile disposable eye protection goggles for patient.',
    'Inspect ultrasonic room diffuser and verify tranquil lemongrass aroma.',
  ];

  const handleToggle = (idx: number) => {
    if (checkedItems.includes(idx)) {
      setCheckedItems(checkedItems.filter((i) => i !== idx));
    } else {
      setCheckedItems([...checkedItems, idx]);
    }
  };

  const isAllChecked = checkedItems.length === checklist.length;

  return (
    <div className="p-6 rounded-3xl bg-white border border-[#E8DFC8] space-y-4 shadow-xs text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#8C2D4A]" />
            Turnaround Sanitization Protocol: {roomName}
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Complete all 6 mandatory clinical points before releasing suite for incoming guest
          </p>
        </div>

        <span className="font-mono text-xs font-bold text-[#8C2D4A]">
          {checkedItems.length} of {checklist.length} Completed
        </span>
      </div>

      <div className="space-y-2">
        {checklist.map((item, idx) => {
          const isChecked = checkedItems.includes(idx);
          return (
            <div
              key={idx}
              onClick={() => handleToggle(idx)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                isChecked
                  ? 'bg-emerald-50/50 border-emerald-200 text-stone-900'
                  : 'bg-[#FAF7F2] border-[#E8DFC8] text-stone-700 hover:bg-stone-50'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                  isChecked
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'border-stone-300 bg-white'
                }`}
              >
                {isChecked && <Check className="w-3.5 h-3.5" />}
              </div>
              <span className={`text-xs ${isChecked ? 'font-semibold' : ''}`}>{item}</span>
            </div>
          );
        })}
      </div>

      <div className="pt-3 border-t border-[#F3EDE2] flex items-center justify-end">
        <Button
          variant="primary"
          size="sm"
          disabled={!isAllChecked}
          onClick={() => onRoomReady?.(roomName)}
        >
          Verify Suite Sterilized & Ready For Next Guest
        </Button>
      </div>
    </div>
  );
};
