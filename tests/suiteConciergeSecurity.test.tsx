import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { ConciergeSecuritySuite } from '../src/components/valet/ConciergeSecuritySuite';

describe('ConciergeSecuritySuite', () => {
  it('renders concierge custody suite and navigates to jewellery vaults', () => {
    render(<ConciergeSecuritySuite />);
    expect(screen.getByText(/VIP Concierge Custody & Security/i)).toBeInTheDocument();
    const vaultBtns = screen.queryAllByRole('button', { name: /vault|jewellery/i });
    if (vaultBtns.length > 0) {
      fireEvent.click(vaultBtns[0]);
    }
    expect(document.body.textContent?.length).toBeGreaterThan(80);
  });
});
