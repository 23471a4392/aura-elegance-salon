// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { SAMPLE_DETAILED_FEEDBACKS } from '../src/data/sentimentData';
import {
  classifyNpsScore,
  computeNpsMetrics,
  getPriorityRecoveryQueue,
} from '../src/sentiment/npsEngine';

describe('Guest NPS Sentiment & Detractor SLA Engine', () => {
  it('classifies NPS bands and computes NPS index and CSAT average', () => {
    expect(classifyNpsScore(10)).toBe('promoter');
    expect(classifyNpsScore(8)).toBe('passive');
    expect(classifyNpsScore(5)).toBe('detractor');

    const metrics = computeNpsMetrics(SAMPLE_DETAILED_FEEDBACKS);
    expect(metrics.promoters).toBe(2);
    expect(metrics.detractors).toBe(1);
    expect(metrics.npsIndex).toBe(33);
    expect(metrics.unresolvedDetractors).toBe(1);
    expect(metrics.averageCsat).toBeGreaterThan(4);
  });

  it('returns unresolved detractors ordered by lowest NPS first', () => {
    const queue = getPriorityRecoveryQueue(SAMPLE_DETAILED_FEEDBACKS);
    expect(queue.length).toBe(1);
    expect(queue[0].customerName).toBe('Pooja Hegde');
  });
});
