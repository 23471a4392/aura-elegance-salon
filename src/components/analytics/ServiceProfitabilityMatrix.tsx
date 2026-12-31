import React from 'react';
import { formatINR } from '../../utils/formatters';
import { Badge } from '../ui/Badge';

export interface ServiceProfitabilityItem {
  serviceName: string;
  category: string;
  retailPriceINR: number;
  consumableCostINR: number;
  staffCommissionINR: number;
  netGrossProfitINR: number;
  grossMarginPercentage: number;
  durationMinutes: number;
  revenuePerHourINR: number;
}

export const ServiceProfitabilityMatrix: React.FC = () => {
  const profitabilityData: ServiceProfitabilityItem[] = [
    {
      serviceName: 'HydraFacial Platinum MD Medical Cleanse',
      category: 'Facial Aesthetics',
      retailPriceINR: 7500,
      consumableCostINR: 1100,
      staffCommissionINR: 1125,
      netGrossProfitINR: 5275,
      grossMarginPercentage: 70.3,
      durationMinutes: 75,
      revenuePerHourINR: 4220,
    },
    {
      serviceName: 'French Balayage & Melted Caramel Highlights',
      category: 'Hair Colour',
      retailPriceINR: 6500,
      consumableCostINR: 850,
      staffCommissionINR: 975,
      netGrossProfitINR: 4675,
      grossMarginPercentage: 71.9,
      durationMinutes: 180,
      revenuePerHourINR: 1558,
    },
    {
      serviceName: 'Kérastase Chronologiste Caviar Hair Ritual',
      category: 'Hair Spa',
      retailPriceINR: 3800,
      consumableCostINR: 620,
      staffCommissionINR: 570,
      netGrossProfitINR: 2610,
      grossMarginPercentage: 68.7,
      durationMinutes: 75,
      revenuePerHourINR: 2088,
    },
    {
      serviceName: 'Russian Dry Manicure & Gelish Polish',
      category: 'Hand & Nail',
      retailPriceINR: 1450,
      consumableCostINR: 180,
      staffCommissionINR: 217,
      netGrossProfitINR: 1053,
      grossMarginPercentage: 72.6,
      durationMinutes: 50,
      revenuePerHourINR: 1263,
    },
  ];

  return (
    <div className="space-y-4 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-lg text-stone-900">
            Service Profitability & Chair Turnaround Matrix
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Unit economic analysis evaluating product recipe costs, staff commission and net margin yields
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#FAF7F2] border-b border-[#E8DFC8] text-[11px] font-bold text-stone-600 uppercase tracking-wider">
              <th className="p-3">Treatment Name</th>
              <th className="p-3 text-right">Price (₹)</th>
              <th className="p-3 text-right">Consumable (₹)</th>
              <th className="p-3 text-right">Stylist Comm (₹)</th>
              <th className="p-3 text-right">Gross Profit (₹)</th>
              <th className="p-3 text-center">Net Margin %</th>
              <th className="p-3 text-right">Yield / Chair Hour</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EDE2]">
            {profitabilityData.map((item, idx) => (
              <tr key={idx} className="hover:bg-stone-50/60">
                <td className="p-3">
                  <strong className="text-stone-900 block">{item.serviceName}</strong>
                  <span className="text-[10px] text-stone-400">{item.category} • {item.durationMinutes}m</span>
                </td>
                <td className="p-3 text-right font-mono font-bold text-stone-900">
                  {formatINR(item.retailPriceINR)}
                </td>
                <td className="p-3 text-right font-mono text-rose-600">
                  -{formatINR(item.consumableCostINR)}
                </td>
                <td className="p-3 text-right font-mono text-amber-700">
                  -{formatINR(item.staffCommissionINR)}
                </td>
                <td className="p-3 text-right font-mono font-bold text-emerald-700">
                  {formatINR(item.netGrossProfitINR)}
                </td>
                <td className="p-3 text-center">
                  <Badge variant="success" size="xs">
                    {item.grossMarginPercentage}%
                  </Badge>
                </td>
                <td className="p-3 text-right font-mono font-bold text-[#8C2D4A]">
                  {formatINR(item.revenuePerHourINR)}/hr
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
