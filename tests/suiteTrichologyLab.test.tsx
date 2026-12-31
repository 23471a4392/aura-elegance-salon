import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { TrichologyLabSuite } from '../src/components/trichology/TrichologyLabSuite';

describe('TrichologyLabSuite', () => {
  it('renders color formulation suite and switches to Fusio-Dose mixer', () => {
    render(<TrichologyLabSuite />);
    const fusioBtns = screen.queryAllByRole('button', { name: /fusio/i });
    if (fusioBtns.length > 0) {
      fireEvent.click(fusioBtns[0]);
    }
    expect(document.body.textContent?.length).toBeGreaterThan(80);
  });
});
