import React, { useState } from 'react';
import { CustomerProfileDetailed, SkinType, HairType } from '../../types/customer';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { validateIndianMobile, validateEmail, validatePincode } from '../../utils/validation';
import { LUXURY_BRANCHES } from '../../data/branchesData';

export interface CustomerEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: CustomerProfileDetailed | null;
  onSave: (updatedCustomer: CustomerProfileDetailed) => void;
}

export const CustomerEditModal: React.FC<CustomerEditModalProps> = ({
  isOpen,
  onClose,
  customer,
  onSave,
}) => {
  if (!isOpen || !customer) return null;

  const [name, setName] = useState(customer.name);
  const [phone, setPhone] = useState(customer.phone);
  const [email, setEmail] = useState(customer.email);
  const [gender, setGender] = useState<'Female' | 'Male' | 'Other'>(customer.gender || 'Female');
  const [dob, setDob] = useState(customer.dob || '');
  const [homeBranchId, setHomeBranchId] = useState(customer.homeBranchId);
  const [address, setAddress] = useState(customer.address || '');
  const [pincode, setPincode] = useState(customer.pincode || '');
  const [skinType, setSkinType] = useState<SkinType>(customer.consultationProfile?.skinType || 'Combination');
  const [hairType, setHairType] = useState<HairType>(customer.consultationProfile?.hairType || 'Wavy');
  const [allergiesText, setAllergiesText] = useState(customer.consultationProfile?.allergies?.join(', ') || '');
  const [staffNotes, setStaffNotes] = useState(customer.internalStaffNotes || '');

  // Errors state
  const [phoneError, setPhoneError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [pincodeError, setPincodeError] = useState('');

  const branchOptions = LUXURY_BRANCHES.map((b) => ({
    value: b.id,
    label: b.name,
  }));

  const skinTypeOptions = [
    { value: 'Normal', label: 'Normal' },
    { value: 'Dry', label: 'Dry / Dehydrated' },
    { value: 'Oily', label: 'Oily / Sebum Prone' },
    { value: 'Combination', label: 'Combination (T-Zone)' },
    { value: 'Sensitive', label: 'Sensitive / Reactive' },
    { value: 'Acne-Prone', label: 'Acne-Prone' },
    { value: 'Mature', label: 'Mature / Aging' },
  ];

  const hairTypeOptions = [
    { value: 'Straight', label: 'Straight' },
    { value: 'Wavy', label: 'Wavy' },
    { value: 'Curly', label: 'Curly' },
    { value: 'Coily', label: 'Coily' },
    { value: 'Fine', label: 'Fine / Thinning' },
    { value: 'Thick', label: 'Thick / Dense' },
    { value: 'Chemically Treated', label: 'Chemically Treated' },
    { value: 'Color Treated', label: 'Color Treated' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validations
    const phoneVal = validateIndianMobile(phone);
    if (!phoneVal.isValid) {
      setPhoneError(phoneVal.errorMessage || '');
      return;
    }
    setPhoneError('');

    const emailVal = validateEmail(email);
    if (!emailVal.isValid) {
      setEmailError(emailVal.errorMessage || '');
      return;
    }
    setEmailError('');

    if (pincode) {
      const pinVal = validatePincode(pincode);
      if (!pinVal.isValid) {
        setPincodeError(pinVal.errorMessage || '');
        return;
      }
    }
    setPincodeError('');

    const selectedBranch = LUXURY_BRANCHES.find((b) => b.id === homeBranchId);

    const updated: CustomerProfileDetailed = {
      ...customer,
      name,
      phone,
      email,
      gender,
      dob,
      homeBranchId,
      homeBranchName: selectedBranch ? selectedBranch.name : customer.homeBranchName,
      address,
      pincode,
      consultationProfile: {
        ...customer.consultationProfile,
        skinType,
        hairType,
        allergies: allergiesText ? allergiesText.split(',').map((s) => s.trim()).filter(Boolean) : [],
        lastUpdated: new Date().toISOString().split('T')[0],
      },
      internalStaffNotes: staffNotes,
    };

    onSave(updated);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title="Edit Client Master Profile & Diagnostics"
      subtitle={`Updating record for ${customer.name} (${customer.id})`}
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Full Legal Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            isRequired
          />

          <Input
            label="Mobile Number"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setPhoneError('');
            }}
            errorMessage={phoneError}
            isRequired
            placeholder="+91 98765 43210"
          />

          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError('');
            }}
            errorMessage={emailError}
            isRequired
          />

          <Select
            label="Home Salon Branch"
            value={homeBranchId}
            onChange={(e) => setHomeBranchId(e.target.value)}
            options={branchOptions}
            isRequired
          />

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
              Gender
            </label>
            <div className="flex gap-4 pt-1">
              {(['Female', 'Male', 'Other'] as const).map((g) => (
                <label key={g} className="flex items-center gap-1.5 cursor-pointer text-stone-700">
                  <input
                    type="radio"
                    name="gender"
                    checked={gender === g}
                    onChange={() => setGender(g)}
                    className="text-[#8C2D4A] focus:ring-[#8C2D4A]"
                  />
                  <span>{g}</span>
                </label>
              ))}
            </div>
          </div>

          <Input
            label="Date of Birth"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <Input
              label="Street Address / Residence"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Apartment, Street, Landmark"
            />
          </div>
          <Input
            label="PIN Code"
            value={pincode}
            onChange={(e) => {
              setPincode(e.target.value);
              setPincodeError('');
            }}
            errorMessage={pincodeError}
            placeholder="560038"
          />
        </div>

        {/* Clinical Diagnostics Section */}
        <div className="pt-3 border-t border-[#F3EDE2] space-y-3">
          <h4 className="font-serif font-bold text-sm text-stone-900">Clinical Skin & Hair Diagnostics</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Dermal Skin Type"
              value={skinType}
              onChange={(e) => setSkinType(e.target.value as SkinType)}
              options={skinTypeOptions}
            />

            <Select
              label="Hair & Scalp Type"
              value={hairType}
              onChange={(e) => setHairType(e.target.value as HairType)}
              options={hairTypeOptions}
            />
          </div>

          <Input
            label="Documented Clinical Allergies / Sensitivities (comma separated)"
            value={allergiesText}
            onChange={(e) => setAllergiesText(e.target.value)}
            placeholder="e.g. Synthetic lavender fragrance, Ammonia, Nickel"
            helperText="Specialists will be alerted automatically prior to beginning treatments."
          />

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
              Internal Concierge & Hospitality Notes
            </label>
            <textarea
              rows={2}
              value={staffNotes}
              onChange={(e) => setStaffNotes(e.target.value)}
              placeholder="Guest preferences (e.g. beverage preference, preferred styling chair, room temperature)"
              className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl p-3 outline-none focus:border-[#8C2D4A] focus:ring-2 focus:ring-[#8C2D4A]/10 transition-all"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            Save Client Profile
          </Button>
        </div>
      </form>
    </Modal>
  );
};
