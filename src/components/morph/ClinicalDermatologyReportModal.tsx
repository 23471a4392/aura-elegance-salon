import React from 'react';
import { SAMPLE_DERMAL_TIMELINES, ClientDermalTimelineRecord } from '../../data/skinAgeingData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  FileCheck,
  Award,
  Printer,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export interface ClinicalDermatologyReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  timeline?: ClientDermalTimelineRecord;
}

export const ClinicalDermatologyReportModal: React.FC<ClinicalDermatologyReportModalProps> = ({
  isOpen,
  onClose,
  timeline = SAMPLE_DERMAL_TIMELINES[0],
}) => {
  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title="Official Certified Clinical Dermatology & Aesthetic Evaluation Report"
      subtitle={`Medical Aesthetics Division • Patron: ${timeline.customerName}`}
    >
      <div className="space-y-6 text-xs text-stone-800">
        {/* Header Sheet */}
        <div className="p-4 rounded-2xl bg-stone-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] text-[#D4AF37] uppercase font-bold tracking-wider block">
              Clinical Dermal Record #{timeline.timelineId}
            </span>
            <strong className="font-serif text-lg text-white block">
              {timeline.customerName}
            </strong>
            <p className="text-[11px] text-stone-300 font-sans">
              Attending: <strong>{timeline.dermatologistName}</strong>
            </p>
          </div>

          <div className="text-right shrink-0">
            <Badge variant="gold" size="xs">
              Canfield Multi-Spectral Validated
            </Badge>
          </div>
        </div>

        {/* Treatment Protocol Overview */}
        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400 block">
            Prescribed Dermal Protocol:
          </span>
          <strong className="text-stone-900 text-sm font-serif block">
            {timeline.commencedTreatmentPlan}
          </strong>
        </div>

        {/* Milestones Evaluation */}
        <div className="space-y-2">
          <h4 className="font-serif font-bold text-sm text-stone-900">
            Chronological Scan Telemetry
          </h4>

          <div className="overflow-x-auto rounded-xl border border-[#E8DFC8]">
            <table className="w-full text-left">
              <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
                <tr>
                  <th className="p-2.5">Milestone</th>
                  <th className="p-2.5">Date</th>
                  <th className="p-2.5 text-center">Pore Score</th>
                  <th className="p-2.5 text-center">Melanin Index</th>
                  <th className="p-2.5 text-center">Collagen Density</th>
                  <th className="p-2.5">Clinical Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EDE2]">
                {timeline.milestoneScans.map((scan) => (
                  <tr key={scan.milestoneDay} className="hover:bg-stone-50/50">
                    <td className="p-2.5 font-mono font-bold text-[#8C2D4A]">Day {scan.milestoneDay}</td>
                    <td className="p-2.5 font-mono text-stone-500">{scan.scanDate}</td>
                    <td className="p-2.5 text-center font-mono font-bold">{scan.poreVisibilityScorePercent}%</td>
                    <td className="p-2.5 text-center font-mono font-bold">{scan.hyperpigmentationMelaninIndex}</td>
                    <td className="p-2.5 text-center font-mono font-bold text-emerald-700">{scan.collagenDensityScore}</td>
                    <td className="p-2.5 text-stone-600 text-[11px] truncate max-w-[200px]">{scan.clinicalObservation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dermatologist Sign Off */}
        <div className="p-4 rounded-xl bg-white border border-[#E8DFC8] flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="font-serif font-bold text-stone-900 block text-xs">
              Attending Dermatologist Verification:
            </span>
            <p className="text-stone-500 text-[11px]">
              "Epidermal barrier completely restored. Recommend continuing Ceramide Barrier Serum and broad-spectrum mineral SPF 50+ daily."
            </p>
          </div>

          <div className="text-right shrink-0">
            <span className="font-serif italic font-bold text-sm text-[#8C2D4A] block">
              Dr. Radhika Sharma, MD (Derm)
            </span>
            <span className="font-mono text-[9px] text-stone-400 block">
              KMC Reg #58291 • Karnataka Medical Council
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Printer className="w-4 h-4" />}
            onClick={() => window.print()}
          >
            Print Clinical Certificate
          </Button>

          <Button variant="primary" size="sm" onClick={onClose}>
            Close Report
          </Button>
        </div>
      </div>
    </Modal>
  );
};
