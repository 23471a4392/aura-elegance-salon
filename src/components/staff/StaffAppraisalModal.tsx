import React, { useState } from 'react';
import { StaffMemberDetailed } from '../../types/staff';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Award, Star } from 'lucide-react';

export interface StaffAppraisalModalProps {
  isOpen: boolean;
  onClose: () => void;
  staff: StaffMemberDetailed | null;
  onSaveAppraisal: (staffId: string, scorecard: any) => void;
}

export const StaffAppraisalModal: React.FC<StaffAppraisalModalProps> = ({
  isOpen,
  onClose,
  staff,
  onSaveAppraisal,
}) => {
  if (!isOpen || !staff) return null;

  const [retentionScore, setRetentionScore] = useState<number>(90);
  const [hygieneScore, setHygieneScore] = useState<number>(98);
  const [punctualityScore, setPunctualityScore] = useState<number>(96);
  const [managerRating, setManagerRating] = useState<number>(5);
  const [appraisalNotes, setAppraisalNotes] = useState('Consistently delivers exceptional balayage and caviar rituals. Highly praised by VIP Diamond guests.');
  const [bonusApproved, setBonusApproved] = useState<number>(10000);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const scorecard = {
      staffId: staff.id,
      month: new Date().toISOString().slice(0, 7),
      totalAppointmentsCompleted: staff.performanceScorecard?.totalAppointmentsCompleted || 45,
      totalRevenueGeneratedINR: staff.performanceScorecard?.totalRevenueGeneratedINR || 220000,
      averageCustomerRating: Number(managerRating),
      repeatClientRetentionRatePercentage: Number(retentionScore),
      attendancePunctualityPercentage: Number(punctualityScore),
      managerAppraisalNotes: appraisalNotes,
      discretionaryBonusApprovedINR: Number(bonusApproved),
    };

    onSaveAppraisal(staff.id, scorecard);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Specialist Quarterly Performance Appraisal"
      subtitle={`Reviewing: ${staff.name} (${staff.designation})`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Client Retention Score (%)"
            type="number"
            min="0"
            max="100"
            value={retentionScore}
            onChange={(e) => setRetentionScore(Number(e.target.value))}
            isRequired
          />

          <Input
            label="Hygiene & Sterilization Score (%)"
            type="number"
            min="0"
            max="100"
            value={hygieneScore}
            onChange={(e) => setHygieneScore(Number(e.target.value))}
            isRequired
          />

          <Input
            label="Punctuality & Shift Score (%)"
            type="number"
            min="0"
            max="100"
            value={punctualityScore}
            onChange={(e) => setPunctualityScore(Number(e.target.value))}
            isRequired
          />

          <Select
            label="Manager Star Rating"
            value={String(managerRating)}
            onChange={(e) => setManagerRating(Number(e.target.value))}
            options={[
              { value: '5', label: '5.0 ★ Exceptional Director Grade' },
              { value: '4.5', label: '4.5 ★ Exceeds Expectations' },
              { value: '4', label: '4.0 ★ Meets Professional Standards' },
              { value: '3', label: '3.0 ★ Requires Technique Coaching' },
            ]}
          />
        </div>

        <Input
          label="Performance Bonus Award (₹ INR)"
          type="number"
          value={bonusApproved}
          onChange={(e) => setBonusApproved(Number(e.target.value))}
        />

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
            Director Appraisal Notes & Career Milestones
          </label>
          <textarea
            rows={3}
            value={appraisalNotes}
            onChange={(e) => setAppraisalNotes(e.target.value)}
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl p-2.5 outline-none"
            required
          />
        </div>

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" leftIcon={<Award className="w-3.5 h-3.5" />}>
            Record Official Appraisal
          </Button>
        </div>
      </form>
    </Modal>
  );
};
