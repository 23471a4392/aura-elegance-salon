export interface DailyRevenueMetric {
  date: string;
  dayOfWeek: string;
  serviceRevenueINR: number;
  retailRevenueINR: number;
  packagesRevenueINR: number;
  totalGrossRevenueINR: number;
  totalTaxCollectedINR: number;
  totalDiscountsGivenINR: number;
  netRevenueINR: number;
  billsCount: number;
  averageBillValueINR: number;
}

export interface ServiceProfitabilityRecord {
  serviceId: string;
  serviceName: string;
  category: string;
  timesBooked: number;
  grossRevenueINR: number;
  consumablesCostINR: number;
  specialistCommissionPaidINR: number;
  netContributionMarginINR: number;
  marginPercentage: number;
  averageDurationMinutes: number;
  revenuePerMinuteINR: number;
}

export interface ChairUtilizationStat {
  suiteOrChairName: string;
  roomType: string;
  totalAvailableHours: number;
  occupiedHours: number;
  utilizationPercentage: number;
  revenueGeneratedINR: number;
}

export interface CustomerRetentionCohort {
  month: string;
  newCustomersCount: number;
  returningCustomersCount: number;
  retentionRatePercentage: number;
  vipCustomersCount: number;
  churnRiskCount: number;
  averageLTVINR: number;
}

export interface SalonExecutiveAnalyticsSummary {
  periodMonth: string;
  totalNetRevenueINR: number;
  monthOverMonthGrowthPercentage: number;
  totalAppointmentsCount: number;
  completionRatePercentage: number;
  noShowRatePercentage: number;
  topPerformingServices: ServiceProfitabilityRecord[];
  chairUtilizationRates: ChairUtilizationStat[];
  retentionCohort: CustomerRetentionCohort;
  serviceVsRetailRatio: {
    servicePercentage: number;
    retailPercentage: number;
  };
  overallCustomerSatisfactionScore: number;
}
