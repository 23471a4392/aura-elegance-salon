import type { DetailedGuestFeedbackRecord, SentimentPolarity } from '../data/sentimentData';

export interface NpsMetricsSummary {
  totalResponses: number;
  promoters: number;
  passives: number;
  detractors: number;
  npsIndex: number;
  averageCsat: number;
  unresolvedDetractors: number;
}

export function classifyNpsScore(score: number): SentimentPolarity {
  if (score >= 9) return 'promoter';
  if (score >= 7) return 'passive';
  return 'detractor';
}

export function computeNpsMetrics(records: DetailedGuestFeedbackRecord[]): NpsMetricsSummary {
  if (records.length === 0) {
    return {
      totalResponses: 0,
      promoters: 0,
      passives: 0,
      detractors: 0,
      npsIndex: 0,
      averageCsat: 0,
      unresolvedDetractors: 0,
    };
  }
  let promoters = 0;
  let passives = 0;
  let detractors = 0;
  let unresolvedDetractors = 0;
  let csatSum = 0;

  for (const r of records) {
    const polarity = classifyNpsScore(r.npsScore);
    if (polarity === 'promoter') promoters += 1;
    else if (polarity === 'passive') passives += 1;
    else {
      detractors += 1;
      if (r.resolutionStatus === 'escalated_to_manager') unresolvedDetractors += 1;
    }
    const rowAvg =
      (r.ratingArtistry + r.ratingAmbiance + r.ratingCleanliness + r.ratingHospitality + r.ratingValueForMoney) / 5;
    csatSum += rowAvg;
  }

  const npsIndex = Math.round(((promoters - detractors) / records.length) * 100);
  const averageCsat = Math.round((csatSum / records.length) * 100) / 100;

  return {
    totalResponses: records.length,
    promoters,
    passives,
    detractors,
    npsIndex,
    averageCsat,
    unresolvedDetractors,
  };
}

export function getPriorityRecoveryQueue(records: DetailedGuestFeedbackRecord[]): DetailedGuestFeedbackRecord[] {
  return records
    .filter((r) => classifyNpsScore(r.npsScore) === 'detractor' && r.resolutionStatus === 'escalated_to_manager')
    .sort((a, b) => a.npsScore - b.npsScore);
}
