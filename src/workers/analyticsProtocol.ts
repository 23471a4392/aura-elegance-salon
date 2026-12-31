export type AnalyticsJobType =
  | 'summarize_revenue'
  | 'rank_services'
  | 'branch_utilization';

export interface RevenueLineInput {
  amountINR: number;
  gstRatePercent: number;
  category: string;
}

export interface ServiceUtilizationInput {
  serviceId: string;
  name: string;
  bookingsCount: number;
  revenueINR: number;
}

export interface BranchSlotInput {
  branchId: string;
  totalSlots: number;
  bookedSlots: number;
}

export type AnalyticsPayloadMap = {
  summarize_revenue: RevenueLineInput[];
  rank_services: ServiceUtilizationInput[];
  branch_utilization: BranchSlotInput[];
};

export interface RevenueSummaryOutput {
  taxableINR: number;
  gstINR: number;
  grossINR: number;
  byCategory: Record<string, number>;
}

export interface ServiceRankOutput {
  serviceId: string;
  name: string;
  bookingsCount: number;
  revenueINR: number;
  averageTicketINR: number;
}

export interface BranchUtilizationOutput {
  branchId: string;
  utilizationPercent: number;
  remainingSlots: number;
}

export type AnalyticsResultMap = {
  summarize_revenue: RevenueSummaryOutput;
  rank_services: ServiceRankOutput[];
  branch_utilization: BranchUtilizationOutput[];
};

export interface AnalyticsWorkerRequest<T extends AnalyticsJobType = AnalyticsJobType> {
  id: string;
  type: T;
  payload: AnalyticsPayloadMap[T];
}

export interface AnalyticsWorkerResponse<T extends AnalyticsJobType = AnalyticsJobType> {
  id: string;
  ok: boolean;
  result?: AnalyticsResultMap[T];
  error?: string;
}
