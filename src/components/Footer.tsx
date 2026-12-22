import { CONTACT_INFO } from '../data/consultancyData';
import { buildWhatsAppUrl } from '../utils/consultancyLogic';

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    CONTACT_INFO.whatsappDigits,
    'Hello Yasvi Overseas Consultancy, I would like to inquire about a study abroad consultation.'
  );

  return (
    <footer className="border-t border-gray-200 bg-gray-50 pt-14 pb-24 text-sm text-gray-600 sm:py-14">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#start"
              aria-label="Yasvi Overseas Consultancy"
              className="inline-flex flex-col transition-opacity hover:opacity-80"
            >
              <span className="text-xl leading-none font-semibold tracking-tight text-[#202A36]">
                YASVI OVERSEAS
              </span>
              <span className="mt-1 text-[10px] leading-none font-semibold tracking-[0.28em] text-red-600 uppercase">
                CONSULTANCY
              </span>
            </a>
            <p className="mt-2 text-xs font-medium text-gray-500">{CONTACT_INFO.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-600">
              Global Education, Brighter Future. Personalized study abroad guidance, scholarships,
              visa documentation, pre-departure, and post-study work support across UK, USA,
              Canada, Australia, New Zealand, Ireland, Germany &amp; more.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wide text-gray-900 uppercase">
              Navigation
            </p>
            <ul className="mt-3 space-y-2.5">
              <li>
                <a href="#study-abroad" className="transition-colors hover:text-gray-900">
                  Study Abroad
                </a>
              </li>
              <li>
                <a href="#our-services" className="transition-colors hover:text-gray-900">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#visa-services" className="transition-colors hover:text-gray-900">
                  Visa Services
                </a>
              </li>
              <li>
                <a href="#testimonials" className="transition-colors hover:text-gray-900">
                  Client Testimonials
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-gray-900">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-gray-900 uppercase">
              Hyderabad Office &amp; Direct Contact
            </p>
            <ul className="mt-3 space-y-2.5 text-sm text-gray-600">
              <li>{CONTACT_INFO.fullAddress}</li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-medium text-gray-900 tabular-nums transition-colors hover:text-gray-600"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
                <span> · </span>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#15803D] transition-colors hover:text-[#166534]"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gray-900"
                >
                  {CONTACT_INFO.websiteDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-gray-200 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {CONTACT_INFO.brandName}. All rights reserved.
          </p>
          <p>Dream · Plan · Achieve — Study · Work · Settle Abroad</p>
        </div>
      </div>
    </footer>
  );
}
