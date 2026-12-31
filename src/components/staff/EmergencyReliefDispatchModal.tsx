import React, { useState } from 'react';
import { EmergencyReliefCallout, SAMPLE_EMERGENCY_CALLOUTS } from '../../data/shiftSwapData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Zap,
  Clock,
  AlertTriangle,
  Building2,
  CheckCircle2,
  UserCheck,
  Send
} from 'lucide-react';

export interface EmergencyReliefDispatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClaimCallout?: (calloutId: string) => void;
}

export const EmergencyReliefDispatchModal: React.FC<EmergencyReliefDispatchModalProps> = ({
  isOpen,
  onClose,
  onClaimCallout,
}) => {
  const [callouts, setCallouts] = useState<EmergencyReliefCallout[]>(SAMPLE_EMERGENCY_CALLOUTS);

  if (!isOpen) return null;

  const handleClaim = (id: string) => {
    setCallouts(
      callouts.map((c) =>
        c.id === id ? { ...c, status: 'claimed', assignedStaffName: 'Kavita Nair (Volunteered)' } : c
      )
    );
    onClaimCallout?.(id);
    alert('Relief shift claimed! 1.5x premium call-out allowance logged to your monthly payroll slip.');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="Emergency Specialist On-Call & Relief Dispatch"
      subtitle="Urgent station coverage broadcasts across 5 Bengaluru sanctuaries"
    >
      <div className="space-y-4 text-xs text-stone-800">
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
          <span>
            Specialists responding to emergency broadcasts receive <strong>1.5x Day Rate + ₹2,500 Bonus Allowance</strong> credited to monthly pay slips.
          </span>
        </div>

        <div className="space-y-3">
          {callouts.map((call) => (
            <div
              key={call.id}
              className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-[#8C2D4A]">{call.calloutNumber}</span>
                  <strong className="text-stone-900 font-bold">{call.requiredSkillRole}</strong>
                  <Badge variant="gold" size="xs">
                    {call.calloutAllowanceMultiplier}x Premium
                  </Badge>
                </div>

                <Badge
                  variant={call.status === 'claimed' ? 'success' : 'danger'}
                  size="xs"
                  withDot
                >
                  {call.status === 'claimed' ? 'Covered ✓' : 'Urgent Need'}
                </Badge>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-stone-600">
                <div>
                  <span className="text-stone-400 block text-[10px]">Location:</span>
                  <strong className="text-stone-800">{call.targetBranchName}</strong>
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px]">Shift Hours:</span>
                  <strong className="text-stone-800">{call.shiftDate} ({call.shiftHours})</strong>
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px]">Relief Incentive:</span>
                  <strong className="text-emerald-700 font-mono font-bold">+{formatINR(call.bonusAllowanceINR)}</strong>
                </div>
              </div>

              <p className="text-stone-600 text-[11px] leading-relaxed">
                {call.notes}
              </p>

              <div className="pt-2 border-t border-[#E8DFC8]/60 flex items-center justify-between">
                <span className="text-[10px] text-stone-400">
                  {call.assignedStaffName ? `Assigned: ${call.assignedStaffName}` : 'Available to all certified specialists'}
                </span>

                {call.status !== 'claimed' ? (
                  <Button
                    variant="primary"
                    size="xs"
                    leftIcon={<Zap className="w-3.5 h-3.5" />}
                    onClick={() => handleClaim(call.id)}
                  >
                    Volunteer & Claim Shift
                  </Button>
                ) : (
                  <span className="text-emerald-700 font-bold text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Shift Confirmed
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-2 border-t border-stone-200">
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
};
