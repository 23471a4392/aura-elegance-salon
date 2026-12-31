import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Appointment, LeaveRequest } from '../../types';
import {
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  Play,
  Check,
  FileEdit,
  AlertTriangle,
  Award,
  DollarSign,
  Users,
  Sparkles,
  ArrowRight,
  LogIn,
  LogOut
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SpecialistStationSuite } from './SpecialistStationSuite';

interface BeauticianDashboardProps {
  onOpenLeaveModal?: () => void;
}

export const BeauticianDashboard: React.FC<BeauticianDashboardProps> = () => {
  const {
    currentUser,
    appointments,
    attendance,
    leaves,
    checkIn,
    checkOut,
    acceptBooking,
    rejectBooking,
    markCustomerArrived,
    startService,
    completeService,
    applyLeave,
  } = useApp();

  if (!currentUser) return null;

  const [activeTab, setActiveTab] = useState<'appointments' | 'attendance' | 'leave' | 'earnings' | 'specialist_terminal'>('specialist_terminal');
  const [rejectModalAptId, setRejectModalAptId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [serviceNotesAptId, setServiceNotesAptId] = useState<string | null>(null);
  const [serviceNotes, setServiceNotes] = useState('');

  // Leave Form State
  const [leaveType, setLeaveType] = useState<LeaveRequest['leaveType']>('Casual');
  const [leaveFrom, setLeaveFrom] = useState('');
  const [leaveTo, setLeaveTo] = useState('');
  const [leaveReason, setLeaveReason] = useState('');
  const [leaveMessage, setLeaveMessage] = useState<{ text: string; error: boolean } | null>(null);

  // Filter appointments for this beautician
  const myAppointments = appointments.filter((a) => a.beauticianId === currentUser.id);

  const pendingRequests = myAppointments.filter((a) => a.status === 'pending');
  const activeAppointments = myAppointments.filter(
    (a) =>
      a.status === 'accepted' ||
      a.status === 'customer_arrived' ||
      a.status === 'in_progress'
  );
  const completedAppointments = myAppointments.filter((a) => a.status === 'completed');

  // Today's attendance
  const todayStr = new Date().toISOString().split('T')[0];
  const todayAttendance = attendance.find(
    (a) => a.userId === currentUser.id && a.date === todayStr
  );

  // My leaves
  const myLeaves = leaves.filter((l) => l.employeeId === currentUser.id);

  // Earnings calculation
  const commissionRate = currentUser.commissionRate || 15;
  const totalRevenueGenerated = completedAppointments.reduce(
    (sum, a) => sum + a.servicePrice,
    0
  );
  const totalCommissionEarned = Math.round(
    totalRevenueGenerated * (commissionRate / 100)
  );

  const handleApplyLeave = (e: React.FormEvent) => {
    e.preventDefault();
    setLeaveMessage(null);

    const res = applyLeave({
      employeeId: currentUser.id,
      leaveType,
      fromDate: leaveFrom,
      toDate: leaveTo,
      reason: leaveReason,
    });

    if (!res.success) {
      setLeaveMessage({ text: res.message, error: true });
    } else {
      setLeaveMessage({ text: res.message, error: false });
      setLeaveReason('');
      setLeaveFrom('');
      setLeaveTo('');
    }
  };

  const handleCompleteService = (aptId: string) => {
    completeService(aptId, serviceNotes);
    setServiceNotesAptId(null);
    setServiceNotes('');
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#8C2D4A', '#D4AF37'],
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Specialist Profile & Attendance Punch Bar */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFC8] shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-20 h-20 rounded-2xl object-cover border-2 border-[#8C2D4A] shadow-md"
          />
          <div>
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#8C2D4A] text-white text-[11px] font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3 h-3" /> {currentUser.specialization || 'Master Specialist'}
            </div>
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              {currentUser.name}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 mt-1">
              <span>Shift: {currentUser.shiftHours}</span>
              <span>•</span>
              <span>Commission: {currentUser.commissionRate}% per treatment</span>
              <span>•</span>
              <span className="text-[#8C2D4A] font-semibold">Rating: {currentUser.rating}★</span>
            </div>
          </div>
        </div>

        {/* Real Attendance Action Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3 bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFC8]">
          <div className="text-center sm:text-left pr-2">
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block">
              Today's Attendance
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  todayAttendance?.checkOut
                    ? 'bg-stone-500'
                    : todayAttendance?.checkIn
                    ? 'bg-emerald-500'
                    : 'bg-amber-500 animate-pulse'
                }`}
              />
              <span className="font-bold text-xs text-stone-800">
                {todayAttendance?.checkOut
                  ? `Shift Complete (${todayAttendance.workingDuration || 'Concluded'})`
                  : todayAttendance?.checkIn
                  ? `Checked In at ${todayAttendance.checkIn}`
                  : 'Not Checked In Yet'}
              </span>
            </div>
            {todayAttendance?.checkIn && (
              <span className="text-[10px] text-stone-500 block mt-0.5">
                In: {todayAttendance.checkIn} {todayAttendance.checkOut ? `• Out: ${todayAttendance.checkOut}` : ''}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {!todayAttendance?.checkIn ? (
              <button
                onClick={() => checkIn(currentUser.id)}
                className="flex items-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs transition-all"
              >
                <LogIn className="w-3.5 h-3.5" />
                Check In
              </button>
            ) : !todayAttendance?.checkOut ? (
              <button
                onClick={() => checkOut(currentUser.id)}
                className="flex items-center gap-1.5 px-4 py-2 bg-stone-800 hover:bg-stone-900 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs transition-all"
              >
                <LogOut className="w-3.5 h-3.5" />
                Check Out
              </button>
            ) : (
              <span className="px-3 py-1.5 bg-stone-100 text-stone-600 rounded-lg text-xs font-semibold">
                Shift Concluded
              </span>
            )}
          </div>
        </div>
      </div>

      {/* KPI Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Pending Requests</span>
            <AlertTriangle className="w-4 h-4 text-amber-500" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {pendingRequests.length}
          </div>
          <p className="text-[11px] text-stone-500 mt-1">Requires your accept/reject</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Today's Schedule</span>
            <Calendar className="w-4 h-4 text-[#8C2D4A]" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {activeAppointments.length}
          </div>
          <p className="text-[11px] text-stone-500 mt-1">Confirmed / In progress</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Completed Treatments</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {completedAppointments.length}
          </div>
          <p className="text-[11px] text-stone-500 mt-1">Finished sessions</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E8DFC8] shadow-xs">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Commission Earned</span>
            <DollarSign className="w-4 h-4 text-[#D4AF37]" />
          </div>
          <div className="font-serif text-2xl font-bold text-[#8C2D4A]">
            ₹{totalCommissionEarned.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-stone-500 mt-1">{commissionRate}% of ₹{totalRevenueGenerated.toLocaleString('en-IN')}</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 mb-6 overflow-x-auto">
        {[
          { id: 'specialist_terminal', label: 'Clinical Station & Diagnostics Suite' },
          { id: 'appointments', label: `My Appointments (${myAppointments.length})` },
          { id: 'attendance', label: 'Attendance History' },
          { id: 'leave', label: `Leave Management (${myLeaves.length})` },
          { id: 'earnings', label: 'Earnings & Performance' },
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

      {/* TAB 0: CLINICAL STATION SUITE */}
      {activeTab === 'specialist_terminal' && <SpecialistStationSuite specialistId={currentUser.id} />}

      {/* TAB 1: APPOINTMENTS WORKFLOW */}
      {activeTab === 'appointments' && (
        <div className="space-y-6">
          {/* SECTION: Pending Requests (Targeted notification action) */}
          {pendingRequests.length > 0 && (
            <div className="bg-amber-50/70 p-6 rounded-2xl border border-amber-200">
              <h3 className="font-serif font-bold text-base text-amber-900 mb-1 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-700" />
                Action Required: New Appointment Booking Requests ({pendingRequests.length})
              </h3>
              <p className="text-xs text-amber-800 mb-4">
                These clients specifically requested your specialization. Accept to confirm or reject with a reason.
              </p>

              <div className="space-y-3">
                {pendingRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-4 bg-white rounded-xl border border-amber-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm text-stone-900">{req.customerName}</span>
                        <span className="text-xs text-stone-500 font-mono">({req.customerPhone})</span>
                      </div>
                      <p className="text-xs font-semibold text-[#8C2D4A]">{req.serviceName}</p>
                      <div className="flex items-center gap-3 text-xs text-stone-500 mt-1">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" /> {req.date} at {req.timeSlot}
                        </span>
                        <span>•</span>
                        <span>Duration: {req.serviceDuration} mins</span>
                      </div>
                      {req.specialRequest && (
                        <p className="text-[11px] text-stone-600 mt-2 italic bg-[#FAF7F2] p-2 rounded-lg border border-[#E8DFC8]">
                          "{req.specialRequest}"
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => acceptBooking(req.id)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs transition-all"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Accept
                      </button>
                      <button
                        onClick={() => setRejectModalAptId(req.id)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-white border border-rose-300 text-rose-700 hover:bg-rose-50 text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION: Active Service Queue with Start Service -> Complete Service */}
          <div>
            <h3 className="font-serif font-bold text-lg text-stone-900 mb-4">
              Active Service Queue & Daily Workflow
            </h3>

            {activeAppointments.length === 0 && pendingRequests.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-2xl border border-[#E8DFC8]">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
                <p className="font-serif font-bold text-base text-stone-800">
                  No active appointments in queue right now
                </p>
                <p className="text-xs text-stone-500">
                  New confirmed customer bookings will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {activeAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className={`p-6 rounded-2xl border shadow-sm transition-all bg-white ${
                      apt.status === 'in_progress'
                        ? 'border-amber-400 ring-2 ring-amber-400/20'
                        : 'border-[#E8DFC8]'
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1.5">
                          {apt.status === 'accepted' && (
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                              Appointment Confirmed
                            </span>
                          )}
                          {apt.status === 'customer_arrived' && (
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-purple-800 animate-pulse">
                              Customer Arrived in Waiting Lobby
                            </span>
                          )}
                          {apt.status === 'in_progress' && (
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500 text-white animate-pulse">
                              ⚡ Treatment In Progress
                            </span>
                          )}
                          <span className="text-xs text-stone-400 font-mono">#{apt.id}</span>
                        </div>

                        <h4 className="font-serif text-lg font-bold text-stone-900">
                          {apt.customerName}
                        </h4>
                        <p className="text-xs font-semibold text-[#8C2D4A] mt-0.5">
                          {apt.serviceName} (₹{apt.servicePrice.toLocaleString('en-IN')})
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 mt-2">
                          <span>Phone: {apt.customerPhone}</span>
                          <span>•</span>
                          <span>Time: {apt.timeSlot}</span>
                          <span>•</span>
                          <span>Duration: {apt.serviceDuration} mins</span>
                        </div>

                        {apt.specialRequest && (
                          <div className="mt-3 p-2.5 bg-[#FAF7F2] rounded-lg border border-[#E8DFC8] text-xs text-stone-600">
                            <span className="font-semibold text-stone-800">Client Allergy / Request: </span>
                            {apt.specialRequest}
                          </div>
                        )}

                        {apt.notes && (
                          <div className="mt-2 text-xs text-stone-500">
                            <span className="font-semibold">Consultation Notes: </span> {apt.notes}
                          </div>
                        )}
                      </div>

                      {/* Complete Service Workflow Buttons */}
                      <div className="flex flex-wrap md:flex-col gap-2 shrink-0 justify-center">
                        {apt.status === 'accepted' && (
                          <button
                            onClick={() => markCustomerArrived(apt.id)}
                            className="px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold rounded-xl transition-all shadow-xs"
                          >
                            Mark Customer Arrived
                          </button>
                        )}

                        {apt.status === 'customer_arrived' && (
                          <button
                            onClick={() => startService(apt.id)}
                            className="flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            Start Service
                          </button>
                        )}

                        {apt.status === 'in_progress' && (
                          <div className="space-y-2">
                            <button
                              onClick={() => setServiceNotesAptId(apt.id)}
                              className="w-full flex items-center justify-center gap-1 px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium rounded-lg"
                            >
                              <FileEdit className="w-3 h-3" />
                              Add Service Notes
                            </button>

                            <button
                              onClick={() => handleCompleteService(apt.id)}
                              className="w-full flex items-center justify-center gap-1.5 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all"
                            >
                              <Check className="w-4 h-4" />
                              Complete Service
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: ATTENDANCE HISTORY */}
      {activeTab === 'attendance' && (
        <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm">
          <h3 className="font-serif font-bold text-base text-stone-900 mb-4">
            Specialist Attendance Log
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-[#E8DFC8] text-stone-400 uppercase font-semibold">
                  <th className="py-2.5">Date</th>
                  <th className="py-2.5">Check In</th>
                  <th className="py-2.5">Check Out</th>
                  <th className="py-2.5">Working Duration</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EDE2]">
                {attendance
                  .filter((a) => a.userId === currentUser.id)
                  .map((rec) => (
                    <tr key={rec.id}>
                      <td className="py-3 font-semibold text-stone-900">{rec.date}</td>
                      <td className="py-3 text-stone-600">{rec.checkIn || '--'}</td>
                      <td className="py-3 text-stone-600">{rec.checkOut || '--'}</td>
                      <td className="py-3 text-stone-600 font-mono">{rec.workingDuration || '--'}</td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800">
                          {rec.status}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: LEAVE APPLICATION & APPROVAL STATUS */}
      {activeTab === 'leave' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Apply Leave Form */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm">
            <h3 className="font-serif font-bold text-base text-stone-900 mb-1">
              Apply for Leave
            </h3>
            <p className="text-xs text-stone-500 mb-4">
              Rule: Leave must normally be applied at least 1 day prior to the leave start date.
            </p>

            {leaveMessage && (
              <div
                className={`p-3 rounded-xl mb-4 text-xs ${
                  leaveMessage.error
                    ? 'bg-rose-50 border border-rose-200 text-rose-800'
                    : 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                }`}
              >
                {leaveMessage.text}
              </div>
            )}

            <form onSubmit={handleApplyLeave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Leave Type *
                </label>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                >
                  <option value="Casual">Casual Leave</option>
                  <option value="Sick">Sick Leave</option>
                  <option value="Earned">Earned Privilege Leave</option>
                  <option value="Emergency">Emergency Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">
                    From Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={leaveFrom}
                    onChange={(e) => setLeaveFrom(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">
                    To Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={leaveFrom || new Date().toISOString().split('T')[0]}
                    value={leaveTo}
                    onChange={(e) => setLeaveTo(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Reason for Leave *
                </label>
                <textarea
                  rows={3}
                  required
                  value={leaveReason}
                  onChange={(e) => setLeaveReason(e.target.value)}
                  placeholder="Provide context for Salon Manager Rajesh Kumar..."
                  className="w-full p-3 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs transition-all"
              >
                Submit Leave Application
              </button>
            </form>
          </div>

          {/* Leave History Table */}
          <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm">
            <h3 className="font-serif font-bold text-base text-stone-900 mb-4">
              Leave History & Approvals
            </h3>

            {myLeaves.length === 0 ? (
              <p className="text-xs text-stone-400 py-8 text-center">No leave requests submitted.</p>
            ) : (
              <div className="space-y-3">
                {myLeaves.map((lv) => (
                  <div
                    key={lv.id}
                    className="p-4 rounded-xl border border-[#E8DFC8] bg-[#FAF7F2] flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-xs text-stone-900">
                          {lv.leaveType} Leave ({lv.daysCount || 1} day{(lv.daysCount || 1) > 1 ? 's' : ''})
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            lv.status === 'approved'
                              ? 'bg-emerald-100 text-emerald-800'
                              : lv.status === 'rejected'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {lv.status}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600">
                        {lv.fromDate} to {lv.toDate}
                      </p>
                      <p className="text-[11px] text-stone-500 italic mt-1">"{lv.reason}"</p>
                      {lv.managerNote && (
                        <p className="text-[11px] text-purple-900 font-medium mt-1">
                          Manager Note: {lv.managerNote}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: EARNINGS & COMPLETED SERVICES */}
      {activeTab === 'earnings' && (
        <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#F3EDE2]">
            <div>
              <h3 className="font-serif font-bold text-base text-stone-900">
                Completed Treatments & Commissions
              </h3>
              <p className="text-xs text-stone-500">
                Performance breakdown for {currentUser.name}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-stone-400">Total Payout:</span>
              <div className="text-xl font-bold text-[#8C2D4A]">
                ₹{totalCommissionEarned.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {completedAppointments.map((apt) => (
              <div
                key={apt.id}
                className="p-4 rounded-xl border border-[#E8DFC8] bg-[#FAF7F2] flex items-center justify-between"
              >
                <div>
                  <h4 className="font-bold text-xs text-stone-900">{apt.customerName}</h4>
                  <p className="text-xs text-stone-600">{apt.serviceName}</p>
                  <p className="text-[11px] text-stone-400">Completed on {apt.date}</p>
                </div>
                <div className="text-right">
                  <div className="text-xs font-semibold text-stone-800">
                    ₹{apt.servicePrice.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[11px] text-emerald-700 font-bold">
                    Commission ({commissionRate}%): +₹
                    {Math.round(apt.servicePrice * (commissionRate / 100)).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reject Booking Modal */}
      {rejectModalAptId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 border border-[#E8DFC8] shadow-2xl">
            <h4 className="font-serif font-bold text-base text-stone-900 mb-2">
              Decline Appointment Request
            </h4>
            <p className="text-xs text-stone-500 mb-4">
              Please share a brief reason so our concierge can reschedule the client.
            </p>
            <textarea
              rows={3}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="e.g. Schedule fully booked for diode calibration..."
              className="w-full p-3 rounded-xl border border-stone-300 text-xs text-stone-900 mb-4"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setRejectModalAptId(null)}
                className="px-4 py-2 text-xs text-stone-600 hover:bg-stone-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  rejectBooking(rejectModalAptId, rejectReason);
                  setRejectModalAptId(null);
                  setRejectReason('');
                }}
                className="px-4 py-2 bg-rose-700 text-white text-xs font-bold uppercase rounded-lg"
              >
                Confirm Reject
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Service Notes Modal */}
      {serviceNotesAptId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 border border-[#E8DFC8] shadow-2xl">
            <h4 className="font-serif font-bold text-base text-stone-900 mb-2">
              Add Treatment Notes
            </h4>
            <textarea
              rows={4}
              value={serviceNotes}
              onChange={(e) => setServiceNotes(e.target.value)}
              placeholder="Record diode laser joule settings, hair color code, client skin response, etc..."
              className="w-full p-3 rounded-xl border border-stone-300 text-xs text-stone-900 mb-4"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setServiceNotesAptId(null)}
                className="px-4 py-2 text-xs text-stone-600 hover:bg-stone-100 rounded-lg"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
