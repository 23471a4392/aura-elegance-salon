import React, { useState, useMemo } from 'react';
import { CustomerProfileDetailed } from '../../types/customer';
import { SearchBar } from '../ui/SearchBar';
import { FilterDropdown } from '../ui/FilterDropdown';
import { DataTable, ColumnDef } from '../ui/DataTable';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Pagination } from '../ui/Pagination';
import { formatINR, formatHumanDate, maskPhoneNumber } from '../../utils/formatters';
import { UserPlus, Eye, Edit, Star, Sparkles, Shield, Phone, Mail, MapPin } from 'lucide-react';

export interface CustomerDirectoryProps {
  customers: CustomerProfileDetailed[];
  onSelectCustomer: (customer: CustomerProfileDetailed) => void;
  onEditCustomer?: (customer: CustomerProfileDetailed) => void;
  onRegisterCustomer?: () => void;
  onBookForCustomer?: (customer: CustomerProfileDetailed) => void;
}

export const CustomerDirectory: React.FC<CustomerDirectoryProps> = ({
  customers,
  onSelectCustomer,
  onEditCustomer,
  onRegisterCustomer,
  onBookForCustomer,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTiers, setSelectedTiers] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Filter options
  const tierOptions = [
    { value: 'Standard', label: 'Standard Tier' },
    { value: 'Silver Sparkle', label: 'Silver Sparkle' },
    { value: 'Gold Glamour', label: 'Gold Glamour' },
    { value: 'Platinum Prestige', label: 'Platinum Prestige' },
    { value: 'Diamond Imperial', label: 'Diamond Imperial' },
  ];

  const tagOptions = [
    { value: 'VIP', label: 'VIP Guests' },
    { value: 'High-Spender', label: 'High Spenders (>₹50k)' },
    { value: 'Regular', label: 'Regular Clients' },
    { value: 'Bridal', label: 'Bridal Registered' },
    { value: 'New', label: 'New This Month' },
  ];

  const filteredCustomers = useMemo(() => {
    return customers.filter((cust) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        cust.name.toLowerCase().includes(q) ||
        cust.phone.toLowerCase().includes(q) ||
        cust.email.toLowerCase().includes(q) ||
        cust.homeBranchName.toLowerCase().includes(q);

      const matchesTier =
        selectedTiers.length === 0 ||
        selectedTiers.includes(cust.membership?.tier || 'Standard');

      const matchesTag =
        selectedTags.length === 0 ||
        (cust.tags && cust.tags.some((t) => selectedTags.includes(t)));

      return matchesSearch && matchesTier && matchesTag;
    });
  }, [customers, searchQuery, selectedTiers, selectedTags]);

  // Paginated slice
  const paginatedCustomers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredCustomers.slice(start, start + itemsPerPage);
  }, [filteredCustomers, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage) || 1;

  const getTierBadge = (tierName: string) => {
    switch (tierName) {
      case 'Diamond Imperial':
        return <Badge variant="gold" size="sm" withDot>Diamond VIP</Badge>;
      case 'Platinum Prestige':
        return <Badge variant="purple" size="sm" withDot>Platinum</Badge>;
      case 'Gold Glamour':
        return <Badge variant="warning" size="sm" withDot>Gold</Badge>;
      case 'Silver Sparkle':
        return <Badge variant="info" size="sm" withDot>Silver</Badge>;
      default:
        return <Badge variant="stone" size="sm">Standard</Badge>;
    }
  };

  const columns: ColumnDef<CustomerProfileDetailed>[] = [
    {
      key: 'name',
      header: 'Guest Information',
      sortable: true,
      render: (cust) => (
        <div className="flex items-center gap-3">
          <img
            src={cust.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
            alt={cust.name}
            className="w-10 h-10 rounded-full object-cover border border-[#E8DFC8] shrink-0"
          />
          <div>
            <div className="font-bold text-stone-900 hover:text-[#8C2D4A] flex items-center gap-1.5 cursor-pointer">
              <span>{cust.name}</span>
              {cust.tags?.includes('VIP') && (
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
              )}
            </div>
            <div className="text-[11px] text-stone-500 flex items-center gap-1 mt-0.5">
              <Phone className="w-3 h-3 text-stone-400" />
              <span>{maskPhoneNumber(cust.phone)}</span>
            </div>
            <div className="text-[10px] text-stone-400 flex items-center gap-1">
              <Mail className="w-3 h-3" />
              <span>{cust.email}</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'membership',
      header: 'Membership Tier',
      render: (cust) => (
        <div className="space-y-1">
          {getTierBadge(cust.membership?.tier || 'Standard')}
          <div className="text-[10px] text-stone-500">
            Reward Wallet: <strong className="text-stone-900">{cust.loyaltyWallet?.totalPoints || 0} pts</strong>
          </div>
        </div>
      ),
    },
    {
      key: 'homeBranchName',
      header: 'Home Branch',
      sortable: true,
      render: (cust) => (
        <div className="text-xs text-stone-700 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#8C2D4A] shrink-0" />
          <span>{cust.homeBranchName}</span>
        </div>
      ),
    },
    {
      key: 'totalVisitsCount',
      header: 'Total Visits',
      sortable: true,
      align: 'center',
      render: (cust) => (
        <span className="font-bold text-stone-800 px-2 py-1 bg-stone-100 rounded-md">
          {cust.totalVisitsCount || 0} visits
        </span>
      ),
    },
    {
      key: 'totalLifetimeSpendINR',
      header: 'Lifetime Spend',
      sortable: true,
      align: 'right',
      render: (cust) => (
        <div className="text-right">
          <div className="font-bold text-stone-900">
            {formatINR(cust.totalLifetimeSpendINR || 0)}
          </div>
          <div className="text-[10px] text-stone-400">
            Avg: {formatINR(cust.averageTicketSizeINR || 0)}
          </div>
        </div>
      ),
    },
    {
      key: 'lastVisitDate',
      header: 'Last Seen',
      sortable: true,
      render: (cust) => (
        <div className="text-xs text-stone-600">
          {cust.lastVisitDate ? formatHumanDate(cust.lastVisitDate) : 'First Visit'}
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (cust) => (
        <div className="flex items-center justify-end gap-1.5">
          {onBookForCustomer && (
            <Button
              variant="champagne"
              size="xs"
              onClick={() => onBookForCustomer(cust)}
              title="Book Appointment for Guest"
            >
              Book
            </Button>
          )}
          <button
            onClick={() => onSelectCustomer(cust)}
            className="p-1.5 text-stone-500 hover:text-[#8C2D4A] hover:bg-[#FAF7F2] rounded-lg transition-colors cursor-pointer"
            title="View Full Profile & Clinical History"
          >
            <Eye className="w-4 h-4" />
          </button>
          {onEditCustomer && (
            <button
              onClick={() => onEditCustomer(cust)}
              className="p-1.5 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
              title="Edit Profile"
            >
              <Edit className="w-4 h-4" />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Top Action & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#E8DFC8] shadow-xs">
        <div className="flex-1 max-w-md">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by client name, mobile (+91), email, branch..."
          />
        </div>

        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap">
          <FilterDropdown
            title="Membership Tier"
            options={tierOptions}
            selectedValues={selectedTiers}
            onChange={setSelectedTiers}
          />

          <FilterDropdown
            title="Client Tag"
            options={tagOptions}
            selectedValues={selectedTags}
            onChange={setSelectedTags}
          />

          {onRegisterCustomer && (
            <Button
              variant="primary"
              size="sm"
              leftIcon={<UserPlus className="w-4 h-4" />}
              onClick={onRegisterCustomer}
            >
              Enroll Client
            </Button>
          )}
        </div>
      </div>

      {/* Summary KPI Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 bg-white rounded-xl border border-[#E8DFC8]">
          <span className="text-[10px] uppercase font-bold text-stone-400">Total Registered</span>
          <p className="font-serif text-lg font-bold text-stone-900 mt-0.5">{customers.length} Guests</p>
        </div>
        <div className="p-3 bg-white rounded-xl border border-[#E8DFC8]">
          <span className="text-[10px] uppercase font-bold text-stone-400">VIP & Members</span>
          <p className="font-serif text-lg font-bold text-[#8C2D4A] mt-0.5">
            {customers.filter((c) => c.membership?.tier && c.membership.tier !== 'Standard').length} VIPs
          </p>
        </div>
        <div className="p-3 bg-white rounded-xl border border-[#E8DFC8]">
          <span className="text-[10px] uppercase font-bold text-stone-400">Total Visits Logged</span>
          <p className="font-serif text-lg font-bold text-stone-800 mt-0.5">
            {customers.reduce((sum, c) => sum + (c.totalVisitsCount || 0), 0)} Sessions
          </p>
        </div>
        <div className="p-3 bg-white rounded-xl border border-[#E8DFC8]">
          <span className="text-[10px] uppercase font-bold text-stone-400">Lifetime Revenue</span>
          <p className="font-serif text-lg font-bold text-emerald-700 mt-0.5">
            {formatINR(customers.reduce((sum, c) => sum + (c.totalLifetimeSpendINR || 0), 0))}
          </p>
        </div>
      </div>

      {/* Main Customers Ledger Table */}
      <DataTable
        columns={columns}
        data={paginatedCustomers}
        keyExtractor={(cust) => cust.id}
        onRowClick={onSelectCustomer}
      />

      {/* Pagination Controls */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={filteredCustomers.length}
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
