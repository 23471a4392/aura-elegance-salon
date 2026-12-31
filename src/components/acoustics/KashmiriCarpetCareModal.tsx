import React from 'react';
import { MASTER_SILK_CARPETS, LuxurySilkCarpetItem } from '../../data/acousticsData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Layers,
  Printer
} from 'lucide-react';

export interface KashmiriCarpetCareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KashmiriCarpetCareModal: React.FC<KashmiriCarpetCareModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="Haute Kashmiri Mulberry Silk Carpet & Acoustic Rug Maintenance"
      subtitle="1200 KPSI hand-knotted heirloom silk preservation with organic enzyme botanical mist"
    >
      <div className="space-y-6 text-xs text-stone-800">
        <div className="space-y-3">
          {MASTER_SILK_CARPETS.map((rug) => (
            <div
              key={rug.carpetId}
              className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                  {rug.carpetTag}
                </span>
                <Badge variant="success" size="xs" withDot>
                  Museum Grade Preservation
                </Badge>
              </div>

              <strong className="font-serif text-sm text-stone-900 block font-bold">
                {rug.carpetName}
              </strong>

              <div className="grid grid-cols-2 gap-2 text-[11px] text-stone-600 font-mono">
                <div>Dimensions: <strong>{rug.dimensionsFeet}</strong></div>
                <div>Zone: <strong>{rug.assignedSanctuaryZone}</strong></div>
                <div>Last Treated: {rug.lastDryEnzymeCareDate}</div>
                <div>Next Care: {rug.nextScheduledRevitalization}</div>
              </div>

              <p className="text-[11px] text-stone-700 pt-1 border-t border-stone-200">
                Artisan Log: {rug.specialistArtisanNotes}
              </p>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-stone-900 text-white space-y-1">
          <span className="font-bold text-[#D4AF37] block text-xs">
            Standard Operating Protocol (SOP) for Silk Fibers:
          </span>
          <p className="text-[11px] text-stone-300 leading-relaxed">
            Never use industrial alkaline steam cleaners or harsh surfactants. Only utilize 80 kPa gentle vacuum brushes and pH 6.0 organic rosewater-enzyme mists to safeguard natural silk sericin proteins.
          </p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Printer className="w-4 h-4" />}
            onClick={() => window.print()}
          >
            Print Rug Heritage Dossier
          </Button>

          <Button variant="primary" size="sm" onClick={onClose}>
            Acknowledge Protocol
          </Button>
        </div>
      </div>
    </Modal>
  );
};
