import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  User,
  LeaveRequest,
  CustomerFeedback,
  StaffReview,
  InventoryItem,
  Bill
} from '../../types';
import {
  Users,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Star,
  Award,
  ShieldAlert,
  Package,
  MessageSquare,
  FileCheck,
  Check,
  X,
  Sparkles,
  Plus,
  RefreshCw,
  Search
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ManagerOperationsSuite } from './ManagerOperationsSuite';

export const ManagerDashboard: React.FC = () => {
  const {
    currentUser,
    users,
    services,
    appointments,
    bills,
    attendance,
    leaves,
    feedbacks,
    staffReviews,
    inventory,
    approveLeave,
    rejectLeave,
    respondToFeedback,
    resolveComplaint,
    createStaffReview,
    restockInventory,
  } = useApp();

  if (!currentUser) return null;

  const [activeTab, setActiveTab] = useState<
    'operations' | 'leaves' | 'performance' | 'feedback' | 'inventory' | 'attendance' | 'floor_equipment'
  >('floor_equipment');

  // Leave approval note state
  const [managerLeaveNote, setManagerLeaveNote] = useState('');
  const [selectedLeaveId, setSelectedLeaveId] = useState<string | null>(null);

  // Feedback response state
  const [feedbackResponseText, setFeedbackResponseText] = useState('');
  const [selectedFeedbackId, setSelectedFeedbackId] = useState<string | null>(null);

  // Staff Review Modal state
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewEmployeeId, setReviewEmployeeId] = useState(users.find((u) => u.role === 'beautician')?.id || '');
  const [reviewType, setReviewType] = useState<StaffReview['type']>('appreciation');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewReason, setReviewReason] = useState('');
  const [reviewEvidence, setReviewEvidence] = useState('');

  // Restock modal state
  const [restockItemId, setRestockItemId] = useState<string | null>(null);
  const [restockQty, setRestockQty] = useState<number>(10);

  // Operational metrics
  const todayStr = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter((a) => a.date === todayStr);

  const pendingBookings = appointments.filter((a) => a.status === 'pending');
  const inProgressBookings = appointments.filter((a) => a.status === 'in_progress');
  const completedBookings = appointments.filter((a) => a.status === 'completed');
  const cancelledBookings = appointments.filter((a) => a.status === 'cancelled' || a.status === 'rejected');

  const staffUsers = users.filter((u) => u.role !== 'customer');
  const employeesOnLeave = leaves.filter(
    (l) => l.status === 'approved' && todayStr >= l.fromDate && todayStr <= l.toDate
  );

  const totalRevenue = bills
    .filter((b) => b.status === 'paid')
    .reduce((sum, b) => sum + b.grandTotal, 0);

  const pendingPayments = bills
    .filter((b) => b.status !== 'paid')
    .reduce((sum, b) => sum + b.grandTotal, 0);

  // Attendance filters
  const [attDateFilter, setAttDateFilter] = useState('');
  const [attEmployeeFilter, setAttEmployeeFilter] = useState('all');
  const [attRoleFilter, setAttRoleFilter] = useState('all');
  const [attStatusFilter, setAttStatusFilter] = useState('all');

  // Attendance metrics
  const totalStaffCount = staffUsers.length;
  const presentTodayCount = attendance.filter((a) => a.date === todayStr && a.checkIn).length;
  const currentlyWorkingCount = attendance.filter((a) => a.date === todayStr && a.checkIn && !a.checkOut).length;
  const completedShiftsCount = attendance.filter((a) => a.date === todayStr && a.checkOut).length;
  const onLeaveTodayCount = employeesOnLeave.length;
  const currentDayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const weeklyOffTodayCount = staffUsers.filter(
    (u) => u.workingDays && !u.workingDays.includes(currentDayName)
  ).length;
  const absentTodayCount = Math.max(
    0,
    totalStaffCount - presentTodayCount - onLeaveTodayCount - weeklyOffTodayCount
  );

  const pendingComplaints = feedbacks.filter((f) => f.isComplaint && f.complaintStatus !== 'resolved');
  const pendingLeaveRequests = leaves.filter((l) => l.status === 'pending');
  const lowStockItems = inventory.filter((i) => i.status === 'low_stock' || i.currentStock <= i.minThreshold);

  // Staff performance records
  const beauticians = users.filter((u) => u.role === 'beautician');

  const handleCreateReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewReason.trim()) return;

    createStaffReview({
      employeeId: reviewEmployeeId,
      type: reviewType,
      title: reviewTitle,
      reason: reviewReason,
      evidence: reviewEvidence,
    });

    setShowReviewModal(false);
    setReviewTitle('');
    setReviewReason('');
    setReviewEvidence('');
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
    });
  };

  const handleRestock = () => {
    if (!restockItemId) return;
    restockInventory(restockItemId, restockQty);
    setRestockItemId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFC8] shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-900 text-[11px] font-bold uppercase tracking-wider mb-1">
            <ShieldAlert className="w-3 h-3" /> Salon Operations & Management HQ
          </div>
          <h2 className="font-serif text-2xl font-bold text-stone-900">
            Manager Console • {currentUser.name}
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            Daily staffing oversight, approvals, quality control & client satisfaction metrics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowReviewModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all"
          >
            <Award className="w-4 h-4" /> Issue Staff Review / Increment
          </button>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Gross Paid Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-stone-500 mt-1">
            Pending Collections: <span className="font-semibold text-amber-700">₹{pendingPayments.toLocaleString('en-IN')}</span>
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Staff Attendance</span>
            <Users className="w-4 h-4 text-purple-600" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {presentTodayCount} / {staffUsers.length}
          </div>
          <p className="text-[11px] text-stone-500 mt-1">
            On Approved Leave: <span className="font-semibold text-stone-800">{employeesOnLeave.length}</span>
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Today's Appointments</span>
            <Calendar className="w-4 h-4 text-[#8C2D4A]" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {todayAppointments.length}
          </div>
          <p className="text-[11px] text-stone-500 mt-1">
            {completedBookings.length} completed • {inProgressBookings.length} in progress
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Action Items</span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="font-serif text-2xl font-bold text-rose-700">
            {pendingLeaveRequests.length + pendingComplaints.length + lowStockItems.length}
          </div>
          <p className="text-[11px] text-stone-500 mt-1">
            {pendingLeaveRequests.length} leaves • {pendingComplaints.length} complaints • {lowStockItems.length} low stock
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 mb-6 overflow-x-auto">
        {[
          { id: 'floor_equipment', label: 'Live Stations & Equipment Suite' },
          { id: 'operations', label: 'Operations & Appointments' },
          { id: 'leaves', label: `Leave Approvals (${pendingLeaveRequests.length})` },
          { id: 'performance', label: 'Staff Scorecards & Appraisals' },
          { id: 'feedback', label: `Feedback & Complaints (${pendingComplaints.length})` },
          { id: 'inventory', label: `Salon Consumables & Stock (${lowStockItems.length})` },
          { id: 'attendance', label: 'Attendance Monitoring' },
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

      {/* TAB 0: FLOOR & EQUIPMENT SUITE */}
      {activeTab === 'floor_equipment' && <ManagerOperationsSuite />}

      {/* TAB 1: OPERATIONS */}
      {activeTab === 'operations' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-white rounded-xl border border-[#E8DFC8]">
              <span className="text-[10px] uppercase font-bold text-stone-400">Pending Bookings</span>
              <p className="text-xl font-bold text-amber-600 mt-1">{pendingBookings.length}</p>
            </div>
            <div className="p-4 bg-white rounded-xl border border-[#E8DFC8]">
              <span className="text-[10px] uppercase font-bold text-stone-400">In Progress</span>
              <p className="text-xl font-bold text-purple-700 mt-1">{inProgressBookings.length}</p>
            </div>
            <div className="p-4 bg-white rounded-xl border border-[#E8DFC8]">
              <span className="text-[10px] uppercase font-bold text-stone-400">Completed Sessions</span>
              <p className="text-xl font-bold text-emerald-700 mt-1">{completedBookings.length}</p>
            </div>
            <div className="p-4 bg-white rounded-xl border border-[#E8DFC8]">
              <span className="text-[10px] uppercase font-bold text-stone-400">Cancelled / Rejected</span>
              <p className="text-xl font-bold text-rose-700 mt-1">{cancelledBookings.length}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm">
            <h3 className="font-serif font-bold text-base text-stone-900 mb-4">
              All Active Salon Appointments
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-[#E8DFC8] text-stone-400 uppercase font-semibold">
                    <th className="py-2.5">Client</th>
                    <th className="py-2.5">Service</th>
                    <th className="py-2.5">Specialist</th>
                    <th className="py-2.5">Schedule</th>
                    <th className="py-2.5">Fee</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3EDE2]">
                  {appointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-[#FAF7F2]">
                      <td className="py-3 font-bold text-stone-900">{apt.customerName}</td>
                      <td className="py-3 font-medium text-stone-800">{apt.serviceName}</td>
                      <td className="py-3 text-stone-600">{apt.beauticianName}</td>
                      <td className="py-3 text-stone-600">
                        {apt.date} ({apt.timeSlot})
                      </td>
                      <td className="py-3 font-bold text-[#8C2D4A]">
                        ₹{apt.servicePrice.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-stone-100 text-stone-700">
                          {apt.status.replace('_', ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: LEAVE APPROVALS */}
      {activeTab === 'leaves' && (
        <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#F3EDE2]">
            <h3 className="font-serif font-bold text-base text-stone-900">
              Staff Leave Requests Queue
            </h3>
            <span className="text-xs text-stone-500">
              Approved leaves automatically update booking availability.
            </span>
          </div>

          {leaves.length === 0 ? (
            <p className="text-xs text-stone-400 py-8 text-center">No leave requests logged.</p>
          ) : (
            <div className="space-y-3">
              {leaves.map((lv) => (
                <div
                  key={lv.id}
                  className={`p-5 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    lv.status === 'pending'
                      ? 'bg-amber-50/60 border-amber-200'
                      : 'bg-[#FAF7F2] border-[#E8DFC8]'
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-sm text-stone-900">{lv.employeeName}</span>
                      <span className="text-xs text-stone-500 uppercase font-semibold">
                        ({lv.employeeRole})
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          lv.status === 'approved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : lv.status === 'rejected'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-200 text-amber-900'
                        }`}
                      >
                        {lv.status}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-[#8C2D4A]">
                      {lv.leaveType} Leave: {lv.fromDate} to {lv.toDate} ({lv.daysCount || 1} day
                      {(lv.daysCount || 1) > 1 ? 's' : ''})
                    </p>
                    <p className="text-xs text-stone-600 mt-1 italic">Reason: "{lv.reason}"</p>
                    {lv.managerNote && (
                      <p className="text-[11px] text-purple-900 font-semibold mt-1">
                        Manager Response: {lv.managerNote}
                      </p>
                    )}
                  </div>

                  {lv.status === 'pending' && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => approveLeave(lv.id || '', 'Approved. Plan coverage.')}
                        className="flex items-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs transition-all"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Approve
                      </button>
                      <button
                        onClick={() => rejectLeave(lv.id || '', 'High appointment schedule load.')}
                        className="flex items-center gap-1.5 px-4 py-2 bg-white border border-rose-300 text-rose-700 hover:bg-rose-50 text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
                      >
                        <X className="w-3.5 h-3.5" />
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: STAFF SCORECARDS & PERFORMANCE */}
      {activeTab === 'performance' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm">
            <h3 className="font-serif font-bold text-base text-stone-900 mb-4">
              Beautician Operational Performance & Revenue Contribution
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {beauticians.map((b) => {
                const completed = appointments.filter(
                  (a) => a.beauticianId === b.id && a.status === 'completed'
                );
                const revenueGen = completed.reduce((sum, a) => sum + a.servicePrice, 0);

                return (
                  <div
                    key={b.id}
                    className="p-5 rounded-2xl border border-[#E8DFC8] bg-[#FAF7F2] space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={b.avatar}
                        alt={b.name}
                        className="w-12 h-12 rounded-full object-cover border border-[#D4AF37]"
                      />
                      <div>
                        <h4 className="font-bold text-sm text-stone-900">{b.name}</h4>
                        <p className="text-xs text-[#8C2D4A] font-semibold">{b.specialization}</p>
                        <div className="flex items-center gap-1 text-xs text-stone-500 mt-0.5">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span className="font-bold text-stone-800">{b.rating}★</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-[#E8DFC8]">
                      <div>
                        <span className="text-stone-400 text-[11px]">Sessions:</span>
                        <p className="font-bold text-stone-800">{completed.length}</p>
                      </div>
                      <div>
                        <span className="text-stone-400 text-[11px]">Revenue:</span>
                        <p className="font-bold text-[#8C2D4A]">₹{revenueGen.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reviews Log (Appreciations, Warnings, Increments) */}
          <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm">
            <h3 className="font-serif font-bold text-base text-stone-900 mb-4">
              Formal Staff Appraisals & Recommendation Log
            </h3>

            <div className="space-y-3">
              {staffReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-4 rounded-xl border border-[#E8DFC8] bg-[#FAF7F2] space-y-1 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-stone-900 text-sm">{rev.title}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        rev.type === 'appreciation'
                          ? 'bg-emerald-100 text-emerald-800'
                          : rev.type === 'salary_increment'
                          ? 'bg-purple-100 text-purple-900'
                          : rev.type === 'warning'
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {rev.type.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-stone-600">Employee: <span className="font-semibold text-stone-800">{rev.employeeName}</span></p>
                  <p className="text-stone-500">Reason: {rev.reason}</p>
                  {rev.evidence && <p className="text-stone-400 text-[11px]">Evidence: {rev.evidence}</p>}
                  <div className="text-[10px] text-stone-400 pt-1">
                    Status: <span className="font-bold uppercase text-[#8C2D4A]">{rev.status.replace('_', ' ')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: FEEDBACK & COMPLAINTS */}
      {activeTab === 'feedback' && (
        <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-4">
          <h3 className="font-serif font-bold text-base text-stone-900 mb-2">
            Client Feedback & Quality Control Desk
          </h3>

          <div className="space-y-3">
            {feedbacks.map((fb) => (
              <div
                key={fb.id}
                className={`p-5 rounded-2xl border ${
                  fb.isComplaint && fb.complaintStatus !== 'resolved'
                    ? 'bg-rose-50/70 border-rose-200'
                    : 'bg-[#FAF7F2] border-[#E8DFC8]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-stone-900">{fb.customerName}</span>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(fb.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                  </div>
                  <span className="text-[11px] text-stone-400">{fb.date}</span>
                </div>

                <p className="text-xs font-semibold text-[#8C2D4A]">
                  Treatment: {fb.serviceName} with {fb.beauticianName}
                </p>
                <p className="text-xs text-stone-600 mt-1 italic">"{fb.comment}"</p>

                {fb.isComplaint && (
                  <div className="mt-3 p-3 bg-white rounded-xl border border-rose-200 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-rose-800">Reported Complaint:</span>
                      {fb.complaintStatus === 'resolved' ? (
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold text-[10px] rounded uppercase">
                          Resolved
                        </span>
                      ) : (
                        <button
                          onClick={() => resolveComplaint(fb.id)}
                          className="px-3 py-1 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-[10px] rounded uppercase"
                        >
                          Mark Resolved
                        </button>
                      )}
                    </div>
                    <p className="text-stone-700">{fb.complaintText}</p>
                  </div>
                )}

                {fb.managerResponse && (
                  <div className="mt-2 text-xs text-purple-900 bg-purple-50 p-2 rounded-lg border border-purple-100">
                    <span className="font-bold">Manager Response: </span> {fb.managerResponse}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: INVENTORY & CONSUMABLES */}
      {activeTab === 'inventory' && (
        <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#F3EDE2]">
            <h3 className="font-serif font-bold text-base text-stone-900">
              Salon Consumables & Stock Monitor
            </h3>
            <span className="text-xs text-stone-400">
              Automated alerts generated when inventory hits minimum safety threshold.
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-[#E8DFC8] text-stone-400 uppercase font-semibold">
                  <th className="py-2.5">Item Name</th>
                  <th className="py-2.5">Category</th>
                  <th className="py-2.5">Stock</th>
                  <th className="py-2.5">Safety Threshold</th>
                  <th className="py-2.5">Status</th>
                  <th className="py-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EDE2]">
                {inventory.map((item) => (
                  <tr key={item.id} className="hover:bg-[#FAF7F2]">
                    <td className="py-3 font-bold text-stone-900">{item.name}</td>
                    <td className="py-3 text-stone-500">{item.category}</td>
                    <td className="py-3 font-semibold text-stone-800">
                      {item.currentStock} {item.unit}
                    </td>
                    <td className="py-3 text-stone-500">
                      Min {item.minThreshold} {item.unit}
                    </td>
                    <td className="py-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          item.status === 'in_stock'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800 animate-pulse'
                        }`}
                      >
                        {item.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => {
                          setRestockItemId(item.id);
                          setRestockQty(10);
                        }}
                        className="px-3 py-1 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white rounded-lg text-[10px] font-bold uppercase shadow-xs"
                      >
                        Restock
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 6: ATTENDANCE MONITORING (Requirement 17) */}
      {activeTab === 'attendance' && (
        <div className="space-y-6">
          {/* KPI Attendance Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            <div className="bg-white p-3.5 rounded-2xl border border-[#E8DFC8] shadow-xs">
              <span className="text-[10px] uppercase font-bold text-stone-400 block">Total Staff</span>
              <span className="font-serif text-2xl font-bold text-stone-900">{totalStaffCount}</span>
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-[#E8DFC8] shadow-xs">
              <span className="text-[10px] uppercase font-bold text-emerald-700 block">Present Today</span>
              <span className="font-serif text-2xl font-bold text-emerald-800">{presentTodayCount}</span>
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-[#E8DFC8] shadow-xs">
              <span className="text-[10px] uppercase font-bold text-blue-700 block">Currently Working</span>
              <span className="font-serif text-2xl font-bold text-blue-800">{currentlyWorkingCount}</span>
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-[#E8DFC8] shadow-xs">
              <span className="text-[10px] uppercase font-bold text-stone-600 block">Completed Shift</span>
              <span className="font-serif text-2xl font-bold text-stone-700">{completedShiftsCount}</span>
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-[#E8DFC8] shadow-xs">
              <span className="text-[10px] uppercase font-bold text-rose-700 block">Absent Today</span>
              <span className="font-serif text-2xl font-bold text-rose-800">{absentTodayCount}</span>
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-[#E8DFC8] shadow-xs">
              <span className="text-[10px] uppercase font-bold text-purple-700 block">On Leave</span>
              <span className="font-serif text-2xl font-bold text-purple-800">{onLeaveTodayCount}</span>
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-[#E8DFC8] shadow-xs">
              <span className="text-[10px] uppercase font-bold text-amber-700 block">Weekly Off</span>
              <span className="font-serif text-2xl font-bold text-amber-800">{weeklyOffTodayCount}</span>
            </div>
          </div>

          {/* Filtering Control Bar */}
          <div className="bg-white p-4 rounded-2xl border border-[#E8DFC8] shadow-xs flex flex-wrap items-center gap-3">
            <div className="flex-1 min-w-[140px]">
              <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Filter by Date</label>
              <input
                type="date"
                value={attDateFilter}
                onChange={(e) => setAttDateFilter(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
              />
            </div>

            <div className="flex-1 min-w-[140px]">
              <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Filter by Employee</label>
              <select
                value={attEmployeeFilter}
                onChange={(e) => setAttEmployeeFilter(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
              >
                <option value="all">All Employees</option>
                {staffUsers.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.specialization || u.role})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1 min-w-[120px]">
              <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Filter by Role</label>
              <select
                value={attRoleFilter}
                onChange={(e) => setAttRoleFilter(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
              >
                <option value="all">All Roles</option>
                <option value="beautician">Beauticians</option>
                <option value="receptionist">Receptionist</option>
                <option value="cleaning">Cleaning Staff</option>
                <option value="manager">Manager</option>
              </select>
            </div>

            <div className="flex-1 min-w-[120px]">
              <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Status</label>
              <select
                value={attStatusFilter}
                onChange={(e) => setAttStatusFilter(e.target.value)}
                className="w-full px-3 py-1.5 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
              >
                <option value="all">All Statuses</option>
                <option value="present">Present / Checked In</option>
                <option value="completed">Shift Completed</option>
                <option value="weekly_off">Weekly Off</option>
                <option value="leave">On Leave</option>
              </select>
            </div>

            {(attDateFilter || attEmployeeFilter !== 'all' || attRoleFilter !== 'all' || attStatusFilter !== 'all') && (
              <button
                onClick={() => {
                  setAttDateFilter('');
                  setAttEmployeeFilter('all');
                  setAttRoleFilter('all');
                  setAttStatusFilter('all');
                }}
                className="self-end px-3 py-1.5 rounded-xl border border-stone-300 text-stone-600 hover:bg-stone-100 text-xs font-semibold"
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Records Table */}
          <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm">
            <h3 className="font-serif font-bold text-base text-stone-900 mb-4">
              Staff Attendance Ledger
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-[#E8DFC8] text-stone-400 uppercase font-semibold">
                    <th className="py-2.5">Staff Member</th>
                    <th className="py-2.5">Role</th>
                    <th className="py-2.5">Date</th>
                    <th className="py-2.5">Check In</th>
                    <th className="py-2.5">Check Out</th>
                    <th className="py-2.5">Working Duration</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3EDE2]">
                  {attendance
                    .filter((rec) => {
                      if (attDateFilter && rec.date !== attDateFilter) return false;
                      if (attEmployeeFilter !== 'all' && rec.userId !== attEmployeeFilter) return false;
                      if (attRoleFilter !== 'all' && rec.role !== attRoleFilter) return false;
                      if (attStatusFilter !== 'all') {
                        if (attStatusFilter === 'completed' && !rec.checkOut) return false;
                        if (attStatusFilter === 'present' && rec.status !== 'present') return false;
                        if (attStatusFilter === 'weekly_off' && rec.status !== 'weekly_off') return false;
                        if (attStatusFilter === 'leave' && rec.status !== 'leave') return false;
                      }
                      return true;
                    })
                    .map((rec) => (
                      <tr key={rec.id} className="hover:bg-[#FAF7F2]">
                        <td className="py-3 font-bold text-stone-900">{rec.userName}</td>
                        <td className="py-3 text-stone-500 uppercase">{rec.role}</td>
                        <td className="py-3 text-stone-600 font-semibold">{rec.date}</td>
                        <td className="py-3 text-stone-800 font-mono">{rec.checkIn || '--'}</td>
                        <td className="py-3 text-stone-800 font-mono">{rec.checkOut || '--'}</td>
                        <td className="py-3 text-stone-600 font-mono">{rec.workingDuration || '--'}</td>
                        <td className="py-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                              rec.checkOut
                                ? 'bg-stone-100 text-stone-700'
                                : rec.checkIn
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {rec.checkOut ? 'Shift Completed' : rec.status.replace('_', ' ')}
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Staff Review / Recommendation Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg bg-white rounded-2xl p-6 border border-[#E8DFC8] shadow-2xl">
            <h4 className="font-serif font-bold text-lg text-stone-900 mb-1">
              Create Formal Staff Performance Appraisal
            </h4>
            <p className="text-xs text-stone-500 mb-4">
              Recommendations for Salary Increment & Termination require CEO Radhika Singhania sign-off.
            </p>

            <form onSubmit={handleCreateReview} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Employee</label>
                <select
                  value={reviewEmployeeId}
                  onChange={(e) => setReviewEmployeeId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                >
                  {staffUsers.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.specialization || u.role})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Appraisal Type
                </label>
                <select
                  value={reviewType}
                  onChange={(e) => setReviewType(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                >
                  <option value="appreciation">Appreciation (Star Employee / Recognition)</option>
                  <option value="warning">Performance Warning (Lateness / Policy)</option>
                  <option value="salary_increment">Salary Increment Recommendation (Requires CEO Approval)</option>
                  <option value="termination_recommendation">Termination Recommendation (Requires CEO Approval)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="e.g. 15% Senior Specialist Salary & Commission Increment"
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Rationale & Observations</label>
                <textarea
                  rows={3}
                  required
                  value={reviewReason}
                  onChange={(e) => setReviewReason(e.target.value)}
                  placeholder="Document client satisfaction, revenue, attendance adherence..."
                  className="w-full p-3 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Evidence / Metrics</label>
                <input
                  type="text"
                  value={reviewEvidence}
                  onChange={(e) => setReviewEvidence(e.target.value)}
                  placeholder="e.g. 140 diode laser sessions, 98% positive reviews"
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="px-4 py-2 text-xs text-stone-600 hover:bg-stone-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase rounded-lg shadow-sm"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Restock Inventory Modal */}
      {restockItemId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-sm bg-white rounded-2xl p-6 border border-[#E8DFC8] shadow-2xl">
            <h4 className="font-serif font-bold text-base text-stone-900 mb-2">
              Restock Salon Consumable
            </h4>
            <div className="mb-4">
              <label className="block text-xs font-semibold text-stone-600 mb-1">
                Quantity to Add Units
              </label>
              <input
                type="number"
                min="1"
                value={restockQty}
                onChange={(e) => setRestockQty(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm text-stone-900"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setRestockItemId(null)}
                className="px-4 py-2 text-xs text-stone-600 hover:bg-stone-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleRestock}
                className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase rounded-lg shadow-sm"
              >
                Confirm Restock
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
