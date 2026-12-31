import React, { useState, useMemo } from 'react';
import { StaffMemberDetailed } from '../../types/staff';
import { generateStaffMonthlyPaySlip } from '../../utils/commissionCalculator';
import { formatINR } from '../../utils/formatters';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Printer, TrendingUp, Sparkles, Award, DollarSign } from 'lucide-react';

export interface StaffCommissionReportProps {
  staffMembers: StaffMemberDetailed[];
  onPrintPaySlip?: (staffName: string, month: string) => void;
}

export const StaffCommissionReport: React.FC<StaffCommissionReportProps> = ({
  staffMembers,
  onPrintPaySlip,
}) => {
  const [selectedMonth, setSelectedMonth] = useState('August 2026');
  const [selectedStaffId, setSelectedStaffId] = useState(staffMembers[0]?.id || '');

  const beauticiansOnly = useMemo(() => {
    return staffMembers.filter((s) => s.role === 'beautician');
  }, [staffMembers]);

  const activeStaff =
    beauticiansOnly.find((s) => s.id === selectedStaffId) || beauticiansOnly[0];

  // Calculate payslip using commissionCalculator
  const paySlip = useMemo(() => {
    if (!activeStaff) return null;

    // Simulated month-to-date performance
    const serviceRev = activeStaff.performanceScorecard?.totalRevenueGeneratedINR || 165000;
    const retailRev = 18500;
    const completedApts = activeStaff.performanceScorecard?.totalAppointmentsCompleted || 42;

    return generateStaffMonthlyPaySlip(
      activeStaff,
      '2026-08',
      serviceRev,
      retailRev,
      completedApts,
      activeStaff.monthlyTargetRevenueINR || 150000
    );
  }, [activeStaff]);

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Top Header & Specialist Selector */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#8C2D4A]" />
            Specialist Commission & Monthly Payroll Engine
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Progressive tiered commission slabs (10% - 25%), retail sales bonus & statutory deductions
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedStaffId}
            onChange={(e) => setSelectedStaffId(e.target.value)}
            className="bg-white border border-[#E8DFC8] rounded-xl px-3 py-1.5 text-xs text-stone-800 outline-none cursor-pointer"
          >
            {beauticiansOnly.map((spec) => (
              <option key={spec.id} value={spec.id}>
                {spec.name} ({spec.specialization})
              </option>
            ))}
          </select>

          <Button
            variant="gold"
            size="xs"
            leftIcon={<Printer className="w-3 h-3" />}
            onClick={() => onPrintPaySlip?.(activeStaff?.name || '', selectedMonth)}
          >
            Print Pay Slip
          </Button>
        </div>
      </div>

      {paySlip && (
        <div className="space-y-6">
          {/* Revenue Achievement KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-1">
              <span className="text-[10px] uppercase font-bold text-stone-400">
                Service Revenue Billed
              </span>
              <div className="font-serif text-lg font-bold text-stone-900">
                {formatINR(paySlip.serviceRevenueGeneratedINR || 0)}
              </div>
              <span className="text-[10px] text-emerald-700 font-semibold block">
                Target: {formatINR(activeStaff.monthlyTargetRevenueINR || 150000)}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-1">
              <span className="text-[10px] uppercase font-bold text-stone-400">
                Commission Slab Earned
              </span>
              <div className="font-serif text-lg font-bold text-[#8C2D4A]">
                {formatINR(paySlip.commissionEarnedINR || 0)}
              </div>
              <span className="text-[10px] text-stone-500 block">
                {(paySlip.serviceRevenueGeneratedINR || 0) >= 150000 ? '20% Progressive Tier' : '15% Tier'}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-1">
              <span className="text-[10px] uppercase font-bold text-stone-400">
                Retail Sales Incentive
              </span>
              <div className="font-serif text-lg font-bold text-amber-900">
                {formatINR(paySlip.retailIncentiveEarnedINR || 0)}
              </div>
              <span className="text-[10px] text-stone-500 block">10% of Cosmetic Sales</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-1">
              <span className="text-[10px] uppercase font-bold text-stone-400">
                Net Pay Take-Home
              </span>
              <div className="font-serif text-lg font-bold text-emerald-800">
                {formatINR(paySlip.netSalaryPayableINR || 0)}
              </div>
              <span className="text-[10px] text-emerald-700 font-semibold block">
                Direct Bank Transfer
              </span>
            </div>
          </div>

          {/* Detailed Itemized Payroll Statement */}
          <div className="rounded-2xl border border-[#E8DFC8] overflow-hidden">
            <div className="p-3.5 bg-[#FAF7F2] border-b border-[#E8DFC8] flex items-center justify-between">
              <strong className="font-serif text-stone-900 text-sm">
                Itemized Compensation Breakdown for {paySlip.staffName}
              </strong>
              <span className="font-mono text-[11px] text-stone-500">
                Slip #{paySlip.paySlipNumber} • Month: {paySlip.month}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#F3EDE2] p-4 text-xs">
              {/* Earnings Column */}
              <div className="space-y-2.5 pr-0 md:pr-4 pb-4 md:pb-0">
                <span className="text-[10px] uppercase font-bold text-stone-400 block">
                  Gross Earnings & Incentives
                </span>
                <div className="flex justify-between text-stone-700">
                  <span>Base Monthly Retainer Salary:</span>
                  <span className="font-mono font-bold">{formatINR(paySlip.baseSalaryINR || 0)}</span>
                </div>
                <div className="flex justify-between text-stone-700">
                  <span>Tiered Treatment Commission:</span>
                  <span className="font-mono font-bold text-emerald-700">
                    +{formatINR(paySlip.commissionEarnedINR || 0)}
                  </span>
                </div>
                <div className="flex justify-between text-stone-700">
                  <span>Boutique Product Incentive (10%):</span>
                  <span className="font-mono font-bold text-emerald-700">
                    +{formatINR(paySlip.retailIncentiveEarnedINR || 0)}
                  </span>
                </div>
                <div className="flex justify-between text-stone-700">
                  <span>Monthly Target Achievement Bonus:</span>
                  <span className="font-mono font-bold text-emerald-700">
                    +{formatINR(paySlip.performanceBonusINR || 0)}
                  </span>
                </div>
                <div className="flex justify-between text-stone-900 font-bold pt-2 border-t border-stone-200">
                  <span>Gross Remuneration:</span>
                  <span className="font-mono">{formatINR(paySlip.grossEarningsINR || 0)}</span>
                </div>
              </div>

              {/* Deductions Column */}
              <div className="space-y-2.5 pl-0 md:pl-4 pt-4 md:pt-0">
                <span className="text-[10px] uppercase font-bold text-stone-400 block">
                  Statutory & Compliance Deductions
                </span>
                <div className="flex justify-between text-stone-700">
                  <span>Employees Provident Fund (PF):</span>
                  <span className="font-mono text-rose-600">
                    -{formatINR(paySlip.pfDeductionINR || 0)}
                  </span>
                </div>
                <div className="flex justify-between text-stone-700">
                  <span>Karnataka Professional Tax (PT):</span>
                  <span className="font-mono text-rose-600">
                    -{formatINR(paySlip.ptDeductionINR || 0)}
                  </span>
                </div>
                <div className="flex justify-between text-stone-900 font-bold pt-6 border-t border-stone-200">
                  <span>Total Deductions:</span>
                  <span className="font-mono text-rose-600">
                    -{formatINR(paySlip.totalDeductionsINR || 0)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-stone-900 pt-2 border-t border-[#8C2D4A]/20">
                  <span>Net Take-Home Remuneration:</span>
                  <span className="text-[#8C2D4A] font-serif text-lg">
                    {formatINR(paySlip.netSalaryPayableINR || 0)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
