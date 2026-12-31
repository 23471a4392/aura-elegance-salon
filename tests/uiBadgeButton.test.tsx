import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { Badge } from '../src/components/ui/Badge';
import { Button } from '../src/components/ui/Button';

describe('Badge and Button UI primitives', () => {
  it('renders Badge variants with optional indicator dot', () => {
    const { container } = render(
      <Badge variant="gold" size="md" withDot>
        Diamond VIP
      </Badge>
    );
    expect(screen.getByText('Diamond VIP')).toBeInTheDocument();
    expect(container.querySelector('.rounded-full')).toBeInTheDocument();
  });

  it('handles Button click and disables interaction while loading', () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <Button variant="primary" onClick={onClick}>
        Reserve Suite
      </Button>
    );
    fireEvent.click(screen.getByRole('button', { name: /reserve suite/i }));
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button variant="gold" isLoading onClick={onClick}>
        Reserve Suite
      </Button>
    );
    expect(screen.getByRole('button', { name: /reserve suite/i })).toBeDisabled();
  });
});
