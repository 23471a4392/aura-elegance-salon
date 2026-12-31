import React from 'react';
import { formatINR } from '../../utils/formatters';
import { TrendingUp, DollarSign, Users, Award, ShoppingBag, Sparkles } from 'lucide-react';

export interface RevenueAnalyticsViewProps {
  totalRevenueINR?: number;
  serviceRevenueINR?: number;
  retailRevenueINR?: number;
  packageRevenueINR?: number;
  membershipRevenueINR?: number;
  totalAppointments?: number;
  averageTicketINR?: number;
}

export const RevenueAnalyticsView: React.FC<RevenueAnalyticsViewProps> = ({
  totalRevenueINR = 1425000,
  serviceRevenueINR = 985000,
  retailRevenueINR = 240000,
  packageRevenueINR = 135000,
  membershipRevenueINR = 65000,
  totalAppointments = 348,
  averageTicketINR = 4094,
}) => {
  const servicePct = Math.round((serviceRevenueINR / totalRevenueINR) * 100);
  const retailPct = Math.round((retailRevenueINR / totalRevenueINR) * 100);
  const packagePct = Math.round((packageRevenueINR / totalRevenueINR) * 100);
  const memberPct = 100 - servicePct - retailPct - packagePct;

  return (
    <div className="space-y-6">
      {/* Top 4 Financial Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-stone-400">
              Total Gross Revenue
            </span>
            <span className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {formatINR(totalRevenueINR)}
          </div>
          <div className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
            <span>↑ 18.4%</span>
            <span className="text-stone-400 font-normal">vs previous month</span>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-stone-400">
              Completed Treatments
            </span>
            <span className="p-2 rounded-xl bg-[#FAF7F2] text-[#8C2D4A]">
              <Users className="w-4 h-4" />
            </span>
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {totalAppointments} Sessions
          </div>
          <div className="text-[11px] text-stone-500">
            Across 5 Bengaluru Branches
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-stone-400">
              Average Ticket Size
            </span>
            <span className="p-2 rounded-xl bg-amber-50 text-amber-700">
              <Sparkles className="w-4 h-4" />
            </span>
          </div>
          <div className="font-serif text-2xl font-bold text-[#8C2D4A]">
            {formatINR(averageTicketINR)}
          </div>
          <div className="text-[11px] text-stone-500">
            Higher tier clientele adoption
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-[#E8DFC8] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-stone-400">
              Boutique Cosmetics Sales
            </span>
            <span className="p-2 rounded-xl bg-purple-50 text-purple-700">
              <ShoppingBag className="w-4 h-4" />
            </span>
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {formatINR(retailRevenueINR)}
          </div>
          <div className="text-[11px] text-purple-700 font-semibold">
            {retailPct}% of overall salon turnover
          </div>
        </div>
      </div>

      {/* Revenue Stream Visual Distribution */}
      <div className="p-6 bg-white rounded-3xl border border-[#E8DFC8] shadow-xs space-y-4">
        <h4 className="font-serif font-bold text-base text-stone-900">
          Monthly Revenue Streams Breakdown
        </h4>

        {/* Visual Multi-Segment Bar */}
        <div className="w-full h-4 rounded-full overflow-hidden flex bg-stone-100 p-0.5 border border-stone-200">
          <div style={{ width: `${servicePct}%` }} className="bg-[#8C2D4A] h-full rounded-l-full" title={`Services: ${servicePct}%`} />
          <div style={{ width: `${retailPct}%` }} className="bg-[#D4AF37] h-full" title={`Retail: ${retailPct}%`} />
          <div style={{ width: `${packagePct}%` }} className="bg-purple-600 h-full" title={`Packages: ${packagePct}%`} />
          <div style={{ width: `${memberPct}%` }} className="bg-emerald-600 h-full rounded-r-full" title={`Memberships: ${memberPct}%`} />
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#8C2D4A] shrink-0" />
            <div>
              <span className="text-stone-500 block text-[11px]">Salon Services ({servicePct}%)</span>
              <strong className="text-stone-900">{formatINR(serviceRevenueINR)}</strong>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#D4AF37] shrink-0" />
            <div>
              <span className="text-stone-500 block text-[11px]">Retail Boutique ({retailPct}%)</span>
              <strong className="text-stone-900">{formatINR(retailRevenueINR)}</strong>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-purple-600 shrink-0" />
            <div>
              <span className="text-stone-500 block text-[11px]">Bridal Bundles ({packagePct}%)</span>
              <strong className="text-stone-900">{formatINR(packageRevenueINR)}</strong>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-600 shrink-0" />
            <div>
              <span className="text-stone-500 block text-[11px]">VIP Memberships ({memberPct}%)</span>
              <strong className="text-stone-900">{formatINR(membershipRevenueINR)}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
