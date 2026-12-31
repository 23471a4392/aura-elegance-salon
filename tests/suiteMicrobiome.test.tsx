import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { ClinicalMicrobiomeTrichogramSuite } from '../src/components/trichogram/ClinicalMicrobiomeTrichogramSuite';

describe('ClinicalMicrobiomeTrichogramSuite', () => {
  it('renders Scalp Microbiome & Phototrichogram Lab telemetry', () => {
    render(<ClinicalMicrobiomeTrichogramSuite />);
    expect(screen.getByText(/Scalp Microbiome & Phototrichogram Laboratory/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Malassezia/i).length).toBeGreaterThan(0);
  });
});
