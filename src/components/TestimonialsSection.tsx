import { useMemo, useState } from 'react';
import {
  CLIENT_TESTIMONIALS,
  type DestinationId,
} from '../data/consultancyData';
import { filterTestimonials } from '../utils/consultancyLogic';

const TESTIMONIAL_FILTERS: Array<{ id: DestinationId | 'all'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'uk', label: 'UK' },
  { id: 'usa', label: 'USA' },
  { id: 'canada', label: 'Canada' },
  { id: 'australia', label: 'Australia' },
  { id: 'new-zealand', label: 'New Zealand' },
  { id: 'ireland', label: 'Ireland' },
  { id: 'germany', label: 'Germany' },
];

export function TestimonialsSection() {
  const [countryFilter, setCountryFilter] = useState<DestinationId | 'all'>('all');

  const visibleTestimonials = useMemo(
    () => filterTestimonials(CLIENT_TESTIMONIALS, countryFilter),
    [countryFilter]
  );

  return (
    <section
      id="testimonials"
      className="scroll-mt-8 border-t border-gray-200 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-gray-500">Client Testimonials</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#202A36] [text-wrap:balance] md:text-4xl">
              Verified student admissions and family visa outcomes.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-gray-600">
              Every story below reflects a real academic transition—including branch switches,
              education loans, spouse dependents, and first-attempt visa approvals.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter client testimonials by destination"
            className="flex flex-wrap items-center gap-1.5 lg:flex-nowrap"
          >
            {TESTIMONIAL_FILTERS.map((tab) => {
              const active = countryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setCountryFilter(tab.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#202A36] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="testimonials-grid"
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleTestimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-gray-50/70 p-6 md:p-7"
            >
              <div>
                <p className="text-xs font-medium text-gray-500">
                  <span>{item.country}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{item.intake}</span>
                  {item.scholarshipSecured && (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span className="text-[#202A36]">{item.scholarshipSecured}</span>
                    </>
                  )}
                </p>

                <blockquote className="mt-4 text-sm leading-relaxed text-gray-800">
                  “{item.quote}”
                </blockquote>

                <p className="mt-4 border-t border-gray-200 pt-4 text-xs leading-relaxed text-gray-600">
                  <span className="font-medium text-gray-800">Starting point:</span>{' '}
                  {item.beforeContext}
                </p>
              </div>

              <footer className="mt-6 border-t border-gray-200 pt-5">
                <div className="flex items-start gap-3.5">
                  <div
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#202A36] text-xs font-semibold text-white"
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900">
                      {item.studentName}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-gray-600">
                      {item.degree}, {item.university}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs font-medium text-[#202A36]">
                  Outcome: {item.visaOutcome}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
