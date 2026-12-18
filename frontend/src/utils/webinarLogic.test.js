import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCountdown,
  formatInrNumber,
  isValidIndianMobile,
  normalizeIndianMobile,
  validateRegistrationInput,
} from './webinarLogic.js';

test('normalizes and validates Indian mobile numbers', () => {
  assert.equal(normalizeIndianMobile('+91 98765 43210'), '9876543210');
  assert.equal(normalizeIndianMobile('09876543210'), '9876543210');
  assert.equal(isValidIndianMobile('+91 9876543210'), true);
  assert.equal(isValidIndianMobile('1234567890'), false);
});

test('validates registration form inputs and rejects missing password', () => {
  const errors = validateRegistrationInput({
    fullName: 'Priya Sharma',
    email: 'priya@example.com',
    mobile: '9876543210',
    ageGroup: '21-25',
    currentStatus: 'Student',
    selectedSessionDay: 'Sunday',
    portalPassword: '123',
    consentAccepted: true,
  });
  assert.ok(errors.portalPassword);

  const ok = validateRegistrationInput({
    fullName: 'Priya Sharma',
    email: 'priya@example.com',
    mobile: '9876543210',
    ageGroup: '21-25',
    currentStatus: 'Student',
    selectedSessionDay: 'Sunday',
    portalPassword: 'SecurePassword9',
    consentAccepted: true,
  });
  assert.equal(Object.keys(ok).length, 0);
});

test('formats INR numbers and computes countdown accurately', () => {
  assert.equal(formatInrNumber(5000), '5,000');
  assert.equal(formatInrNumber(100000), '1,00,000');
  const cd = computeCountdown('2026-12-19T09:30:00.000Z', Date.parse('2026-12-18T09:30:00.000Z'));
  assert.equal(cd.days, 1);
  assert.equal(cd.isExpired, false);
});
