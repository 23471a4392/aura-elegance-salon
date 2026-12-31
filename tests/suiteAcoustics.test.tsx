import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { SanctuaryAcousticsMaintenanceSuite } from '../src/components/acoustics/SanctuaryAcousticsMaintenanceSuite';

describe('SanctuaryAcousticsMaintenanceSuite', () => {
  it('renders decibel acoustic telemetry and silk carpet controls', () => {
    render(<SanctuaryAcousticsMaintenanceSuite />);
    expect(screen.getByText(/Sanctuary Acoustic Telemetry/i)).toBeInTheDocument();
    expect(screen.getAllByText(/RT60/i).length).toBeGreaterThan(0);
  });
});
