import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FLOORS, PALACE_IMAGES } from '../data/palaceData';
import { FloorHero } from '../components/FloorHero';
import { AlponaDivider, AlponaMandala, PalaceImage } from '../components/AlponaMotifs';
import { JaminiRoySvgCanvas } from '../components/JaminiRoyArtworks';
import { VirtualBuildingTour } from '../components/VirtualBuildingTour';
import { EnquiryForm } from '../components/EnquiryForm';
import { LightboxModal, type LightboxItem } from '../components/LightboxModal';
import { usePageTitle } from '../utils/usePageTitle';

export function ReceptionPage() {
  const floor = FLOORS[0];
  usePageTitle(
    'Reception — Ground Floor',
    'Ground Floor Palace Entrance at KHAI KHAI: royal chandelier foyer, hand-drawn Alpona, teak concierge desk, and guest lounge.'
  );
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  return (
    <>
      <FloorHero
        eyebrow="Ground Floor · Palace Entrance"
        title={floor.headline}
        bengaliTitle={floor.bengaliTitle}
        subtitle={floor.subtitle}
        imageSrc={floor.heroImage}
        imageAlt={floor.heroAlt}
        actions={
          <>
            <a
              href="#reception-assist"
              className="px-6 py-3 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.16em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
            >
              Reservation Assistance
            </a>
            <a
              href="#reception-tour"
              className="px-6 py-3 border border-[#C89B36] text-[#F5EBD7] text-xs uppercase tracking-[0.16em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
            >
              Virtual Walkthrough
            </a>
          </>
        }
      />

      {/* 1. Welcome to Khai Khai + Alpona Threshold */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] mb-2">
              01. Welcome to Khai Khai
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-[#171412] leading-tight">
              The Zamindari Foyer &amp; Morning Alpona
            </h2>
            <AlponaDivider className="!justify-start" />
            <p className="text-base text-[#171412]/85 leading-relaxed mb-6">
              {floor.description}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#171412]">
              {floor.highlights.map((item) => (
                <li
                  key={item}
                  className="py-2.5 border-b border-[#C89B36]/40 flex items-start gap-2"
                >
                  <span className="text-[#8E2025]" aria-hidden="true">❖</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#171412] border border-[#C89B36] p-8 text-center text-[#F5EBD7]">
            <AlponaMandala size={210} tone="ivory" className="mx-auto" />
            <p className="font-bengali text-lg text-[#C89B36] mt-5">
              শুভ স্বাগতম — খাই খাই রাজবাড়ি
            </p>
            <p className="text-xs text-[#F5EBD7]/80 mt-2 leading-relaxed">
              Every dawn, our resident artists draw fresh white rice-paste Alpona lotus medallions across the marble threshold—an auspicious Bengali welcome before your ascent upstairs.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Reception Interior & Art Gallery */}
      <section className="bg-[#FFFFFF] py-20 px-6 border-y border-[#C89B36]/40">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-10">
            <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] mb-2">
              02. Reception Interior &amp; Guest Lounge
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#171412]">
              Carved Burma Teak, Antique Brass &amp; Jamini Roy Canvases
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() =>
                setLightbox({
                  title: 'Chandeliered Reception Colonnade',
                  caption: 'Ground Floor entrance hall with Burma teak arches and crimson velvet waiting chairs.',
                  imageSrc: PALACE_IMAGES.palaceDining,
                })
              }
              className="text-left border border-[#C89B36]/70 bg-[#F5EBD7] overflow-hidden cursor-zoom-in"
            >
              <PalaceImage
                src={PALACE_IMAGES.palaceDining}
                alt="Reception colonnade and crystal chandelier"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-4">
                <h3 className="font-serif text-lg text-[#171412]">Grand Chandelier Hall</h3>
                <p className="text-xs text-[#171412]/75 mt-1">
                  Teak pillars and heritage lighting welcoming evening arrivals.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                setLightbox({
                  title: 'Welcome Parlour & Alpona Promenade',
                  caption: 'Hand-drawn courtyard alpona beside carved teak screens and velvet waiting seating.',
                  imageSrc: PALACE_IMAGES.buffetClub,
                })
              }
              className="text-left border border-[#C89B36]/70 bg-[#F5EBD7] overflow-hidden cursor-zoom-in"
            >
              <PalaceImage
                src={PALACE_IMAGES.buffetClub}
                alt="Guest waiting lounge with jali screens and alpona floor motifs"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-4">
                <h3 className="font-serif text-lg text-[#171412]">Guest Waiting Lounge</h3>
                <p className="text-xs text-[#171412]/75 mt-1">
                  Complimentary Darjeeling tea and Gondhoraj cooler served upon check-in.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                setLightbox({
                  title: 'Three Pujarinis — Reception Alcove Study',
                  caption: 'Jamini Roy folk-modernist tempera study displayed beside the concierge desk.',
                  svgVariant: 'pujarinis',
                })
              }
              className="text-left border border-[#C89B36]/70 bg-[#F5EBD7] overflow-hidden cursor-zoom-in"
            >
              <div className="w-full aspect-[4/3] overflow-hidden bg-[#F5EBD7]">
                <JaminiRoySvgCanvas variant="pujarinis" />
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg text-[#171412]">Reception Art Alcove</h3>
                <p className="text-xs text-[#171412]/75 mt-1">
                  Folk-modernist works curated along the ground-floor staircase.
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Virtual Walkthrough */}
      <section id="reception-tour" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] mb-2">
            03. Interactive Floor Exploration
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#171412]">
            Walk Through the Reception &amp; Ascend Upstairs
          </h2>
        </div>
        <VirtualBuildingTour initialFloorSlug="reception" />
      </section>

      {/* 4. Reservation Assistance */}
      <section
        id="reception-assist"
        className="bg-[#171412] py-20 px-6 border-t border-[#C89B36]/40"
      >
        <div className="max-w-4xl mx-auto">
          <EnquiryForm
            kind="table"
            defaultFloor="Ground Floor Reception — Table & Concierge Assistance"
            heading="Concierge Reservation Assistance"
            subtitle="Plan your arrival, valet coordination, or table seating across any floor through our Ground Floor reception desk."
            darkSurface
          />
        </div>
      </section>

      {/* 5. Explore Other Floors */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="font-serif text-2xl md:text-3xl text-[#171412] mb-6">
          Ascend to Our Upper Floors
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FLOORS.slice(1).map((nextFloor) => (
            <Link
              key={nextFloor.slug}
              to={nextFloor.path}
              className="p-5 bg-[#FFFFFF] border border-[#C89B36]/70 hover:border-[#8E2025] transition-colors flex flex-col justify-between"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#8E2025]">
                  {nextFloor.floorLevel}
                </p>
                <h3 className="font-serif text-xl text-[#171412] mt-1">
                  {nextFloor.name}
                </h3>
                <p className="text-xs text-[#171412]/75 mt-2">{nextFloor.subtitle}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#8E2025]">
                Visit Floor <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}
