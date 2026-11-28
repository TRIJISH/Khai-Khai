import React, { useState } from 'react';
import {
  FLOORS,
  PALACE_IMAGES,
  WEDDING_SETUPS,
} from '../data/palaceData';
import { FloorHero } from '../components/FloorHero';
import { AlponaDivider, AlponaMandala, PalaceImage } from '../components/AlponaMotifs';
import { VirtualBuildingTour } from '../components/VirtualBuildingTour';
import { EnquiryForm } from '../components/EnquiryForm';
import { LightboxModal, type LightboxItem } from '../components/LightboxModal';
import { usePageTitle } from '../utils/usePageTitle';

export function WeddingHallPage() {
  const floor = FLOORS[3];
  usePageTitle(
    'Third Floor — Wedding & Banquet Hall',
    'Royal Bengali Wedding and Banquet Hall at KHAI KHAI: grand crystal chandeliers, ceremonial mandap stages, 450-seat capacity, and bespoke event catering.'
  );
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  return (
    <>
      <FloorHero
        eyebrow="Third Floor · Royal Wedding & Banquet Destination"
        title={floor.headline}
        bengaliTitle={floor.bengaliTitle}
        subtitle={floor.subtitle}
        imageSrc={PALACE_IMAGES.weddingBanquet}
        imageAlt={floor.heroAlt}
        actions={
          <>
            <a
              href="#venue-enquiry"
              className="px-6 py-3 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.16em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
            >
              Book a Venue
            </a>
            <a
              href="#hall-configurations"
              className="px-6 py-3 border border-[#C89B36] text-[#F5EBD7] text-xs uppercase tracking-[0.16em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
            >
              View Hall Capacities
            </a>
          </>
        }
      />

      {/* Architectural Grandeur & Capacity Metrics */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] mb-2">
              Ceremonial Architecture
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-[#171412] leading-tight">
              Twin Chandeliers, Arched Colonnades &amp; Sacred Mandaps
            </h2>
            <AlponaDivider className="!justify-start" />
            <p className="text-base text-[#171412]/85 leading-relaxed mb-6">
              {floor.description}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-b border-[#C89B36]/50 py-5">
              <div>
                <p className="font-serif text-2xl text-[#8E2025] tabular-nums">450</p>
                <p className="text-xs text-[#171412]/75 mt-0.5">Seated Banquet Guests</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#8E2025] tabular-nums">700</p>
                <p className="text-xs text-[#171412]/75 mt-0.5">Floating Reception Flow</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#8E2025] tabular-nums">22 ft</p>
                <p className="text-xs text-[#171412]/75 mt-0.5">Chandelier Ceiling Height</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() =>
                setLightbox({
                  title: 'Decorated Bengali Wedding Mandap & Banquet Hall',
                  caption:
                    'Full ceremonial layout with ivory silk drapery, crimson velvet, marigold floral garlands, and candlelit round dining tables.',
                  imageSrc: PALACE_IMAGES.weddingBanquet,
                })
              }
              className="sm:col-span-2 border border-[#C89B36] p-2 bg-[#171412] text-left cursor-zoom-in"
            >
              <PalaceImage
                src={PALACE_IMAGES.weddingBanquet}
                alt="Decorated Bengali wedding hall with floral mandap and chandeliers"
                className="w-full aspect-[16/9] object-cover"
              />
              <p className="text-xs text-[#C89B36] pt-2 px-1">
                Decorated Ceremonial Setup · Click to inspect full view
              </p>
            </button>

            <button
              type="button"
              onClick={() =>
                setLightbox({
                  title: 'Architectural Hall Interior (Before Floral Dressing)',
                  caption:
                    'Carved Burma teak columns, crystal chandeliers, and heritage arches ready for custom stage design or corporate seating.',
                  imageSrc: PALACE_IMAGES.palaceDining,
                })
              }
              className="border border-[#C89B36] p-2 bg-[#171412] text-left cursor-zoom-in"
            >
              <PalaceImage
                src={PALACE_IMAGES.palaceDining}
                alt="Architectural colonnade hall interior before ceremonial floral staging"
                className="w-full aspect-[4/3] object-cover"
              />
              <p className="text-xs text-[#F5EBD7]/85 pt-2 px-1">
                Architectural Colonnade &amp; Chandeliers
              </p>
            </button>

            <div className="border border-[#C89B36] p-5 bg-[#8E2025] text-[#F5EBD7] flex flex-col justify-between items-center text-center">
              <AlponaMandala size={120} tone="ivory" />
              <div className="mt-3">
                <p className="font-bengali text-base text-[#C89B36]">শুভ বিবাহ ও আশীর্বাদ</p>
                <p className="text-xs text-[#F5EBD7]/85 mt-1">
                  Courtyard Alpona aisles &amp; traditional brass lamps prepared for every ceremony.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hall Configurations & Celebration Types */}
      <section
        id="hall-configurations"
        className="bg-[#171412] text-[#F5EBD7] py-20 px-6 border-y border-[#C89B36]/40"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C89B36] mb-2">
              Ceremonial Possibilities
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-[#FFFFFF]">
              Weddings, Receptions &amp; Private Milestones
            </h2>
            <AlponaDivider variant="dark" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WEDDING_SETUPS.map((setup) => (
              <article
                key={setup.id}
                className="bg-[#F5EBD7] text-[#171412] border border-[#C89B36] p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#8E2025] font-medium">
                    {setup.capacity}
                  </p>
                  <h3 className="font-serif text-2xl text-[#171412] mt-2">
                    {setup.title}
                  </h3>
                  <p className="font-bengali text-base text-[#8E2025] mt-0.5">
                    {setup.bengaliTitle}
                  </p>
                  <p className="text-xs text-[#171412]/70 mt-1 mb-3">
                    {setup.configuration}
                  </p>
                  <p className="text-sm text-[#171412]/85 leading-relaxed">
                    {setup.description}
                  </p>
                </div>
                <ul className="mt-5 pt-4 border-t border-[#C89B36]/45 space-y-1.5 text-xs text-[#171412]/85">
                  {setup.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Walkthrough */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <VirtualBuildingTour initialFloorSlug="wedding-hall" />
      </section>

      {/* Book a Venue / Event Enquiry Form */}
      <section
        id="venue-enquiry"
        className="bg-[#8E2025] py-20 px-6 border-t border-[#C89B36]"
      >
        <div className="max-w-4xl mx-auto">
          <EnquiryForm
            kind="wedding"
            defaultFloor="Third Floor — Wedding & Banquet Hall"
            heading="Book a Venue · Wedding & Event Enquiry"
            subtitle="Share your ceremony dates, expected guest count, and decor vision. Our Wedding Concierge arranges a private hall walkthrough and bespoke banquet tasting."
            darkSurface={false}
          />
        </div>
      </section>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}
