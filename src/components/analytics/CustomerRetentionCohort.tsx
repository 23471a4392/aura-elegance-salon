import React from 'react';
import { Badge } from '../ui/Badge';
import { Users, UserCheck, HeartHandshake, AlertCircle } from 'lucide-react';

export const CustomerRetentionCohort: React.FC = () => {
  const cohortRows = [
    { cohortMonth: 'May 2026', newClients: 64, retained30Days: 48, retained60Days: 42, retained90Days: 39, retentionRate: '60.9%' },
    { cohortMonth: 'June 2026', newClients: 78, retained30Days: 61, retained60Days: 52, retained90Days: 47, retentionRate: '60.2%' },
    { cohortMonth: 'July 2026', newClients: 92, retained30Days: 74, retained60Days: 65, retained90Days: 59, retentionRate: '64.1%' },
    { cohortMonth: 'August 2026', newClients: 110, retained30Days: 91, retained60Days: 82, retained90Days: 76, retentionRate: '69.0%' },
  ];

  return (
    <div className="space-y-4 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
            <HeartHandshake className="w-4 h-4 text-[#8C2D4A]" />
            Guest Retention & Cohort Loyalty Analysis
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Quarterly cohort repeat visit retention rate tracking and VIP conversion velocity
          </p>
        </div>

        <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
          68.4% Overall Salon Retention
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#FAF7F2] border-b border-[#E8DFC8] text-[11px] font-bold text-stone-600 uppercase tracking-wider">
              <th className="p-3">Acquisition Cohort</th>
              <th className="p-3 text-center">New Guests</th>
              <th className="p-3 text-center">30-Day Repeat</th>
              <th className="p-3 text-center">60-Day Repeat</th>
              <th className="p-3 text-center">90-Day Repeat</th>
              <th className="p-3 text-right">Cohort Retention %</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EDE2]">
            {cohortRows.map((row, idx) => (
              <tr key={idx} className="hover:bg-stone-50/60">
                <td className="p-3 font-bold text-stone-900">{row.cohortMonth}</td>
                <td className="p-3 text-center font-mono">{row.newClients} clients</td>
                <td className="p-3 text-center font-mono text-stone-600">{row.retained30Days}</td>
                <td className="p-3 text-center font-mono text-stone-600">{row.retained60Days}</td>
                <td className="p-3 text-center font-mono text-stone-600">{row.retained90Days}</td>
                <td className="p-3 text-right font-mono font-bold text-emerald-700">
                  {row.retentionRate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
