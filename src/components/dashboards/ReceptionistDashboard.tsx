import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Appointment, Bill, BillItem, PaymentMethod, User } from '../../types';
import {
  Users,
  Calendar,
  CreditCard,
  Search,
  UserPlus,
  Clock,
  CheckCircle2,
  Printer,
  Sparkles,
  DollarSign,
  UserCheck,
  Plus,
  Trash2,
  Phone,
  Mail,
  MapPin,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ReceptionistTerminalSuite } from './ReceptionistTerminalSuite';

interface ReceptionistDashboardProps {
  onOpenReceipt: (bill: Bill) => void;
  onOpenBookingModal: () => void;
}

export const ReceptionistDashboard: React.FC<ReceptionistDashboardProps> = ({
  onOpenReceipt,
  onOpenBookingModal,
}) => {
  const {
    currentUser,
    users,
    services,
    appointments,
    bills,
    markCustomerArrived,
    cancelBooking,
    createBill,
    recordPayment,
    addNotification,
  } = useApp();

  if (!currentUser) return null;

  const [activeTab, setActiveTab] = useState<'frontdesk' | 'billing' | 'register' | 'roster' | 'terminal'>('terminal');

  // Customer registration state
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regGender, setRegGender] = useState<'Female' | 'Male' | 'Other'>('Female');
  const [regAddress, setRegAddress] = useState('');
  const [regPref, setRegPref] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);

  // Billing Desk state
  const [searchCustomerQuery, setSearchCustomerQuery] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('');
  const [billItems, setBillItems] = useState<BillItem[]>([]);
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [selectedServiceToAdd, setSelectedServiceToAdd] = useState<string>('');
  const [selectedBeauticianForBill, setSelectedBeauticianForBill] = useState<string>('');
  const [billingNotice, setBillingNotice] = useState<string | null>(null);
  const [paymentModalBill, setPaymentModalBill] = useState<Bill | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>('upi');

  // Front Desk filters
  const todayStr = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter((a) => a.date === todayStr);

  const waitingCustomers = todayAppointments.filter((a) => a.status === 'accepted');
  const checkedInCustomers = todayAppointments.filter((a) => a.status === 'customer_arrived');
  const inProgressServices = todayAppointments.filter((a) => a.status === 'in_progress');
  const completedToday = todayAppointments.filter((a) => a.status === 'completed');

  // Beauticians roster
  const beauticians = users.filter((u) => u.role === 'beautician');

  // Register Customer Handler
  const handleRegisterCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regPhone.trim()) return;

    const newUser: User = {
      id: `user-cust-${Date.now()}`,
      name: regName,
      phone: regPhone,
      email: regEmail || `${regName.toLowerCase().replace(/\s+/g, '.')}@client.com`,
      role: 'customer',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      gender: regGender,
      address: regAddress || 'Bengaluru, Karnataka',
      preferences: regPref ? [regPref] : ['General skin consultation'],
    };

    users.push(newUser);
    setRegSuccess(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
    });

    addNotification({
      targetRole: 'receptionist',
      title: 'Customer Registered',
      message: `${regName} registered successfully by ${currentUser.name}.`,
      type: 'system',
    });

    setTimeout(() => {
      setRegSuccess(false);
      setRegName('');
      setRegPhone('');
      setRegEmail('');
      setRegAddress('');
      setRegPref('');
    }, 2000);
  };

  // Add Item to Bill
  const handleAddServiceToBill = () => {
    const srv = services.find((s) => s.id === selectedServiceToAdd);
    const beautician = users.find((u) => u.id === selectedBeauticianForBill);
    if (!srv) return;

    const newItem: BillItem = {
      id: `item-${Date.now()}`,
      name: srv.name,
      type: 'service',
      price: srv.price,
      quantity: 1,
      beauticianName: beautician ? beautician.name : undefined,
    };

    setBillItems([...billItems, newItem]);
    setSelectedServiceToAdd('');
  };

  const handleRemoveBillItem = (id: string) => {
    setBillItems(billItems.filter((i) => i.id !== id));
  };

  // Bill Calculations
  const billSubtotal = billItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const billTax = Math.round((billSubtotal - discountAmount) * 0.18);
  const billGrandTotal = Math.max(0, billSubtotal - discountAmount + billTax);

  // Generate Estimated or Final Bill
  const handleGenerateBill = (status: Bill['status']) => {
    const customer = users.find((u) => u.id === selectedCustomerId);
    if (!customer || billItems.length === 0) return;

    const invoiceNumber = `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newBill = createBill({
      invoiceNumber,
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      items: billItems,
      subtotal: billSubtotal,
      discountAmount,
      taxAmount: billTax,
      grandTotal: billGrandTotal,
      status,
    });

    setBillingNotice(`Invoice ${invoiceNumber} created (${status.toUpperCase()}).`);
    setBillItems([]);
    setDiscountAmount(0);

    setTimeout(() => setBillingNotice(null), 3500);
  };

  const handleProcessPayment = () => {
    if (!paymentModalBill) return;
    recordPayment(paymentModalBill.id, selectedPaymentMethod);
    setPaymentModalBill(null);
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  // Filtered customer list for search
  const filteredCustomers = users.filter(
    (u) =>
      u.role === 'customer' &&
      (u.name.toLowerCase().includes(searchCustomerQuery.toLowerCase()) ||
        u.phone.includes(searchCustomerQuery) ||
        u.id.toLowerCase().includes(searchCustomerQuery.toLowerCase()))
  );

  const selectedCustomerObj = users.find((u) => u.id === selectedCustomerId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Reception Header & Quick Counters */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFC8] shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold uppercase tracking-wider mb-1">
            <UserCheck className="w-3 h-3" /> Front Desk & Concierge Terminal
          </div>
          <h2 className="font-serif text-2xl font-bold text-stone-900">
            Welcome, {currentUser.name}
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            Today is {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onOpenBookingModal}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all"
          >
            <Calendar className="w-4 h-4" /> Book Walk-in Appointment
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#FAF7F2] hover:bg-white text-stone-800 border border-[#E8DFC8] text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
          >
            <UserPlus className="w-4 h-4 text-[#8C2D4A]" /> Register New Client
          </button>
        </div>
      </div>

      {/* Front Desk Snapshot Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Lobby Arrivals</span>
            <Users className="w-4 h-4 text-purple-600" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {checkedInCustomers.length}
          </div>
          <p className="text-[11px] text-stone-500 mt-1">Checked in & waiting</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">In Progress</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {inProgressServices.length}
          </div>
          <p className="text-[11px] text-stone-500 mt-1">Currently in treatment suites</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Completed Today</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {completedToday.length}
          </div>
          <p className="text-[11px] text-stone-500 mt-1">Ready for checkout & receipt</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Expected Visitors</span>
            <Calendar className="w-4 h-4 text-[#8C2D4A]" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {todayAppointments.length}
          </div>
          <p className="text-[11px] text-stone-500 mt-1">Scheduled for today</p>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 mb-6 overflow-x-auto">
        {[
          { id: 'terminal', label: 'Advanced Concierge & POS Terminal' },
          { id: 'frontdesk', label: 'Front Desk Live Board' },
          { id: 'billing', label: 'Billing & Cashier Module' },
          { id: 'register', label: 'Client Registration' },
          { id: 'roster', label: 'Specialist Roster & Availability' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-[#8C2D4A] text-white shadow-sm'
                : 'bg-white text-stone-600 hover:bg-[#FAF7F2] border border-[#E8DFC8]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 0: ADVANCED CONCIERGE & POS TERMINAL */}
      {activeTab === 'terminal' && <ReceptionistTerminalSuite />}

      {/* TAB 1: FRONT DESK LIVE BOARD */}
      {activeTab === 'frontdesk' && (
        <div className="space-y-6">
          {/* Waiting & Checked-In Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Checked-In Waiting Lobby */}
            <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#F3EDE2]">
                <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-600 animate-ping" />
                  Checked-In Waiting Clients ({checkedInCustomers.length})
                </h3>
                <span className="text-xs text-stone-400">Reception Lounge</span>
              </div>

              {checkedInCustomers.length === 0 ? (
                <p className="text-xs text-stone-400 py-6 text-center">
                  No clients currently waiting in the lounge.
                </p>
              ) : (
                <div className="space-y-3">
                  {checkedInCustomers.map((apt) => (
                    <div
                      key={apt.id}
                      className="p-4 rounded-xl bg-purple-50/60 border border-purple-200 flex items-center justify-between"
                    >
                      <div>
                        <h4 className="font-bold text-xs text-stone-900">{apt.customerName}</h4>
                        <p className="text-xs text-[#8C2D4A]">{apt.serviceName}</p>
                        <p className="text-[11px] text-stone-500">
                          Specialist: {apt.beauticianName} • Slot: {apt.timeSlot}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 bg-purple-200 text-purple-900 text-[10px] font-bold uppercase rounded-lg">
                        Lobby Waiting
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Upcoming / Expected Today */}
            <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#F3EDE2]">
                <h3 className="font-serif font-bold text-base text-stone-900">
                  Upcoming Expected Today ({waitingCustomers.length})
                </h3>
                <span className="text-xs text-stone-400">Awaiting Arrival</span>
              </div>

              {waitingCustomers.length === 0 ? (
                <p className="text-xs text-stone-400 py-6 text-center">
                  All scheduled clients for today have arrived or concluded.
                </p>
              ) : (
                <div className="space-y-3">
                  {waitingCustomers.map((apt) => (
                    <div
                      key={apt.id}
                      className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-between"
                    >
                      <div>
                        <h4 className="font-bold text-xs text-stone-900">{apt.customerName}</h4>
                        <p className="text-xs text-stone-600">{apt.serviceName}</p>
                        <p className="text-[11px] text-stone-400">
                          Scheduled: {apt.timeSlot} with {apt.beauticianName}
                        </p>
                      </div>
                      <button
                        onClick={() => markCustomerArrived(apt.id)}
                        className="px-3.5 py-1.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-xs"
                      >
                        Check In Client
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* All Today's Appointments Table */}
          <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm">
            <h3 className="font-serif font-bold text-base text-stone-900 mb-4">
              Comprehensive Daily Appointment Ledger
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-[#E8DFC8] text-stone-400 uppercase font-semibold">
                    <th className="py-2.5">Time</th>
                    <th className="py-2.5">Client</th>
                    <th className="py-2.5">Service</th>
                    <th className="py-2.5">Specialist</th>
                    <th className="py-2.5">Price</th>
                    <th className="py-2.5">Status</th>
                    <th className="py-2.5 text-right">Quick Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3EDE2]">
                  {todayAppointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-[#FAF7F2]">
                      <td className="py-3 font-semibold text-stone-900">{apt.timeSlot}</td>
                      <td className="py-3">
                        <div className="font-bold text-stone-900">{apt.customerName}</div>
                        <div className="text-[10px] text-stone-400">{apt.customerPhone}</div>
                      </td>
                      <td className="py-3 font-medium text-stone-800">{apt.serviceName}</td>
                      <td className="py-3 text-stone-600">{apt.beauticianName}</td>
                      <td className="py-3 font-bold text-[#8C2D4A]">
                        ₹{apt.servicePrice.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-stone-100 text-stone-700">
                          {apt.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        {apt.status === 'accepted' && (
                          <button
                            onClick={() => markCustomerArrived(apt.id)}
                            className="px-2.5 py-1 bg-purple-700 text-white rounded-lg text-[10px] font-bold uppercase"
                          >
                            Check In
                          </button>
                        )}
                        {apt.status === 'completed' && (
                          <span className="text-emerald-700 font-semibold text-[11px]">
                            Finished
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BILLING & CASHIER MODULE */}
      {activeTab === 'billing' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Billing Builder Form */}
          <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#8C2D4A]" />
              Create & Manage Invoices
            </h3>

            {billingNotice && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl">
                {billingNotice}
              </div>
            )}

            {/* Customer Search */}
            <div>
              <label className="block text-xs font-semibold text-stone-600 mb-1">
                1. Search & Select Customer (By Name or Phone) *
              </label>
              <div className="relative mb-2">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Type name or phone number..."
                  value={searchCustomerQuery}
                  onChange={(e) => setSearchCustomerQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-stone-50 rounded-xl border border-stone-300 text-xs text-stone-900"
                />
              </div>

              {searchCustomerQuery && (
                <div className="max-h-40 overflow-y-auto bg-white border border-[#E8DFC8] rounded-xl divide-y divide-stone-100 mb-3 shadow-md">
                  {filteredCustomers.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => {
                        setSelectedCustomerId(c.id);
                        setSearchCustomerQuery('');
                      }}
                      className="p-2.5 hover:bg-[#FAF7F2] cursor-pointer text-xs flex justify-between"
                    >
                      <span className="font-bold text-stone-900">{c.name}</span>
                      <span className="text-stone-500">{c.phone}</span>
                    </div>
                  ))}
                </div>
              )}

              {selectedCustomerObj ? (
                <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFC8] flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#8C2D4A]">
                      Billed Client:
                    </span>
                    <p className="font-bold text-stone-900">{selectedCustomerObj.name}</p>
                    <p className="text-stone-500">{selectedCustomerObj.phone}</p>
                  </div>
                  <button
                    onClick={() => setSelectedCustomerId('')}
                    className="text-stone-400 hover:text-rose-600 text-[11px]"
                  >
                    Change
                  </button>
                </div>
              ) : (
                <p className="text-[11px] text-stone-400 italic">No client selected.</p>
              )}
            </div>

            {/* Add Service Item to Bill */}
            <div className="pt-2 border-t border-[#F3EDE2]">
              <label className="block text-xs font-semibold text-stone-600 mb-2">
                2. Add Services or Treatments to Invoice
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
                <select
                  value={selectedServiceToAdd}
                  onChange={(e) => setSelectedServiceToAdd(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                >
                  <option value="">-- Choose Service --</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} (₹{s.price})
                    </option>
                  ))}
                </select>

                <select
                  value={selectedBeauticianForBill}
                  onChange={(e) => setSelectedBeauticianForBill(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                >
                  <option value="">-- Assign Specialist --</option>
                  {beauticians.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} ({b.specialization})
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={handleAddServiceToBill}
                disabled={!selectedServiceToAdd}
                className="flex items-center gap-1.5 px-4 py-2 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-semibold rounded-xl disabled:opacity-50 transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Item to Bill
              </button>
            </div>

            {/* Itemized list in Bill */}
            {billItems.length > 0 && (
              <div className="pt-3 border-t border-[#F3EDE2] space-y-2">
                <span className="block text-xs font-semibold text-stone-700">Invoice Items:</span>
                {billItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFC8] flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-bold text-stone-900">{item.name}</p>
                      {item.beauticianName && (
                        <p className="text-[11px] text-stone-500">Specialist: {item.beauticianName}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-[#8C2D4A]">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                      <button
                        onClick={() => handleRemoveBillItem(item.id)}
                        className="text-stone-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Discount input */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-stone-600">Discount (₹):</span>
                  <input
                    type="number"
                    min="0"
                    value={discountAmount}
                    onChange={(e) => setDiscountAmount(Number(e.target.value))}
                    className="w-24 px-2 py-1 border border-stone-300 rounded-lg text-xs text-right"
                  />
                </div>

                {/* Totals Preview */}
                <div className="bg-white p-3 rounded-xl border border-stone-200 text-xs space-y-1">
                  <div className="flex justify-between text-stone-500">
                    <span>Subtotal:</span>
                    <span>₹{billSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-stone-500">
                    <span>GST (18%):</span>
                    <span>₹{billTax.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-stone-900 pt-1 border-t border-stone-100">
                    <span>Grand Total:</span>
                    <span className="text-[#8C2D4A]">₹{billGrandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Bill Actions: Draft / Final */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => handleGenerateBill('draft')}
                    disabled={!selectedCustomerId}
                    className="flex-1 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold rounded-xl disabled:opacity-50"
                  >
                    Save as Estimated Bill (Draft)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGenerateBill('final')}
                    disabled={!selectedCustomerId}
                    className="flex-1 py-2.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md disabled:opacity-50"
                  >
                    Generate Final Bill
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Active Invoices List & Record Payment */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-base text-stone-900">
              Recent Invoices & Cashier Desk
            </h3>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {bills.map((b) => (
                <div
                  key={b.id}
                  className="p-4 rounded-xl border border-[#E8DFC8] bg-[#FAF7F2] space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#8C2D4A]">{b.invoiceNumber}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        b.status === 'paid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : b.status === 'in_progress'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>

                  <div className="text-stone-800 font-semibold">{b.customerName}</div>
                  <div className="text-stone-500">
                    Grand Total: <span className="font-bold text-stone-900">₹{b.grandTotal.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E8DFC8]/60">
                    {b.status !== 'paid' && (
                      <button
                        onClick={() => setPaymentModalBill(b)}
                        className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold uppercase rounded-lg shadow-xs"
                      >
                        Record Payment
                      </button>
                    )}
                    <button
                      onClick={() => onOpenReceipt(b)}
                      className="flex items-center gap-1 px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-medium rounded-lg"
                    >
                      <Printer className="w-3 h-3" />
                      Receipt
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CUSTOMER REGISTRATION */}
      {activeTab === 'register' && (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl border border-[#E8DFC8] shadow-sm">
          <div className="text-center mb-6">
            <h3 className="font-serif font-bold text-xl text-stone-900">
              New Customer Registration
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Enroll client profile into parlour management system with beauty preferences.
            </p>
          </div>

          {regSuccess && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl text-center font-semibold">
              Client profile registered successfully! You can now book appointments and generate invoices.
            </div>
          )}

          <form onSubmit={handleRegisterCustomer} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Client Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="e.g. Shalini Bhat"
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="e.g. +91 98456 78901"
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="e.g. shalini@client.com"
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Gender
                </label>
                <select
                  value={regGender}
                  onChange={(e) => setRegGender(e.target.value as any)}
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-600 mb-1">
                Residential Address
              </label>
              <input
                type="text"
                value={regAddress}
                onChange={(e) => setRegAddress(e.target.value)}
                placeholder="e.g. Indiranagar 100ft Road, Bengaluru"
                className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-600 mb-1">
                Skin / Hair Preferences & Allergy Alerts
              </label>
              <textarea
                rows={3}
                value={regPref}
                onChange={(e) => setRegPref(e.target.value)}
                placeholder="e.g. Sensitive to ammonia; prefers gentle organic wax..."
                className="w-full p-3 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all"
            >
              Enroll Client Profile
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: BEAUTICIAN ROSTER & AVAILABILITY */}
      {activeTab === 'roster' && (
        <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm">
          <h3 className="font-serif font-bold text-base text-stone-900 mb-4">
            Master Beautician Roster & Live Status
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {beauticians.map((b) => {
              const currentBusy = appointments.some(
                (a) => a.beauticianId === b.id && a.status === 'in_progress'
              );

              return (
                <div
                  key={b.id}
                  className="p-4 rounded-xl border border-[#E8DFC8] bg-[#FAF7F2] flex items-center gap-3.5"
                >
                  <img
                    src={b.avatar}
                    alt={b.name}
                    className="w-13 h-13 rounded-full object-cover border border-[#D4AF37]"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs text-stone-900 truncate">{b.name}</h4>
                    <p className="text-[11px] text-[#8C2D4A] font-semibold">{b.specialization}</p>
                    <p className="text-[10px] text-stone-500 mt-0.5">{b.shiftHours}</p>
                    <div className="mt-2">
                      {currentBusy ? (
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-amber-200 text-amber-900 animate-pulse">
                          In Session
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-100 text-emerald-800">
                          Available / On Duty
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Payment Processing Modal */}
      {paymentModalBill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 border border-[#E8DFC8] shadow-2xl">
            <h4 className="font-serif font-bold text-lg text-stone-900 mb-1">
              Record Client Payment
            </h4>
            <p className="text-xs text-stone-500 mb-4">
              Invoice #{paymentModalBill.invoiceNumber} for {paymentModalBill.customerName}
            </p>

            <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#E8DFC8] mb-4 text-center">
              <span className="text-xs text-stone-500">Amount Due:</span>
              <div className="font-serif text-2xl font-bold text-[#8C2D4A]">
                ₹{paymentModalBill.grandTotal.toLocaleString('en-IN')}
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <span className="block text-xs font-semibold text-stone-700 mb-1">
                Select Payment Mode:
              </span>
              {[
                { id: 'upi', label: 'UPI / QR Scan' },
                { id: 'card', label: 'Credit / Debit Card' },
                { id: 'cash', label: 'Cash Payment' },
                { id: 'net_banking', label: 'Net Banking' },
              ].map((m) => (
                <label
                  key={m.id}
                  className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer ${
                    selectedPaymentMethod === m.id
                      ? 'bg-[#FAF7F2] border-[#8C2D4A] ring-1 ring-[#8C2D4A]'
                      : 'border-stone-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="rec-payment"
                      checked={selectedPaymentMethod === m.id}
                      onChange={() => setSelectedPaymentMethod(m.id as any)}
                    />
                    <span className="text-xs font-semibold text-stone-800">{m.label}</span>
                  </div>
                </label>
              ))}
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setPaymentModalBill(null)}
                className="px-4 py-2 text-xs text-stone-600 hover:bg-stone-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleProcessPayment}
                className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase rounded-lg shadow-sm"
              >
                Confirm Payment & Issue Receipt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
