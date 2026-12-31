import React, { useState } from 'react';
import { DermalProgressionComparatorView } from './DermalProgressionComparatorView';
import { ClinicalDermatologyReportModal } from './ClinicalDermatologyReportModal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Sparkles,
  Layers,
  FileCheck,
  Award
} from 'lucide-react';

export const SkinAgeingProgressionSuite: React.FC = () => {
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#361E2E] to-[#611F4A] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              Multi-Spectral Biometric Progression
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Biometric Skin Ageing Timeline & Clinical Photo Suite
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            Canfield VISIA-calibrated multi-spectral tracking. 90-day chronological comparisons for pore ostia diameter, melanin hyperpigmentation dispersion, and dermal collagen synthesis.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            variant="gold"
            size="md"
            leftIcon={<FileCheck className="w-4 h-4" />}
            onClick={() => setIsReportModalOpen(true)}
          >
            Clinical Medical Certificate
          </Button>
        </div>
      </div>

      <DermalProgressionComparatorView
        onOpenReportModal={() => setIsReportModalOpen(true)}
      />

      {isReportModalOpen && (
        <ClinicalDermatologyReportModal
          isOpen={isReportModalOpen}
          onClose={() => setIsReportModalOpen(false)}
        />
      )}
    </div>
  );
};
