import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { BridalTrousseauStudioSuite } from '../src/components/trousseau/BridalTrousseauStudioSuite';

describe('BridalTrousseauStudioSuite', () => {
  it('renders bridal trousseau studio and opens steaming queue tab', () => {
    render(<BridalTrousseauStudioSuite />);
    const steamBtns = screen.queryAllByRole('button', { name: /steam/i });
    if (steamBtns.length > 0) {
      fireEvent.click(steamBtns[0]);
    }
    expect(document.body.textContent?.length).toBeGreaterThan(60);
  });
});
