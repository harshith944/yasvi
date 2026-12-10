import { useMemo, useState } from 'react';
import { ArrowRight, GraduationCap, MessageCircle } from 'lucide-react';
import {
  CONTACT_INFO,
  OUTCOME_METRICS,
  STUDY_DESTINATIONS,
  type DegreeLevel,
  type DestinationId,
  type StudyDestination,
} from '../data/consultancyData';
import {
  buildWhatsAppUrl,
  evaluateEligibility,
  filterDestinations,
  type EligibilityResult,
} from '../utils/consultancyLogic';

interface StudyAbroadSectionProps {
  onSelectCountryInquiry: (destinationName: string, note?: string) => void;
}

const COUNTRY_TABS: Array<{ id: DestinationId | 'all'; label: string }> = [
  { id: 'all', label: 'All Destinations' },
  { id: 'uk', label: 'UK' },
  { id: 'usa', label: 'USA' },
  { id: 'canada', label: 'Canada' },
  { id: 'australia', label: 'Australia' },
  { id: 'new-zealand', label: 'New Zealand' },
  { id: 'ireland', label: 'Ireland' },
  { id: 'germany', label: 'Germany' },
];

const DEGREE_FILTERS: Array<DegreeLevel | 'all'> = [
  'all',
  'Undergraduate',
  'Postgraduate',
  'MBA & Executive',
];

function DestinationCard({
  destination,
  spanClass,
  onSelect,
}: {
  destination: StudyDestination;
  spanClass: string;
  onSelect: (country: string) => void;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-colors hover:border-gray-300 ${spanClass}`}
    >
      {destination.imageUrl && !imageFailed ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
          <img
            src={destination.imageUrl}
            alt={destination.imageAlt || `${destination.country} university campus`}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <div className="flex aspect-[16/10] w-full flex-col justify-between bg-[#202A36] p-6 text-white">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium tracking-wide text-gray-300">
              {destination.regionLabel}
            </span>
            <GraduationCap className="h-5 w-5 shrink-0 text-gray-300" aria-hidden="true" />
          </div>
          <div>
            <p className="text-2xl font-semibold tracking-tight text-white tabular-nums">
              {destination.tuitionRange}
            </p>
            <p className="mt-1 text-sm text-gray-300">{destination.tagline}</p>
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
        <div>
          <p className="text-xs font-medium text-gray-500">
            <span>{destination.regionLabel}</span>
            <span aria-hidden="true"> · </span>
            <span>Decision in {destination.avgDecisionWeeks}</span>
          </p>

          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#202A36]">
            {destination.country}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            {destination.summary}
          </p>

          <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-gray-100 pt-5 text-sm">
            <div>
              <dt className="text-xs text-gray-500">Annual Tuition</dt>
              <dd className="mt-1 font-medium text-gray-900 tabular-nums">
                {destination.tuitionRange}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-gray-500">Post-Study Stay</dt>
              <dd className="mt-1 font-medium text-gray-900 tabular-nums">
                {destination.postStudyWork}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-gray-500">Primary Intakes</dt>
              <dd className="mt-1 font-medium text-gray-900">
                {destination.intakes.join(', ')}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-gray-500">Degree Tracks</dt>
              <dd className="mt-1 font-medium text-gray-900">
                {destination.degreeLevels.length === 3
                  ? 'UG · PG · MBA'
                  : destination.degreeLevels.join(' · ')}
              </dd>
            </div>
          </dl>

          <div className="mt-5 border-t border-gray-100 pt-4">
            <p className="text-xs font-medium text-gray-500">Selected Partner Institutions</p>
            <p className="mt-1.5 text-sm text-gray-700">
              {destination.partnerUniversities.join(' · ')}
            </p>
          </div>
        </div>

        <div className="mt-6 pt-2">
          <button
            type="button"
            onClick={() => onSelect(destination.country)}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-[#202A36] transition-colors hover:border-[#202A36] hover:bg-[#202A36] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202A36]"
          >
            <span>Shortlist {destination.country}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function StudyAbroadSection({ onSelectCountryInquiry }: StudyAbroadSectionProps) {
  const [countryFilter, setCountryFilter] = useState<DestinationId | 'all'>('all');
  const [degreeFilter, setDegreeFilter] = useState<DegreeLevel | 'all'>('all');

  // Eligibility Estimator state
  const [evalDestination, setEvalDestination] = useState<DestinationId>('uk');
  const [evalDegree, setEvalDegree] = useState<DegreeLevel>('Postgraduate');
  const [evalPercentage, setEvalPercentage] = useState<string>('76');
  const [evalIelts, setEvalIelts] = useState<string>('7.0');
  const [eligibilityResult, setEligibilityResult] = useState<EligibilityResult | null>(() =>
    evaluateEligibility({
      destination: 'uk',
      degreeLevel: 'Postgraduate',
      academicPercentage: 76,
      ieltsScore: 7.0,
    })
  );
  const [evalError, setEvalError] = useState<string>('');

  const visibleDestinations = useMemo(
    () => filterDestinations(STUDY_DESTINATIONS, countryFilter, degreeFilter),
    [countryFilter, degreeFilter]
  );

  const handleEvaluate = (event: React.FormEvent) => {
    event.preventDefault();
    const pct = Number(evalPercentage);
    const ielts = Number(evalIelts);

    if (Number.isNaN(pct) || pct < 35 || pct > 100) {
      setEvalError('Enter an academic percentage between 35% and 100%.');
      return;
    }
    if (Number.isNaN(ielts) || ielts < 4.5 || ielts > 9.0) {
      setEvalError('Enter an IELTS band score between 4.5 and 9.0.');
      return;
    }

    setEvalError('');
    setEligibilityResult(
      evaluateEligibility({
        destination: evalDestination,
        degreeLevel: evalDegree,
        academicPercentage: pct,
        ieltsScore: ielts,
      })
    );
  };

  const getCountryName = (id: DestinationId) =>
    STUDY_DESTINATIONS.find((d) => d.id === id)?.country ?? 'United Kingdom';

  return (
    <>
      {/* Quantified Institutional Outcomes Strip */}
      <section
        aria-label="Yasvi Overseas track record"
        className="border-b border-gray-200 bg-white"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-gray-200 px-6 sm:grid-cols-2 sm:divide-y-0 md:px-8 lg:grid-cols-4 lg:divide-x">
          {OUTCOME_METRICS.map((metric) => (
            <div key={metric.label} className="py-8 sm:px-6 first:sm:pl-0 last:lg:pr-0">
              <p className="text-3xl font-semibold tracking-tight text-[#202A36] tabular-nums md:text-4xl">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-gray-900">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-gray-600">{metric.context}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Study Abroad Destinations */}
      <section id="study-abroad" className="scroll-mt-8 bg-gray-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-gray-500">Study Abroad Destinations</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#202A36] [text-wrap:balance] md:text-4xl">
                Admissions across UK, USA, Canada, Australia, New Zealand, Ireland, Germany & more.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-gray-600">
                Compare tuition ranges, post-study work rights, and top university pathways to
                choose the destination that aligns with your degree and career goals.
              </p>
            </div>

            {/* Degree Level Filter */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium text-gray-500">Filter by degree level</span>
              <div
                role="group"
                aria-label="Filter destinations by degree level"
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-gray-200 bg-white p-1"
              >
                {DEGREE_FILTERS.map((level) => {
                  const active = degreeFilter === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setDegreeFilter(level)}
                      aria-pressed={active}
                      className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#202A36] text-white'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                    >
                      {level === 'all' ? 'All Levels' : level}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Country Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter study abroad destinations by country"
            className="mt-8 flex flex-wrap items-center gap-2 border-b border-gray-200 pb-4"
          >
            {COUNTRY_TABS.map((tab) => {
              const active = countryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setCountryFilter(tab.id)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#202A36] text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-200/70 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <span className="px-2 text-xs font-medium text-gray-500">&amp; More...</span>
          </div>

          {/* Destination Grid */}
          {visibleDestinations.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-10 text-center">
              <p className="text-base font-medium text-gray-900">
                No destination matches that exact combination.
              </p>
              <p className="mt-1 text-sm text-gray-600">
                Reset the degree filter to inspect all available university pathways.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCountryFilter('all');
                  setDegreeFilter('all');
                }}
                className="mt-4 rounded-full bg-[#202A36] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1a2229]"
              >
                Show All Destinations
              </button>
            </div>
          ) : (
            <div
              data-testid="destinations-grid"
              className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6"
            >
              {visibleDestinations.map((destination, index) => {
                let spanClass = 'lg:col-span-2';
                if (visibleDestinations.length === 1) {
                  spanClass = 'md:col-span-2 lg:col-span-6';
                } else if (visibleDestinations.length === 2 || visibleDestinations.length === 4) {
                  spanClass = 'lg:col-span-3';
                } else if (visibleDestinations.length === 5) {
                  spanClass = index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
                } else if (visibleDestinations.length === 7) {
                  spanClass = index < 4 ? 'lg:col-span-3' : 'lg:col-span-2';
                }

                return (
                  <DestinationCard
                    key={destination.id}
                    destination={destination}
                    spanClass={spanClass}
                    onSelect={(country) => onSelectCountryInquiry(country)}
                  />
                );
              })}
            </div>
          )}

          {/* Quick Admission Eligibility & Scholarship Estimator */}
          <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-6 md:p-10">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              <form onSubmit={handleEvaluate} className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
                  Instant Profile Check
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#202A36]">
                  Check your admission & scholarship readiness
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Enter your academic aggregate and English score to see your target intake window
                  and scholarship tier before booking a free consultation call.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="eval-destination"
                      className="block text-xs font-medium text-gray-700"
                    >
                      Target Destination
                    </label>
                    <select
                      id="eval-destination"
                      value={evalDestination}
                      onChange={(e) => setEvalDestination(e.target.value as DestinationId)}
                      className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#202A36] focus:outline-none"
                    >
                      {STUDY_DESTINATIONS.map((dest) => (
                        <option key={dest.id} value={dest.id}>
                          {dest.country}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="eval-degree"
                      className="block text-xs font-medium text-gray-700"
                    >
                      Degree Level
                    </label>
                    <select
                      id="eval-degree"
                      value={evalDegree}
                      onChange={(e) => setEvalDegree(e.target.value as DegreeLevel)}
                      className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#202A36] focus:outline-none"
                    >
                      <option value="Undergraduate">Undergraduate</option>
                      <option value="Postgraduate">Postgraduate</option>
                      <option value="MBA & Executive">MBA & Executive</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="eval-percentage"
                      className="block text-xs font-medium text-gray-700"
                    >
                      Academic Percentage (%)
                    </label>
                    <input
                      id="eval-percentage"
                      type="number"
                      min={35}
                      max={100}
                      step={1}
                      value={evalPercentage}
                      onChange={(e) => setEvalPercentage(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 tabular-nums focus:border-[#202A36] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="eval-ielts"
                      className="block text-xs font-medium text-gray-700"
                    >
                      IELTS Overall Band (4.5 – 9.0)
                    </label>
                    <input
                      id="eval-ielts"
                      type="number"
                      min={4.5}
                      max={9.0}
                      step={0.5}
                      value={evalIelts}
                      onChange={(e) => setEvalIelts(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 tabular-nums focus:border-[#202A36] focus:outline-none"
                    />
                  </div>
                </div>

                {evalError && (
                  <p role="alert" className="mt-3 text-xs font-medium text-red-700">
                    {evalError}
                  </p>
                )}

                <div className="mt-6">
                  <button
                    type="submit"
                    className="whitespace-nowrap rounded-full bg-[#202A36] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1a2229] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202A36]"
                  >
                    Check Eligibility
                  </button>
                </div>
              </form>

              <div className="flex flex-col justify-between rounded-2xl bg-gray-50 p-6 lg:col-span-6 md:p-8">
                {eligibilityResult && (
                  <div>
                    <p className="text-xs font-medium text-gray-500">
                      Assessment for {getCountryName(evalDestination)} · {evalDegree}
                    </p>
                    <p
                      data-testid="eligibility-tier"
                      className="mt-2 text-2xl font-semibold tracking-tight text-[#202A36]"
                    >
                      {eligibilityResult.tier}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {eligibilityResult.actionSummary}
                    </p>

                    <dl className="mt-6 space-y-4 border-t border-gray-200 pt-5 text-sm">
                      <div>
                        <dt className="text-xs text-gray-500">Recommended Intake Window</dt>
                        <dd className="mt-0.5 font-medium text-gray-900">
                          {eligibilityResult.recommendedIntake}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-gray-500">Estimated Scholarship Band</dt>
                        <dd className="mt-0.5 font-medium text-gray-900">
                          {eligibilityResult.scholarshipBand}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-gray-500">Visa & Entry Note</dt>
                        <dd className="mt-0.5 text-gray-700">
                          {eligibilityResult.visaReadinessNote}
                        </dd>
                      </div>
                    </dl>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-gray-200 pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectCountryInquiry(
                        getCountryName(evalDestination),
                        `Eligibility check: ${evalDegree}, ${evalPercentage}% aggregate, IELTS ${evalIelts} (${eligibilityResult?.tier ?? 'Profile review'}).`
                      )
                    }
                    className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#202A36] transition-colors hover:text-gray-600"
                  >
                    <span>Discuss This Profile</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      CONTACT_INFO.whatsappDigits,
                      `Hello Yasvi Overseas Consultancy, I checked my eligibility for ${getCountryName(evalDestination)} (${evalDegree}, ${evalPercentage}% aggregate, IELTS ${evalIelts}). Could we discuss university options?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#15803D] transition-colors hover:text-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Share on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
