import React, { useMemo, useState } from 'react';
import { Download, Search } from 'lucide-react';
import { BENGALI_MENU, FLOORS, PALACE_IMAGES } from '../data/palaceData';
import {
  filterMenuDishes,
  type DietaryPreference,
  type DishCategory,
} from '../utils/menuFilter';
import { FloorHero } from '../components/FloorHero';
import { AlponaDivider, PalaceImage } from '../components/AlponaMotifs';
import { VirtualBuildingTour } from '../components/VirtualBuildingTour';
import { EnquiryForm } from '../components/EnquiryForm';
import { usePageTitle } from '../utils/usePageTitle';

const CATEGORIES: DishCategory[] = [
  'All',
  'Traditional Thali',
  'North Kolkata',
  'East Bengal',
  'Fish & Seafood',
  'Mutton & Chicken',
  'Vegetarian',
  'Desserts & Mishti',
  'Chef Specials',
];

export function RestaurantPage() {
  const floor = FLOORS[1];
  usePageTitle(
    'First Floor — Royal Bengali Restaurant',
    'Authentic Bengali fine dining at KHAI KHAI: Kansa thalis, North Kolkata & East Bengal specialities, Shorshe Ilish, Kosha Mangsho, and traditional mishti.'
  );

  const [category, setCategory] = useState<DishCategory>('All');
  const [dietary, setDietary] = useState<DietaryPreference>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDishes = useMemo(
    () => filterMenuDishes(BENGALI_MENU, category, dietary, searchQuery),
    [category, dietary, searchQuery]
  );

  const handleDownloadMenu = () => {
    const lines = [
      'KHAI KHAI — THE ROYAL TASTE OF BENGAL',
      'First Floor: Royal Bengali Fine Dining Menu',
      '==========================================',
      '',
      ...BENGALI_MENU.map(
        (d) =>
          `${d.name} (${d.bengaliName}) [${d.dietary}] — ${d.priceLabel}\nCategory: ${d.category}\n${d.description}\n`
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'KHAI-KHAI-Royal-Bengali-Menu.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <FloorHero
        eyebrow="First Floor · Authentic Bengali Fine Dining"
        title={floor.headline}
        bengaliTitle={floor.bengaliTitle}
        subtitle={floor.subtitle}
        imageSrc={PALACE_IMAGES.palaceDining}
        imageAlt="KHAI KHAI First Floor dining colonnade dressed in crimson velvet and kansa brassware"
        actions={
          <>
            <a
              href="#royal-menu"
              className="px-6 py-3 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.16em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
            >
              Explore Bengali Menu
            </a>
            <a
              href="#table-reservation"
              className="px-6 py-3 border border-[#C89B36] text-[#F5EBD7] text-xs uppercase tracking-[0.16em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
            >
              Reserve a Table
            </a>
          </>
        }
      />

      {/* Dining Experiences + Chef's Special Highlight */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] mb-2">
              Traditional Bengali Hospitality
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#171412] leading-tight">
              Family Dining, Couple Alcoves &amp; Private Zamindar Rooms
            </h2>
            <AlponaDivider className="!justify-start" />
            <p className="text-base text-[#171412]/85 leading-relaxed mb-6">
              {floor.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-[#FFFFFF] border border-[#C89B36]/60">
                <h3 className="font-serif text-lg text-[#8E2025]">Family &amp; Kansa Thali</h3>
                <p className="text-xs text-[#171412]/75 mt-1 leading-relaxed">
                  Generous multi-generation tables dressed for Sunday feasts and celebratory thalis.
                </p>
              </div>
              <div className="p-4 bg-[#FFFFFF] border border-[#C89B36]/60">
                <h3 className="font-serif text-lg text-[#8E2025]">Private Dining Chambers</h3>
                <p className="text-xs text-[#171412]/75 mt-1 leading-relaxed">
                  Three curtained chambers seating 8 to 20 guests with dedicated butler service.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-[#C89B36] bg-[#171412] p-2">
              <PalaceImage
                src={PALACE_IMAGES.bengaliFeast}
                alt="Maharaja Zamindari Kansa Thali spread"
                className="w-full h-full min-h-[260px] object-cover"
              />
            </div>
            <div className="border border-[#C89B36] bg-[#171412] p-2">
              <PalaceImage
                src={PALACE_IMAGES.jaminiRoyArt}
                alt="Jamini Roy tempera painting hanging inside the First Floor dining gallery"
                className="w-full h-full min-h-[260px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Searchable & Filterable Royal Menu */}
      <section
        id="royal-menu"
        className="bg-[#171412] text-[#F5EBD7] py-20 px-6 border-y border-[#C89B36]/40"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#C89B36] mb-2">
                Curated Culinary Archive · <span className="font-bengali">রসনাতৃপ্তি</span>
              </p>
              <h2 className="font-serif text-3xl md:text-5xl text-[#FFFFFF]">
                The First Floor Menu
              </h2>
              <p className="text-sm text-[#F5EBD7]/80 mt-2 max-w-xl">
                Search by English or Bengali dish name, or filter across North Kolkata, East Bengal, River Fish, Vegetarian, and Mishti traditions.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDownloadMenu}
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#C89B36] text-[#C89B36] text-xs uppercase tracking-[0.14em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors self-start cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Menu Sheet</span>
            </button>
          </div>

          {/* Search + Dietary Filter Row */}
          <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-6">
            <div className="relative flex-1 max-w-md">
              <label htmlFor="menu-search-input" className="sr-only">
                Search Bengali menu dishes
              </label>
              <Search className="w-4 h-4 text-[#C89B36] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="menu-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search e.g. Ilish, Kosha, Posto, ইলিশ..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#FFFFFF] text-[#171412] border border-[#C89B36] text-sm focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2" role="group" aria-label="Dietary preference">
              {(['All', 'Veg', 'Non-Veg'] as DietaryPreference[]).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setDietary(opt)}
                  aria-pressed={dietary === opt}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    dietary === opt
                      ? 'bg-[#C89B36] text-[#171412] border-[#C89B36] font-semibold'
                      : 'bg-transparent text-[#F5EBD7] border-[#C89B36]/40 hover:border-[#C89B36]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 pb-8 border-b border-[#C89B36]/25">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={`px-3.5 py-2 text-xs tracking-wide border transition-colors cursor-pointer whitespace-nowrap ${
                  category === cat
                    ? 'bg-[#8E2025] text-[#FFFFFF] border-[#C89B36]'
                    : 'bg-[#171412] text-[#F5EBD7]/85 border-[#C89B36]/35 hover:border-[#C89B36]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Menu Results */}
          {filteredDishes.length === 0 ? (
            <div className="py-16 text-center border border-[#C89B36]/30 mt-8">
              <p className="font-serif text-2xl text-[#C89B36]">No matching dishes found</p>
              <p className="text-sm text-[#F5EBD7]/75 mt-2">
                Try clearing your search or switching back to All Categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setDietary('All');
                  setSearchQuery('');
                }}
                className="mt-4 px-5 py-2.5 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.14em] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8"
              data-testid="menu-dish-grid"
            >
              {filteredDishes.map((dish) => {
                const showPhoto =
                  dish.isChefSpecial || dish.category === 'Traditional Thali';
                const cardPhoto =
                  dish.category === 'Traditional Thali' ||
                  dish.category === 'Fish & Seafood' ||
                  dish.category === 'East Bengal'
                    ? PALACE_IMAGES.bengaliFeast
                    : dish.category === 'Desserts & Mishti'
                    ? PALACE_IMAGES.buffetClub
                    : PALACE_IMAGES.palaceDining;

                return (
                  <article
                    key={dish.id}
                    className="bg-[#F5EBD7] text-[#171412] border border-[#C89B36] flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      {showPhoto && (
                        <div className="h-44 overflow-hidden border-b border-[#C89B36]/50 bg-[#171412]">
                          <PalaceImage
                            src={cardPhoto}
                            alt={`${dish.name} — ${dish.bengaliName}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center justify-between gap-2 text-xs mb-2">
                          <span className="text-[#8E2025] font-medium">
                            {dish.category}
                            {dish.isChefSpecial ? ' · Chef’s Special' : ''}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-medium">
                            <span
                              className={`inline-block w-2.5 h-2.5 border ${
                                dish.dietary === 'Veg'
                                  ? 'bg-[#C89B36] border-[#171412]'
                                  : 'bg-[#8E2025] border-[#171412]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{dish.dietary}</span>
                          </span>
                        </div>

                        <h3 className="font-serif text-2xl text-[#171412] leading-snug">
                          {dish.name}
                        </h3>
                        <p className="font-bengali text-base text-[#8E2025] mt-0.5">
                          {dish.bengaliName}
                        </p>
                        <p className="text-sm text-[#171412]/80 mt-3 leading-relaxed">
                          {dish.description}
                        </p>
                      </div>
                    </div>

                    <div className="mx-6 mb-5 pt-3 border-t border-[#C89B36]/45 flex items-center justify-between gap-3">
                      <span className="text-xs text-[#171412]/70">{dish.heritageNote}</span>
                      <span className="font-serif text-lg text-[#8E2025] font-semibold tabular-nums whitespace-nowrap">
                        {dish.priceLabel}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Virtual Walkthrough */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] mb-2">
            Explore the Dining Floor
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#171412]">
            Virtual Walkthrough &amp; Building Navigation
          </h2>
        </div>
        <VirtualBuildingTour initialFloorSlug="restaurant" />
      </section>

      {/* Table Reservation Form */}
      <section
        id="table-reservation"
        className="bg-[#171412] py-20 px-6 border-t border-[#C89B36]/40"
      >
        <div className="max-w-4xl mx-auto">
          <EnquiryForm
            kind="table"
            defaultFloor="First Floor — Royal Bengali Restaurant"
            heading="Reserve Your Table on the First Floor"
            subtitle="Request lunch, evening dinner, or a Private Zamindar Dining Chamber. Our restaurant maître d’ confirms every booking personally."
            darkSurface
          />
        </div>
      </section>
    </>
  );
}
