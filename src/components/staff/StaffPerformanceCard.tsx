import React from 'react';
import { StaffMemberDetailed } from '../../types/staff';
import { formatINR } from '../../utils/formatters';
import { Badge } from '../ui/Badge';
import { Star, Award, TrendingUp, Users, Calendar, Sparkles } from 'lucide-react';

export interface StaffPerformanceCardProps {
  staff: StaffMemberDetailed;
  onViewCommission?: (staff: StaffMemberDetailed) => void;
}

export const StaffPerformanceCard: React.FC<StaffPerformanceCardProps> = ({
  staff,
  onViewCommission,
}) => {
  const scorecard = staff.performanceScorecard || {
    totalAppointmentsCompleted: 38,
    totalRevenueGeneratedINR: 148500,
    averageCustomerRating: 4.95,
    repeatClientRetentionRatePercentage: 86,
    attendancePunctualityPercentage: 98,
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E8DFC8] p-5 shadow-xs hover:shadow-md transition-all duration-300 space-y-4 text-xs flex flex-col justify-between">
      <div className="space-y-3">
        {/* Profile Header */}
        <div className="flex items-center gap-3">
          <img
            src={staff.avatarUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80'}
            alt={staff.name}
            className="w-12 h-12 rounded-full object-cover border-2 border-[#E8DFC8] shrink-0"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <strong className="font-serif font-bold text-base text-stone-900 truncate">
                {staff.name}
              </strong>
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{scorecard.averageCustomerRating}</span>
              </div>
            </div>
            <p className="text-[11px] text-stone-500 truncate">{staff.specialization || staff.designation}</p>
            <Badge variant="stone" size="xs" className="mt-1">
              {staff.branchName}
            </Badge>
          </div>
        </div>

        {/* Performance Metrics Grid */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#F3EDE2]">
          <div className="p-2.5 rounded-xl bg-[#FAF7F2] space-y-0.5 text-center">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">
              Revenue Generated
            </span>
            <strong className="font-serif text-sm font-bold text-[#8C2D4A] block">
              {formatINR(scorecard.totalRevenueGeneratedINR || 0)}
            </strong>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FAF7F2] space-y-0.5 text-center">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">
              Guest Retention
            </span>
            <strong className="font-serif text-sm font-bold text-emerald-700 block">
              {scorecard.repeatClientRetentionRatePercentage}% Repeat
            </strong>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="flex justify-between text-[11px] text-stone-600 px-1">
          <span>Sessions Completed: <strong>{scorecard.totalAppointmentsCompleted}</strong></span>
          <span>Punctuality: <strong>{scorecard.attendancePunctualityPercentage}%</strong></span>
        </div>

        {/* Certifications Tags */}
        {staff.certifications && staff.certifications.length > 0 && (
          <div className="pt-2 border-t border-stone-100 flex flex-wrap gap-1">
            {staff.certifications.slice(0, 2).map((cert, i) => (
              <span key={i} className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 text-[10px] truncate">
                {typeof cert === 'string' ? cert : cert.title || cert.name || 'Certified'}
              </span>
            ))}
          </div>
        )}
      </div>

      {onViewCommission && (
        <div className="pt-2 border-t border-[#F3EDE2]">
          <button
            onClick={() => onViewCommission(staff)}
            className="w-full py-1.5 text-center text-xs font-bold uppercase tracking-wider text-[#8C2D4A] hover:bg-[#FAF7F2] rounded-xl transition-colors cursor-pointer"
          >
            Inspect Commission Ledger
          </button>
        </div>
      )}
    </div>
  );
};
