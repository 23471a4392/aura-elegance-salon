import React, { useState } from 'react';
import { BatchExpiryTrackRecord, ExpiryRiskCategory } from '../../types/inventory';
import { formatHumanDate } from '../../utils/formatters';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { AlertTriangle, ShieldCheck, Clock, Trash2, CheckCircle2 } from 'lucide-react';

export interface BatchExpiryTrackerProps {
  initialBatches?: BatchExpiryTrackRecord[];
  onQuarantineBatch?: (batchId: string, notes: string) => void;
}

export const BatchExpiryTracker: React.FC<BatchExpiryTrackerProps> = ({
  initialBatches,
  onQuarantineBatch,
}) => {
  const [batches, setBatches] = useState<BatchExpiryTrackRecord[]>(
    initialBatches || [
      {
        batchNumber: 'LOT-INOA-8902',
        itemId: 'inv-col-inoa-tube',
        itemName: "L'Oréal INOA 60ml Ammonia-Free Colorant Tubes",
        expiryDate: '2026-09-25',
        daysUntilExpiry: 22,
        riskCategory: 'critical_30_days',
        currentQuantityRemaining: 14,
        unitOfMeasure: 'tubes',
        unitCostPriceINR: 390,
      },
      {
        batchNumber: 'LOT-PEEL-5511',
        itemId: 'inv-derma-peel',
        itemName: 'Dermalogica Pro Power Peel 30% Glycolic Ampoules',
        expiryDate: '2026-10-10',
        daysUntilExpiry: 37,
        riskCategory: 'approaching_60_days',
        currentQuantityRemaining: 6,
        unitOfMeasure: 'ampoules',
        unitCostPriceINR: 1200,
      },
      {
        batchNumber: 'LOT-LASGEL-4100',
        itemId: 'inv-las-gel',
        itemName: 'Optical Ultrasound Laser Coupling Gel 5L',
        expiryDate: '2027-04-15',
        daysUntilExpiry: 224,
        riskCategory: 'safe_above_90_days',
        currentQuantityRemaining: 8,
        unitOfMeasure: 'canisters',
        unitCostPriceINR: 950,
      },
    ]
  );

  const getRiskBadge = (risk: ExpiryRiskCategory) => {
    switch (risk) {
      case 'expired':
        return <Badge variant="danger" size="xs" withDot>Expired (Dispose)</Badge>;
      case 'critical_30_days':
        return <Badge variant="danger" size="xs" withDot>Critical (&lt; 30 Days)</Badge>;
      case 'approaching_60_days':
        return <Badge variant="warning" size="xs" withDot>Expiring in &lt; 60 Days</Badge>;
      default:
        return <Badge variant="success" size="xs" withDot>Safe (&gt; 90 Days)</Badge>;
    }
  };

  const handleQuarantine = (batchNumber: string) => {
    setBatches(batches.filter((b) => b.batchNumber !== batchNumber));
    onQuarantineBatch?.(batchNumber, 'Quarantined for safe hazardous waste disposal.');
  };

  return (
    <div className="space-y-4 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#8C2D4A]" />
            Clinical Consumables Batch Expiry Tracker
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Strict clinical safety monitoring for color tubes, chemical peels, oxidants, and ampoules
          </p>
        </div>

        <span className="text-xs text-stone-500 font-semibold">
          ISO 9001 Hygiene Protocol
        </span>
      </div>

      <div className="space-y-2.5">
        {batches.map((batch) => (
          <div
            key={batch.batchNumber}
            className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <strong className="font-bold text-sm text-stone-900">{batch.itemName}</strong>
                {getRiskBadge((batch.riskCategory || batch.riskLevel || 'safe') as any)}
              </div>
              <p className="text-[11px] text-stone-500 font-mono">
                Lot / Batch: <strong>{batch.batchNumber}</strong> • Expiry Date:{' '}
                <strong className="text-stone-800">{formatHumanDate(batch.expiryDate)}</strong> ({batch.daysUntilExpiry ?? batch.daysRemaining ?? 0} days remaining)
              </p>
              <p className="text-[10px] text-stone-400">
                Stock On Hand: {batch.currentQuantityRemaining ?? batch.quantityInStock ?? 0} {batch.unitOfMeasure || batch.category || 'units'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="xs"
                leftIcon={<Trash2 className="w-3.5 h-3.5 text-rose-600" />}
                onClick={() => handleQuarantine(batch.batchNumber)}
              >
                Quarantine & Dispose
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
