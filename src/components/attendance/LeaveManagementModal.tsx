import React, { useState } from 'react';
import { LeaveRequest } from '../../types';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';

export interface LeaveManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  staffName?: string;
  onApplyLeave: (leave: Partial<LeaveRequest>) => void;
}

export const LeaveManagementModal: React.FC<LeaveManagementModalProps> = ({
  isOpen,
  onClose,
  staffName = 'Kavita Nair',
  onApplyLeave,
}) => {
  if (!isOpen) return null;

  const [leaveType, setLeaveType] = useState<LeaveRequest['leaveType']>('Casual');
  const [fromDate, setFromDate] = useState(new Date().toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [reason, setReason] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('+91 98765 00000');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onApplyLeave({
      employeeId: 'u-staff-current',
      employeeName: staffName,
      leaveType,
      fromDate,
      toDate,
      reason,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    });

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Apply for Employee Leave of Absence"
      subtitle={`Staff Applicant: ${staffName}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <Select
          label="Leave Category"
          value={leaveType}
          onChange={(e) => setLeaveType(e.target.value as any)}
          options={[
            { value: 'Casual', label: 'Casual Leave (CL) - 8 Days Left' },
            { value: 'Sick', label: 'Medical / Sick Leave (SL) - 6 Days Left' },
            { value: 'Paid', label: 'Privilege Paid Annual Leave (PL) - 8 Days Left' },
            { value: 'Emergency', label: 'Unforeseen Family Emergency' },
          ]}
        />

        <div className="grid grid-cols-2 gap-3">
          <Input
            label="From Date"
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            isRequired
          />
          <Input
            label="To Date"
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            isRequired
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
            Reason for Absence
          </label>
          <textarea
            rows={2}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Please detail reason for leave application..."
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl p-2.5 outline-none"
            required
          />
        </div>

        <Input
          label="Emergency Contact Phone While on Leave"
          value={emergencyPhone}
          onChange={(e) => setEmergencyPhone(e.target.value)}
          isRequired
        />

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            Submit Leave Request
          </Button>
        </div>
      </form>
    </Modal>
  );
};
