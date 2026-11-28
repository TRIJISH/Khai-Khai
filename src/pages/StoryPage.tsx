import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PALACE_IMAGES } from '../data/palaceData';
import { FloorHero } from '../components/FloorHero';
import { AlponaDivider, AlponaMandala, PalaceImage } from '../components/AlponaMotifs';
import {
  JaminiRoyGallerySection,
  type JaminiArtworkVariant,
} from '../components/JaminiRoyArtworks';
import { LightboxModal, type LightboxItem } from '../components/LightboxModal';
import { usePageTitle } from '../utils/usePageTitle';

export function StoryPage() {
  usePageTitle(
    'Our Story',
    'The heritage behind KHAI KHAI: Zamindari hospitality, North Kolkata and East Bengal culinary lineage, Alpona floor art, and Jamini Roy folk-modernism.'
  );
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  return (
    <>
      <FloorHero
        eyebrow="Our Heritage & Philosophy"
        title="Not Just a Place to Eat, A Royal Experience of Bengal."
        bengaliTitle="বাংলার আতিথেয়তা ও রাজকীয় ঐতিহ্য"
        subtitle="Born from the grand bonedi houses of Kolkata, KHAI KHAI unites heirloom recipes, folk art, and architectural hospitality under one roof."
        imageSrc={PALACE_IMAGES.palaceDining}
        imageAlt="Heritage Zamindari architecture inside KHAI KHAI"
      />

      <section className="py-20 px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] mb-2">
              The Spirit of the Rajbari
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#171412] leading-tight">
              Where Dining Was Never Mere Sustenance, Always Ceremony
            </h2>
            <AlponaDivider className="!justify-start" />
            <p className="text-base text-[#171412]/85 leading-relaxed mb-4 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:text-[#8E2025]">
              In historic Bengal, a guest stepping across a courtyard marked with fresh white alpona was received not as a customer, but as royalty. Copper handis simmered before dawn, stone sil-nora ground mustard and poppy seeds by hand, and every meal unfolded as an unhurried ritual of conversation, art, and warmth.
            </p>
            <p className="text-base text-[#171412]/85 leading-relaxed">
              KHAI KHAI preserves that exact cadence across five thoughtfully composed floors: from our chandeliered Reception and First Floor Kansa dining room to the Second Floor colonial bar, Third Floor wedding hall, and Fourth Floor buffet &amp; private club.
            </p>
          </div>

          <div className="md:col-span-5 bg-[#171412] text-[#F5EBD7] border border-[#C89B36] p-8 text-center">
            <AlponaMandala size={180} tone="ivory" className="mx-auto mb-5" />
            <p className="font-serif italic text-lg text-[#C89B36]">
              “Atithi Devo Bhava”
            </p>
            <p className="text-xs text-[#F5EBD7]/80 mt-2 leading-relaxed">
              Every pigment in our palette—royal deep red, yellow ochre, warm ivory, pure white, and lamp-black—echoes Bengal’s terracotta temples, Kalighat pats, and Zamindari architecture.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#171412] text-[#F5EBD7] py-16 px-6 border-y border-[#C89B36]/40">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-[#C89B36]/45 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C89B36] mb-2">
              01. Culinary Dual Heritage
            </p>
            <h3 className="font-serif text-2xl text-[#FFFFFF] mb-3">
              Epar Bangla &amp; Opar Bangla
            </h3>
            <p className="text-sm text-[#F5EBD7]/80 leading-relaxed">
              Our kitchens honour both North Kolkata’s delicate, ghee-perfumed bonedi dishes and East Bengal’s bold riverine hilsa and mustard traditions.
            </p>
          </div>
          <div className="border border-[#C89B36]/45 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C89B36] mb-2">
              02. Living Folk Art
            </p>
            <h3 className="font-serif text-2xl text-[#FFFFFF] mb-3">
              Alpona &amp; Jamini Roy Tradition
            </h3>
            <p className="text-sm text-[#F5EBD7]/80 leading-relaxed">
              Fresh rice-paste alpona borders line our thresholds while Kalighat and Bankura-inspired tempera works anchor every floor’s gallery walls.
            </p>
          </div>
          <div className="border border-[#C89B36]/45 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C89B36] mb-2">
              03. Five-Floor Craft
            </p>
            <h3 className="font-serif text-2xl text-[#FFFFFF] mb-3">
              Hospitality for Every Occasion
            </h3>
            <p className="text-sm text-[#F5EBD7]/80 leading-relaxed">
              Whether an intimate dinner for two, a dusk gathering at The Royal Bar, or a 450-guest Bengali wedding, each floor holds its own sanctuary.
            </p>
          </div>
        </div>
      </section>

      <JaminiRoyGallerySection
        onSelectArtwork={(
          title: string,
          caption: string,
          imageSrc?: string,
          svgVariant?: JaminiArtworkVariant
        ) => setLightbox({ title, caption, imageSrc, svgVariant })}
      />

      <section className="pb-20 px-6 text-center">
        <Link
          to="/contact#reserve"
          className="inline-block px-7 py-3.5 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.16em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
        >
          Reserve Your Palace Experience
        </Link>
      </section>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}
