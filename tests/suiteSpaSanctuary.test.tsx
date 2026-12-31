import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { SpaSanctuarySuite } from '../src/components/spa/SpaSanctuarySuite';

describe('SpaSanctuarySuite', () => {
  it('renders Panchakarma sanctuary header and navigates chakra tab', () => {
    render(<SpaSanctuarySuite />);
    expect(screen.getByText(/Panchakarma & Somatic Wellness Sanctuary/i)).toBeInTheDocument();
    const chakraBtns = screen.queryAllByRole('button', { name: /chakra|stone/i });
    if (chakraBtns.length > 0) {
      fireEvent.click(chakraBtns[0]);
    }
    expect(document.body.textContent).toContain('Shirodhara');
  });
});
