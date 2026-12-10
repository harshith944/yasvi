import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HERO_VIDEO_URL } from '../data/consultancyData';

interface HeroSectionProps {
  onBookConsultation: () => void;
}

const NAV_LINKS = [
  { label: 'Study Abroad', href: '#study-abroad' },
  { label: 'Our Services', href: '#our-services' },
  { label: 'Visa Services', href: '#visa-services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export function HeroSection({ onBookConsultation }: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleBookClick = () => {
    setMobileMenuOpen(false);
    onBookConsultation();
  };

  return (
    <section
      id="start"
      className="relative h-screen min-h-[640px] max-h-[1080px] overflow-hidden bg-gray-100"
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={HERO_VIDEO_URL} type="video/mp4" />
      </video>

      {/* Measured sky readability scrim so dark typography stays legible across every frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/80 via-white/50 to-white/15 md:from-white/65 md:via-white/35 md:to-white/10"
      />

      {/* Content Wrapper */}
      <div className="relative z-10 flex h-full flex-col">
        {/* Top Navigation Bar */}
        <header className="relative z-20 w-full">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-6 md:px-8">
            {/* Zone 1: Brand Wordmark */}
            <a
              href="#start"
              aria-label="Yasvi Overseas Consultancy"
              className="inline-flex shrink-0 flex-col transition-opacity hover:opacity-80"
            >
              <span className="whitespace-nowrap text-2xl leading-none font-semibold tracking-tight text-gray-900">
                YASVI OVERSEAS
              </span>
              <span className="mt-1 whitespace-nowrap text-[10px] leading-none font-semibold tracking-[0.28em] text-red-600 uppercase">
                CONSULTANCY
              </span>
            </a>

            {/* Zone 2: Desktop Navigation Links */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-8 md:flex"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="shrink-0 whitespace-nowrap text-sm font-medium text-gray-900 transition-colors hover:text-gray-700"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Zone 3: Single Primary Action (Desktop) & Hamburger Toggle (Mobile) */}
            <div className="flex shrink-0 items-center">
              <button
                type="button"
                onClick={handleBookClick}
                className="hidden shrink-0 whitespace-nowrap rounded-full bg-[#202A36] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1a2229] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202A36] md:inline-flex"
              >
                Free Consultation
              </button>

              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-dropdown"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-gray-900 shadow-sm backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202A36] md:hidden"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu (floating overlay so hero layout stays stable) */}
          {mobileMenuOpen && (
            <div
              id="mobile-nav-dropdown"
              className="absolute inset-x-6 top-full z-30 rounded-2xl border border-gray-200/80 bg-white/95 p-5 shadow-xl backdrop-blur-md md:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleMobileLinkClick}
                    className="rounded-xl px-3 py-3 text-base font-medium text-gray-900 transition-colors hover:bg-gray-100 hover:text-gray-700"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="mt-3 border-t border-gray-200 pt-3">
                  <button
                    type="button"
                    onClick={handleBookClick}
                    className="w-full rounded-full bg-[#202A36] px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-[#1a2229]"
                  >
                    Free Consultation
                  </button>
                </div>
              </nav>
            </div>
          )}
        </header>

        {/* Main Hero Content Area */}
        <div className="flex flex-1 items-center justify-center px-6">
          <div className="-mt-48 max-w-3xl text-center sm:-mt-52 md:-mt-48 lg:-mt-64">
            <p className="mb-4 text-sm font-semibold tracking-wider text-gray-600 uppercase">
              YASVI OVERSEAS CONSULTANCY · YOUR DREAMS, OUR GUIDANCE
            </p>

            <h1 className="flex flex-col items-center">
              <span className="text-6xl leading-none font-normal tracking-tighter text-gray-500 md:text-7xl lg:text-8xl">
                Study Abroad.
              </span>
              <span className="-mt-3 text-6xl leading-none font-normal tracking-tighter text-[#202A36] md:text-7xl lg:text-8xl">
                Brighter Future.
              </span>
            </h1>

            <p className="mx-auto mt-5 mb-7 max-w-2xl text-lg text-gray-700 md:text-xl">
              Top Universities · Global Opportunities · Lifetime Success
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#study-abroad"
                className="whitespace-nowrap rounded-full bg-gray-300/95 px-6 py-2.5 text-sm font-medium text-gray-800 transition-colors hover:bg-gray-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-700 md:text-base"
              >
                Discover
              </a>
              <button
                type="button"
                onClick={handleBookClick}
                className="whitespace-nowrap rounded-full bg-[#202A36] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1a2229] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202A36] md:text-base"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
