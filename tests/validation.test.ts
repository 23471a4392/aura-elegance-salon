// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  analyzePasswordStrength,
  validateEmail,
  validateIndianMobile,
  validatePanCard,
  validatePincode,
  validateTreatmentSafetyPrerequisites,
} from '../src/utils/validation';

describe('Indian Compliance Validators & Clinical Safety Checks', () => {
  it('validates Indian mobile, email, PAN, and PIN codes', () => {
    expect(validateIndianMobile('+91 98450 12345').isValid).toBe(true);
    expect(validateIndianMobile('5123456789').isValid).toBe(false);
    expect(validateEmail('vip@auraelegance.in').isValid).toBe(true);
    expect(validateEmail('invalid-email').isValid).toBe(false);
    expect(validatePanCard('ABCDE1234F').isValid).toBe(true);
    expect(validatePanCard('1234').isValid).toBe(false);
    expect(validatePincode('560038').isValid).toBe(true);
    expect(validatePincode('060038').isValid).toBe(false);
  });

  it('scores password strength and blocks contraindicated treatments', () => {
    expect(analyzePasswordStrength('Aura@2026Lux!').strengthLabel).toBe('Very Strong');
    expect(analyzePasswordStrength('').score).toBe(0);

    const contra = validateTreatmentSafetyPrerequisites(false, true, [], ['Isotretinoin use']);
    expect(contra.isSafeToProceed).toBe(false);
    expect(contra.blockingReason).toContain('Isotretinoin');

    const patch = validateTreatmentSafetyPrerequisites(true, false);
    expect(patch.isSafeToProceed).toBe(false);

    const allergy = validateTreatmentSafetyPrerequisites(false, true, ['PPD Hair Dye']);
    expect(allergy.isSafeToProceed).toBe(true);
    expect(allergy.warningNotice).toContain('PPD');
  });
});
