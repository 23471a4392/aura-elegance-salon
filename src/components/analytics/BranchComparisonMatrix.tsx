import React from 'react';
import { LUXURY_BRANCHES } from '../../data/branchesData';
import { formatINR } from '../../utils/formatters';
import { Badge } from '../ui/Badge';
import { MapPin, TrendingUp, Users, Star, Layers } from 'lucide-react';

export const BranchComparisonMatrix: React.FC = () => {
  const branchMetrics = [
    {
      branch: 'Indiranagar 100ft Flagship',
      locality: 'Indiranagar',
      monthlyTurnoverINR: 2450000,
      monthlySessions: 520,
      averageTicketINR: 4711,
      csatRating: 4.98,
      chairsCount: 12,
      suitesCount: 4,
      staffCount: 18,
    },
    {
      branch: 'Lavelle Road Sanctuary',
      locality: 'Lavelle Road',
      monthlyTurnoverINR: 1980000,
      monthlySessions: 390,
      averageTicketINR: 5076,
      csatRating: 4.97,
      chairsCount: 10,
      suitesCount: 4,
      staffCount: 14,
    },
    {
      branch: 'Whitefield Prestige Suite',
      locality: 'Whitefield',
      monthlyTurnoverINR: 1720000,
      monthlySessions: 410,
      averageTicketINR: 4195,
      csatRating: 4.95,
      chairsCount: 10,
      suitesCount: 3,
      staffCount: 15,
    },
    {
      branch: 'Koramangala Atelier',
      locality: 'Koramangala',
      monthlyTurnoverINR: 1540000,
      monthlySessions: 430,
      averageTicketINR: 3581,
      csatRating: 4.94,
      chairsCount: 8,
      suitesCount: 2,
      staffCount: 12,
    },
    {
      branch: 'Sadashivanagar Heritage',
      locality: 'Sadashivanagar',
      monthlyTurnoverINR: 1650000,
      monthlySessions: 360,
      averageTicketINR: 4583,
      csatRating: 4.96,
      chairsCount: 8,
      suitesCount: 3,
      staffCount: 12,
    },
  ];

  return (
    <div className="space-y-4 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#8C2D4A]" />
            Multi-Sanctuary Enterprise Performance Benchmarks
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Comparative operational performance across all 5 flagship locations in Bengaluru
          </p>
        </div>

        <span className="font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          5 Operating Flagships
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#FAF7F2] border-b border-[#E8DFC8] text-[11px] font-bold text-stone-600 uppercase tracking-wider">
              <th className="p-3">Sanctuary Location</th>
              <th className="p-3 text-right">Monthly Turnover (₹)</th>
              <th className="p-3 text-center">Sessions</th>
              <th className="p-3 text-right">Avg Ticket (₹)</th>
              <th className="p-3 text-center">CSAT Rating</th>
              <th className="p-3 text-center">Capacity</th>
              <th className="p-3 text-center">Staff Headcount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EDE2]">
            {branchMetrics.map((row, idx) => (
              <tr key={idx} className="hover:bg-stone-50/60">
                <td className="p-3 font-bold text-stone-900 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#8C2D4A] shrink-0" />
                  <span>{row.branch}</span>
                </td>
                <td className="p-3 text-right font-mono font-bold text-stone-900">
                  {formatINR(row.monthlyTurnoverINR)}
                </td>
                <td className="p-3 text-center font-mono">{row.monthlySessions}</td>
                <td className="p-3 text-right font-mono text-[#8C2D4A] font-bold">
                  {formatINR(row.averageTicketINR)}
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 font-bold border border-amber-200">
                    ★ {row.csatRating}
                  </span>
                </td>
                <td className="p-3 text-center font-mono text-stone-600">
                  {row.chairsCount} Chairs • {row.suitesCount} Suites
                </td>
                <td className="p-3 text-center font-mono text-stone-900 font-bold">
                  {row.staffCount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
