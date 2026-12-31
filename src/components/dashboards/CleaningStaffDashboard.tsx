import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CleaningTask, LeaveRequest } from '../../types';
import {
  Sparkles,
  CheckCircle2,
  Clock,
  Play,
  Check,
  Calendar,
  LogIn,
  LogOut,
  ShieldCheck,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { HygieneCrewSuite } from './HygieneCrewSuite';

export const CleaningStaffDashboard: React.FC = () => {
  const {
    currentUser,
    cleaningTasks,
    attendance,
    leaves,
    checkIn,
    checkOut,
    updateCleaningTaskStatus,
    applyLeave,
  } = useApp();

  if (!currentUser) return null;

  const [activeTab, setActiveTab] = useState<'tasks' | 'attendance' | 'leave' | 'hygiene_suite'>('hygiene_suite');

  // Leave Form
  const [leaveType, setLeaveType] = useState<LeaveRequest['leaveType']>('Earned');
  const [leaveFrom, setLeaveFrom] = useState('');
  const [leaveTo, setLeaveTo] = useState('');
  const [leaveReason, setLeaveReason] = useState('');
  const [leaveNotice, setLeaveNotice] = useState<{ text: string; error: boolean } | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];
  const todayAttendance = attendance.find(
    (a) => a.userId === currentUser.id && a.date === todayStr
  );

  // My Tasks
  const myTasks = cleaningTasks.filter((t) => t.assignedToId === currentUser.id);
  const myLeaves = leaves.filter((l) => l.employeeId === currentUser.id);

  const handleApplyLeave = (e: React.FormEvent) => {
    e.preventDefault();
    setLeaveNotice(null);

    const res = applyLeave({
      employeeId: currentUser.id,
      leaveType,
      fromDate: leaveFrom,
      toDate: leaveTo,
      reason: leaveReason,
    });

    if (!res.success) {
      setLeaveNotice({ text: res.message, error: true });
    } else {
      setLeaveNotice({ text: res.message, error: false });
      setLeaveReason('');
      setLeaveFrom('');
      setLeaveTo('');
    }
  };

  const handleCompleteTask = (taskId: string) => {
    updateCleaningTaskStatus(taskId, 'completed');
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile & Punch Bar */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFC8] shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-20 h-20 rounded-2xl object-cover border-2 border-emerald-600 shadow-md"
          />
          <div>
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold uppercase tracking-wider mb-1">
              <ShieldCheck className="w-3 h-3" /> Sanitation & Sterilization Crew
            </div>
            <h2 className="font-serif text-2xl font-bold text-stone-900">{currentUser.name}</h2>
            <p className="text-xs text-stone-500 mt-1">
              Daily hygiene monitoring, autoclave sterilization & lounge sanitation.
            </p>
          </div>
        </div>

        {/* Real Punch Clock */}
        <div className="flex flex-col sm:flex-row items-center gap-3 bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFC8]">
          <div className="text-center sm:text-left pr-2">
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block">
              Shift Attendance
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
                  : 'Not Checked In'}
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

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E8DFC8] pb-3 mb-6 overflow-x-auto">
        {[
          { id: 'hygiene_suite', label: 'Hospital-Grade Asepsis & Autoclave' },
          { id: 'tasks', label: `Assigned Sanitization Tasks (${myTasks.length})` },
          { id: 'attendance', label: 'Attendance Ledger' },
          { id: 'leave', label: `Leave Management (${myLeaves.length})` },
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

      {/* TAB 0: HOSPITAL-GRADE HYGIENE SUITE */}
      {activeTab === 'hygiene_suite' && <HygieneCrewSuite />}

      {/* TAB 1: SANITIZATION TASKS */}
      {activeTab === 'tasks' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myTasks.map((task) => (
              <div
                key={task.id}
                className={`p-6 rounded-2xl border shadow-sm bg-white transition-all ${
                  task.status === 'in_progress'
                    ? 'border-amber-400 ring-2 ring-amber-400/20'
                    : 'border-[#E8DFC8]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                    Shift: {task.shift}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                      task.status === 'completed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : task.status === 'in_progress'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    {task.status.replace('_', ' ')}
                  </span>
                </div>

                <h4 className="font-serif font-bold text-base text-stone-900 mb-1">
                  {task.areaName}
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  {task.description}
                </p>

                <div className="pt-3 border-t border-[#F3EDE2] flex items-center justify-between">
                  {task.verifiedByManager && (
                    <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified by Manager
                    </span>
                  )}

                  <div className="flex items-center gap-2 ml-auto">
                    {task.status === 'assigned' && (
                      <button
                        onClick={() => updateCleaningTaskStatus(task.id, 'in_progress')}
                        className="flex items-center gap-1.5 px-4 py-2 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase rounded-xl transition-all shadow-xs"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        Start Task
                      </button>
                    )}

                    {task.status === 'in_progress' && (
                      <button
                        onClick={() => handleCompleteTask(task.id)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase rounded-xl transition-all shadow-xs"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Mark Clean & Completed
                      </button>
                    )}

                    {task.status === 'completed' && (
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg">
                        Completed
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: ATTENDANCE HISTORY */}
      {activeTab === 'attendance' && (
        <div className="bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm">
          <h3 className="font-serif font-bold text-base text-stone-900 mb-4">
            Sanitation Shift Attendance Log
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
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800">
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

      {/* TAB 3: LEAVE APPLICATION */}
      {activeTab === 'leave' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm">
            <h3 className="font-serif font-bold text-base text-stone-900 mb-1">
              Apply for Leave
            </h3>
            <p className="text-xs text-stone-500 mb-4">
              Rule: Leave must normally be applied at least 1 day in advance.
            </p>

            {leaveNotice && (
              <div
                className={`p-3 rounded-xl mb-4 text-xs ${
                  leaveNotice.error
                    ? 'bg-rose-50 border border-rose-200 text-rose-800'
                    : 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                }`}
              >
                {leaveNotice.text}
              </div>
            )}

            <form onSubmit={handleApplyLeave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Leave Type</label>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                >
                  <option value="Earned">Earned Leave</option>
                  <option value="Casual">Casual Leave</option>
                  <option value="Sick">Sick Leave</option>
                  <option value="Emergency">Emergency Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">From Date</label>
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
                  <label className="block text-xs font-semibold text-stone-600 mb-1">To Date</label>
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
                <label className="block text-xs font-semibold text-stone-600 mb-1">Reason</label>
                <textarea
                  rows={3}
                  required
                  value={leaveReason}
                  onChange={(e) => setLeaveReason(e.target.value)}
                  placeholder="Reason for leave..."
                  className="w-full p-3 rounded-xl border border-stone-300 text-xs bg-stone-50 text-stone-900"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#8C2D4A] hover:bg-[#6E1F36] text-white text-xs font-bold uppercase rounded-xl transition-all shadow-xs"
              >
                Submit Leave Application
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-[#E8DFC8] shadow-sm">
            <h3 className="font-serif font-bold text-base text-stone-900 mb-4">
              Leave History
            </h3>
            {myLeaves.length === 0 ? (
              <p className="text-xs text-stone-400 py-6 text-center">No leave requests logged.</p>
            ) : (
              <div className="space-y-3">
                {myLeaves.map((lv) => (
                  <div key={lv.id} className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-xs text-stone-900">{lv.leaveType} Leave</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${lv.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : lv.status === 'rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}`}>
                          {lv.status}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600">{lv.fromDate} to {lv.toDate}</p>
                      <p className="text-[11px] text-stone-500 italic mt-0.5">"{lv.reason}"</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
