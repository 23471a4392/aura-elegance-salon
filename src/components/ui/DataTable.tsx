import React, { useState } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

export interface ColumnDef<T> {
  key: string;
  header: React.ReactNode;
  render?: (row: T, index: number) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  width?: string;
}

export interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  data: T[];
  keyExtractor: (row: T, index: number) => string;
  isLoading?: boolean;
  emptyState?: React.ReactNode;
  onRowClick?: (row: T) => void;
  selectedRowKeys?: string[];
  onSelectRow?: (rowKey: string, isSelected: boolean) => void;
  onSelectAll?: (isSelected: boolean) => void;
  defaultSortKey?: string;
  defaultSortDirection?: 'asc' | 'desc';
  className?: string;
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  keyExtractor,
  isLoading = false,
  emptyState,
  onRowClick,
  selectedRowKeys,
  onSelectRow,
  onSelectAll,
  defaultSortKey,
  defaultSortDirection = 'asc',
  className = '',
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | undefined>(defaultSortKey);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>(defaultSortDirection);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const sortedData = React.useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (valA === valB) return 0;
      if (valA === null || valA === undefined) return 1;
      if (valB === null || valB === undefined) return -1;

      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortDirection === 'asc' ? valA - valB : valB - valA;
      }
      return sortDirection === 'asc'
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    });
  }, [data, sortKey, sortDirection]);

  const allSelected =
    data.length > 0 && selectedRowKeys && selectedRowKeys.length === data.length;

  return (
    <div
      className={`w-full overflow-hidden bg-white border border-[#E8DFC8] rounded-2xl shadow-xs ${className}`}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#FAF7F2] border-b border-[#E8DFC8] text-stone-600 font-bold uppercase tracking-wider">
              {onSelectAll && (
                <th className="p-3.5 w-10 text-center">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={(e) => onSelectAll(e.target.checked)}
                    className="rounded border-stone-300 text-[#8C2D4A] focus:ring-[#8C2D4A] cursor-pointer"
                  />
                </th>
              )}
              {columns.map((col) => {
                const alignClass =
                  col.align === 'center'
                    ? 'text-center'
                    : col.align === 'right'
                    ? 'text-right'
                    : 'text-left';

                return (
                  <th
                    key={col.key}
                    style={{ width: col.width }}
                    className={`p-3.5 ${alignClass} select-none ${
                      col.sortable ? 'cursor-pointer hover:text-stone-900 group' : ''
                    }`}
                    onClick={col.sortable ? () => handleSort(col.key) : undefined}
                  >
                    <div
                      className={`inline-flex items-center gap-1.5 ${
                        col.align === 'right' ? 'justify-end' : col.align === 'center' ? 'justify-center' : ''
                      }`}
                    >
                      <span>{col.header}</span>
                      {col.sortable && (
                        <span className="text-stone-400 group-hover:text-stone-700">
                          {sortKey === col.key ? (
                            sortDirection === 'asc' ? (
                              <ArrowUp className="w-3.5 h-3.5 text-[#8C2D4A]" />
                            ) : (
                              <ArrowDown className="w-3.5 h-3.5 text-[#8C2D4A]" />
                            )
                          ) : (
                            <ArrowUpDown className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100" />
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#F3EDE2]">
            {isLoading ? (
              <tr>
                <td
                  colSpan={columns.length + (onSelectAll ? 1 : 0)}
                  className="p-12 text-center text-stone-400"
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-6 h-6 border-2 border-[#8C2D4A] border-t-transparent rounded-full animate-spin" />
                    <span className="text-xs">Loading ledger entries...</span>
                  </div>
                </td>
              </tr>
            ) : sortedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (onSelectAll ? 1 : 0)}
                  className="p-12 text-center"
                >
                  {emptyState || (
                    <span className="text-stone-400 text-xs italic">
                      No records found matching current criteria.
                    </span>
                  )}
                </td>
              </tr>
            ) : (
              sortedData.map((row, index) => {
                const rowKey = keyExtractor(row, index);
                const isSelected = selectedRowKeys?.includes(rowKey);

                return (
                  <tr
                    key={rowKey}
                    onClick={() => onRowClick?.(row)}
                    className={`transition-colors ${
                      isSelected
                        ? 'bg-[#8C2D4A]/5 hover:bg-[#8C2D4A]/10'
                        : 'hover:bg-[#FAF7F2]/60'
                    } ${onRowClick ? 'cursor-pointer' : ''}`}
                  >
                    {onSelectRow && (
                      <td
                        className="p-3.5 text-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => onSelectRow(rowKey, e.target.checked)}
                          className="rounded border-stone-300 text-[#8C2D4A] focus:ring-[#8C2D4A] cursor-pointer"
                        />
                      </td>
                    )}

                    {columns.map((col) => {
                      const alignClass =
                        col.align === 'center'
                          ? 'text-center'
                          : col.align === 'right'
                          ? 'text-right'
                          : 'text-left';

                      return (
                        <td key={col.key} className={`p-3.5 ${alignClass}`}>
                          {col.render ? col.render(row, index) : row[col.key]}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
