import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StaffReview } from '../../types';
import {
  TrendingUp,
  DollarSign,
  Users,
  Award,
  Calendar,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Star,
  ShoppingBag,
  Sparkles,
  Layers,
  PieChart,
  BarChart3,
  Check,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';

import { CeoExecutiveSuite } from './CeoExecutiveSuite';

export const CeoDashboard: React.FC = () => {
  const {
    currentUser,
    users,
    services,
    appointments,
    bills,
    orders,
    feedbacks,
    staffReviews,
    leaves,
    attendance,
    ceoApproveReview,
    ceoRejectReview,
  } = useApp();

  if (!currentUser) return null;

  const [activeTab, setActiveTab] = useState<'executive' | 'financial' | 'analytics' | 'staff' | 'feedback' | 'enterprise_suite'>('enterprise_suite');
  const [decisionNote, setDecisionNote] = useState('');
  const [activeReviewAction, setActiveReviewAction] = useState<{ id: string; type: 'approve' | 'reject' } | null>(null);

  // Financial Computations
  const paidBills = bills.filter((b) => b.status === 'paid');
  const serviceRevenue = paidBills.reduce(
    (sum, b) =>
      sum +
      b.items
        .filter((i) => i.type === 'service')
        .reduce((s, item) => s + item.price * item.quantity, 0),
    0
  );
  const retailProductRevenue = orders.reduce((sum, o) => sum + o.grandTotal, 0) +
    paidBills.reduce(
      (sum, b) =>
        sum +
        b.items
          .filter((i) => i.type === 'product')
          .reduce((s, item) => s + item.price * item.quantity, 0),
      0
    );

  const totalGrossRevenue = serviceRevenue + retailProductRevenue;
  const totalDiscountsGiven = paidBills.reduce((sum, b) => sum + b.discountAmount, 0);
  const netRevenue = totalGrossRevenue;

  // Average bill value
  const avgBillValue = paidBills.length > 0 ? Math.round(totalGrossRevenue / paidBills.length) : 0;

  // Staff Breakdown
  const beauticians = users.filter((u) => u.role === 'beautician');
  const receptionists = users.filter((u) => u.role === 'receptionist');
  const managers = users.filter((u) => u.role === 'manager');
  const cleaningStaff = users.filter((u) => u.role === 'cleaning');

  // Attendance Monitoring metrics (Requirement 18)
  const todayStr = new Date().toISOString().split('T')[0];
  const staffUsers = users.filter((u) => u.role !== 'customer');
  const totalStaffCount = staffUsers.length;
  const presentTodayCount = attendance.filter((a) => a.date === todayStr && a.checkIn).length;
  const onLeaveCount = leaves.filter(
    (l) => l.status === 'approved' && todayStr >= l.fromDate && todayStr <= l.toDate
  ).length;
  const currentDayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const weeklyOffCount = staffUsers.filter(
    (u) => u.workingDays && !u.workingDays.includes(currentDayName)
  ).length;
  const absentCount = Math.max(0, totalStaffCount - presentTodayCount - onLeaveCount - weeklyOffCount);

  const beauticiansPresent = attendance.filter(
    (a) => a.date === todayStr && a.role === 'beautician' && a.checkIn
  ).length;
  const cleaningPresent = attendance.filter(
    (a) => a.date === todayStr && a.role === 'cleaning' && a.checkIn
  ).length;
  const receptionistPresent = attendance.filter(
    (a) => a.date === todayStr && a.role === 'receptionist' && a.checkIn
  ).length;
  const managerAttendance = attendance.find(
    (a) => a.date === todayStr && a.role === 'manager'
  );

  // CEO Approval Queue (Salary Increments & Termination recommendations)
  const pendingCeoApprovals = staffReviews.filter((r) => r.status === 'pending_ceo');

  // Feedback Metrics
  const avgRating = feedbacks.length > 0
    ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
    : '5.0';
  const positiveFeedbacks = feedbacks.filter((f) => f.rating >= 4);
  const totalComplaints = feedbacks.filter((f) => f.isComplaint);
  const resolvedComplaints = feedbacks.filter((f) => f.isComplaint && f.complaintStatus === 'resolved');

  const handleDecision = () => {
    if (!activeReviewAction) return;
    if (activeReviewAction.type === 'approve') {
      ceoApproveReview(activeReviewAction.id, decisionNote || 'Approved by Executive CEO');
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
      });
    } else {
      ceoRejectReview(activeReviewAction.id, decisionNote || 'Declined upon executive review');
    }
    setActiveReviewAction(null);
    setDecisionNote('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* CEO Executive Banner */}
      <div className="bg-gradient-to-r from-[#2D2422] via-[#1E1917] to-[#2D2422] rounded-3xl p-6 sm:p-8 text-[#F3EDE2] shadow-xl border border-stone-800 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37] text-stone-900 text-[11px] font-bold uppercase tracking-wider mb-2">
            <Award className="w-3.5 h-3.5" /> Founder & Executive Directorate
          </div>
          <h2 className="font-serif text-3xl font-bold text-white">
            {currentUser.name} • Executive Cockpit
          </h2>
          <p className="text-xs text-stone-300 mt-1">
            Real-time business performance intelligence aggregated from Salon Operations.
          </p>
        </div>

        {pendingCeoApprovals.length > 0 && (
          <div className="bg-[#8C2D4A] p-4 rounded-2xl border border-[#D4AF37]/40 text-left">
            <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-wider block">
              Pending Executive Sign-Off
            </span>
            <span className="font-serif text-lg font-bold text-white">
              {pendingCeoApprovals.length} Action{pendingCeoApprovals.length > 1 ? 's' : ''} Required
            </span>
            <p className="text-[11px] text-stone-200 mt-0.5">
              Salary increment & staff recommendations awaiting your approval.
            </p>
          </div>
        )}
      </div>

      {/* High-Level Enterprise KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Net Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            ₹{netRevenue.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-stone-500 mt-1">
            Service: ₹{serviceRevenue.toLocaleString('en-IN')} • Retail: ₹{retailProductRevenue.toLocaleString('en-IN')}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Average Ticket Size</span>
            <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            ₹{avgBillValue.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-stone-500 mt-1">Per transaction average</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Customer Satisfaction</span>
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {avgRating}★ / 5.0
          </div>
          <p className="text-[11px] text-stone-500 mt-1">
            {positiveFeedbacks.length} positive ratings ({resolvedComplaints.length}/{totalComplaints.length} complaints resolved)
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Staff Efficiency</span>
            <Users className="w-4 h-4 text-[#8C2D4A]" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {users.filter((u) => u.role !== 'customer').length} Total Staff
          </div>
          <p className="text-[11px] text-stone-500 mt-1">
            {beauticians.length} specialists • {cleaningStaff.length} hygiene • {receptionists.length} front desk
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 mb-6 overflow-x-auto">
        {[
          { id: 'enterprise_suite', label: '5-Branch Multi-Sanctuary Intelligence' },
          { id: 'executive', label: 'Daily Business Summary' },
          { id: 'financial', label: 'Financial Analytics' },
          { id: 'analytics', label: 'Service & Treatment Analytics' },
          { id: 'staff', label: `Staff Oversight & Approvals (${pendingCeoApprovals.length})` },
          { id: 'feedback', label: 'Reputation & Feedback' },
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

      {/* TAB 0: ENTERPRISE SUITE */}
      {activeTab === 'enterprise_suite' && <CeoExecutiveSuite />}

      {/* TAB 1: DAILY BUSINESS SUMMARY */}
      {activeTab === 'executive' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-3">
              <h4 className="font-serif font-bold text-base text-stone-900">
                Salon Operations Volume
              </h4>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-[#F3EDE2]">
                  <span className="text-stone-500">Total Bookings Scheduled:</span>
                  <span className="font-bold text-stone-800">{appointments.length}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F3EDE2]">
                  <span className="text-stone-500">Completed Treatments:</span>
                  <span className="font-bold text-emerald-700">
                    {appointments.filter((a) => a.status === 'completed').length}
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F3EDE2]">
                  <span className="text-stone-500">Active In-Progress Sessions:</span>
                  <span className="font-bold text-amber-600">
                    {appointments.filter((a) => a.status === 'in_progress').length}
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F3EDE2]">
                  <span className="text-stone-500">Cancellations / No-Shows:</span>
                  <span className="font-bold text-rose-600">
                    {appointments.filter((a) => a.status === 'cancelled' || a.status === 'rejected').length}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-3">
              <h4 className="font-serif font-bold text-base text-stone-900">
                Revenue Streams Split
              </h4>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-[#F3EDE2]">
                  <span className="text-stone-500">Salon Service Revenue:</span>
                  <span className="font-bold text-stone-800">₹{serviceRevenue.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F3EDE2]">
                  <span className="text-stone-500">E-Commerce & Retail Products:</span>
                  <span className="font-bold text-stone-800">₹{retailProductRevenue.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F3EDE2]">
                  <span className="text-stone-500">Client Privilege Discounts:</span>
                  <span className="font-bold text-emerald-700">-₹{totalDiscountsGiven.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F3EDE2]">
                  <span className="text-stone-500">Net Business Margin:</span>
                  <span className="font-bold text-[#8C2D4A]">₹{netRevenue.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-serif font-bold text-base text-stone-900">
                  Staff Attendance & Floor Presence
                </h4>
                <span className="text-[10px] uppercase font-bold text-stone-400">Live Today</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-[#F3EDE2]">
                  <span className="text-stone-500">Total Salon Staff:</span>
                  <span className="font-bold text-stone-800">{totalStaffCount} Members</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F3EDE2]">
                  <span className="text-stone-500">Present Today:</span>
                  <span className="font-bold text-emerald-700">{presentTodayCount} Checked In</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F3EDE2]">
                  <span className="text-stone-500">Absent / Not Punched:</span>
                  <span className="font-bold text-rose-600">{absentCount}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F3EDE2]">
                  <span className="text-stone-500">On Approved Leave:</span>
                  <span className="font-bold text-purple-700">{onLeaveCount} Staff</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#F3EDE2]">
                  <span className="text-stone-500">Scheduled Weekly Off:</span>
                  <span className="font-bold text-amber-700">{weeklyOffCount} Staff</span>
                </div>
                <div className="pt-2 border-t border-[#F3EDE2] text-[11px] text-stone-600 space-y-1">
                  <div className="flex justify-between">
                    <span>Beauticians Present:</span>
                    <span className="font-bold text-stone-900">{beauticiansPresent} / {beauticians.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cleaning Staff Present:</span>
                    <span className="font-bold text-stone-900">{cleaningPresent} / {cleaningStaff.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Receptionist Desk:</span>
                    <span className="font-bold text-stone-900">{receptionistPresent} / {receptionists.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Salon Manager Status:</span>
                    <span className="font-bold text-emerald-700">Active On Duty</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: FINANCIAL ANALYTICS */}
      {activeTab === 'financial' && (
        <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-6">
          <h3 className="font-serif font-bold text-base text-stone-900">
            Enterprise Financial Ledger & Breakdown
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8]">
              <span className="text-[10px] uppercase font-bold text-stone-400">Total Sales</span>
              <p className="font-serif text-xl font-bold text-stone-900 mt-1">₹{totalGrossRevenue.toLocaleString('en-IN')}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8]">
              <span className="text-[10px] uppercase font-bold text-stone-400">Service Revenue</span>
              <p className="font-serif text-xl font-bold text-[#8C2D4A] mt-1">₹{serviceRevenue.toLocaleString('en-IN')}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8]">
              <span className="text-[10px] uppercase font-bold text-stone-400">Retail Revenue</span>
              <p className="font-serif text-xl font-bold text-[#D4AF37] mt-1">₹{retailProductRevenue.toLocaleString('en-IN')}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8]">
              <span className="text-[10px] uppercase font-bold text-stone-400">Total GST Collected</span>
              <p className="font-serif text-xl font-bold text-stone-700 mt-1">
                ₹{paidBills.reduce((s, b) => s + b.taxAmount, 0).toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto pt-4">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-[#E8DFC8] text-stone-400 uppercase font-semibold">
                  <th className="py-2.5">Invoice #</th>
                  <th className="py-2.5">Customer</th>
                  <th className="py-2.5">Type</th>
                  <th className="py-2.5">Subtotal</th>
                  <th className="py-2.5">Tax (GST)</th>
                  <th className="py-2.5">Total Amount</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EDE2]">
                {bills.map((b) => (
                  <tr key={b.id}>
                    <td className="py-3 font-bold text-[#8C2D4A]">{b.invoiceNumber}</td>
                    <td className="py-3 font-semibold text-stone-900">{b.customerName}</td>
                    <td className="py-3 text-stone-500">{b.items[0]?.name || 'Salon Treatment'}</td>
                    <td className="py-3 text-stone-600">₹{b.subtotal.toLocaleString('en-IN')}</td>
                    <td className="py-3 text-stone-600">₹{b.taxAmount.toLocaleString('en-IN')}</td>
                    <td className="py-3 font-bold text-stone-900">₹{b.grandTotal.toLocaleString('en-IN')}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${b.status === 'paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: SERVICE & TREATMENT ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-base text-stone-900">
              Most Booked Signature Services
            </h3>
            <div className="space-y-3">
              {services
                .filter((s) => s.isPopular)
                .slice(0, 5)
                .map((s, idx) => (
                  <div key={s.id} className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFC8] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-[#8C2D4A] uppercase">#{idx + 1} Best Seller</span>
                      <h5 className="font-bold text-xs text-stone-900">{s.name}</h5>
                      <span className="text-[11px] text-stone-500">{s.category} • {s.durationMinutes} mins</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-sm text-[#8C2D4A]">₹{s.price.toLocaleString('en-IN')}</div>
                      <span className="text-[10px] text-stone-400">{s.reviewsCount} bookings</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-base text-stone-900">
              Specialist Revenue Contribution
            </h3>
            <div className="space-y-3">
              {beauticians.map((b) => {
                const comp = appointments.filter((a) => a.beauticianId === b.id && a.status === 'completed');
                const rev = comp.reduce((sum, a) => sum + a.servicePrice, 0);

                return (
                  <div key={b.id} className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFC8] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={b.avatar} alt={b.name} className="w-10 h-10 rounded-full object-cover border border-[#D4AF37]" />
                      <div>
                        <h5 className="font-bold text-xs text-stone-900">{b.name}</h5>
                        <p className="text-[11px] text-[#8C2D4A]">{b.specialization}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-xs text-stone-900">₹{rev.toLocaleString('en-IN')}</div>
                      <span className="text-[10px] text-stone-400">{comp.length} treatments</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: STAFF OVERSIGHT & CEO APPROVAL QUEUE */}
      {activeTab === 'staff' && (
        <div className="space-y-6">
          {/* Executive Sign-Off Section */}
          <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#F3EDE2]">
              <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-[#8C2D4A]" />
                Executive Approval Queue (Increments & Terminations)
              </h3>
              <span className="text-xs text-stone-500">Requires CEO Sign-Off</span>
            </div>

            {pendingCeoApprovals.length === 0 ? (
              <div className="py-8 text-center text-stone-400 text-xs">
                <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-500 mb-1" />
                No recommendations currently pending executive approval.
              </div>
            ) : (
              <div className="space-y-4">
                {pendingCeoApprovals.map((item) => (
                  <div key={item.id} className="p-5 rounded-xl border border-purple-200 bg-purple-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm text-stone-900">{item.title}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-[#8C2D4A] text-white">
                          {item.type.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-xs text-stone-700 font-medium">Employee: {item.employeeName} ({item.employeeRole})</p>
                      <p className="text-xs text-stone-600 mt-1 italic">"{item.reason}"</p>
                      {item.evidence && <p className="text-[11px] text-stone-500 mt-1">Evidence: {item.evidence}</p>}
                      <p className="text-[10px] text-stone-400 mt-1">Recommended By: {item.recommendedBy}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setActiveReviewAction({ id: item.id, type: 'approve' })}
                        className="flex items-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs transition-all"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Approve
                      </button>
                      <button
                        onClick={() => setActiveReviewAction({ id: item.id, type: 'reject' })}
                        className="flex items-center gap-1.5 px-4 py-2 bg-white border border-rose-300 text-rose-700 hover:bg-rose-50 text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
                      >
                        <X className="w-3.5 h-3.5" />
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* All Staff List */}
          <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm">
            <h3 className="font-serif font-bold text-base text-stone-900 mb-4">
              All Salon Personnel Directory
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {users
                .filter((u) => u.role !== 'customer')
                .map((u) => (
                  <div key={u.id} className="p-4 bg-[#FAF7F2] rounded-xl border border-[#E8DFC8] flex items-center gap-3">
                    <img src={u.avatar} alt={u.name} className="w-12 h-12 rounded-full object-cover border border-[#D4AF37]" />
                    <div className="flex-1 min-w-0">
                      <h5 className="font-bold text-xs text-stone-900 truncate">{u.name}</h5>
                      <span className="text-[10px] uppercase font-bold text-[#8C2D4A]">{u.role}</span>
                      {u.specialization && <p className="text-[10px] text-stone-500 truncate">{u.specialization}</p>}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: REPUTATION & FEEDBACK */}
      {activeTab === 'feedback' && (
        <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#F3EDE2]">
            <div>
              <h3 className="font-serif font-bold text-base text-stone-900">
                Brand Reputation & Client Sentiments
              </h3>
              <p className="text-xs text-stone-500">
                Monitored by Founder & CEO Radhika Singhania
              </p>
            </div>
            <div className="flex items-center gap-1 text-amber-500 font-bold text-lg">
              <Star className="w-5 h-5 fill-current" />
              <span>{avgRating} / 5.0</span>
            </div>
          </div>

          <div className="space-y-3">
            {feedbacks.map((fb) => (
              <div key={fb.id} className="p-4 bg-[#FAF7F2] rounded-xl border border-[#E8DFC8] space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-stone-900">{fb.customerName}</span>
                    <div className="flex items-center text-amber-400 text-xs">
                      {[...Array(fb.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                  </div>
                  <span className="text-[10px] text-stone-400">{fb.date}</span>
                </div>
                <p className="text-xs text-stone-700 italic">"{fb.comment}"</p>
                <div className="text-[10px] text-stone-400 pt-1">
                  Treatment: {fb.serviceName} • Specialist: {fb.beauticianName}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CEO Decision Notes Modal */}
      {activeReviewAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 border border-[#E8DFC8] shadow-2xl">
            <h4 className="font-serif font-bold text-base text-stone-900 mb-2">
              Confirm Executive Decision ({activeReviewAction.type.toUpperCase()})
            </h4>
            <p className="text-xs text-stone-500 mb-4">
              Add optional executive review notes for the salon manager and personnel file.
            </p>
            <textarea
              rows={3}
              value={decisionNote}
              onChange={(e) => setDecisionNote(e.target.value)}
              placeholder="e.g. Approved. Exceptional clinical performance and customer retention."
              className="w-full p-3 rounded-xl border border-stone-300 text-xs text-stone-900 mb-4"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setActiveReviewAction(null)}
                className="px-4 py-2 text-xs text-stone-600 hover:bg-stone-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleDecision}
                className={`px-5 py-2 text-white text-xs font-bold uppercase rounded-lg shadow-sm ${
                  activeReviewAction.type === 'approve'
                    ? 'bg-emerald-700 hover:bg-emerald-800'
                    : 'bg-rose-700 hover:bg-rose-800'
                }`}
              >
                Confirm {activeReviewAction.type}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
