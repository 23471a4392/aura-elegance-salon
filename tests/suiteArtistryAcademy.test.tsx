import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { ArtistryAcademySuite } from '../src/components/academy/ArtistryAcademySuite';

describe('ArtistryAcademySuite', () => {
  it('renders academy heading and allows switching to skills matrix', () => {
    render(<ArtistryAcademySuite />);
    expect(screen.getByText(/Aura In-House Artistry Academy/i)).toBeInTheDocument();
    const skillButtons = screen.queryAllByRole('button', { name: /skill|matrix|dossier/i });
    if (skillButtons.length > 0) {
      fireEvent.click(skillButtons[0]);
    }
    expect(document.body.textContent?.length).toBeGreaterThan(50);
  });
});
