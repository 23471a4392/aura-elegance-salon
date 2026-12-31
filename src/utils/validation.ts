export interface ValidationRuleResult {
  isValid: boolean;
  errorMessage?: string;
}

export interface PasswordStrengthAnalysis {
  score: number; // 0 to 100
  strengthLabel: 'Very Weak' | 'Weak' | 'Moderate' | 'Strong' | 'Very Strong';
  feedbackMessages: string[];
}

/**
 * Validates Indian mobile telephone numbers (e.g. +91 9876543210 or 9876543210).
 */
export function validateIndianMobile(phone: string): ValidationRuleResult {
  if (!phone || !phone.trim()) {
    return { isValid: false, errorMessage: 'Phone number is required.' };
  }

  // Strip spaces, dashes, parentheses and +91 prefix
  const clean = phone.trim().replace(/[\s\-()+]/g, '').replace(/^91/, '');

  if (!/^[6-9]\d{9}$/.test(clean)) {
    return {
      isValid: false,
      errorMessage: 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.',
    };
  }

  return { isValid: true };
}

/**
 * Validates email addresses using standard RFC-compliant regex.
 */
export function validateEmail(email: string): ValidationRuleResult {
  if (!email || !email.trim()) {
    return { isValid: false, errorMessage: 'Email address is required.' };
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email.trim())) {
    return {
      isValid: false,
      errorMessage: 'Please enter a valid email address (e.g. customer@example.com).',
    };
  }

  return { isValid: true };
}

/**
 * Validates Indian Permanent Account Number (PAN).
 * Format: 5 uppercase letters, 4 digits, 1 uppercase letter.
 */
export function validatePanCard(pan: string): ValidationRuleResult {
  if (!pan || !pan.trim()) {
    return { isValid: false, errorMessage: 'PAN number is required.' };
  }

  const clean = pan.trim().toUpperCase();
  if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(clean)) {
    return {
      isValid: false,
      errorMessage: 'Invalid PAN format. Must be 5 letters, 4 digits, followed by 1 letter (e.g. ABCDE1234F).',
    };
  }

  return { isValid: true };
}

/**
 * Validates Indian 6-digit Postal PIN Code.
 */
export function validatePincode(pincode: string): ValidationRuleResult {
  if (!pincode || !pincode.trim()) {
    return { isValid: false, errorMessage: 'Postal PIN code is required.' };
  }

  const clean = pincode.trim();
  if (!/^[1-9][0-9]{5}$/.test(clean)) {
    return {
      isValid: false,
      errorMessage: 'Please enter a valid 6-digit Indian PIN code (cannot start with 0).',
    };
  }

  return { isValid: true };
}

/**
 * Evaluates password strength with scoring and actionable recommendations.
 */
export function analyzePasswordStrength(password: string): PasswordStrengthAnalysis {
  if (!password) {
    return {
      score: 0,
      strengthLabel: 'Very Weak',
      feedbackMessages: ['Password cannot be empty.'],
    };
  }

  let score = 0;
  const feedback: string[] = [];

  // Length checks
  if (password.length >= 8) score += 25;
  else feedback.push('Use at least 8 characters.');

  if (password.length >= 12) score += 15;

  // Uppercase check
  if (/[A-Z]/.test(password)) score += 20;
  else feedback.push('Include at least one uppercase letter (A-Z).');

  // Lowercase check
  if (/[a-z]/.test(password)) score += 15;
  else feedback.push('Include at least one lowercase letter (a-z).');

  // Digit check
  if (/[0-9]/.test(password)) score += 15;
  else feedback.push('Include at least one number (0-9).');

  // Special character check
  if (/[^A-Za-z0-9]/.test(password)) score += 10;
  else feedback.push('Include at least one special character (!@#$%^&*).');

  score = Math.min(100, score);

  let label: PasswordStrengthAnalysis['strengthLabel'] = 'Very Weak';
  if (score >= 85) label = 'Very Strong';
  else if (score >= 70) label = 'Strong';
  else if (score >= 50) label = 'Moderate';
  else if (score >= 30) label = 'Weak';

  return {
    score,
    strengthLabel: label,
    feedbackMessages: feedback,
  };
}

/**
 * Validates clinical patch test status before booking high-sensitivity chemical/laser treatments.
 */
export function validateTreatmentSafetyPrerequisites(
  requiresPatchTest: boolean,
  patchTestCompleted: boolean,
  allergiesList: string[] = [],
  contraindicationsList: string[] = []
): {
  isSafeToProceed: boolean;
  blockingReason?: string;
  warningNotice?: string;
} {
  if (contraindicationsList.length > 0) {
    return {
      isSafeToProceed: false,
      blockingReason: `Active clinical contraindication(s): ${contraindicationsList.join(', ')}. Dermatologist clearance required before proceeding.`,
    };
  }

  if (requiresPatchTest && !patchTestCompleted) {
    return {
      isSafeToProceed: false,
      blockingReason: 'Mandatory 24-hour clinical patch test has not been performed for this laser or chemical treatment.',
    };
  }

  if (allergiesList.length > 0) {
    return {
      isSafeToProceed: true,
      warningNotice: `Client has documented allergies: ${allergiesList.join(', ')}. Specialist must inspect before commencing treatment.`,
    };
  }

  return {
    isSafeToProceed: true,
  };
}
