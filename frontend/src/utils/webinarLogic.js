export const PARTICIPANT_STATUSES = [
  'Student',
  'IT / Software',
  'Working Professional (Non-Tech)',
  'Freelancer',
  'Business Owner / Entrepreneur',
  'Job Seeker',
];

export const AGE_GROUPS = ['18-20', '21-25', '26-30', '31-40', '40+'];

export const SESSION_DAYS = ['Saturday', 'Sunday'];

export function normalizeIndianMobile(raw = '') {
  const digits = String(raw).replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(raw) {
  const normalized = normalizeIndianMobile(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function isValidEmail(raw = '') {
  const trimmed = String(raw).trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateRegistrationInput(input = {}) {
  const errors = {};
  const name = (input.fullName || '').trim();
  if (name.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (name.length > 100) {
    errors.fullName = 'Name must be 100 characters or fewer.';
  }

  if (!isValidEmail(input.email || '')) {
    errors.email = 'Please enter a valid email address for your LMS Login ID and receipt.';
  }

  if (!isValidIndianMobile(input.mobile || '')) {
    errors.mobile = 'Please enter a valid 10-digit Indian mobile number (starting with 6–9).';
  }

  if (!AGE_GROUPS.includes(input.ageGroup)) {
    errors.ageGroup = 'Please select your age group.';
  }

  if (!PARTICIPANT_STATUSES.includes(input.currentStatus)) {
    errors.currentStatus = 'Please select your profession.';
  }

  if (!SESSION_DAYS.includes(input.selectedSessionDay)) {
    errors.selectedSessionDay = 'Please pick either Saturday or Sunday for your 1-day pass.';
  }

  const pwd = (input.portalPassword || '').trim();
  if (pwd.length < 6) {
    errors.portalPassword = 'Create an LMS login password of at least 6 characters.';
  } else if (pwd.length > 72) {
    errors.portalPassword = 'Password must be 72 characters or fewer.';
  }

  if (input.background && input.background.trim().length > 160) {
    errors.background = 'Background summary must be 160 characters or fewer.';
  }

  if (!input.consentAccepted) {
    errors.consentAccepted = 'Please accept the privacy and communication terms to continue.';
  }

  return errors;
}

export function calculateDiscountPercentage(originalPrice, offerPrice) {
  if (originalPrice <= 0 || offerPrice >= originalPrice) return 0;
  return Math.round(((originalPrice - offerPrice) / originalPrice) * 100);
}

export function computeCountdown(deadlineIso, nowMs = Date.now()) {
  const targetMs = Date.parse(deadlineIso);
  if (Number.isNaN(targetMs)) {
    return { totalMs: 0, days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
  }
  const diff = Math.max(0, targetMs - nowMs);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    totalMs: diff,
    days,
    hours,
    minutes,
    seconds,
    isExpired: diff <= 0,
  };
}

export function computeDaysUntilSession(sessionDateLabel, nowMs = Date.now()) {
  const parsed = Date.parse(sessionDateLabel);
  if (Number.isNaN(parsed)) {
    return 4;
  }
  const diffDays = Math.ceil((parsed - nowMs) / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
}

export function formatInrNumber(amount) {
  const rounded = Math.round(Number.isFinite(amount) ? amount : 0);
  const sign = rounded < 0 ? '-' : '';
  const digits = String(Math.abs(rounded));
  if (digits.length <= 3) return `${sign}${digits}`;
  const lastThree = digits.slice(-3);
  const rest = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${sign}${rest},${lastThree}`;
}
