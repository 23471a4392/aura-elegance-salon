import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AuraErrorBoundary } from '../src/components/common/ErrorBoundary';

function FaultyChild({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) throw new Error('Simulated render crash');
  return <div>Healthy Sanctuary Panel</div>;
}

describe('AuraErrorBoundary', () => {
  it('catches child render errors, notifies telemetry, and recovers on retry', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const onError = vi.fn();

    const { rerender } = render(
      <AuraErrorBoundary onError={onError}>
        <FaultyChild shouldThrow={true} />
      </AuraErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeTruthy();
    expect(onError).toHaveBeenCalledTimes(1);

    rerender(
      <AuraErrorBoundary onError={onError}>
        <FaultyChild shouldThrow={false} />
      </AuraErrorBoundary>
    );
    fireEvent.click(screen.getByRole('button', { name: /Retry View/i }));
    expect(screen.getByText('Healthy Sanctuary Panel')).toBeTruthy();
    spy.mockRestore();
  });
});
