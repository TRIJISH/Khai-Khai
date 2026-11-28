import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  validateEnquiryForm,
  type EnquiryFormValues,
} from './validation';

const baseValues: EnquiryFormValues = {
  kind: 'table',
  name: 'Anirban Chatterjee',
  phone: '+91 98300 12345',
  email: 'anirban@example.com',
  date: '2026-12-15',
  time: '20:00',
  guests: '4',
  eventType: '',
  mealSession: '',
  floor: 'First Floor — Royal Restaurant',
  legalAgeConfirmed: false,
  notes: 'Window table if available',
};

const refDate = new Date('2026-11-28T10:00:00Z');

test('valid table reservation produces zero errors', () => {
  const errors = validateEnquiryForm(baseValues, refDate);
  assert.deepEqual(errors, {});
});

test('rejects empty name, invalid phone, and past date on table reservation', () => {
  const errors = validateEnquiryForm(
    {
      ...baseValues,
      name: '',
      phone: '123',
      date: '2025-01-01',
      guests: '0',
    },
    refDate
  );
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.ok(errors.date);
  assert.ok(errors.guests);
});

test('bar reservation requires legal drinking age confirmation', () => {
  const missingAge = validateEnquiryForm(
    { ...baseValues, kind: 'bar', legalAgeConfirmed: false },
    refDate
  );
  assert.ok(missingAge.legalAgeConfirmed);

  const withAge = validateEnquiryForm(
    { ...baseValues, kind: 'bar', legalAgeConfirmed: true },
    refDate
  );
  assert.deepEqual(withAge, {});
});

test('wedding enquiry validates event type, email, and capacity up to 1000', () => {
  const errors = validateEnquiryForm(
    {
      ...baseValues,
      kind: 'wedding',
      email: 'bad-email',
      eventType: '',
      guests: '1500',
    },
    refDate
  );
  assert.ok(errors.email);
  assert.ok(errors.eventType);
  assert.ok(errors.guests);

  const validWedding = validateEnquiryForm(
    {
      ...baseValues,
      kind: 'wedding',
      eventType: 'Traditional Bengali Wedding',
      guests: '350',
    },
    refDate
  );
  assert.deepEqual(validWedding, {});
});

test('buildWhatsAppUrl encodes reference code and sanitized digits', () => {
  const url = buildWhatsAppUrl('+91 98300-11223', baseValues, 'KK-2026-104');
  assert.ok(url.startsWith('https://wa.me/919830011223?text='));
  const decoded = decodeURIComponent(url.split('text=')[1]);
  assert.match(decoded, /Reference: KK-2026-104/);
  assert.match(decoded, /Anirban Chatterjee/);
});
