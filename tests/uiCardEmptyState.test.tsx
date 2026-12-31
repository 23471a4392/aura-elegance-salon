import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../src/components/ui/Card';
import { EmptyState } from '../src/components/ui/EmptyState';

describe('Card and EmptyState UI primitives', () => {
  it('renders structured luxury Card sections', () => {
    render(
      <Card hoverEffect>
        <CardHeader>
          <CardTitle>Bridal Penthouse</CardTitle>
          <CardDescription>Indiranagar Flagship</CardDescription>
        </CardHeader>
        <CardContent>Private suite reservations</CardContent>
        <CardFooter>Available</CardFooter>
      </Card>
    );
    expect(screen.getByText('Bridal Penthouse')).toBeInTheDocument();
    expect(screen.getByText('Indiranagar Flagship')).toBeInTheDocument();
    expect(screen.getByText('Private suite reservations')).toBeInTheDocument();
    expect(screen.getByText('Available')).toBeInTheDocument();
  });

  it('renders EmptyState and triggers action callback', () => {
    const onAction = vi.fn();
    render(
      <EmptyState
        title="No Bookings Found"
        description="Schedule your next sanctuary ritual."
        actionLabel="Book Now"
        onAction={onAction}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'Book Now' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
