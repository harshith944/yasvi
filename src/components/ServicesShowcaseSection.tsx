import { ArrowRight, Check, Globe, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  CONSULTANCY_HIGHLIGHTS,
  CONTACT_INFO,
  CORE_SERVICES,
} from '../data/consultancyData';
import { buildWhatsAppUrl } from '../utils/consultancyLogic';

interface ServicesShowcaseSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesShowcaseSection({ onSelectService }: ServicesShowcaseSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(
    CONTACT_INFO.whatsappDigits,
    'Hello Yasvi Overseas Consultancy, I would like to book a free consultation for studying abroad.'
  );

  return (
    <section
      id="our-services"
      className="scroll-mt-8 border-t border-gray-200 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-gray-500">
              Our Services · {CONTACT_INFO.mottoPillars.join(' · ')}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#202A36] [text-wrap:balance] md:text-4xl">
              Study, work, and settle abroad with end-to-end guidance.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-gray-600">
              {CONTACT_INFO.priorityLine}. From choosing the right course and university to
              scholarships, visa approval, pre-departure travel, and post-study career planning.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-full shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[#15803D] px-5 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] sm:whitespace-nowrap lg:self-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp {CONTACT_INFO.phoneDisplay}</span>
          </a>
        </div>

        {/* 6 Core Services Grid (exact poster services) */}
        <div
          data-testid="core-services-grid"
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-gray-50/70 p-6 transition-colors hover:border-gray-300"
            >
              <div>
                <p className="text-xs font-medium text-gray-500 tabular-nums">
                  {service.number} · {service.subtitle}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#202A36]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-600">{service.detail}</p>
              </div>

              <div className="mt-6 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#202A36] transition-colors hover:text-gray-600"
                >
                  <span>Inquire About This Service</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Why Choose Yasvi Highlights + Official Poster Showcase */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 rounded-2xl border border-gray-200 bg-gray-50 p-6 md:p-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
                Why Students & Parents Choose Yasvi Overseas
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#202A36] underline decoration-[#F59E0B] decoration-2 underline-offset-[6px] md:text-3xl">
                {CONTACT_INFO.promiseHeadline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Every student receives personalized, honest guidance tailored to their academic
                background, financial plan, and long-term career goals abroad.
              </p>

              <ul
                data-testid="consultancy-highlights"
                className="mt-6 grid grid-cols-1 gap-3.5 border-t border-gray-200 pt-6 sm:grid-cols-2"
              >
                {CONSULTANCY_HIGHLIGHTS.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-gray-800">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#202A36]"
                      aria-hidden="true"
                    />
                    <span className="font-medium">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-gray-200 pt-6">
              <button
                type="button"
                onClick={() => onSelectService('Free Study Abroad Consultation')}
                className="max-w-full rounded-full bg-[#202A36] px-6 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-[#1a2229] sm:whitespace-nowrap"
              >
                Contact Us Today for Free Consultation
              </button>
              <a
                href={CONTACT_INFO.phoneHref}
                className="whitespace-nowrap text-sm font-semibold text-[#202A36] tabular-nums transition-colors hover:text-gray-600"
              >
                Call {CONTACT_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-[#202A36] p-7 text-white lg:col-span-5 md:p-8">
            <div>
              <div className="inline-flex flex-col">
                <span className="text-xl leading-none font-semibold tracking-tight text-white">
                  YASVI OVERSEAS
                </span>
                <span className="mt-1 text-[10px] leading-none font-semibold tracking-[0.28em] text-red-400 uppercase">
                  CONSULTANCY
                </span>
              </div>
              <p className="mt-2 text-xs font-medium text-gray-300">{CONTACT_INFO.tagline}</p>

              <div className="mt-6 space-y-2 border-t border-white/15 pt-5">
                <p className="text-sm font-semibold text-white">
                  {CONTACT_INFO.journeyPillars.join(' · ')}
                </p>
                <p className="text-xs text-gray-300">
                  {CONTACT_INFO.mottoPillars.join(' · ')} — {CONTACT_INFO.priorityLine}
                </p>
              </div>

              <dl className="mt-6 space-y-4 border-t border-white/15 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-gray-400">Hyderabad Office</dt>
                    <dd className="mt-0.5 leading-relaxed text-gray-100">
                      {CONTACT_INFO.fullAddress}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-gray-400">Free Consultation Desk</dt>
                    <dd className="mt-0.5">
                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="font-semibold text-white tabular-nums transition-colors hover:text-gray-200"
                      >
                        {CONTACT_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-gray-400">Official Website</dt>
                    <dd className="mt-0.5">
                      <a
                        href={CONTACT_INFO.websiteHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-gray-100 transition-colors hover:text-white"
                      >
                        {CONTACT_INFO.websiteDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-7 border-t border-white/15 pt-5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
