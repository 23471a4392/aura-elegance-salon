import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { SanctuaryValetEvFleetSuite } from '../src/components/valetfleet/SanctuaryValetEvFleetSuite';

describe('SanctuaryValetEvFleetSuite', () => {
  it('renders EV rapid charging telemetry and chauffeur paging hub', () => {
    render(<SanctuaryValetEvFleetSuite />);
    expect(screen.getByText(/Sanctuary Valet EV Rapid Charging/i)).toBeInTheDocument();
    expect(screen.getAllByText(/VIP Valet/i).length).toBeGreaterThan(0);
  });
});
