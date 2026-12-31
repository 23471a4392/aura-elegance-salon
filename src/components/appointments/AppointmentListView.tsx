import React, { useState, useMemo } from 'react';
import { AppointmentDetailed, DetailedAppointmentStatus } from '../../types/appointment';
import { DataTable, ColumnDef } from '../ui/DataTable';
import { SearchBar } from '../ui/SearchBar';
import { FilterDropdown } from '../ui/FilterDropdown';
import { Tabs } from '../ui/Tabs';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Pagination } from '../ui/Pagination';
import { formatINR, formatHumanDate, getStatusBadgeTheme, maskPhoneNumber } from '../../utils/formatters';
import { Calendar, Clock, User, Phone, Edit, XCircle, Eye, Receipt, Plus } from 'lucide-react';

export interface AppointmentListViewProps {
  appointments: AppointmentDetailed[];
  onSelectAppointment: (appointment: AppointmentDetailed) => void;
  onRescheduleAppointment?: (appointment: AppointmentDetailed) => void;
  onCancelAppointment?: (appointment: AppointmentDetailed) => void;
  onGenerateBill?: (appointment: AppointmentDetailed) => void;
  onNewBookingClick?: () => void;
}

export const AppointmentListView: React.FC<AppointmentListViewProps> = ({
  appointments,
  onSelectAppointment,
  onRescheduleAppointment,
  onCancelAppointment,
  onGenerateBill,
  onNewBookingClick,
}) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedSpecialists, setSelectedSpecialists] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const statusTabs = [
    { id: 'all', label: 'All Bookings', count: appointments.length },
    {
      id: 'upcoming',
      label: 'Upcoming / Confirmed',
      count: appointments.filter((a) => a.status === 'confirmed' || a.status === 'requested').length,
    },
    {
      id: 'active',
      label: 'Active on Floor',
      count: appointments.filter((a) => a.status === 'customer_checked_in' || a.status === 'service_in_progress').length,
    },
    {
      id: 'completed',
      label: 'Completed',
      count: appointments.filter((a) => a.status === 'service_completed' || a.status === 'billed').length,
    },
    {
      id: 'rescheduled',
      label: 'Rescheduled',
      count: appointments.filter((a) => a.status === 'rescheduled').length,
    },
    {
      id: 'cancelled',
      label: 'Cancelled / No-Show',
      count: appointments.filter((a) => a.status === 'cancelled_by_customer' || a.status === 'cancelled_by_salon' || a.status === 'no_show').length,
    },
  ];

  const specialistOptions = useMemo(() => {
    const specsMap = new Map<string, string>();
    appointments.forEach((a) => {
      if (a.primarySpecialistId && a.primarySpecialistName) {
        specsMap.set(a.primarySpecialistId, a.primarySpecialistName);
      }
    });
    return Array.from(specsMap.entries()).map(([id, name]) => ({
      value: id,
      label: name,
    }));
  }, [appointments]);

  const filteredAppointments = useMemo(() => {
    return appointments.filter((apt) => {
      // 1. Status Tab filter
      if (activeTab === 'upcoming' && !(apt.status === 'confirmed' || apt.status === 'requested')) return false;
      if (activeTab === 'active' && !(apt.status === 'customer_checked_in' || apt.status === 'service_in_progress')) return false;
      if (activeTab === 'completed' && !(apt.status === 'service_completed' || apt.status === 'billed')) return false;
      if (activeTab === 'rescheduled' && apt.status !== 'rescheduled') return false;
      if (activeTab === 'cancelled' && !(apt.status === 'cancelled_by_customer' || apt.status === 'cancelled_by_salon' || apt.status === 'no_show')) return false;

      // 2. Search filter
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        apt.customerName.toLowerCase().includes(q) ||
        apt.customerPhone.toLowerCase().includes(q) ||
        apt.bookingReferenceNumber.toLowerCase().includes(q) ||
        apt.serviceItems?.some((s) => s.serviceName.toLowerCase().includes(q));

      // 3. Date filter
      const matchesDate = !dateFilter || apt.appointmentDate === dateFilter;

      // 4. Specialist filter
      const matchesSpecialist =
        selectedSpecialists.length === 0 || selectedSpecialists.includes(apt.primarySpecialistId);

      return matchesSearch && matchesDate && matchesSpecialist;
    });
  }, [appointments, activeTab, searchQuery, dateFilter, selectedSpecialists]);

  // Paginated slice
  const paginatedAppointments = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredAppointments.slice(start, start + itemsPerPage);
  }, [filteredAppointments, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredAppointments.length / itemsPerPage) || 1;

  const columns: ColumnDef<AppointmentDetailed>[] = [
    {
      key: 'bookingReferenceNumber',
      header: 'Reference & Guest',
      sortable: true,
      render: (apt) => (
        <div>
          <span className="font-mono font-bold text-xs text-[#8C2D4A] block">
            {apt.bookingReferenceNumber}
          </span>
          <div className="font-bold text-stone-900 mt-0.5">{apt.customerName}</div>
          <div className="text-[10px] text-stone-400 flex items-center gap-1">
            <Phone className="w-3 h-3" />
            <span>{maskPhoneNumber(apt.customerPhone)}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'appointmentDate',
      header: 'Date & Time Slot',
      sortable: true,
      render: (apt) => (
        <div>
          <div className="flex items-center gap-1 text-xs font-bold text-stone-800">
            <Calendar className="w-3.5 h-3.5 text-[#8C2D4A]" />
            <span>{formatHumanDate(apt.appointmentDate)}</span>
          </div>
          <div className="text-[11px] text-stone-500 font-mono mt-0.5 flex items-center gap-1">
            <Clock className="w-3 h-3 text-stone-400" />
            <span>
              {apt.overallStartTime} - {apt.overallEndTime} ({apt.totalDurationMinutes}m)
            </span>
          </div>
        </div>
      ),
    },
    {
      key: 'serviceItems',
      header: 'Treatments Scheduled',
      render: (apt) => (
        <div className="space-y-0.5 max-w-xs">
          {apt.serviceItems?.map((srv, idx) => (
            <div key={idx} className="text-xs text-stone-800 truncate">
              • {srv.serviceName}
            </div>
          ))}
          <div className="text-[10px] text-stone-400">
            Specialist: <strong>{apt.primarySpecialistName}</strong>
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (apt) => {
        const theme = getStatusBadgeTheme(apt.status);
        return (
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${theme.bg} ${theme.text} ${theme.border}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
            <span>{apt.status.replace(/_/g, ' ')}</span>
          </span>
        );
      },
    },
    {
      key: 'finalEstimatedTotal',
      header: 'Total Bill (₹)',
      sortable: true,
      align: 'right',
      render: (apt) => (
        <div className="text-right">
          <strong className="text-xs font-bold text-stone-900 block">
            {formatINR(apt.finalEstimatedTotal)}
          </strong>
          <span className="text-[10px] text-stone-400">Incl. 18% GST</span>
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (apt) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            onClick={() => onSelectAppointment(apt)}
            className="p-1.5 text-stone-500 hover:text-[#8C2D4A] hover:bg-[#FAF7F2] rounded-lg transition-colors cursor-pointer"
            title="View Full Booking Details"
          >
            <Eye className="w-4 h-4" />
          </button>

          {onRescheduleAppointment &&
            apt.status !== 'service_completed' &&
            apt.status !== 'billed' &&
            apt.status !== 'cancelled_by_customer' &&
            apt.status !== 'cancelled_by_salon' && (
              <button
                onClick={() => onRescheduleAppointment(apt)}
                className="p-1.5 text-stone-500 hover:text-amber-700 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                title="Reschedule Appointment Date/Time"
              >
                <Edit className="w-4 h-4" />
              </button>
            )}

          {onCancelAppointment &&
            apt.status !== 'service_completed' &&
            apt.status !== 'billed' &&
            apt.status !== 'cancelled_by_customer' &&
            apt.status !== 'cancelled_by_salon' && (
              <button
                onClick={() => onCancelAppointment(apt)}
                className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                title="Cancel Appointment"
              >
                <XCircle className="w-4 h-4" />
              </button>
            )}

          {onGenerateBill && (apt.status === 'service_completed' || apt.status === 'customer_checked_in') && (
            <Button
              variant="gold"
              size="xs"
              leftIcon={<Receipt className="w-3 h-3" />}
              onClick={() => onGenerateBill(apt)}
            >
              Bill
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Status Tabs */}
      <Tabs tabs={statusTabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#E8DFC8] shadow-xs">
        <div className="flex-1 max-w-md">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by client name, mobile, reference number..."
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
            title="Specialist"
            options={specialistOptions}
            selectedValues={selectedSpecialists}
            onChange={setSelectedSpecialists}
          />

          {onNewBookingClick && (
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={onNewBookingClick}
            >
              Book Session
            </Button>
          )}
        </div>
      </div>

      {/* Main Table */}
      <DataTable
        columns={columns}
        data={paginatedAppointments}
        keyExtractor={(apt) => apt.id}
        onRowClick={onSelectAppointment}
      />

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={filteredAppointments.length}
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
