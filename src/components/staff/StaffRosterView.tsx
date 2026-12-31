import React, { useState } from 'react';
import { StaffMemberDetailed, ShiftSchedule } from '../../types/staff';
import { LeaveRequest } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Calendar, Clock, ChevronLeft, ChevronRight, User, AlertCircle } from 'lucide-react';

export interface StaffRosterViewProps {
  staffMembers: StaffMemberDetailed[];
  approvedLeaves?: LeaveRequest[];
  onAssignShift?: (staffId: string, day: string, shiftName: string) => void;
}

export const StaffRosterView: React.FC<StaffRosterViewProps> = ({
  staffMembers,
  approvedLeaves = [],
  onAssignShift,
}) => {
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const getShiftBadge = (shiftType: string) => {
    switch (shiftType) {
      case 'Morning Shift':
        return <Badge variant="info" size="xs">08:30 - 17:00</Badge>;
      case 'Evening Shift':
        return <Badge variant="purple" size="xs">12:00 - 20:30</Badge>;
      case 'Full Day Luxury':
        return <Badge variant="gold" size="xs">10:00 - 19:30</Badge>;
      case 'Weekly Off':
        return <span className="text-[10px] text-stone-400 font-bold uppercase">Off Duty</span>;
      default:
        return <Badge variant="stone" size="xs">10:00 - 19:00</Badge>;
    }
  };

  return (
    <div className="space-y-4 bg-white rounded-2xl border border-[#E8DFC8] p-4 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#8C2D4A]" />
            Master Weekly Shift Roster
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Shift scheduling and attendance floor coverage across all salon departments
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="flex items-center gap-1 text-sky-700">
            <span className="w-2 h-2 rounded-full bg-sky-500" /> Morning (8:30 AM)
          </span>
          <span className="flex items-center gap-1 text-purple-700">
            <span className="w-2 h-2 rounded-full bg-purple-500" /> Evening (12:00 PM)
          </span>
          <span className="flex items-center gap-1 text-[#8C2D4A]">
            <span className="w-2 h-2 rounded-full bg-[#8C2D4A]" /> Full Day
          </span>
        </div>
      </div>

      {/* Roster Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#FAF7F2] border-b border-[#E8DFC8] text-[11px] font-bold text-stone-600 uppercase tracking-wider">
              <th className="p-3 w-48">Staff Member</th>
              <th className="p-3 w-28">Role</th>
              {daysOfWeek.map((day) => (
                <th key={day} className="p-3 text-center min-w-[110px]">
                  {day.slice(0, 3)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EDE2]">
            {staffMembers.map((staff) => {
              const workingDays = staff.workingDays || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

              return (
                <tr key={staff.id} className="hover:bg-stone-50/50">
                  <td className="p-3">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={staff.avatar || staff.avatarUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80'}
                        alt={staff.name}
                        className="w-7 h-7 rounded-full object-cover border border-[#E8DFC8] shrink-0"
                      />
                      <div className="min-w-0">
                        <strong className="text-stone-900 block truncate">{staff.name}</strong>
                        <span className="text-[10px] text-stone-400 block truncate">
                          {staff.specialization || staff.designation}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="p-3">
                    <Badge variant="stone" size="xs">
                      {staff.role}
                    </Badge>
                  </td>

                  {daysOfWeek.map((day) => {
                    const isWorking = workingDays.includes(day);

                    // Check if staff has an approved leave on this day
                    const hasLeave = approvedLeaves.some(
                      (l) => (l.employeeId === staff.id || (l as any).staffId === staff.id) && (l.status === 'Approved' || l.status === 'approved')
                    );

                    return (
                      <td key={day} className="p-2.5 text-center">
                        {hasLeave ? (
                          <span className="px-2 py-0.5 rounded bg-rose-50 border border-rose-200 text-rose-700 text-[10px] font-bold">
                            On Leave
                          </span>
                        ) : isWorking ? (
                          getShiftBadge(staff.shiftSchedule?.shiftName || 'Full Day Luxury')
                        ) : (
                          getShiftBadge('Weekly Off')
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
