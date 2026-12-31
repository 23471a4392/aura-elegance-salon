import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { Input } from '../src/components/ui/Input';
import { Select } from '../src/components/ui/Select';

describe('Input and Select UI primitives', () => {
  it('renders Input label, helper text, error state, and propagates changes', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Input
        label="Guest Email"
        helperText="For digital tax invoices"
        isRequired
        onChange={onChange}
      />
    );
    const input = screen.getByLabelText(/guest email/i);
    expect(screen.getByText('For digital tax invoices')).toBeInTheDocument();
    fireEvent.change(input, { target: { value: 'guest@aura.com' } });
    expect(onChange).toHaveBeenCalledTimes(1);

    rerender(<Input label="Guest Email" errorMessage="Invalid email format" />);
    expect(screen.getByText('Invalid email format')).toBeInTheDocument();
  });

  it('renders Select options and updates value', () => {
    const onChange = vi.fn();
    render(
      <Select
        label="Salon Branch"
        options={[
          { value: 'ind', label: 'Indiranagar' },
          { value: 'lav', label: 'Lavelle Road' },
        ]}
        onChange={onChange}
      />
    );
    const select = screen.getByLabelText(/salon branch/i);
    fireEvent.change(select, { target: { value: 'lav' } });
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});
