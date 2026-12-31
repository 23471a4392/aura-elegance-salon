import React from 'react';
import { formatINR } from '../../utils/formatters';
import { Clock, TrendingUp, Scissors, BarChart } from 'lucide-react';

export const ChairTurnaroundAnalytics: React.FC = () => {
  const hourlyOccupancy = [
    { hour: '09:00 AM', occupancyPct: 35, revenueGenerated: 12500 },
    { hour: '10:00 AM', occupancyPct: 65, revenueGenerated: 28400 },
    { hour: '11:00 AM', occupancyPct: 92, revenueGenerated: 46800 },
    { hour: '12:00 PM', occupancyPct: 95, revenueGenerated: 52000 },
    { hour: '01:00 PM', occupancyPct: 88, revenueGenerated: 39500 },
    { hour: '02:00 PM', occupancyPct: 60, revenueGenerated: 24000 },
    { hour: '03:00 PM', occupancyPct: 70, revenueGenerated: 31000 },
    { hour: '04:00 PM', occupancyPct: 85, revenueGenerated: 42000 },
    { hour: '05:00 PM', occupancyPct: 98, revenueGenerated: 58000 },
    { hour: '06:00 PM', occupancyPct: 96, revenueGenerated: 54500 },
    { hour: '07:00 PM', occupancyPct: 80, revenueGenerated: 36000 },
  ];

  return (
    <div className="space-y-4 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      <div className="flex items-center justify-between pb-3 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#8C2D4A]" />
            Chair Utilization & Hourly Turnaround Optimization
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Identify peak floor congestion intervals to maximize stylist scheduling density
          </p>
        </div>

        <span className="font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          82.4% Average Daily Chair Utilization
        </span>
      </div>

      {/* Hourly Bar Track */}
      <div className="space-y-2 pt-2">
        {hourlyOccupancy.map((slot, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <span className="w-20 font-mono text-stone-600 shrink-0 font-semibold">
              {slot.hour}
            </span>
            <div className="flex-1 bg-stone-100 h-4 rounded-full overflow-hidden p-0.5 border border-stone-200">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  slot.occupancyPct >= 90
                    ? 'bg-[#8C2D4A]'
                    : slot.occupancyPct >= 75
                    ? 'bg-[#D4AF37]'
                    : 'bg-emerald-600'
                }`}
                style={{ width: `${slot.occupancyPct}%` }}
              />
            </div>
            <span className="w-12 font-mono font-bold text-right text-stone-900 shrink-0">
              {slot.occupancyPct}%
            </span>
            <span className="w-24 text-right font-mono text-stone-500 shrink-0">
              {formatINR(slot.revenueGenerated)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
