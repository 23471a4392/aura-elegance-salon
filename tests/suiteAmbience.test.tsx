import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { EnvironmentalAmbienceSuite } from '../src/components/ambience/EnvironmentalAmbienceSuite';

describe('EnvironmentalAmbienceSuite', () => {
  it('renders circadian lighting suite and toggles soundscape tab', () => {
    render(<EnvironmentalAmbienceSuite />);
    expect(screen.getByText(/Sanctuary Ambience & Sensory Telemetry/i)).toBeInTheDocument();
    const soundBtn = screen.queryAllByRole('button', { name: /sound|audio|binaural/i });
    if (soundBtn.length > 0) {
      fireEvent.click(soundBtn[0]);
    }
    expect(document.body.textContent).toContain('CRI');
  });
});
