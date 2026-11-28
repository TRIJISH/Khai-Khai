import React, { useState } from 'react';
import { usePalaceConfig } from '../context/PalaceConfigContext';
import {
  buildWhatsAppUrl,
  getTodayIsoDate,
  validateEnquiryForm,
  type EnquiryFormValues,
  type EnquiryKind,
  type ValidationErrors,
} from '../utils/validation';

interface EnquiryFormProps {
  kind: EnquiryKind;
  defaultFloor?: string;
  heading?: string;
  subtitle?: string;
  darkSurface?: boolean;
}

const DEFAULT_HEADINGS: Record<EnquiryKind, string> = {
  table: 'Reserve a Royal Table',
  bar: 'Royal Bar Lounge Enquiry',
  wedding: 'Book the Wedding & Banquet Hall',
  buffet: 'Reserve Your Buffet Experience',
  club: 'Exclusive Club Membership & Salon Enquiry',
  contact: 'Write to the Khai Khai Concierge',
};

export function EnquiryForm({
  kind,
  defaultFloor = '',
  heading,
  subtitle,
  darkSurface = false,
}: EnquiryFormProps) {
  const config = usePalaceConfig();
  const minDate = getTodayIsoDate();

  const [values, setValues] = useState<EnquiryFormValues>({
    kind,
    name: '',
    phone: '',
    email: '',
    date: '',
    time: kind === 'table' ? '20:00' : '',
    guests: kind === 'wedding' ? '250' : kind === 'contact' ? '' : '4',
    eventType: kind === 'wedding' ? 'Traditional Bengali Wedding' : '',
    mealSession: kind === 'buffet' ? 'Royal Midday Buffet (Lunch)' : '',
    floor: defaultFloor,
    legalAgeConfirmed: false,
    notes: '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [receipt, setReceipt] = useState<{
    referenceCode: string;
    status: string;
    whatsappUrl: string;
    message: string;
  } | null>(null);

  const updateField = <K extends keyof EnquiryFormValues>(
    field: K,
    value: EnquiryFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    const clientErrors = validateEnquiryForm(values);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setServerError(
          data?.error || 'Could not record your request. Please check the fields and try again.'
        );
        return;
      }

      const refCode = data.enquiry.referenceCode as string;
      const whatsappUrl = buildWhatsAppUrl(config.whatsapp, values, refCode);
      setReceipt({
        referenceCode: refCode,
        status: data.enquiry.status,
        whatsappUrl,
        message: data.message,
      });
    } catch {
      setServerError(
        'Network connection could not reach the concierge desk. Please try again or reach us directly via WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const labelCls = darkSurface
    ? 'block text-xs uppercase tracking-[0.14em] text-[#F5EBD7]/85 mb-1.5'
    : 'block text-xs uppercase tracking-[0.14em] text-[#171412]/80 mb-1.5';

  const inputCls =
    'w-full px-3.5 py-2.5 bg-[#FFFFFF] text-[#171412] border border-[#C89B36]/80 text-sm focus:border-[#8E2025] focus:outline-none';

  const errCls = darkSurface
    ? 'text-xs text-[#C89B36] mt-1'
    : 'text-xs text-[#8E2025] mt-1 font-medium';

  if (receipt) {
    return (
      <div
        className={`p-6 md:p-8 border border-[#C89B36] ${
          darkSurface ? 'bg-[#171412] text-[#F5EBD7]' : 'bg-[#FFFFFF] text-[#171412]'
        }`}
        role="status"
        data-testid="enquiry-receipt"
      >
        <p className="text-xs uppercase tracking-[0.22em] text-[#C89B36] mb-2">
          Request Logged · {receipt.status}
        </p>
        <h3 className="font-serif text-2xl md:text-3xl mb-3">
          Reference {receipt.referenceCode}
        </h3>
        <p className="text-sm leading-relaxed opacity-90 mb-5">{receipt.message}</p>
        <p className="text-xs opacity-75 mb-6">
          Note: This is an enquiry receipt, not a final table or venue lock. Our hospitality concierge confirms availability directly by telephone or WhatsApp.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={receipt.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.14em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors whitespace-nowrap"
          >
            Send Reference via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setReceipt(null)}
            className={`px-5 py-3 border text-xs uppercase tracking-[0.14em] transition-colors whitespace-nowrap cursor-pointer ${
              darkSurface
                ? 'border-[#C89B36] text-[#F5EBD7] hover:bg-[#C89B36] hover:text-[#171412]'
                : 'border-[#171412] text-[#171412] hover:bg-[#171412] hover:text-[#FFFFFF]'
            }`}
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  const formIdPrefix = `enq-${kind}`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`p-6 md:p-8 border border-[#C89B36]/80 ${
        darkSurface ? 'bg-[#171412] text-[#F5EBD7]' : 'bg-[#FFFFFF] text-[#171412]'
      }`}
      data-testid={`enquiry-form-${kind}`}
    >
      <div className="mb-6">
        <h3
          className={`font-serif text-2xl md:text-3xl ${
            darkSurface ? 'text-[#C89B36]' : 'text-[#8E2025]'
          }`}
        >
          {heading || DEFAULT_HEADINGS[kind]}
        </h3>
        {subtitle && (
          <p className="text-sm opacity-80 mt-1.5 leading-relaxed">{subtitle}</p>
        )}
      </div>

      {serverError && (
        <div
          className="mb-5 p-3.5 border border-[#8E2025] bg-[#8E2025]/10 text-sm"
          role="alert"
        >
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={kind === 'contact' ? 'md:col-span-2' : ''}>
          <label htmlFor={`${formIdPrefix}-name`} className={labelCls}>
            Customer Name *
          </label>
          <input
            id={`${formIdPrefix}-name`}
            type="text"
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="Full name"
            className={inputCls}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <p className={errCls}>{errors.name}</p>}
        </div>

        <div>
          <label htmlFor={`${formIdPrefix}-phone`} className={labelCls}>
            Phone Number {kind === 'contact' ? '(Optional)' : '*'}
          </label>
          <input
            id={`${formIdPrefix}-phone`}
            type="tel"
            value={values.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+91 98300 00000"
            className={inputCls}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <p className={errCls}>{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor={`${formIdPrefix}-email`} className={labelCls}>
            Email Address{' '}
            {kind === 'wedding' || kind === 'club' || kind === 'contact'
              ? '*'
              : '(Optional)'}
          </label>
          <input
            id={`${formIdPrefix}-email`}
            type="email"
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="guest@example.com"
            className={inputCls}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className={errCls}>{errors.email}</p>}
        </div>

        {kind === 'wedding' && (
          <div>
            <label htmlFor={`${formIdPrefix}-event`} className={labelCls}>
              Event Type *
            </label>
            <select
              id={`${formIdPrefix}-event`}
              value={values.eventType}
              onChange={(e) => updateField('eventType', e.target.value)}
              className={inputCls}
              aria-invalid={Boolean(errors.eventType)}
            >
              <option value="Traditional Bengali Wedding">Traditional Bengali Wedding</option>
              <option value="Bou Bhat / Reception">Bou Bhat / Reception</option>
              <option value="Engagement & Ashirbad">Engagement &amp; Ashirbad</option>
              <option value="Anniversary or Birthday Celebration">
                Anniversary or Birthday Celebration
              </option>
              <option value="Corporate Gala / Conference">Corporate Gala / Conference</option>
              <option value="Private Family Celebration">Private Family Celebration</option>
            </select>
            {errors.eventType && <p className={errCls}>{errors.eventType}</p>}
          </div>
        )}

        {kind === 'buffet' && (
          <div>
            <label htmlFor={`${formIdPrefix}-meal`} className={labelCls}>
              Buffet Session *
            </label>
            <select
              id={`${formIdPrefix}-meal`}
              value={values.mealSession}
              onChange={(e) => updateField('mealSession', e.target.value)}
              className={inputCls}
              aria-invalid={Boolean(errors.mealSession)}
            >
              <option value="Morning Rajbari Breakfast">Morning Rajbari Breakfast</option>
              <option value="Royal Midday Buffet (Lunch)">Royal Midday Buffet (Lunch)</option>
              <option value="Grand Evening Feast (Dinner)">Grand Evening Feast (Dinner)</option>
              <option value="Weekend Bengali Festival Spread">
                Weekend Bengali Festival Spread
              </option>
            </select>
            {errors.mealSession && <p className={errCls}>{errors.mealSession}</p>}
          </div>
        )}

        {(kind === 'table' || kind === 'bar' || kind === 'wedding' || kind === 'buffet') && (
          <div>
            <label htmlFor={`${formIdPrefix}-date`} className={labelCls}>
              {kind === 'wedding' ? 'Event Date *' : 'Preferred Date *'}
            </label>
            <input
              id={`${formIdPrefix}-date`}
              type="date"
              min={minDate}
              value={values.date}
              onChange={(e) => updateField('date', e.target.value)}
              className={inputCls}
              aria-invalid={Boolean(errors.date)}
            />
            {errors.date && <p className={errCls}>{errors.date}</p>}
          </div>
        )}

        {kind === 'table' && (
          <div>
            <label htmlFor={`${formIdPrefix}-time`} className={labelCls}>
              Preferred Time *
            </label>
            <input
              id={`${formIdPrefix}-time`}
              type="time"
              value={values.time}
              onChange={(e) => updateField('time', e.target.value)}
              className={inputCls}
              aria-invalid={Boolean(errors.time)}
            />
            {errors.time && <p className={errCls}>{errors.time}</p>}
          </div>
        )}

        {(kind === 'table' || kind === 'bar' || kind === 'wedding' || kind === 'buffet') && (
          <div>
            <label htmlFor={`${formIdPrefix}-guests`} className={labelCls}>
              {kind === 'wedding' ? 'Expected Guests *' : 'Number of Guests *'}
            </label>
            <input
              id={`${formIdPrefix}-guests`}
              type="number"
              min={1}
              max={kind === 'wedding' ? 1000 : 60}
              value={values.guests}
              onChange={(e) => updateField('guests', e.target.value)}
              className={`${inputCls} tabular-nums`}
              aria-invalid={Boolean(errors.guests)}
            />
            {errors.guests && <p className={errCls}>{errors.guests}</p>}
          </div>
        )}

        {kind === 'bar' && (
          <div className="md:col-span-2 pt-1">
            <label className="flex items-start gap-3 cursor-pointer text-sm">
              <input
                id={`${formIdPrefix}-age`}
                type="checkbox"
                checked={values.legalAgeConfirmed}
                onChange={(e) => updateField('legalAgeConfirmed', e.target.checked)}
                className="mt-1 w-4 h-4 accent-[#8E2025]"
              />
              <span>
                I confirm all guests in this party meet the legal drinking age under West Bengal regulations.
              </span>
            </label>
            {errors.legalAgeConfirmed && (
              <p className={errCls}>{errors.legalAgeConfirmed}</p>
            )}
          </div>
        )}

        <div className="md:col-span-2">
          <label htmlFor={`${formIdPrefix}-notes`} className={labelCls}>
            {kind === 'wedding'
              ? 'Additional Requirements (Mandap, Menu, Seating)'
              : kind === 'contact'
              ? 'Your Message *'
              : 'Special Requests & Seating Preferences'}
          </label>
          <textarea
            id={`${formIdPrefix}-notes`}
            rows={3}
            value={values.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            placeholder={
              kind === 'wedding'
                ? 'Share ceremonial dates, floral preferences, or private dining requests'
                : 'Dietary notes, family seating, or celebration details'
            }
            className={inputCls}
            aria-invalid={Boolean(errors.notes)}
          />
          {errors.notes && <p className={errCls}>{errors.notes}</p>}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-3.5 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#C89B36] hover:text-[#171412] transition-colors disabled:opacity-60 whitespace-nowrap cursor-pointer"
        >
          {submitting
            ? 'Logging Request...'
            : kind === 'wedding'
            ? 'Submit Venue Enquiry'
            : kind === 'table'
            ? 'Request Table Reservation'
            : 'Submit Enquiry'}
        </button>
        <span className="text-xs opacity-70">
          Confirmed directly by our Sovabazar Concierge Desk.
        </span>
      </div>
    </form>
  );
}
