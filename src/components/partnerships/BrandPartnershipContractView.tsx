import React, { useState } from 'react';
import { MASTER_BRAND_PARTNERS, BrandDistributionPartner } from '../../data/brandPartnershipData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Globe2,
  Award,
  TrendingUp,
  Percent,
  CheckCircle2,
  Package,
  Sparkles,
  Plus
} from 'lucide-react';

export interface BrandPartnershipContractViewProps {
  onOpenRestockModal?: () => void;
}

export const BrandPartnershipContractView: React.FC<BrandPartnershipContractViewProps> = ({
  onOpenRestockModal,
}) => {
  const [partners, setPartners] = useState<BrandDistributionPartner[]>(MASTER_BRAND_PARTNERS);

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-[#8C2D4A]" />
              Master Global Brand Partnerships & Consignment Contracts
            </h3>
            <Badge variant="gold" size="xs">
              Direct Luxury Tier-1
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Official authorized flagship distribution contracts with Kérastase Paris, L'Oréal Professionnel, and Dyson Pro.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={onOpenRestockModal}
        >
          Consignment Restock Order
        </Button>
      </div>

      {/* Partners Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {partners.map((partner) => {
          const progressPercent = Math.round(
            (partner.currentYtdPurchasesINR / partner.annualPurchaseCommitmentINR) * 100
          );

          return (
            <div
              key={partner.partnerId}
              className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-4 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <div>
                  <strong className="font-serif text-sm text-stone-900 block font-bold">
                    {partner.brandName}
                  </strong>
                  <span className="text-[10px] text-stone-400 font-mono">
                    Origin: {partner.originCountry} • KAM: {partner.assignedKeyAccountManager}
                  </span>
                </div>

                <Badge variant="purple" size="xs">
                  {partner.partnershipTier}
                </Badge>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1 bg-white p-3 rounded-xl border border-[#E8DFC8]">
                <div className="flex justify-between text-[11px]">
                  <span className="text-stone-500">Annual Purchase Commitment:</span>
                  <strong className="font-mono text-stone-900 font-bold">
                    {formatINR(partner.currentYtdPurchasesINR)} / {formatINR(partner.annualPurchaseCommitmentINR)}
                  </strong>
                </div>

                <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#8C2D4A] h-full rounded-full transition-all"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                <div className="flex justify-between text-[10px] text-stone-400">
                  <span>{progressPercent}% Met (On Track)</span>
                  <span className="text-emerald-700 font-bold">
                    +{partner.rebateKickbackPercent}% Annual Rebate Kickback
                  </span>
                </div>
              </div>

              {/* Perks List */}
              <div className="space-y-1 text-[11px] text-stone-600">
                <span className="text-[10px] text-stone-400 font-bold uppercase block">
                  Contractual Flagship Privileges:
                </span>
                <ul className="list-disc pl-4 space-y-0.5">
                  {partner.exclusivePerks.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#E8DFC8]/60 text-[10px] text-stone-400 font-mono">
                <span>Renewal: {partner.contractRenewalDate}</span>
                <span className="text-emerald-700 font-bold">Contract Active ✓</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
