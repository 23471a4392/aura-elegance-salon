import React, { useState } from 'react';
import { BioHazardWasteManifestLedger } from './BioHazardWasteManifestLedger';
import { MsdsChemicalSafetySheetModal } from './MsdsChemicalSafetySheetModal';
import { MASTER_MSDS_RECORDS, ChemicalMsdsRecord } from '../../data/msdsSafetyData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  ShieldAlert,
  Trash2,
  FileText,
  AlertTriangle,
  Flame,
  Droplets
} from 'lucide-react';

export const OccupationalSafetyHealthSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'manifest' | 'msds'>('manifest');
  const [selectedMsds, setSelectedMsds] = useState<ChemicalMsdsRecord | null>(null);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 via-[#362217] to-[#5C3218] text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20">
              <ShieldAlert className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
              OSHA / COSHH & Environmental Safety
            </span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">
            Occupational Safety, MSDS & Bio-Hazard Waste Suite
          </h2>
          <p className="text-stone-200 text-xs max-w-2xl leading-relaxed">
            KSPCB-compliant biomedical waste manifests, NFPA 704 chemical safety data sheets, eye-wash emergency protocols, and acid spill containment procedures.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center shrink-0">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              Sharps Protocol
            </span>
            <strong className="font-serif text-xl font-bold text-amber-300 block">Puncture Proof</strong>
            <span className="text-[9px] text-stone-200 font-medium">Blue Box Certified</span>
          </div>

          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 space-y-0.5">
            <span className="text-[9px] uppercase tracking-wider text-stone-300 font-bold block">
              OSHA Compliance
            </span>
            <strong className="font-serif text-xl font-bold text-emerald-300 block">100% Pass</strong>
            <span className="text-[9px] text-stone-200 font-medium">Eyewash Active</span>
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 overflow-x-auto text-xs">
        {[
          { id: 'manifest', label: 'Biomedical Hazardous Waste Manifests (KSPCB)', icon: Trash2 },
          { id: 'msds', label: 'Chemical Safety Data Sheets (MSDS / SDS)', icon: FileText },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#8C2D4A] text-white shadow-xs'
                  : 'bg-white text-stone-600 hover:bg-[#FAF7F2] border border-[#E8DFC8]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'manifest' && <BioHazardWasteManifestLedger />}

      {activeTab === 'msds' && (
        <div className="space-y-4 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
          <h3 className="font-serif font-bold text-lg text-stone-900 pb-3 border-b border-[#F3EDE2]">
            Chemical Safety Data Sheets Directory
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MASTER_MSDS_RECORDS.map((rec) => (
              <div
                key={rec.sheetId}
                className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#8C2D4A] font-bold">CAS: {rec.casNumber}</span>
                    <Badge variant="danger" size="xs">
                      {rec.ghsHazardPictograms.join(' • ')}
                    </Badge>
                  </div>

                  <strong className="font-serif text-sm text-stone-900 block font-bold">
                    {rec.commercialProductName}
                  </strong>
                  <p className="text-[11px] text-stone-600">
                    Chemical: {rec.chemicalComponents}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E8DFC8]/60 flex items-center justify-between">
                  <span className="text-[10px] text-stone-400">NFPA Health: {rec.nfpaRating.health}</span>
                  <Button
                    variant="outline"
                    size="xs"
                    leftIcon={<FileText className="w-3.5 h-3.5" />}
                    onClick={() => setSelectedMsds(rec)}
                  >
                    View Emergency SDS
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedMsds && (
        <MsdsChemicalSafetySheetModal
          isOpen={!!selectedMsds}
          onClose={() => setSelectedMsds(null)}
          record={selectedMsds}
        />
      )}
    </div>
  );
};
