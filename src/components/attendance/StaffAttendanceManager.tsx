import React, { useState } from 'react';
import { StaffMemberDetailed } from '../../types/staff';
import { AttendanceRecord } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatHumanDate } from '../../utils/formatters';
import { Clock, MapPin, CheckCircle2, AlertCircle, Coffee, LogIn, LogOut, Calendar } from 'lucide-react';

export interface StaffAttendanceManagerProps {
  currentStaff: StaffMemberDetailed;
  attendanceHistory?: AttendanceRecord[];
  onClockIn?: (staffId: string) => void;
  onClockOut?: (staffId: string) => void;
  onApplyLeaveClick?: () => void;
}

export const StaffAttendanceManager: React.FC<StaffAttendanceManagerProps> = ({
  currentStaff,
  attendanceHistory = [],
  onClockIn,
  onClockOut,
  onApplyLeaveClick,
}) => {
  const [isCheckedIn, setIsCheckedIn] = useState(true);
  const [isOnBreak, setIsOnBreak] = useState(false);
  const [clockInTime, setClockInTime] = useState('09:52 AM');

  const shift = currentStaff.shiftSchedule || {
    shiftName: 'Full Day Luxury',
    startTime: '10:00',
    endTime: '19:30',
    gracePeriodMinutes: 15,
  };

  const handleClockToggle = () => {
    if (isCheckedIn) {
      setIsCheckedIn(false);
      onClockOut?.(currentStaff.id);
    } else {
      setIsCheckedIn(true);
      setClockInTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      onClockIn?.(currentStaff.id);
    }
  };

  return (
    <div className="space-y-6 text-xs">
      {/* Live Punch Clock Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#FAF7F2] via-white to-amber-50 border border-[#E8DFC8] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-[#8C2D4A]/10 text-[#8C2D4A]">
              Live Biometric Attendance Desk
            </span>
            <Badge variant={isCheckedIn ? 'success' : 'stone'} size="xs" withDot>
              {isCheckedIn ? 'Currently on Floor' : 'Shift Logged Off'}
            </Badge>
          </div>

          <h3 className="font-serif font-bold text-2xl text-stone-900">
            {currentStaff.name} ({currentStaff.designation})
          </h3>

          <div className="flex items-center gap-4 text-stone-600 text-xs flex-wrap">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#8C2D4A]" />
              Assigned Shift: <strong>{shift.startTime} – {shift.endTime}</strong> ({shift.shiftName})
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-stone-400" />
              Verified Geofence: <strong>{currentStaff.branchName}</strong>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isCheckedIn && (
            <Button
              variant={isOnBreak ? 'gold' : 'outline'}
              size="sm"
              leftIcon={<Coffee className="w-4 h-4" />}
              onClick={() => setIsOnBreak(!isOnBreak)}
            >
              {isOnBreak ? 'End Refreshment Break' : 'Take Refreshment Break'}
            </Button>
          )}

          <Button
            variant={isCheckedIn ? 'danger' : 'primary'}
            size="md"
            leftIcon={isCheckedIn ? <LogOut className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
            onClick={handleClockToggle}
          >
            {isCheckedIn ? 'Punch Out of Shift' : 'Punch In for Duty'}
          </Button>
        </div>
      </div>

      {/* Leave Balance & Shift Adherence Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-[#E8DFC8] space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Punctuality Score</span>
          <div className="font-serif text-2xl font-bold text-emerald-700">100%</div>
          <p className="text-[11px] text-stone-500">Punched in at {clockInTime} (within grace period)</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-[#E8DFC8] space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Casual Leave Balance</span>
          <div className="font-serif text-2xl font-bold text-stone-900">8 Days Available</div>
          <p className="text-[11px] text-stone-500">Out of 12 Annual Casual Leaves</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-[#E8DFC8] space-y-2 flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-stone-400">Privilege & Sick Leaves</span>
            <div className="font-serif text-2xl font-bold text-[#8C2D4A]">14 Days Available</div>
          </div>
          {onApplyLeaveClick && (
            <button
              onClick={onApplyLeaveClick}
              className="text-xs text-[#8C2D4A] hover:underline font-bold text-left"
            >
              Apply for Leave →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
