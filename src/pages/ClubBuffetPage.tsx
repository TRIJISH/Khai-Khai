import React from 'react';
import { BUFFET_SESSIONS, FLOORS, PALACE_IMAGES } from '../data/palaceData';
import { FloorHero } from '../components/FloorHero';
import { AlponaDivider, PalaceImage } from '../components/AlponaMotifs';
import { JaminiRoySvgCanvas } from '../components/JaminiRoyArtworks';
import { VirtualBuildingTour } from '../components/VirtualBuildingTour';
import { EnquiryForm } from '../components/EnquiryForm';
import { usePageTitle } from '../utils/usePageTitle';

export function ClubBuffetPage() {
  const floor = FLOORS[4];
  usePageTitle(
    'Fourth Floor — Club & Buffet',
    'Fourth Floor of KHAI KHAI featuring the Royal Bengali Buffet Pavilion with live counters and the Exclusive Private Members Club.'
  );

  return (
    <>
      <FloorHero
        eyebrow="Fourth Floor · Crown of the Palace"
        title={floor.headline}
        bengaliTitle={floor.bengaliTitle}
        subtitle={floor.subtitle}
        imageSrc={PALACE_IMAGES.buffetClub}
        imageAlt={floor.heroAlt}
        actions={
          <>
            <a
              href="#royal-buffet"
              className="px-6 py-3 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.16em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
            >
              Royal Buffet Timings
            </a>
            <a
              href="#exclusive-club"
              className="px-6 py-3 border border-[#C89B36] text-[#F5EBD7] text-xs uppercase tracking-[0.16em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
            >
              Exclusive Club
            </a>
          </>
        }
      />

      {/* SECTION A: ROYAL BUFFET */}
      <section id="royal-buffet" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-14">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] mb-2">
              Section A · The Royal Buffet Pavilion
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-[#171412] leading-tight">
              Copper Handis, Live Stations &amp; Family Feasts
            </h2>
            <AlponaDivider className="!justify-start" />
            <p className="text-base text-[#171412]/85 leading-relaxed mb-5">
              Anchored by an ivory marble counter of gleaming hammered brass and copper handis, our Royal Buffet celebrates Bengali hospitality at scale—from morning luchi-cholar dal breakfasts to festive weekend river-fish spreads and live seasonal pitha and dessert counters.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <li className="py-2 border-b border-[#C89B36]/40">❖ Breakfast, Lunch &amp; Dinner Buffets</li>
              <li className="py-2 border-b border-[#C89B36]/40">❖ Live Luchi, Chop &amp; Pitha Counters</li>
              <li className="py-2 border-b border-[#C89B36]/40">❖ Seasonal Hilsa &amp; Nolen Gur Festivals</li>
              <li className="py-2 border-b border-[#C89B36]/40">❖ Artisanal Mishti &amp; Payesh Gallery</li>
            </ul>
          </div>

          <div className="lg:col-span-6 border border-[#C89B36] p-2 bg-[#171412]">
            <PalaceImage
              src={PALACE_IMAGES.buffetClub}
              alt="Royal Buffet brass handi station with hand-drawn white alpona floor borders"
              className="w-full h-full min-h-[290px] object-cover"
            />
          </div>
        </div>

        {/* Buffet Sessions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {BUFFET_SESSIONS.map((session) => (
            <article
              key={session.id}
              className="bg-[#FFFFFF] border border-[#C89B36]/80 p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#8E2025] tabular-nums">
                  {session.timing}
                </p>
                <h3 className="font-serif text-xl text-[#171412] mt-2">
                  {session.name}
                </h3>
                <p className="font-bengali text-sm text-[#8E2025] mt-0.5">
                  {session.bengaliName}
                </p>
                <p className="text-sm text-[#171412]/80 mt-3 leading-relaxed">
                  {session.highlights}
                </p>
              </div>
              <p className="mt-5 pt-3 border-t border-[#C89B36]/40 font-serif text-lg text-[#8E2025] font-semibold tabular-nums">
                {session.price}
              </p>
            </article>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <EnquiryForm
            kind="buffet"
            defaultFloor="Fourth Floor — Royal Buffet Pavilion"
            heading="Reserve a Buffet Table"
            subtitle="Book family seating for Breakfast, Lunch, Dinner, or our Weekend Bengali Festival Spread."
          />
        </div>
      </section>

      {/* SECTION B: EXCLUSIVE CLUB */}
      <section
        id="exclusive-club"
        className="bg-[#171412] text-[#F5EBD7] py-20 px-6 border-y border-[#C89B36]/40"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-14">
            <div className="lg:col-span-5 border border-[#C89B36] p-3 bg-[#F5EBD7]">
              <div className="aspect-[3/4] max-h-[420px] mx-auto">
                <JaminiRoySvgCanvas variant="baul" />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.26em] text-[#C89B36] mb-2">
                Section B · The Exclusive Club
              </p>
              <h2 className="font-serif text-3xl md:text-5xl text-[#FFFFFF] leading-tight">
                A Private Cultural Salon Above Kolkata
              </h2>
              <AlponaDivider variant="dark" className="!justify-start" />
              <p className="text-base text-[#F5EBD7]/85 leading-relaxed mb-6">
                Screened behind hand-carved wooden jali partitions, the Exclusive Club offers crimson and ochre velvet lounges, private salon dining, curated Rabindra Sangeet and Baul acoustic evenings, and bespoke privileges for patrons and corporate members.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 border border-[#C89B36]/40">
                  <h3 className="font-serif text-lg text-[#C89B36]">Member Lounge &amp; Library</h3>
                  <p className="text-xs text-[#F5EBD7]/80 mt-1">
                    Quiet velvet alcoves for unhurried conversation, tea rituals, and evening tastings.
                  </p>
                </div>
                <div className="p-4 border border-[#C89B36]/40">
                  <h3 className="font-serif text-lg text-[#C89B36]">Acoustic Music &amp; Salons</h3>
                  <p className="text-xs text-[#F5EBD7]/80 mt-1">
                    Intimate sitar, esraj, and Baul recitals every Friday and Saturday evening.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <EnquiryForm
              kind="club"
              defaultFloor="Fourth Floor — Exclusive Private Club"
              heading="Club Membership & Private Salon Enquiry"
              subtitle="Inquire about annual patron membership or booking the jali-screened private club lounge."
              darkSurface
            />
          </div>
        </div>
      </section>

      {/* Virtual Walkthrough */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <VirtualBuildingTour initialFloorSlug="club-buffet" />
      </section>
    </>
  );
}
