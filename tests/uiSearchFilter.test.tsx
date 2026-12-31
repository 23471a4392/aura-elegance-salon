import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { SearchBar } from '../src/components/ui/SearchBar';
import { FilterDropdown } from '../src/components/ui/FilterDropdown';

describe('SearchBar and FilterDropdown UI primitives', () => {
  it('handles SearchBar typing and clear button', () => {
    const onChange = vi.fn();
    const onClear = vi.fn();
    render(<SearchBar value="Balayage" onChange={onChange} onClear={onClear} />);
    fireEvent.click(screen.getByTitle('Clear search'));
    expect(onChange).toHaveBeenCalledWith('');
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it('toggles FilterDropdown multi-select options and resets selections', () => {
    const onChange = vi.fn();
    render(
      <FilterDropdown
        title="Category"
        options={[
          { value: 'facial', label: 'Facials', count: 6 },
          { value: 'hair_spa', label: 'Hair Spa', count: 4 },
        ]}
        selectedValues={['facial']}
        onChange={onChange}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /category/i }));
    fireEvent.click(screen.getByRole('button', { name: /hair spa/i }));
    expect(onChange).toHaveBeenCalledWith(['facial', 'hair_spa']);

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(onChange).toHaveBeenCalledWith([]);
  });
});
