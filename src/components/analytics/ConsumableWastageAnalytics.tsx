import React from 'react';
import { formatINR } from '../../utils/formatters';
import { Badge } from '../ui/Badge';
import { ShieldAlert, TrendingDown, CheckCircle2, AlertTriangle } from 'lucide-react';

export const ConsumableWastageAnalytics: React.FC = () => {
  const consumableVariance = [
    {
      category: 'Blond Studio Clay Bleach',
      theoreticalGrams: 4800,
      actualGramsUsed: 5120,
      variancePercentage: +6.6,
      lossValueINR: 2240,
      status: 'acceptable',
    },
    {
      category: 'Inoa Ammonia-Free Color Tubes',
      theoreticalGrams: 2800,
      actualGramsUsed: 2890,
      variancePercentage: +3.2,
      lossValueINR: 980,
      status: 'optimal',
    },
    {
      category: 'Kérastase Caviar Pearls',
      theoreticalGrams: 640,
      actualGramsUsed: 645,
      variancePercentage: +0.7,
      lossValueINR: 425,
      status: 'optimal',
    },
    {
      category: 'Ultrasound Laser Coupling Gel',
      theoreticalGrams: 18000,
      actualGramsUsed: 21500,
      variancePercentage: +19.4,
      lossValueINR: 665,
      status: 'review_technique',
    },
  ];

  return (
    <div className="space-y-4 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-[#8C2D4A]" />
            Backbar Consumable Recipe Variance & Loss Prevention
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Audit standard recipe grams vs actual dispensary scale weights to eliminate chemical waste
          </p>
        </div>

        <span className="font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          96.8% Dispensary Yield Accuracy
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#FAF7F2] border-b border-[#E8DFC8] text-[11px] font-bold text-stone-600 uppercase tracking-wider">
              <th className="p-3">Consumable Category</th>
              <th className="p-3 text-right">Standard Recipe Target</th>
              <th className="p-3 text-right">Actual Floor Dispensed</th>
              <th className="p-3 text-center">Variance %</th>
              <th className="p-3 text-right">Wastage Cost (₹)</th>
              <th className="p-3 text-center">Efficiency Audit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EDE2]">
            {consumableVariance.map((row, idx) => (
              <tr key={idx} className="hover:bg-stone-50/60">
                <td className="p-3 font-bold text-stone-900">{row.category}</td>
                <td className="p-3 text-right font-mono text-stone-600">{row.theoreticalGrams}g</td>
                <td className="p-3 text-right font-mono text-stone-900 font-bold">{row.actualGramsUsed}g</td>
                <td className="p-3 text-center font-mono text-amber-700">{row.variancePercentage}%</td>
                <td className="p-3 text-right font-mono text-rose-600">-{formatINR(row.lossValueINR)}</td>
                <td className="p-3 text-center">
                  <Badge variant={row.status === 'optimal' ? 'success' : row.status === 'acceptable' ? 'info' : 'warning'} size="xs">
                    {row.status === 'optimal' ? 'Optimal Yield' : row.status === 'acceptable' ? 'Acceptable' : 'Audit Protocol'}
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
