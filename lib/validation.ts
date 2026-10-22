/**
 * Shared field-format validation for the Contact form (components/ContactForm.tsx)
 * and the Intake form (lib/intakeSchema.ts) — kept in one place so both forms
 * are equally forgiving and equally strict, by construction rather than by
 * convention.
 */

// Deliberately simple: "something@something.something", nothing stricter —
// real visitors get blocked by clever regexes more often than typos do.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Accepts any reasonable local or international format — optional leading
// '+', spaces, dashes, dots, parentheses — by just counting digits. A real
// phone number has 7–15 digits (E.164's own max is 15); outside that range
// it's very unlikely to be a usable number. We never reformat or
// second-guess the visitor's own formatting, just count digits.
const PHONE_DIGITS_MIN = 7;
const PHONE_DIGITS_MAX = 15;

export const isValidEmail = (value: string): boolean => EMAIL_RE.test(value);

export const isValidPhone = (value: string): boolean => {
  const digits = value.replace(/\D/g, '').length;
  return digits >= PHONE_DIGITS_MIN && digits <= PHONE_DIGITS_MAX;
};
