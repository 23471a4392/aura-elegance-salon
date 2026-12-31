import React from 'react';
import { SAMPLE_MYSTERY_AUDIT, MysteryGuestAuditReport } from '../../data/franchiseData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Award,
  ShieldCheck,
  Printer,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  Star
} from 'lucide-react';

export interface MysteryGuestQualityAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  report?: MysteryGuestAuditReport;
}

export const MysteryGuestQualityAuditModal: React.FC<MysteryGuestQualityAuditModalProps> = ({
  isOpen,
  onClose,
  report = SAMPLE_MYSTERY_AUDIT,
}) => {
  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title="Unannounced Mystery Guest Luxury Quality Audit Report"
      subtitle={`100-Point Sanctuary Standard Assessment • Report #${report.reportNumber}`}
    >
      <div className="space-y-6 text-xs text-stone-800">
        {/* Top Summary Banner */}
        <div className="p-4 rounded-2xl bg-stone-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] text-[#D4AF37] uppercase font-bold tracking-wider block">
              Inspection Target
            </span>
            <h4 className="font-serif font-bold text-xl text-white">
              {report.branchName}
            </h4>
            <span className="text-[11px] text-stone-400 block">
              Conducted: {report.auditDate} • Inspector Code: {report.auditorCode}
            </span>
          </div>

          <div className="text-right shrink-0">
            <span className="text-[10px] text-stone-400 block uppercase font-bold">Overall Score</span>
            <div className="font-serif text-3xl font-bold text-[#D4AF37]">
              {report.totalScorePercent}%
            </div>
            <Badge variant="gold" size="xs">
              Five-Diamond Certified
            </Badge>
          </div>
        </div>

        {/* Categories Breakdown */}
        <div className="space-y-3">
          <h4 className="font-serif font-bold text-sm text-stone-900">
            Category-by-Category Evaluation Matrix
          </h4>

          <div className="space-y-2.5">
            {report.categories.map((cat, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <strong className="text-stone-900 text-xs font-serif font-bold">
                    {cat.categoryName}
                  </strong>
                  <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                    {cat.achievedScore} / {cat.maxScore} Pts
                  </span>
                </div>

                <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#8C2D4A] h-full rounded-full"
                    style={{ width: `${(cat.achievedScore / cat.maxScore) * 100}%` }}
                  />
                </div>

                <p className="text-[11px] text-stone-600 leading-relaxed pt-0.5">
                  <em>Observation:</em> {cat.observations}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Auditor Remarks */}
        <div className="p-4 rounded-xl bg-white border border-[#E8DFC8] space-y-1.5">
          <span className="font-bold text-stone-900 block text-xs">
            Chief Quality Inspector Closing Remarks:
          </span>
          <p className="text-stone-700 text-xs leading-relaxed italic">
            "{report.auditorRemarks}"
          </p>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button
            variant="outline"
            size="sm"
            type="button"
            leftIcon={<Printer className="w-4 h-4" />}
            onClick={() => window.print()}
          >
            Print Certified Inspection Audit
          </Button>

          <Button variant="primary" size="sm" onClick={onClose}>
            Close Report
          </Button>
        </div>
      </div>
    </Modal>
  );
};
