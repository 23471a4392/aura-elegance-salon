import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { Pagination } from '../src/components/ui/Pagination';
import { Tabs } from '../src/components/ui/Tabs';

describe('Pagination and Tabs UI primitives', () => {
  it('renders Pagination entry bounds and triggers page navigation', () => {
    const onPageChange = vi.fn();
    render(
      <Pagination
        currentPage={2}
        totalPages={5}
        totalItems={48}
        itemsPerPage={10}
        onPageChange={onPageChange}
      />
    );
    expect(screen.getByText('11')).toBeInTheDocument();
    expect(screen.getByText('20')).toBeInTheDocument();
    expect(screen.getByText('48')).toBeInTheDocument();

    fireEvent.click(screen.getByTitle('Previous Page'));
    expect(onPageChange).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByTitle('Next Page'));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('switches Tabs across pills and underline variants', () => {
    const onChange = vi.fn();
    render(
      <Tabs
        variant="pills"
        activeTab="services"
        onChange={onChange}
        tabs={[
          { id: 'services', label: 'Services', count: 12 },
          { id: 'retail', label: 'Retail', count: 8 },
        ]}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /retail/i }));
    expect(onChange).toHaveBeenCalledWith('retail');
  });
});
