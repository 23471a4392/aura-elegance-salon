import React from 'react';
import { ChemicalMsdsRecord } from '../../data/msdsSafetyData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  ShieldAlert,
  AlertTriangle,
  Flame,
  Droplets,
  Printer,
  Eye,
  FileText
} from 'lucide-react';

export interface MsdsChemicalSafetySheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: ChemicalMsdsRecord;
}

export const MsdsChemicalSafetySheetModal: React.FC<MsdsChemicalSafetySheetModalProps> = ({
  isOpen,
  onClose,
  record,
}) => {
  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title="Material Safety Data Sheet (MSDS / SDS) & OSHA Protocol"
      subtitle={`CAS Registry: ${record.casNumber} • Commercial Product: ${record.commercialProductName}`}
    >
      <div className="space-y-6 text-xs text-stone-800">
        {/* Top Hazard Summary Strip */}
        <div className="p-4 rounded-2xl bg-stone-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] text-[#D4AF37] uppercase font-bold tracking-wider block">
              GHS Hazard Classification
            </span>
            <strong className="font-serif text-lg text-white block">
              {record.commercialProductName}
            </strong>
            <p className="text-[11px] text-stone-400 font-mono">
              Chemical: {record.chemicalComponents}
            </p>
          </div>

          {/* NFPA 704 Diamond */}
          <div className="w-20 h-20 relative shrink-0 border border-stone-700 bg-stone-800 p-1 flex items-center justify-center">
            <div className="grid grid-cols-2 grid-rows-2 w-full h-full text-center font-bold text-xs">
              <div className="bg-blue-600 text-white flex items-center justify-center font-mono">
                {record.nfpaRating.health}
              </div>
              <div className="bg-red-600 text-white flex items-center justify-center font-mono">
                {record.nfpaRating.flammability}
              </div>
              <div className="bg-yellow-500 text-black flex items-center justify-center font-mono">
                {record.nfpaRating.instability}
              </div>
              <div className="bg-white text-black flex items-center justify-center font-mono text-[9px]">
                {record.nfpaRating.specialHazard || '—'}
              </div>
            </div>
          </div>
        </div>

        {/* Hazard Badges & PPE */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
            <span className="font-bold text-stone-900 text-xs block">
              GHS Hazard Pictograms
            </span>
            <div className="flex flex-wrap gap-1.5">
              {record.ghsHazardPictograms.map((h, idx) => (
                <Badge key={idx} variant="danger" size="xs">
                  {h}
                </Badge>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
            <span className="font-bold text-stone-900 text-xs block">
              Mandatory Technician PPE
            </span>
            <ul className="list-disc pl-4 space-y-0.5 text-stone-700 text-[11px]">
              {record.ppeMandatory.map((ppe, idx) => (
                <li key={idx}>{ppe}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Emergency First Aid & Spill */}
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-950 space-y-1">
            <strong className="text-xs flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-rose-700" />
              Emergency Eye & Dermal Exposure Protocol:
            </strong>
            <p className="text-[11px] leading-relaxed">
              {record.emergencyFirstAidEyes}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 space-y-1">
            <strong className="text-xs flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-700" />
              Spill Containment & Chemical Neutralization:
            </strong>
            <p className="text-[11px] leading-relaxed">
              {record.spillNeutralizationProcedure}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Printer className="w-4 h-4" />}
            onClick={() => window.print()}
          >
            Print Safety Data Sheet
          </Button>

          <Button variant="primary" size="sm" onClick={onClose}>
            Close MSDS Sheet
          </Button>
        </div>
      </div>
    </Modal>
  );
};
