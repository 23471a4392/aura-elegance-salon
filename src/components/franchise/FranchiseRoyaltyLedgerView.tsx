import React, { useState } from 'react';
import { FRANCHISE_HUB_CONTRACTS, FranchiseHubContract } from '../../data/franchiseData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Building2,
  Percent,
  Receipt,
  FileCheck,
  TrendingUp,
  Download,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

export const FranchiseRoyaltyLedgerView: React.FC = () => {
  const [contracts, setContracts] = useState<FranchiseHubContract[]>(FRANCHISE_HUB_CONTRACTS);

  const totalMonthlyGross = contracts.reduce((sum, c) => sum + c.monthlyGrossTurnoverINR, 0);
  const totalRoyaltiesDue = contracts.reduce((sum, c) => sum + c.monthlyRoyaltyDueINR, 0);
  const totalMarketingFund = contracts.reduce((sum, c) => sum + c.monthlyMarketingDueINR, 0);

  const handleClearSettlement = (branchId: string) => {
    setContracts(
      contracts.map((c) =>
        c.branchId === branchId ? { ...c, royaltySettlementStatus: 'paid_cleared' } : c
      )
    );
    alert(`Royalty settlement cleared for ${branchId}! GST e-Invoice receipt generated.`);
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#8C2D4A]" />
              Franchise Network Royalty & Brand Fund Ledger
            </h3>
            <Badge variant="gold" size="xs">
              SAC 998399 Compliant
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Monthly 7.5% gross sales royalty and 2.5% brand marketing fund governance across Bengaluru hubs.
          </p>
        </div>

        {/* Aggregates */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5 text-center">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">Total Gross Turnover</span>
            <strong className="font-mono text-sm font-bold text-stone-900">{formatINR(totalMonthlyGross)}</strong>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5 text-center">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">7.5% Royalty Due</span>
            <strong className="font-mono text-sm font-bold text-[#8C2D4A]">{formatINR(totalRoyaltiesDue)}</strong>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5 text-center">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">2.5% Marketing Fund</span>
            <strong className="font-mono text-sm font-bold text-emerald-700">{formatINR(totalMarketingFund)}</strong>
          </div>
        </div>
      </div>

      {/* Contracts Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E8DFC8]">
        <table className="w-full text-left">
          <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
            <tr>
              <th className="p-3">Sanctuary Hub</th>
              <th className="p-3">Operating Franchisee</th>
              <th className="p-3 text-right">Gross Turnover</th>
              <th className="p-3 text-right">7.5% Royalty</th>
              <th className="p-3 text-right">2.5% Marketing</th>
              <th className="p-3 text-center">Audit Score</th>
              <th className="p-3 text-center">Settlement Status</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EDE2]">
            {contracts.map((contract) => (
              <tr key={contract.branchId} className="hover:bg-stone-50/50">
                <td className="p-3">
                  <strong className="text-stone-900 block">{contract.branchName}</strong>
                  <span className="text-[10px] text-stone-400 block truncate max-w-[160px] font-sans">
                    {contract.location}
                  </span>
                </td>

                <td className="p-3 text-stone-700 text-[11px]">
                  <span className="block font-medium">{contract.franchiseeOperatorName}</span>
                  <span className="text-[10px] text-stone-400 block font-mono">
                    Since: {contract.agreementStartDate}
                  </span>
                </td>

                <td className="p-3 text-right font-mono font-bold text-stone-900 text-xs">
                  {formatINR(contract.monthlyGrossTurnoverINR)}
                </td>

                <td className="p-3 text-right font-mono font-bold text-[#8C2D4A] text-xs">
                  {contract.monthlyRoyaltyDueINR > 0 ? formatINR(contract.monthlyRoyaltyDueINR) : '— (Owned)'}
                </td>

                <td className="p-3 text-right font-mono font-bold text-emerald-700 text-xs">
                  {contract.monthlyMarketingDueINR > 0 ? formatINR(contract.monthlyMarketingDueINR) : '— (Owned)'}
                </td>

                <td className="p-3 text-center font-mono font-bold text-amber-700">
                  {contract.lastAuditScorePercent}%
                </td>

                <td className="p-3 text-center">
                  <Badge
                    variant={
                      contract.royaltySettlementStatus === 'paid_cleared'
                        ? 'success'
                        : 'warning'
                    }
                    size="xs"
                    withDot
                  >
                    {contract.royaltySettlementStatus === 'paid_cleared' ? 'Settled ✓' : 'Invoice Pending'}
                  </Badge>
                </td>

                <td className="p-3 text-center">
                  {contract.royaltySettlementStatus === 'payment_pending' ? (
                    <Button
                      variant="primary"
                      size="xs"
                      leftIcon={<CheckCircle2 className="w-3 h-3" />}
                      onClick={() => handleClearSettlement(contract.branchId)}
                    >
                      Clear Royalty
                    </Button>
                  ) : (
                    <span className="text-stone-400 font-mono text-[10px]">e-Invoiced</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
