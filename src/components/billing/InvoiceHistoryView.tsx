import React, { useState, useMemo } from 'react';
import { DetailedPOSInvoice } from '../../types/billing';
import { DataTable, ColumnDef } from '../ui/DataTable';
import { SearchBar } from '../ui/SearchBar';
import { FilterDropdown } from '../ui/FilterDropdown';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Pagination } from '../ui/Pagination';
import { formatINR, formatHumanDate, getStatusBadgeTheme, maskPhoneNumber } from '../../utils/formatters';
import { printInvoiceDocument, exportToCsvString, triggerCsvDownload } from '../../utils/exportUtils';
import { Printer, Download, Eye, Receipt, Plus, FileSpreadsheet } from 'lucide-react';

export interface InvoiceHistoryViewProps {
  invoices: DetailedPOSInvoice[];
  onSelectInvoice: (invoice: DetailedPOSInvoice) => void;
  onOpenPOSModal?: () => void;
  onIssueCreditNote?: (invoice: DetailedPOSInvoice) => void;
}

export const InvoiceHistoryView: React.FC<InvoiceHistoryViewProps> = ({
  invoices,
  onSelectInvoice,
  onOpenPOSModal,
  onIssueCreditNote,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [dateFilter, setDateFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const statusOptions = [
    { value: 'paid', label: 'Paid in Full' },
    { value: 'draft', label: 'Draft / Unpaid' },
    { value: 'refunded', label: 'Refunded / Void' },
  ];

  const filteredInvoices = useMemo(() => {
    return invoices.filter((inv) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        inv.invoiceNumber.toLowerCase().includes(q) ||
        inv.customerName.toLowerCase().includes(q) ||
        inv.customerPhone.toLowerCase().includes(q) ||
        inv.cashierStaffName.toLowerCase().includes(q);

      const matchesStatus =
        selectedStatuses.length === 0 || selectedStatuses.includes(inv.status);

      const matchesDate = !dateFilter || inv.createdAt === dateFilter;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [invoices, searchQuery, selectedStatuses, dateFilter]);

  // Paginated slice
  const paginatedInvoices = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredInvoices.slice(start, start + itemsPerPage);
  }, [filteredInvoices, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredInvoices.length / itemsPerPage) || 1;

  // Export to CSV
  const handleExportCsv = () => {
    const csvString = exportToCsvString(filteredInvoices, [
      { key: 'invoiceNumber', header: 'Invoice Number' },
      { key: 'createdAt', header: 'Date' },
      { key: 'customerName', header: 'Customer Name' },
      { key: 'customerPhone', header: 'Customer Phone' },
      { key: 'subtotalGrossINR', header: 'Subtotal (INR)' },
      { key: 'couponDiscountINR', header: 'Coupon Discount (INR)' },
      { key: 'membershipDiscountINR', header: 'Membership Discount (INR)' },
      { key: 'totalTaxableAmountINR', header: 'Taxable Amount (INR)' },
      { key: 'totalGstAmountINR', header: 'GST Total (INR)' },
      { key: 'grandTotalINR', header: 'Grand Total (INR)' },
      { key: 'status', header: 'Payment Status' },
    ]);
    triggerCsvDownload(csvString, `Aura_Elegance_Invoices_${new Date().toISOString().split('T')[0]}`);
  };

  const columns: ColumnDef<DetailedPOSInvoice>[] = [
    {
      key: 'invoiceNumber',
      header: 'Tax Invoice Number',
      sortable: true,
      render: (inv) => (
        <div>
          <span className="font-mono font-bold text-xs text-[#8C2D4A] block">
            {inv.invoiceNumber}
          </span>
          <span className="text-[10px] text-stone-400">{formatHumanDate(inv.createdAt)}</span>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: 'Billed Client',
      sortable: true,
      render: (inv) => (
        <div>
          <strong className="text-xs font-bold text-stone-900 block">{inv.customerName}</strong>
          <span className="text-[10px] text-stone-400 font-mono">
            {maskPhoneNumber(inv.customerPhone)}
          </span>
        </div>
      ),
    },
    {
      key: 'lineItems',
      header: 'Items Billed',
      render: (inv) => (
        <span className="text-xs text-stone-600">
          {inv.lineItems?.length || 0} Line Item(s)
        </span>
      ),
    },
    {
      key: 'paymentSplits',
      header: 'Tender Mode',
      render: (inv) => (
        <span className="px-2 py-0.5 rounded-md bg-stone-100 text-[10px] font-bold uppercase tracking-wider text-stone-700">
          {inv.paymentSplits?.[0]?.method || 'Cash'}
        </span>
      ),
    },
    {
      key: 'totalTaxableAmountINR',
      header: 'Taxable (₹)',
      sortable: true,
      align: 'right',
      render: (inv) => (
        <span className="text-xs text-stone-600 font-mono">
          {formatINR(inv.totalTaxableAmountINR)}
        </span>
      ),
    },
    {
      key: 'totalGstAmountINR',
      header: 'GST 18% (₹)',
      sortable: true,
      align: 'right',
      render: (inv) => (
        <span className="text-xs text-stone-500 font-mono">
          {formatINR(inv.totalGstAmountINR)}
        </span>
      ),
    },
    {
      key: 'grandTotalINR',
      header: 'Grand Total (₹)',
      sortable: true,
      align: 'right',
      render: (inv) => (
        <strong className="text-xs font-bold text-stone-900 font-mono">
          {formatINR(inv.grandTotalINR)}
        </strong>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (inv) => {
        const theme = getStatusBadgeTheme(inv.status);
        return (
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${theme.bg} ${theme.text} ${theme.border}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
            <span>{inv.status}</span>
          </span>
        );
      },
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (inv) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            onClick={() => onSelectInvoice(inv)}
            className="p-1.5 text-stone-500 hover:text-[#8C2D4A] hover:bg-[#FAF7F2] rounded-lg transition-colors cursor-pointer"
            title="Inspect Tax Invoice"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => printInvoiceDocument(inv)}
            className="p-1.5 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
            title="Print Tax Invoice"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#E8DFC8] shadow-xs">
        <div className="flex-1 max-w-md">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search invoice number, client name, mobile..."
          />
        </div>

        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap">
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-stone-500 font-semibold">Date:</span>
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="text-xs bg-white border border-[#E8DFC8] rounded-xl px-2.5 py-1.5 text-stone-800 outline-none"
            />
            {dateFilter && (
              <button
                onClick={() => setDateFilter('')}
                className="text-[10px] text-[#8C2D4A] hover:underline"
              >
                Clear
              </button>
            )}
          </div>

          <FilterDropdown
            title="Payment Status"
            options={statusOptions}
            selectedValues={selectedStatuses}
            onChange={setSelectedStatuses}
          />

          <Button
            variant="outline"
            size="sm"
            leftIcon={<FileSpreadsheet className="w-4 h-4 text-emerald-700" />}
            onClick={handleExportCsv}
          >
            Export CSV
          </Button>

          {onOpenPOSModal && (
            <Button
              variant="gold"
              size="sm"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={onOpenPOSModal}
            >
              New POS Bill
            </Button>
          )}
        </div>
      </div>

      {/* Main Ledger Table */}
      <DataTable
        columns={columns}
        data={paginatedInvoices}
        keyExtractor={(inv) => inv.id}
        onRowClick={onSelectInvoice}
      />

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={filteredInvoices.length}
        itemsPerPage={itemsPerPage}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={(newSize) => {
          setItemsPerPage(newSize);
          setCurrentPage(1);
        }}
      />
    </div>
  );
};
