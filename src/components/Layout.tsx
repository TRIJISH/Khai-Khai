import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import { FLOORS } from '../data/palaceData';
import { usePalaceConfig } from '../context/PalaceConfigContext';

export function Layout({ children }: { children: React.ReactNode }) {
  const config = usePalaceConfig();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-xs uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors py-2 border-b ${
      isActive
        ? 'text-[#C89B36] border-[#C89B36]'
        : 'text-[#F5EBD7] border-transparent hover:text-[#C89B36]'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F5EBD7] text-[#171412]">
      {/* Strict 3-Zone Top Bar: [Wordmark] — [Nav Links + Floors Dropdown] — [Reserve CTA] */}
      <header className="sticky top-0 z-40 bg-[#171412] border-b border-[#C89B36]/60">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-serif text-xl md:text-2xl tracking-[0.22em] text-[#C89B36] whitespace-nowrap shrink-0 font-semibold"
          >
            KHAI KHAI
          </Link>

          {/* Zone 2: Concise single-line desktop navigation */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary Navigation"
          >
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                onClick={() => setDropdownOpen((o) => !o)}
                className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#F5EBD7] hover:text-[#C89B36] whitespace-nowrap shrink-0 py-2 cursor-pointer"
              >
                <span>Explore Our Floors</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {dropdownOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full w-80 bg-[#171412] border border-[#C89B36] py-2 shadow-xl"
                >
                  {FLOORS.map((floor) => (
                    <Link
                      key={floor.slug}
                      to={floor.path}
                      role="menuitem"
                      className="flex items-center justify-between px-4 py-2.5 text-xs text-[#F5EBD7] hover:bg-[#8E2025] hover:text-[#FFFFFF] transition-colors"
                    >
                      <span className="font-medium tracking-wide">
                        {floor.floorLevel} — {floor.name}
                      </span>
                      <span className="font-bengali text-[#C89B36] text-xs">
                        {floor.bengaliTitle}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/story" className={navLinkClass}>
              Our Story
            </NavLink>
            <NavLink to="/gallery" className={navLinkClass}>
              Gallery
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Burger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact#reserve"
              className="hidden sm:inline-flex items-center px-5 py-2.5 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.14em] hover:bg-[#C89B36] hover:text-[#171412] transition-colors whitespace-nowrap shrink-0"
            >
              Reserve
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center border border-[#C89B36]/60 text-[#C89B36]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Full Directory Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden bg-[#171412] border-t border-[#C89B36]/40 px-5 py-5 space-y-1 max-h-[80vh] overflow-y-auto"
          >
            <Link
              to="/"
              className="block py-2.5 text-sm uppercase tracking-[0.14em] text-[#F5EBD7] border-b border-[#C89B36]/15"
            >
              Home
            </Link>
            <div className="py-2">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#C89B36] mb-1.5">
                Explore Our Floors
              </p>
              {FLOORS.map((floor) => (
                <Link
                  key={floor.slug}
                  to={floor.path}
                  className="block py-2.5 pl-3 text-sm text-[#F5EBD7] hover:text-[#C89B36] border-b border-[#C89B36]/15"
                >
                  {floor.floorLevel} — {floor.name}
                </Link>
              ))}
            </div>
            <Link
              to="/story"
              className="block py-2.5 text-sm uppercase tracking-[0.14em] text-[#F5EBD7] border-b border-[#C89B36]/15"
            >
              Our Story
            </Link>
            <Link
              to="/gallery"
              className="block py-2.5 text-sm uppercase tracking-[0.14em] text-[#F5EBD7] border-b border-[#C89B36]/15"
            >
              Gallery
            </Link>
            <Link
              to="/contact"
              className="block py-2.5 text-sm uppercase tracking-[0.14em] text-[#F5EBD7] border-b border-[#C89B36]/15"
            >
              Contact &amp; Reservations
            </Link>
            <div className="pt-3">
              <Link
                to="/contact#reserve"
                className="block w-full text-center py-3 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.16em]"
              >
                Reserve Your Experience
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Luxurious Heritage Footer */}
      <footer className="bg-[#171412] text-[#F5EBD7] border-t-2 border-[#C89B36]">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#C89B36]/30">
            <div>
              <p className="font-serif text-2xl tracking-[0.22em] text-[#C89B36] font-semibold">
                KHAI KHAI
              </p>
              <p className="font-bengali text-base text-[#F5EBD7] mt-1">
                খাই খাই — বাংলার রাজকীয় স্বাদ
              </p>
              <p className="text-sm text-[#F5EBD7]/80 mt-3 leading-relaxed">
                {config.tagline} Five floors of Bengali fine dining, colonial lounge heritage, royal weddings, and private hospitality.
              </p>
            </div>

            <div>
              <h4 className="font-serif text-sm uppercase tracking-[0.2em] text-[#C89B36] mb-4">
                Explore the Palace
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/" className="hover:text-[#C89B36] transition-colors">
                    Home
                  </Link>
                </li>
                {FLOORS.map((floor) => (
                  <li key={floor.slug}>
                    <Link
                      to={floor.path}
                      className="hover:text-[#C89B36] transition-colors"
                    >
                      {floor.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/story" className="hover:text-[#C89B36] transition-colors">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-[#C89B36] transition-colors">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#C89B36] transition-colors">
                    Contact &amp; Reservations
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-sm uppercase tracking-[0.2em] text-[#C89B36] mb-4">
                Palace Concierge
              </h4>
              <div className="space-y-2.5 text-sm text-[#F5EBD7]/85">
                <p>{config.address}</p>
                <p className="tabular-nums">{config.phone}</p>
                <p>{config.email}</p>
                <p className="text-xs text-[#C89B36] pt-1">{config.hours}</p>
              </div>
            </div>

            <div>
              <h4 className="font-serif text-sm uppercase tracking-[0.2em] text-[#C89B36] mb-4">
                Connect &amp; Visit
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href={config.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C89B36] transition-colors"
                  >
                    Instagram ({config.instagramHandle})
                  </a>
                </li>
                <li>
                  <a
                    href={config.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C89B36] transition-colors"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href={config.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C89B36] transition-colors"
                  >
                    YouTube
                  </a>
                </li>
                <li className="pt-2">
                  <a
                    href={config.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-4 py-2 border border-[#C89B36] text-xs uppercase tracking-[0.14em] text-[#C89B36] hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
                  >
                    Directions on Google Maps
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#F5EBD7]/75">
            <p className="font-serif italic text-sm text-[#C89B36]">
              “KHAI KHAI — Not Just a Place to Eat, A Royal Experience of Bengal.”
            </p>
            <p>Crafted with the spirit of Bengal.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Link (compact to stay well under 15% mobile viewport cap) */}
      <a
        href={`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(
          'Namaskar, I would like concierge assistance for KHAI KHAI.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact KHAI KHAI Concierge on WhatsApp"
        className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 px-4 py-2.5 bg-[#8E2025] text-[#FFFFFF] border border-[#C89B36] text-xs uppercase tracking-[0.12em] shadow-lg hover:bg-[#C89B36] hover:text-[#171412] transition-colors"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">WhatsApp Concierge</span>
      </a>
    </div>
  );
}
