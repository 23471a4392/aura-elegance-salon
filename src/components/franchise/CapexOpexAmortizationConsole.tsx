import React from 'react';
import { CAPEX_ASSETS_SAMPLE, CapexDepreciationAsset } from '../../data/franchiseData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  TrendingDown,
  DollarSign,
  Wrench,
  ShieldCheck,
  Calendar,
  Building2
} from 'lucide-react';

export const CapexOpexAmortizationConsole: React.FC = () => {
  const totalCapexOriginal = CAPEX_ASSETS_SAMPLE.reduce((sum, a) => sum + a.originalCostINR, 0);
  const totalCurrentBookValue = CAPEX_ASSETS_SAMPLE.reduce((sum, a) => sum + a.currentBookValueINR, 0);
  const totalMonthlyDepreciation = CAPEX_ASSETS_SAMPLE.reduce((sum, a) => sum + a.monthlyDepreciationINR, 0);

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-[#8C2D4A]" />
              Capital Expenditure (CAPEX) & Asset Amortization Ledger
            </h3>
            <Badge variant="gold" size="xs">
              Companies Act Depreciation Schedule
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Straight-line asset depreciation, useful life schedules, and annual maintenance contract (AMC) budgets.
          </p>
        </div>

        {/* Aggregates */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5 text-center">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">Original CAPEX</span>
            <strong className="font-mono text-sm font-bold text-stone-900">{formatINR(totalCapexOriginal)}</strong>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5 text-center">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">Current Book Value</span>
            <strong className="font-mono text-sm font-bold text-emerald-700">{formatINR(totalCurrentBookValue)}</strong>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-0.5 text-center">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">Monthly Opex Burn</span>
            <strong className="font-mono text-sm font-bold text-[#8C2D4A]">{formatINR(totalMonthlyDepreciation)}</strong>
          </div>
        </div>
      </div>

      {/* Assets Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E8DFC8]">
        <table className="w-full text-left">
          <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
            <tr>
              <th className="p-3">Asset Tag & Description</th>
              <th className="p-3 text-right">Acquisition Cost</th>
              <th className="p-3 text-center">Useful Life</th>
              <th className="p-3 text-right">Monthly Depreciation</th>
              <th className="p-3 text-right">Current Book Value</th>
              <th className="p-3 text-right">Annual AMC Cost</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EDE2]">
            {CAPEX_ASSETS_SAMPLE.map((asset) => (
              <tr key={asset.assetTag} className="hover:bg-stone-50/50">
                <td className="p-3">
                  <span className="font-mono font-bold text-[#8C2D4A] block">{asset.assetTag}</span>
                  <strong className="text-stone-900 block text-xs">{asset.description}</strong>
                  <span className="text-[10px] text-stone-400 block font-mono">
                    Purchased: {asset.purchaseDate}
                  </span>
                </td>

                <td className="p-3 text-right font-mono font-bold text-stone-900 text-xs">
                  {formatINR(asset.originalCostINR)}
                </td>

                <td className="p-3 text-center font-mono font-bold text-stone-700">
                  {asset.usefulLifeYears} Years
                </td>

                <td className="p-3 text-right font-mono font-bold text-rose-700 text-xs">
                  -{formatINR(asset.monthlyDepreciationINR)}
                </td>

                <td className="p-3 text-right font-mono font-bold text-emerald-700 text-xs">
                  {formatINR(asset.currentBookValueINR)}
                </td>

                <td className="p-3 text-right font-mono text-stone-700 text-xs">
                  {formatINR(asset.amcCostAnnualINR)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
