import fs from 'node:fs';
import path from 'node:path';
import type { EnquiryFormValues, EnquiryKind } from '../src/utils/validation.ts';

export interface StoredEnquiry {
  id: string;
  referenceCode: string;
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
  status: 'Pending Concierge Confirmation';
  createdAt: string;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

function ensureStorage(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(ENQUIRIES_FILE)) {
    fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify([], null, 2), 'utf8');
  }
}

export function readEnquiries(): StoredEnquiry[] {
  ensureStorage();
  try {
    const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveEnquiry(values: EnquiryFormValues): StoredEnquiry {
  ensureStorage();
  const existing = readEnquiries();
  const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const seq = String(existing.length + 101).padStart(4, '0');
  const referenceCode = `KK-${new Date().getFullYear()}-${seq}`;

  const record: StoredEnquiry = {
    id,
    referenceCode,
    kind: values.kind,
    name: values.name.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
    date: values.date.trim(),
    time: values.time.trim(),
    guests: values.guests.trim(),
    eventType: values.eventType.trim(),
    mealSession: values.mealSession.trim(),
    floor: values.floor.trim(),
    legalAgeConfirmed: Boolean(values.legalAgeConfirmed),
    notes: values.notes.trim(),
    status: 'Pending Concierge Confirmation',
    createdAt: new Date().toISOString(),
  };

  const updated = [record, ...existing].slice(0, 500);
  const tmpFile = `${ENQUIRIES_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(updated, null, 2), 'utf8');
  fs.renameSync(tmpFile, ENQUIRIES_FILE);

  return record;
}

export function findEnquiryByRef(referenceCode: string): StoredEnquiry | undefined {
  const normalized = referenceCode.trim().toUpperCase();
  return readEnquiries().find(
    (entry) => entry.referenceCode.toUpperCase() === normalized
  );
}
