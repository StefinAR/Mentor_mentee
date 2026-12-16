import type { StudentProfileData } from "../types/student";

export function validateStudentProfile(data: StudentProfileData) {
  const errors: Partial<Record<keyof StudentProfileData, string>> = {};

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^(\+91[\s-]?)?[6-9]\d{9}$/;
  const pinRegex = /^\d{6}$/;

  // Email validation
  if (data.email && !emailRegex.test(data.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (data.college_email && !emailRegex.test(data.college_email)) {
    errors.college_email = "Enter a valid college email address.";
  }

  if (data.father_email && !emailRegex.test(data.father_email)) {
    errors.father_email = "Enter a valid email address.";
  }

  if (data.mother_email && !emailRegex.test(data.mother_email)) {
    errors.mother_email = "Enter a valid email address.";
  }

  // Phone number validation
  const phoneFields = [
    "phone_number",
    "alternate_phone",
    "father_phone",
    "mother_phone",
  ] as const;

  phoneFields.forEach((field) => {
    if (data[field] && !phoneRegex.test(data[field])) {
      errors[field] = "Enter a valid 10-digit Indian mobile number.";
    }
  });

  // PIN code validation
  if (data.pin_code && !pinRegex.test(data.pin_code)) {
    errors.pin_code = "PIN code must contain exactly 6 digits.";
  }

  return errors;
}