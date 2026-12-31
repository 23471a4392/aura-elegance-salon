import React, { useState } from 'react';
import { StaffMemberDetailed, StaffDesignation } from '../../types/staff';
import { UserRole } from '../../types';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { validateIndianMobile, validateEmail } from '../../utils/validation';

export interface StaffRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegister: (staff: StaffMemberDetailed) => void;
}

export const StaffRegistrationModal: React.FC<StaffRegistrationModalProps> = ({
  isOpen,
  onClose,
  onRegister,
}) => {
  if (!isOpen) return null;

  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('beautician');
  const [designation, setDesignation] = useState<StaffDesignation>('Master Hair Stylist');
  const [specialization, setSpecialization] = useState('Balayage & Caviar Treatments');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [baseSalary, setBaseSalary] = useState<number>(35000);
  const [targetRevenue, setTargetRevenue] = useState<number>(150000);
  const [certifications, setCertifications] = useState('L’Oréal Certified Colour Specialist, CIDESCO Diploma');
  const [shiftName, setShiftName] = useState('Full Day Luxury');
  const [phoneError, setPhoneError] = useState('');
  const [emailError, setEmailError] = useState('');

  const allDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const [selectedDays, setSelectedDays] = useState<string[]>(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']);

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter((d) => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const pVal = validateIndianMobile(phone);
    if (!pVal.isValid) {
      setPhoneError(pVal.errorMessage || '');
      return;
    }
    setPhoneError('');

    const eVal = validateEmail(email);
    if (!eVal.isValid) {
      setEmailError(eVal.errorMessage || '');
      return;
    }
    setEmailError('');

    const newStaff: StaffMemberDetailed = {
      id: `u-staff-${Date.now()}`,
      name,
      role: role as any,
      designation,
      specialization,
      phone,
      email,
      branchId: 'branch-blr-indiranagar',
      branchName: 'Indiranagar 100ft Flagship',
      joiningDate: new Date().toISOString().split('T')[0],
      baseMonthlySalaryINR: Number(baseSalary),
      monthlyTargetRevenueINR: Number(targetRevenue),
      commissionRatePercentage: 15,
      workingDays: selectedDays,
      shiftSchedule: {
        id: `shift-${Date.now()}`,
        shiftName,
        startTime: '10:00',
        endTime: '19:30',
        gracePeriodMinutes: 15,
        workingDays: selectedDays as any,
      },
      certifications: certifications.split(',').map((s) => s.trim()).filter(Boolean),
      performanceScorecard: {
        staffId: `u-staff-${Date.now()}`,
        month: new Date().toISOString().slice(0, 7),
        totalAppointmentsCompleted: 0,
        totalRevenueGeneratedINR: 0,
        averageCustomerRating: 5.0,
        repeatClientRetentionRatePercentage: 100,
        attendancePunctualityPercentage: 100,
      },
      commissionSlabs: [
        { slabMinRevenueINR: 0, slabMaxRevenueINR: 50000, commissionPercentage: 10 },
        { slabMinRevenueINR: 50001, slabMaxRevenueINR: 100000, commissionPercentage: 15 },
        { slabMinRevenueINR: 100001, slabMaxRevenueINR: 150000, commissionPercentage: 20 },
        { slabMinRevenueINR: 150001, commissionPercentage: 25 },
      ],
      isActive: true,
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
    };

    onRegister(newStaff);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="Enroll New Salon Specialist & Staff Member"
      subtitle="Configure role permissions, clinical specializations, payroll slabs and shift roster"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Staff Full Legal Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            isRequired
            placeholder="e.g. Shalini Roy"
          />

          <Select
            label="System Access Role"
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            options={[
              { value: 'beautician', label: 'Beautician / Specialist' },
              { value: 'receptionist', label: 'Receptionist / Front Desk' },
              { value: 'cleaning_staff', label: 'Cleaning & Hygiene Crew' },
              { value: 'manager', label: 'Salon Floor Manager' },
            ]}
          />

          <Input
            label="Mobile Phone (+91)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            errorMessage={phoneError}
            isRequired
            placeholder="+91 98765 00000"
          />

          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            errorMessage={emailError}
            isRequired
            placeholder="staff@auraelegance.com"
          />

          <Input
            label="Specialization Domain"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            placeholder="e.g. Laser Hair Reduction, Russian Manicure"
          />

          <Select
            label="Shift Template"
            value={shiftName}
            onChange={(e) => setShiftName(e.target.value)}
            options={[
              { value: 'Morning Shift', label: 'Morning Shift (08:30 - 17:00)' },
              { value: 'Full Day Luxury', label: 'Full Day Luxury (10:00 - 19:30)' },
              { value: 'Evening Shift', label: 'Evening Shift (12:00 - 20:30)' },
            ]}
          />

          <Input
            label="Base Retainer Salary (₹ / month)"
            type="number"
            value={baseSalary}
            onChange={(e) => setBaseSalary(Number(e.target.value))}
            isRequired
          />

          <Input
            label="Monthly Target Revenue (₹)"
            type="number"
            value={targetRevenue}
            onChange={(e) => setTargetRevenue(Number(e.target.value))}
            isRequired
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
            Active Roster Working Days
          </label>
          <div className="flex flex-wrap gap-2">
            {allDays.map((day) => {
              const isSelected = selectedDays.includes(day);
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all text-xs cursor-pointer ${
                    isSelected
                      ? 'bg-[#8C2D4A] text-white shadow-xs'
                      : 'bg-white text-stone-600 border border-[#E8DFC8] hover:bg-[#FAF7F2]'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        <Input
          label="Certifications & Accreditations (comma separated)"
          value={certifications}
          onChange={(e) => setCertifications(e.target.value)}
          placeholder="e.g. CIDESCO Certified, Alma Laser Diploma"
        />

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            Enroll Staff Member
          </Button>
        </div>
      </form>
    </Modal>
  );
};
