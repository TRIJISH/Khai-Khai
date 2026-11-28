import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, Instagram } from 'lucide-react';
import {
  BENGALI_MENU,
  FLOORS,
  GALLERY_ITEMS,
  PALACE_IMAGES,
  TESTIMONIALS,
} from '../data/palaceData';
import { AlponaDivider, AlponaMandala, PalaceImage } from '../components/AlponaMotifs';
import {
  JaminiRoyGallerySection,
  type JaminiArtworkVariant,
} from '../components/JaminiRoyArtworks';
import { VirtualBuildingTour } from '../components/VirtualBuildingTour';
import { LightboxModal, type LightboxItem } from '../components/LightboxModal';
import { usePalaceConfig } from '../context/PalaceConfigContext';
import { usePageTitle } from '../utils/usePageTitle';

export function HomePage() {
  usePageTitle(
    'Home',
    'KHAI KHAI — The Royal Taste of Bengal. Luxury five-floor Bengali palace restaurant, colonial bar, wedding hall, buffet, and private club.'
  );
  const config = usePalaceConfig();
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  const featuredDishes = BENGALI_MENU.filter((d) => d.isChefSpecial).slice(0, 4);

  return (
    <>
      {/* 1. Cinematic Palace Hero */}
      <section className="relative min-h-[88vh] bg-[#171412] text-[#FFFFFF] flex items-end overflow-hidden">
        <PalaceImage
          src={PALACE_IMAGES.palaceDining}
          alt="KHAI KHAI Zamindari Palace Dining Hall illuminated by grand crystal chandeliers"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover opacity-70 scale-[1.02]"
          fallbackTitle="KHAI KHAI — Royal Palace Interior"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#171412] via-[#171412]/65 to-[#171412]/45"
          aria-hidden="true"
        />

        <div
          className="hidden lg:block absolute top-14 right-14 opacity-25 pointer-events-none"
          aria-hidden="true"
        >
          <AlponaMandala size={250} tone="ivory" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 py-16 md:py-24"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#C89B36] mb-3">
            The Royal Taste of Bengal · <span className="font-bengali">খাই খাই</span>
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl text-[#FFFFFF] leading-[1.06] max-w-4xl">
            A Royal Celebration of Bengal.
          </h1>
          <p className="text-base md:text-xl text-[#F5EBD7]/90 mt-5 max-w-2xl leading-relaxed">
            Where heritage meets hospitality and every meal becomes a memory. Five curated palace floors in Kolkata uniting heirloom Bengali cuisine, colonial lounge culture, and grand weddings.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#floor-directory"
              className="px-6 py-3.5 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.16em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors whitespace-nowrap"
            >
              Explore Our Floors
            </a>
            <Link
              to="/contact#reserve"
              className="px-6 py-3.5 bg-transparent text-[#F5EBD7] border border-[#C89B36] text-xs uppercase tracking-[0.16em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors whitespace-nowrap"
            >
              Reserve Your Experience
            </Link>
          </div>
        </motion.div>

        <a
          href="#floor-directory"
          aria-label="Scroll to Five-Floor Directory"
          className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[#C89B36] hover:text-[#FFFFFF] transition-colors flex flex-col items-center gap-1"
        >
          <span className="text-[10px] uppercase tracking-[0.25em]">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </section>

      {/* 2. Interactive Five-Floor Directory */}
      <section id="floor-directory" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] mb-2">
            Five Independent Destinations
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-[#171412]">
            Five Floors. One Zamindari Palace.
          </h2>
          <AlponaDivider />
          <p className="text-base text-[#171412]/80">
            Select any floor to step inside its architecture, culinary craft, and bespoke hospitality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {FLOORS.map((floor, index) => (
            <Link
              key={floor.slug}
              to={floor.path}
              className="group relative bg-[#171412] border border-[#C89B36]/80 overflow-hidden flex flex-col justify-end min-h-[340px] p-5 text-[#FFFFFF]"
            >
              <PalaceImage
                src={floor.heroImage}
                alt={floor.heroAlt}
                className="absolute inset-0 w-full h-full object-cover opacity-65 transition-transform duration-500 group-hover:scale-105"
                fallbackTitle={floor.name}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#171412] via-[#171412]/45 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C89B36]">
                  0{index + 1}. {floor.floorLevel}
                </p>
                <h3 className="font-serif text-2xl text-[#FFFFFF] mt-1 group-hover:text-[#C89B36] transition-colors">
                  {floor.name}
                </h3>
                <p className="font-bengali text-sm text-[#F5EBD7]/85 mt-0.5">
                  {floor.bengaliTitle}
                </p>
                <p className="text-xs text-[#F5EBD7]/80 mt-2 line-clamp-2">
                  {floor.subtitle}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#C89B36]">
                  Explore Floor <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Bengali Dishes & Culinary Showcase */}
      <section className="bg-[#171412] text-[#F5EBD7] py-20 px-6 border-y border-[#C89B36]/40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#C89B36] mb-3">
                First Floor · Royal Bengali Cuisine
              </p>
              <h2 className="font-serif text-3xl md:text-5xl text-[#FFFFFF] leading-tight">
                Heirloom Flavours Served on Hammered Kansa
              </h2>
              <p className="text-base text-[#F5EBD7]/85 mt-4 leading-relaxed">
                From slow-steamed Padma-style Shorshe Ilish and North Kolkata Kosha Mangsho to tender coconut Daab Chingri and earthen-pot Mishti Doi—every dish honours Bengal’s great kitchens.
              </p>
            </div>

            <div className="mt-8 border border-[#C89B36]/60 p-2 bg-[#171412]">
              <PalaceImage
                src={PALACE_IMAGES.bengaliFeast}
                alt="Traditional Bengali Kansa Thali with Shorshe Ilish, Kosha Mangsho, Daab Chingri, and Mishti Doi"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>

            <div className="mt-6">
              <Link
                to="/restaurant"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.16em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
              >
                View Full Bengali Menu <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {featuredDishes.map((dish) => (
              <article
                key={dish.id}
                className="bg-[#F5EBD7] text-[#171412] border border-[#C89B36] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#8E2025] mb-2">
                    <span>{dish.category}</span>
                    <span className="tabular-nums font-semibold">{dish.priceLabel}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#171412]">{dish.name}</h3>
                  <p className="font-bengali text-base text-[#8E2025] mt-0.5">
                    {dish.bengaliName}
                  </p>
                  <p className="text-sm text-[#171412]/80 mt-3 leading-relaxed">
                    {dish.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#C89B36]/40 flex items-center justify-between text-xs text-[#171412]/70">
                  <span>{dish.heritageNote}</span>
                  <span className="font-medium text-[#8E2025]">{dish.dietary}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Royal Weddings & Grand Celebrations Promotion */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch bg-[#8E2025] text-[#F5EBD7] border border-[#C89B36] p-6 md:p-10">
          <div className="lg:col-span-7 overflow-hidden border border-[#C89B36]">
            <PalaceImage
              src={PALACE_IMAGES.weddingBanquet}
              alt="KHAI KHAI Third Floor Wedding and Banquet Hall with floral mandap and crystal chandeliers"
              className="w-full h-full min-h-[300px] object-cover"
            />
          </div>
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C89B36] mb-2">
              Third Floor · Wedding &amp; Banquet Hall
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#FFFFFF] leading-tight">
              A Palace Built for Sacred Bengali Weddings
            </h2>
            <p className="font-bengali text-lg text-[#C89B36] mt-1">
              শুভ বিবাহ, বৌভাত ও রাজকীয় অভ্যর্থনা
            </p>
            <p className="text-sm md:text-base text-[#F5EBD7]/90 mt-4 leading-relaxed">
              From Shubho Drishti beneath twin crystal chandeliers to 450-guest Bou Bhat feasts served from our own royal kitchens, our Third Floor honours every ritual with architectural grace.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[#F5EBD7]/90">
              <li>• Capacity for up to 450 seated &amp; 700 floating guests</li>
              <li>• Bespoke marigold &amp; crimson velvet Chadnatola mandaps</li>
              <li>• Private bridal green suites &amp; dedicated wedding concierge</li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/wedding-hall"
                className="px-6 py-3 bg-[#C89B36] text-[#171412] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#FFFFFF] transition-colors"
              >
                Explore Wedding Hall
              </Link>
              <Link
                to="/wedding-hall#venue-enquiry"
                className="px-6 py-3 border border-[#F5EBD7] text-[#F5EBD7] text-xs uppercase tracking-[0.16em] hover:bg-[#FFFFFF] hover:text-[#171412] transition-colors"
              >
                Book a Venue
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Jamini Roy Paintings & Courtyard Alpona Cultural Section */}
      <JaminiRoyGallerySection
        onSelectArtwork={(
          title: string,
          caption: string,
          imageSrc?: string,
          svgVariant?: JaminiArtworkVariant
        ) => setLightbox({ title, caption, imageSrc, svgVariant })}
      />

      {/* 6. Interactive Building Virtual Walkthrough */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] mb-2">
            Virtual Palace Walkthrough
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-[#171412]">
            Step Through All Five Floors
          </h2>
          <AlponaDivider />
        </div>
        <VirtualBuildingTour initialFloorSlug="reception" />
      </section>

      {/* 7. Guest Words & Palace Photography Feed */}
      <section className="py-20 px-6 bg-[#FFFFFF] border-t border-[#C89B36]/40">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] mb-2">
                Guest Chronicles
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-[#171412]">
                Voices From Our Dining Rooms &amp; Weddings
              </h2>
              <div className="mt-8 space-y-6">
                {TESTIMONIALS.map((item) => (
                  <blockquote
                    key={item.id}
                    className="p-6 bg-[#F5EBD7]/65 border border-[#C89B36]/60"
                  >
                    <p className="font-serif italic text-base text-[#171412] leading-relaxed">
                      “{item.quote}”
                    </p>
                    <footer className="mt-3 text-xs text-[#8E2025] font-medium">
                      {item.author} · {item.occasion}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] mb-1">
                    Instagram · {config.instagramHandle}
                  </p>
                  <h2 className="font-serif text-3xl md:text-4xl text-[#171412]">
                    Inside the Palace Frame by Frame
                  </h2>
                </div>
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#8E2025] border-b border-[#8E2025] pb-1 hover:text-[#171412]"
                >
                  <Instagram className="w-4 h-4" /> Follow on Instagram
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {GALLERY_ITEMS.slice(0, 6).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setLightbox({
                        title: item.title,
                        caption: `${item.floorTag} — ${item.caption}`,
                        imageSrc: item.src,
                        svgVariant: item.artworkVariant,
                      })
                    }
                    className="group relative aspect-square overflow-hidden border border-[#C89B36]/60 bg-[#171412] cursor-zoom-in text-left"
                    aria-label={`Inspect ${item.title}`}
                  >
                    {item.src && (
                      <PalaceImage
                        src={item.src}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-[#171412]/80 px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-[11px] text-[#C89B36] truncate">{item.title}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}
