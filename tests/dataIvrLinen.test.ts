// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { MASTER_IVR_NODES, SAMPLE_INBOUND_CALLS } from '../src/data/voiceIvrData';
import { MASTER_LINEN_INVENTORY, SAMPLE_SPORE_LOGS } from '../src/data/linenLaundryData';

describe('voice IVR and linen/spore sterilization catalogs', () => {
  it('validates unique IVR DTMF keys and inbound call durations', () => {
    const keys = new Set(MASTER_IVR_NODES.map((n) => n.dtmfKey));
    expect(keys.size).toBe(MASTER_IVR_NODES.length);
    expect(keys.has('0')).toBe(true);
    for (const call of SAMPLE_INBOUND_CALLS) {
      expect(call.durationSeconds).toBeGreaterThanOrEqual(0);
      expect(call.automatedTranscriptSnippet.length).toBeGreaterThan(10);
    }
  });

  it('validates linen par-stock totals and biological spore indicator logs', () => {
    for (const lin of MASTER_LINEN_INVENTORY) {
      expect(
        lin.cleanInCirculation + lin.currentlyInWash + lin.steamIroningFolded + lin.raggedOrDiscarded
      ).toBe(lin.totalParStock);
      expect(lin.unitReplacementCostINR).toBeGreaterThan(0);
    }
    for (const log of SAMPLE_SPORE_LOGS) {
      expect(log.incubatorTemperatureCelsius).toBeGreaterThanOrEqual(55);
      expect(log.chemicalIntegratorClass5Passed).toBe(true);
    }
  });
});
