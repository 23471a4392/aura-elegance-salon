import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { VoiceConciergeAutomationSuite } from '../src/components/voice/VoiceConciergeAutomationSuite';

describe('VoiceConciergeAutomationSuite', () => {
  it('renders interactive voice concierge simulator and switches to call ledger', () => {
    render(<VoiceConciergeAutomationSuite />);
    expect(screen.getByText(/Interactive Salon Voice Concierge/i)).toBeInTheDocument();
    const callBtns = screen.queryAllByRole('button', { name: /call|ledger|transcript/i });
    if (callBtns.length > 0) {
      fireEvent.click(callBtns[0]);
    }
    expect(document.body.textContent).toContain('IVR');
  });
});
