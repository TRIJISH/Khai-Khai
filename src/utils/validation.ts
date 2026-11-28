export type EnquiryKind =
  | 'table'
  | 'bar'
  | 'wedding'
  | 'buffet'
  | 'club'
  | 'contact';

export interface EnquiryFormValues {
  kind: EnquiryKind;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  eventType: string;
  mealSession: string;
  floor: string;
  legalAgeConfirmed: boolean;
  notes: string;
}

export type ValidationErrors = Partial<Record<keyof EnquiryFormValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s()-]{7,18}$/;

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateEnquiryForm(
  values: EnquiryFormValues,
  referenceDate: Date = new Date()
): ValidationErrors {
  const errors: ValidationErrors = {};
  const today = getTodayIsoDate(referenceDate);

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const phone = values.phone.trim();
  if (values.kind !== 'contact') {
    if (!phone) {
      errors.phone = 'Phone number is required so our concierge can reach you.';
    } else if (!PHONE_RE.test(phone)) {
      errors.phone = 'Enter a valid phone number (minimum 8 digits).';
    }
  } else if (phone && !PHONE_RE.test(phone)) {
    errors.phone = 'Enter a valid phone number (minimum 8 digits).';
  }

  const email = values.email.trim();
  if (values.kind === 'wedding' || values.kind === 'club' || values.kind === 'contact') {
    if (!email) {
      errors.email = 'Email address is required.';
    } else if (!EMAIL_RE.test(email)) {
      errors.email = 'Enter a valid email address.';
    }
  } else if (email && !EMAIL_RE.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (values.kind === 'table' || values.kind === 'bar' || values.kind === 'wedding' || values.kind === 'buffet') {
    if (!values.date) {
      errors.date = 'Please select a preferred date.';
    } else if (values.date < today) {
      errors.date = 'Please choose today or a future date.';
    }
  }

  if (values.kind === 'table' && !values.time.trim()) {
    errors.time = 'Please choose a dining time slot.';
  }

  if (values.kind === 'table' || values.kind === 'bar' || values.kind === 'wedding' || values.kind === 'buffet') {
    const guestsNum = Number(values.guests);
    if (!values.guests || Number.isNaN(guestsNum) || !Number.isInteger(guestsNum) || guestsNum < 1) {
      errors.guests = 'Enter at least 1 guest.';
    } else if (values.kind === 'wedding' && guestsNum > 1000) {
      errors.guests = 'Banquet hall capacity supports up to 1,000 floating guests.';
    } else if (values.kind !== 'wedding' && guestsNum > 60) {
      errors.guests = 'For parties over 60 guests, please use our Banquet & Events enquiry.';
    }
  }

  if (values.kind === 'wedding' && !values.eventType.trim()) {
    errors.eventType = 'Please select an event type.';
  }

  if (values.kind === 'buffet' && !values.mealSession.trim()) {
    errors.mealSession = 'Please select a buffet session.';
  }

  if (values.kind === 'bar' && !values.legalAgeConfirmed) {
    errors.legalAgeConfirmed =
      'Please confirm all guests meet the legal drinking age requirement.';
  }

  if (values.kind === 'contact' && (!values.notes.trim() || values.notes.trim().length < 5)) {
    errors.notes = 'Please write a brief message (at least 5 characters).';
  }

  return errors;
}

const KIND_TITLES: Record<EnquiryKind, string> = {
  table: 'Table Reservation Request',
  bar: 'Royal Bar Lounge Enquiry',
  wedding: 'Wedding & Banquet Hall Enquiry',
  buffet: 'Royal Buffet Reservation Request',
  club: 'Private Club Membership & Lounge Enquiry',
  contact: 'General Palace Enquiry',
};

export function buildWhatsAppUrl(
  whatsappNumber: string,
  values: EnquiryFormValues,
  referenceCode?: string
): string {
  const cleanNumber = whatsappNumber.replace(/[^\d]/g, '') || '919000000000';
  const lines: string[] = [
    `KHAI KHAI — ${KIND_TITLES[values.kind]}`,
    ...(referenceCode ? [`Reference: ${referenceCode}`] : []),
    `Guest Name: ${values.name.trim()}`,
  ];

  if (values.phone.trim()) lines.push(`Phone: ${values.phone.trim()}`);
  if (values.email.trim()) lines.push(`Email: ${values.email.trim()}`);
  if (values.floor.trim()) lines.push(`Floor: ${values.floor.trim()}`);
  if (values.eventType.trim()) lines.push(`Event Type: ${values.eventType.trim()}`);
  if (values.mealSession.trim()) lines.push(`Buffet Session: ${values.mealSession.trim()}`);
  if (values.date.trim()) lines.push(`Date: ${values.date.trim()}`);
  if (values.time.trim()) lines.push(`Time: ${values.time.trim()}`);
  if (values.guests.trim()) lines.push(`Guests: ${values.guests.trim()}`);
  if (values.notes.trim()) lines.push(`Notes: ${values.notes.trim()}`);

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
