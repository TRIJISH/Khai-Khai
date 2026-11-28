import React from 'react';
import { BAR_BEVERAGES, FLOORS, PALACE_IMAGES } from '../data/palaceData';
import { FloorHero } from '../components/FloorHero';
import { AlponaDivider, PalaceImage } from '../components/AlponaMotifs';
import { VirtualBuildingTour } from '../components/VirtualBuildingTour';
import { EnquiryForm } from '../components/EnquiryForm';
import { usePageTitle } from '../utils/usePageTitle';

export function BarPage() {
  const floor = FLOORS[2];
  usePageTitle(
    'Second Floor — The Royal Bar',
    'Colonial Bengal luxury bar and lounge on the Second Floor of KHAI KHAI: mahogany bar counter, signature botanical mocktails, and Bengali bar pairings.'
  );

  return (
    <>
      <FloorHero
        eyebrow="Second Floor · Colonial Bengal Lounge"
        title={floor.headline}
        bengaliTitle={floor.bengaliTitle}
        subtitle={floor.subtitle}
        imageSrc={PALACE_IMAGES.colonialBar}
        imageAlt={floor.heroAlt}
        actions={
          <>
            <a
              href="#beverage-menu"
              className="px-6 py-3 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.16em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
            >
              Beverage &amp; Mocktail Menu
            </a>
            <a
              href="#bar-enquiry"
              className="px-6 py-3 border border-[#C89B36] text-[#F5EBD7] text-xs uppercase tracking-[0.16em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
            >
              Reserve Lounge Seating
            </a>
          </>
        }
      />

      {/* Lounge Atmosphere & Design */}
      <section className="bg-[#171412] text-[#F5EBD7] py-20 px-6 border-b border-[#C89B36]/40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C89B36] mb-2">
              Mahogany, Brass &amp; Amber Lamplight
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#FFFFFF] leading-tight">
              An Intimate Sanctuary Inspired by Old Calcutta
            </h2>
            <AlponaDivider variant="dark" className="!justify-start" />
            <p className="text-base text-[#F5EBD7]/85 leading-relaxed mb-6">
              {floor.description}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {floor.highlights.map((item) => (
                <li
                  key={item}
                  className="py-2.5 border-b border-[#C89B36]/25 flex items-start gap-2"
                >
                  <span className="text-[#C89B36]" aria-hidden="true">❖</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 border border-[#C89B36] p-2 bg-[#171412]">
            <PalaceImage
              src={PALACE_IMAGES.colonialBar}
              alt="Tufted crimson leather armchairs and backlit mahogany bar counter inside The Royal Bar"
              className="w-full h-full min-h-[300px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Beverage, Mocktails & Pairings Menu */}
      <section id="beverage-menu" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] mb-2">
            Apothecary Bar &amp; Lounge Plates
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-[#171412]">
            Botanical Mocktails, Reserves &amp; Pairings
          </h2>
          <AlponaDivider />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BAR_BEVERAGES.map((drink) => (
            <article
              key={drink.id}
              className="bg-[#FFFFFF] border border-[#C89B36]/75 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#8E2025] mb-2">
                  <span>{drink.type}</span>
                  <span className="font-semibold tabular-nums">{drink.priceLabel}</span>
                </div>
                <h3 className="font-serif text-2xl text-[#171412]">{drink.name}</h3>
                <p className="font-bengali text-sm text-[#8E2025] mt-0.5">
                  {drink.bengaliName}
                </p>
                <p className="text-sm text-[#171412]/80 mt-3 leading-relaxed">
                  {drink.description}
                </p>
              </div>
              <p className="mt-5 pt-3 border-t border-[#C89B36]/35 text-xs text-[#171412]/70">
                {drink.pairingNote}
              </p>
            </article>
          ))}
        </div>

        {/* Responsible Drinking & Legal Age Notice */}
        <div className="mt-10 p-6 bg-[#171412] text-[#F5EBD7] border border-[#C89B36]">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C89B36] mb-1">
            Age Policy &amp; Responsible Hospitality
          </p>
          <p className="text-sm leading-relaxed text-[#F5EBD7]/85">
            Alcoholic selections at The Royal Bar are served strictly to guests of legal drinking age in accordance with West Bengal excise regulations. Zero-proof Bengal botanical mocktails and artisanal lounge platters are available to all accompanied evening guests. Please enjoy responsibly and make use of our Ground Floor chauffeur and valet coordination.
          </p>
        </div>
      </section>

      {/* Virtual Walkthrough */}
      <section className="pb-20 px-6 max-w-7xl mx-auto">
        <VirtualBuildingTour initialFloorSlug="bar" />
      </section>

      {/* Bar Reservation Enquiry */}
      <section
        id="bar-enquiry"
        className="bg-[#171412] py-20 px-6 border-t border-[#C89B36]/40"
      >
        <div className="max-w-4xl mx-auto">
          <EnquiryForm
            kind="bar"
            defaultFloor="Second Floor — The Royal Bar"
            heading="Reserve Lounge or Private Alcove Seating"
            subtitle="Request crimson leather parlour seating or a private veiled alcove for your evening gathering."
            darkSurface
          />
        </div>
      </section>
    </>
  );
}
