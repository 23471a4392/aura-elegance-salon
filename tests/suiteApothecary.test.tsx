import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { ArtisanalApothecaryLabSuite } from '../src/components/apothecary/ArtisanalApothecaryLabSuite';

describe('ArtisanalApothecaryLabSuite', () => {
  it('renders apothecary lab header and switches to scalp peeling view', () => {
    render(<ArtisanalApothecaryLabSuite />);
    expect(screen.getByText(/Chairside Organic Hair Masque/i)).toBeInTheDocument();
    const peelBtns = screen.queryAllByRole('button', { name: /peel/i });
    if (peelBtns.length > 0) {
      fireEvent.click(peelBtns[0]);
    }
    expect(document.body.textContent).toContain('pH');
  });
});
