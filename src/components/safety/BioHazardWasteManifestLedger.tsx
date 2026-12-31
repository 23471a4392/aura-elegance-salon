import React, { useState } from 'react';
import { MASTER_BIOHAZARD_BATCHES, BioHazardWasteBatch } from '../../data/msdsSafetyData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Trash2,
  ShieldCheck,
  CheckCircle2,
  FileCheck,
  Scale,
  QrCode,
  Plus
} from 'lucide-react';

export const BioHazardWasteManifestLedger: React.FC = () => {
  const [batches, setBatches] = useState<BioHazardWasteBatch[]>(MASTER_BIOHAZARD_BATCHES);

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-[#8C2D4A]" />
              Biomedical & Hazardous Waste Manifest Ledger
            </h3>
            <Badge variant="gold" size="xs">
              KSPCB Compliant
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Segregated bio-medical waste chain of custody: Yellow clinical bags, Red autoclave wraps, and Blue puncture-proof micro-needle sharps.
          </p>
        </div>

        <span className="text-[10px] text-stone-400 font-mono">
          Authorized Contractor: Maridi Bio Industries
        </span>
      </div>

      {/* Batches Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E8DFC8]">
        <table className="w-full text-left">
          <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
            <tr>
              <th className="p-3">Manifest # & Category</th>
              <th className="p-3 text-center">Net Weight</th>
              <th className="p-3">Authorized Contractor</th>
              <th className="p-3">Barcoded Seal Tag</th>
              <th className="p-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EDE2]">
            {batches.map((b) => (
              <tr key={b.manifestId} className="hover:bg-stone-50/50">
                <td className="p-3">
                  <span className="font-mono font-bold text-[#8C2D4A] block">{b.manifestId}</span>
                  <strong className="text-stone-900 text-xs block">{b.disposalCategory}</strong>
                  <span className="text-[10px] text-stone-400 font-mono">
                    Dispatched: {new Date(b.dispatchedTimestamp).toLocaleString()}
                  </span>
                </td>

                <td className="p-3 text-center font-mono font-bold text-stone-900 text-sm">
                  {b.weightKg} kg
                </td>

                <td className="p-3 text-stone-700 text-[11px]">
                  {b.authorizedContractor}
                </td>

                <td className="p-3 font-mono text-[11px] text-stone-700">
                  <span className="block font-bold">{b.barcodedSealTag}</span>
                  <span className="text-[9px] text-stone-400 truncate max-w-[150px] block">
                    Hash: {b.manifestChainOfCustodyHash}
                  </span>
                </td>

                <td className="p-3 text-center">
                  <Badge variant="success" size="xs" withDot>
                    Handed Over & Signed
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
