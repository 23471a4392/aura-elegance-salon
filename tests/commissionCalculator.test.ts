// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  calculateTieredServiceCommission,
  computeMonthlyStaffPayroll,
  generateStaffMonthlyPaySlip,
} from '../src/utils/commissionCalculator';
import { MASTER_STAFF_MEMBERS } from '../src/data/staffData';

describe('Tiered Commission & Payroll Engine', () => {
  it('computes progressive commission slabs across revenue brackets', () => {
    const res = calculateTieredServiceCommission(120000);
    expect(res.totalCommissionINR).toBeGreaterThan(0);
    expect(res.effectiveRatePercentage).toBeGreaterThan(10);
    expect(res.bracketBreakdown.length).toBe(3);
  });

  it('deducts unpaid leave days properly in payroll and payslips', () => {
    const specialist = MASTER_STAFF_MEMBERS[1];
    const noLeave = computeMonthlyStaffPayroll(specialist, 180000, 20000, 0, 150000);
    const twoDays = computeMonthlyStaffPayroll(specialist, 180000, 20000, 2, 150000);
    expect(twoDays.leaveDeductionsINR).toBeGreaterThan(0);
    expect(twoDays.netPayableINR).toBe(noLeave.netPayableINR - twoDays.leaveDeductionsINR);

    const slip = generateStaffMonthlyPaySlip(specialist, '2026-12', 180000, 20000, 2, 150000);
    expect(slip.leaveDeductionsINR).toBe(twoDays.leaveDeductionsINR);
  });
});
