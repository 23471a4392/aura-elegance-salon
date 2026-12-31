import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { AiConciergeAssistantSuite } from '../src/components/assistant/AiConciergeAssistantSuite';

describe('AiConciergeAssistantSuite', () => {
  it('renders AI Style & Ritual Concierge banner and ritual recommendations', () => {
    render(<AiConciergeAssistantSuite />);
    expect(screen.getByText(/Aura AI Style & Ritual Concierge/i)).toBeInTheDocument();
    expect(screen.getByText(/CDSCO contraindication/i)).toBeInTheDocument();
  });
});
