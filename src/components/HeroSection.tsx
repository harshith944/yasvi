import { useEffect, useRef, useState } from 'react';
import { Globe, Menu, Phone, X } from 'lucide-react';
import { CONTACT_INFO, HERO_VIDEO_URL } from '../data/consultancyData';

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

function lerp(a: number, b: number, r: number) {
  return a + (b - a) * r;
}

export function HeroSection({ onBookConsultation }: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cheekPatchRef = useRef<HTMLDivElement | null>(null);
  const lowerPatchRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    // Track the dark jet's front cheek panel (t=2.9s..10.04s) to smoothly blur out baked-in white specks/scratches
    const frames = [
      { t: 2.9, cx: 74.0, cy: 76.0, cw: 19.0, ch: 19.0, lx: 67.5, ly: 81.0, lw: 9.0, lh: 10.0, op: 0 },
      { t: 3.3, cx: 74.0, cy: 76.0, cw: 19.0, ch: 19.0, lx: 67.5, ly: 81.0, lw: 9.0, lh: 10.0, op: 1 },
      { t: 4.0, cx: 74.0, cy: 76.0, cw: 19.0, ch: 19.0, lx: 67.5, ly: 81.0, lw: 9.0, lh: 10.0, op: 1 },
      { t: 6.0, cx: 71.0, cy: 76.0, cw: 15.0, ch: 14.0, lx: 65.5, ly: 80.5, lw: 7.5, lh: 8.5, op: 0.9 },
      { t: 8.0, cx: 68.5, cy: 76.0, cw: 12.0, ch: 11.0, lx: 64.0, ly: 80.0, lw: 6.0, lh: 7.0, op: 0.7 },
      { t: 10.04, cx: 68.0, cy: 76.0, cw: 11.0, ch: 10.0, lx: 63.5, ly: 79.5, lw: 5.5, lh: 6.5, op: 0.6 },
    ];

    const syncPatch = () => {
      const video = videoRef.current;
      const cheek = cheekPatchRef.current;
      const lower = lowerPatchRef.current;

      if (video && cheek && lower) {
        const t = video.currentTime;
        if (t < 2.85) {
          cheek.style.opacity = '0';
          lower.style.opacity = '0';
        } else {
          let pose = frames[frames.length - 1];
          for (let i = 0; i < frames.length - 1; i++) {
            const a = frames[i];
            const b = frames[i + 1];
            if (t >= a.t && t <= b.t) {
              const r = (t - a.t) / (b.t - a.t || 1);
              pose = {
                t,
                cx: lerp(a.cx, b.cx, r),
                cy: lerp(a.cy, b.cy, r),
                cw: lerp(a.cw, b.cw, r),
                ch: lerp(a.ch, b.ch, r),
                lx: lerp(a.lx, b.lx, r),
                ly: lerp(a.ly, b.ly, r),
                lw: lerp(a.lw, b.lw, r),
                lh: lerp(a.lh, b.lh, r),
                op: lerp(a.op, b.op, r),
              };
              break;
            }
          }
          cheek.style.left = `${pose.cx}%`;
          cheek.style.top = `${pose.cy}%`;
          cheek.style.width = `${pose.cw}%`;
          cheek.style.height = `${pose.ch}%`;
          cheek.style.opacity = `${pose.op}`;

          lower.style.left = `${pose.lx}%`;
          lower.style.top = `${pose.ly}%`;
          lower.style.width = `${pose.lw}%`;
          lower.style.height = `${pose.lh}%`;
          lower.style.opacity = `${pose.op}`;
        }
      }

      rafId = window.requestAnimationFrame(syncPatch);
    };

    rafId = window.requestAnimationFrame(syncPatch);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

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
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-gradient-to-b from-[#edf2f7] via-[#f5f8fc] to-white md:block md:h-[100svh] md:min-h-[680px] md:max-h-[1080px]"
    >
      {/* Top Content Wrapper: stacked cleanly above jet on mobile, overlaid on sky on desktop */}
      <div className="relative z-10 flex flex-col md:h-full">
        {/* Top Navigation Bar */}
        <header className="relative z-20 w-full">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:gap-8 sm:px-6 sm:py-6 md:px-8">
            {/* Zone 1: Brand Wordmark */}
            <a
              href="#start"
              aria-label="Yasvi Overseas Consultancy"
              className="inline-flex shrink-0 flex-col transition-opacity hover:opacity-80"
            >
              <span className="whitespace-nowrap text-xl leading-none font-semibold tracking-tight text-gray-900 sm:text-2xl">
                YASVI OVERSEAS
              </span>
              <span className="mt-1 whitespace-nowrap text-[10px] leading-none font-semibold tracking-[0.26em] text-red-600 uppercase sm:tracking-[0.28em]">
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
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-gray-900 shadow-sm backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202A36] md:hidden"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu (floating overlay so hero layout stays stable) */}
          {mobileMenuOpen && (
            <div
              id="mobile-nav-dropdown"
              className="absolute inset-x-5 top-full z-30 rounded-2xl border border-gray-200/80 bg-white/95 p-5 shadow-xl backdrop-blur-md md:hidden"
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
        <div className="flex items-center justify-center px-5 pt-4 pb-5 sm:px-6 sm:pt-8 md:flex-1 md:py-0">
          <div className="max-w-3xl text-center md:-mt-48 lg:-mt-64">
            <p className="mb-3 text-xs font-semibold tracking-wider text-gray-700 uppercase sm:mb-4 sm:text-sm">
              YASVI OVERSEAS <span className="text-red-600">CONSULTANCY</span> · YOUR DREAMS, OUR
              GUIDANCE
            </p>

            <h1 className="flex flex-col items-center">
              <span className="text-[2.65rem] leading-[1.02] font-normal tracking-tighter text-gray-500 sm:text-6xl md:text-7xl lg:text-8xl">
                Study Abroad.
              </span>
              <span className="-mt-0.5 text-[2.65rem] leading-[1.02] font-normal tracking-tighter text-[#202A36] sm:-mt-2 sm:text-6xl md:-mt-3 md:text-7xl lg:text-8xl">
                Brighter Future.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-gray-700 sm:mt-5 sm:text-lg md:text-xl">
              Top Universities · Global Opportunities ·{' '}
              <span className="whitespace-nowrap font-semibold text-[#202A36] underline decoration-[#F59E0B] decoration-2 underline-offset-4">
                Lifetime Success
              </span>
            </p>

            <p className="mx-auto mt-2.5 text-xs font-medium text-gray-600 sm:text-sm">
              <a
                href={CONTACT_INFO.websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gray-900"
              >
                {CONTACT_INFO.websiteDisplay}
              </a>
              <span className="mx-2 text-gray-400">·</span>
              <span className="font-semibold text-[#15803D]">100% Free Consultation</span>
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-7 sm:gap-4">
              <a
                href="#study-abroad"
                className="whitespace-nowrap rounded-full bg-gray-200/95 px-6 py-2.5 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-700 md:bg-gray-300/95 md:text-base"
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

      {/* Flight Video Stage: full-width prominent showcase on mobile, full-bleed background on desktop */}
      <div className="relative z-0 flex w-full flex-1 flex-col md:static md:block md:flex-none">
        <div
          className="relative min-h-[250px] w-full flex-1 overflow-hidden bg-slate-200 aspect-[16/10] sm:aspect-[16/9] md:absolute md:inset-0 md:aspect-auto md:h-full md:min-h-0 md:w-full"
          style={{ containerType: 'size' }}
        >
          {/* Container-matched 1924:1076 frame so feathered smoothing patches lock identically to object-cover */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: 'max(100cqw, calc(100cqh * 1924 / 1076))',
              height: 'max(100cqh, calc(100cqw * 1076 / 1924))',
            }}
          >
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
              className="h-full w-full object-cover"
            >
              <source src={HERO_VIDEO_URL} type="video/mp4" />
            </video>

            {/* Feathered live-pixel smoothing over baked-in scuff/scratch specks on the jet's front cheek panel */}
            <div
              ref={cheekPatchRef}
              aria-hidden="true"
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: '74%',
                top: '76%',
                width: '19%',
                height: '19%',
                opacity: 0,
                backdropFilter: 'blur(9px)',
                WebkitBackdropFilter: 'blur(9px)',
                maskImage: 'radial-gradient(ellipse at center, black 42%, transparent 74%)',
                WebkitMaskImage: 'radial-gradient(ellipse at center, black 42%, transparent 74%)',
              }}
            />
            <div
              ref={lowerPatchRef}
              aria-hidden="true"
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: '67.5%',
                top: '81%',
                width: '9%',
                height: '10%',
                opacity: 0,
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 74%)',
                WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 74%)',
              }}
            />
          </div>

          {/* Subtle sky blend at top edge on mobile; full sky readability scrim on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-white via-white/35 to-transparent md:inset-0 md:h-full md:bg-gradient-to-b md:from-white/65 md:via-white/35 md:to-white/10"
          />
        </div>

        {/* Mobile Highlight Strip right beneath the flight video (with clearance for floating WhatsApp icon) */}
        <div className="bg-[#202A36] px-5 py-4 pr-20 text-white md:hidden">
          <div className="flex flex-col gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <Globe className="h-4 w-4 shrink-0 text-gray-300" aria-hidden="true" />
              <a
                href={CONTACT_INFO.websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gray-200 transition-colors hover:text-white"
              >
                {CONTACT_INFO.websiteDisplay}
              </a>
              <span className="text-gray-400">·</span>
              <span className="font-medium text-gray-200">7+ Study Countries</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
              <a
                href={CONTACT_INFO.phoneHref}
                className="font-semibold text-white tabular-nums"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
              <span className="text-gray-400">·</span>
              <span className="text-gray-300">Hyderabad Office</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
