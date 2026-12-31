import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { Modal } from '../src/components/ui/Modal';
import { ConfirmationDialog } from '../src/components/ui/ConfirmationDialog';

describe('Modal and ConfirmationDialog UI primitives', () => {
  it('renders Modal when open, closes on Escape, and hides when closed', () => {
    const onClose = vi.fn();
    const { rerender } = render(
      <Modal isOpen={false} onClose={onClose} title="Invoice Preview">
        Body
      </Modal>
    );
    expect(screen.queryByText('Invoice Preview')).not.toBeInTheDocument();

    rerender(
      <Modal isOpen onClose={onClose} title="Invoice Preview" subtitle="GST Compliant">
        Invoice details
      </Modal>
    );
    expect(screen.getByText('Invoice Preview')).toBeInTheDocument();
    expect(screen.getByText('GST Compliant')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('renders ConfirmationDialog and fires confirm and cancel callbacks', () => {
    const onConfirm = vi.fn();
    const onClose = vi.fn();
    render(
      <ConfirmationDialog
        isOpen
        title="Cancel Appointment?"
        message="This slot will be released."
        confirmLabel="Yes, Cancel"
        onConfirm={onConfirm}
        onClose={onClose}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'Yes, Cancel' }));
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
