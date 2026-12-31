import type {
  AnalyticsJobType,
  AnalyticsPayloadMap,
  AnalyticsResultMap,
  AnalyticsWorkerRequest,
  AnalyticsWorkerResponse,
  BranchSlotInput,
  RevenueLineInput,
  ServiceUtilizationInput,
} from './analyticsProtocol';

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function handleSummarizeRevenue(lines: RevenueLineInput[]) {
  let taxableINR = 0;
  let gstINR = 0;
  const byCategory: Record<string, number> = {};

  for (const line of lines) {
    if (!Number.isFinite(line.amountINR) || line.amountINR < 0) continue;
    const rate = Number.isFinite(line.gstRatePercent) && line.gstRatePercent >= 0 ? line.gstRatePercent : 0;
    const tax = line.amountINR * (rate / 100);
    taxableINR += line.amountINR;
    gstINR += tax;
    byCategory[line.category] = round2((byCategory[line.category] ?? 0) + line.amountINR);
  }

  return {
    taxableINR: round2(taxableINR),
    gstINR: round2(gstINR),
    grossINR: round2(taxableINR + gstINR),
    byCategory,
  };
}

export function handleRankServices(services: ServiceUtilizationInput[]) {
  return [...services]
    .filter((s) => Number.isFinite(s.revenueINR) && Number.isFinite(s.bookingsCount))
    .map((s) => ({
      serviceId: s.serviceId,
      name: s.name,
      bookingsCount: Math.max(0, s.bookingsCount),
      revenueINR: round2(Math.max(0, s.revenueINR)),
      averageTicketINR: s.bookingsCount > 0 ? round2(s.revenueINR / s.bookingsCount) : 0,
    }))
    .sort((a, b) => b.revenueINR - a.revenueINR || b.bookingsCount - a.bookingsCount);
}

export function handleBranchUtilization(branches: BranchSlotInput[]) {
  return branches.map((b) => {
    const total = Math.max(0, b.totalSlots);
    const booked = Math.min(total, Math.max(0, b.bookedSlots));
    return {
      branchId: b.branchId,
      utilizationPercent: total > 0 ? round2((booked / total) * 100) : 0,
      remainingSlots: total - booked,
    };
  });
}

export function executeAnalyticsJob<T extends AnalyticsJobType>(
  request: AnalyticsWorkerRequest<T>
): AnalyticsWorkerResponse<T> {
  try {
    let result: AnalyticsResultMap[AnalyticsJobType];
    switch (request.type) {
      case 'summarize_revenue':
        result = handleSummarizeRevenue(request.payload as AnalyticsPayloadMap['summarize_revenue']);
        break;
      case 'rank_services':
        result = handleRankServices(request.payload as AnalyticsPayloadMap['rank_services']);
        break;
      case 'branch_utilization':
        result = handleBranchUtilization(request.payload as AnalyticsPayloadMap['branch_utilization']);
        break;
      default:
        return {
          id: request.id,
          ok: false,
          error: `Unsupported analytics job type: ${String(request.type)}`,
        };
    }
    return { id: request.id, ok: true, result: result as AnalyticsResultMap[T] };
  } catch (err) {
    return {
      id: request.id,
      ok: false,
      error: err instanceof Error ? err.message : 'Analytics job execution failed',
    };
  }
}
