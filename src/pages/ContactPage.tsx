import React, { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone, Search } from 'lucide-react';
import { PALACE_IMAGES } from '../data/palaceData';
import { FloorHero } from '../components/FloorHero';
import { AlponaDivider } from '../components/AlponaMotifs';
import { EnquiryForm } from '../components/EnquiryForm';
import { usePalaceConfig } from '../context/PalaceConfigContext';
import { usePageTitle } from '../utils/usePageTitle';

interface LookupResult {
  referenceCode: string;
  kind: string;
  name: string;
  floor: string;
  date: string;
  guests: string;
  status: string;
  createdAt: string;
}

export function ContactPage() {
  const config = usePalaceConfig();
  usePageTitle(
    'Contact & Reservations',
    'Reserve a table, inquire about private events, check an enquiry reference, or reach the KHAI KHAI palace concierge in Kolkata.'
  );

  const [lookupCode, setLookupCode] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [lookupResult, setLookupResult] = useState<LookupResult | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = lookupCode.trim();
    if (!trimmed) {
      setLookupError('Enter a reference code such as KK-2026-0101.');
      setLookupResult(null);
      return;
    }

    setLookupLoading(true);
    setLookupError('');
    setLookupResult(null);
    try {
      const res = await fetch(`/api/enquiries/${encodeURIComponent(trimmed)}`);
      if (!res.ok) {
        setLookupError('No enquiry found with that reference code.');
        return;
      }
      const data = (await res.json()) as LookupResult;
      setLookupResult(data);
    } catch {
      setLookupError('Unable to check enquiry status right now.');
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <>
      <FloorHero
        eyebrow="Palace Concierge & Desk"
        title="Contact & Reservations"
        bengaliTitle="যোগাযোগ ও আসন সংরক্ষণ"
        subtitle="Reach our Sovabazar heritage palace for table bookings, wedding walk-throughs, private club membership, or bespoke dietary requests."
        imageSrc={PALACE_IMAGES.palaceDining}
        imageAlt="KHAI KHAI Palace Reception and Dining Hall"
      />

      {/* Contact Information + General Message */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] mb-2">
                Visit the Palace
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-[#171412]">
                Sovabazar Heritage Quarter
              </h2>
              <AlponaDivider className="!justify-start" />
            </div>

            <div className="bg-[#FFFFFF] border border-[#C89B36]/80 p-6 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8E2025] mt-1 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#8E2025]">Address</p>
                  <p className="text-[#171412] mt-0.5">{config.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#8E2025] mt-1 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#8E2025]">Telephone</p>
                  <p className="text-[#171412] tabular-nums mt-0.5">{config.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#8E2025] mt-1 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#8E2025]">Email</p>
                  <p className="text-[#171412] mt-0.5">{config.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#8E2025] mt-1 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#8E2025]">Opening Hours</p>
                  <p className="text-[#171412] mt-0.5">{config.hours}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#C89B36]/35 space-y-3">
                <p className="text-xs text-[#171412]/75 tabular-nums">
                  Sovabazar Heritage Quarter · 22.5958° N, 88.3662° E · Valet Courtyard Available
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={config.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 bg-[#171412] text-[#F5EBD7] border border-[#C89B36] text-xs uppercase tracking-[0.14em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
                  >
                    Open in Google Maps
                  </a>
                  <a
                    href={`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(
                      'Namaskar, I would like to reserve a table or speak with the KHAI KHAI Concierge.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.14em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Concierge</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Enquiry Reference Lookup */}
            <form
              onSubmit={handleLookup}
              className="bg-[#171412] text-[#F5EBD7] border border-[#C89B36] p-6"
            >
              <h3 className="font-serif text-xl text-[#C89B36]">
                Check an Existing Enquiry Reference
              </h3>
              <p className="text-xs text-[#F5EBD7]/80 mt-1 mb-4">
                Enter the reference code issued after submitting any reservation or event form.
              </p>
              <div className="flex gap-2">
                <label htmlFor="ref-lookup-input" className="sr-only">
                  Enquiry Reference Code
                </label>
                <input
                  id="ref-lookup-input"
                  type="text"
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value)}
                  placeholder="e.g. KK-2026-0101"
                  className="flex-1 px-3 py-2 bg-[#FFFFFF] text-[#171412] border border-[#C89B36] text-sm"
                />
                <button
                  type="submit"
                  disabled={lookupLoading}
                  className="px-4 py-2 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.12em] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>{lookupLoading ? 'Checking' : 'Lookup'}</span>
                </button>
              </div>
              {lookupError && (
                <p className="text-xs text-[#C89B36] mt-2">{lookupError}</p>
              )}
              {lookupResult && (
                <div className="mt-4 p-3 border border-[#C89B36]/50 text-xs space-y-1">
                  <p className="text-[#C89B36] font-semibold">
                    {lookupResult.referenceCode} · {lookupResult.status}
                  </p>
                  <p>Guest: {lookupResult.name}</p>
                  {lookupResult.floor && <p>Floor: {lookupResult.floor}</p>}
                  {lookupResult.date && <p>Date: {lookupResult.date}</p>}
                </div>
              )}
            </form>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              kind="contact"
              defaultFloor="General Palace Concierge"
              heading="Send a General Message"
              subtitle="Questions regarding dietary accommodations, heritage tours, photography permits, or valet parking."
            />
          </div>
        </div>
      </section>

      {/* Dedicated Table Reservation Section */}
      <section
        id="reserve"
        className="bg-[#171412] py-20 px-6 border-t border-[#C89B36]/40"
      >
        <div className="max-w-4xl mx-auto">
          <EnquiryForm
            kind="table"
            defaultFloor="First Floor — Royal Bengali Restaurant"
            heading="Reserve Your Table Experience"
            subtitle="Select your preferred dining date, seating time, and party size. Our team confirms availability directly."
            darkSurface
          />
        </div>
      </section>
    </>
  );
}
