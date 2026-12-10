import { useState } from 'react';
import { ArrowRight, Check, FileCheck2 } from 'lucide-react';
import {
  ADVISORY_OFFICE_IMAGE,
  PROCESS_STEPS,
  VISA_SERVICE_TRACKS,
} from '../data/consultancyData';

interface VisaServicesSectionProps {
  onSelectServiceInquiry: (serviceTitle: string) => void;
}

export function VisaServicesSection({ onSelectServiceInquiry }: VisaServicesSectionProps) {
  const [activeTrackId, setActiveTrackId] = useState<string>(VISA_SERVICE_TRACKS[0].id);
  const [officeImgFailed, setOfficeImgFailed] = useState(false);

  const activeTrack =
    VISA_SERVICE_TRACKS.find((track) => track.id === activeTrackId) ?? VISA_SERVICE_TRACKS[0];

  return (
    <>
      {/* Visa Services Section */}
      <section
        id="visa-services"
        className="scroll-mt-8 border-t border-gray-200 bg-white py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          {/* Editorial Top Split: Advisory Suite Visual + Visa Philosophy */}
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-sm font-medium text-gray-500">Visa & Compliance Services</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#202A36] [text-wrap:balance] md:text-4xl">
                  Structured visa filings built to pass embassy scrutiny on the first attempt.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  Most visa delays come from inconsistent financial seasoning, rushed statements,
                  or unprepared consular answers. Our compliance specialists audit every page of
                  your dossier before submission.
                </p>
              </div>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-gray-200 pt-6">
                <div>
                  <dt className="text-xs text-gray-500">Compliance Review</dt>
                  <dd className="mt-1 text-base font-semibold text-gray-900">
                    Two-tier document audit
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-gray-500">Mock Preparation</dt>
                  <dd className="mt-1 text-base font-semibold text-gray-900">
                    1-on-1 consular panels
                  </dd>
                </div>
              </dl>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 lg:col-span-7">
              {!officeImgFailed ? (
                <img
                  src={ADVISORY_OFFICE_IMAGE}
                  alt="Yasvi Overseas Consultancy advisory boardroom with university prospectuses and client folios"
                  referrerPolicy="no-referrer"
                  onError={() => setOfficeImgFailed(true)}
                  className="h-full min-h-[260px] w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[260px] flex-col justify-end bg-[#202A36] p-8 text-white">
                  <FileCheck2 className="h-7 w-7 text-gray-300" aria-hidden="true" />
                  <p className="mt-4 text-xl font-semibold">Dedicated Visa Compliance Desk</p>
                  <p className="mt-1 text-sm text-gray-300">
                    In-person and remote filing support from our Vanasthalipuram, Hyderabad office.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Interactive Visa Track Directory */}
          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Numbered Service Selector */}
            <div
              role="tablist"
              aria-label="Visa advisory service categories"
              className="flex flex-col divide-y divide-gray-200 border-y border-gray-200 lg:col-span-5"
            >
              {VISA_SERVICE_TRACKS.map((track) => {
                const isActive = track.id === activeTrack.id;
                return (
                  <button
                    key={track.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveTrackId(track.id)}
                    className={`group flex w-full items-start justify-between gap-4 px-4 py-6 text-left transition-colors ${
                      isActive ? 'bg-gray-50' : 'bg-white hover:bg-gray-50/70'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-medium text-gray-500 tabular-nums">
                        {track.number}. {track.turnaround}
                      </p>
                      <h3
                        className={`mt-1 text-lg font-semibold tracking-tight transition-colors ${
                          isActive
                            ? 'text-[#202A36]'
                            : 'text-gray-700 group-hover:text-[#202A36]'
                        }`}
                      >
                        {track.title}
                      </h3>
                      <p className="mt-1 text-xs text-gray-500">{track.approvalHighlight}</p>
                    </div>
                    <ArrowRight
                      className={`mt-1 h-4 w-4 shrink-0 transition-transform ${
                        isActive
                          ? 'translate-x-1 text-[#202A36]'
                          : 'text-gray-400 group-hover:text-gray-700'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Visa Track Checklist & Protocol Panel */}
            <div
              role="tabpanel"
              data-testid="visa-track-panel"
              className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-gray-50 p-6 md:p-9 lg:col-span-7"
            >
              <div>
                <p className="text-xs font-medium text-gray-500">
                  Service {activeTrack.number} · {activeTrack.turnaround}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#202A36]">
                  {activeTrack.title}
                </h3>
                <p className="mt-2 text-xs font-medium text-gray-600">{activeTrack.visaTypes}</p>
                <p className="mt-4 text-sm leading-relaxed text-gray-700">
                  {activeTrack.description}
                </p>

                <div className="mt-7 grid grid-cols-1 gap-6 border-t border-gray-200 pt-6 md:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-gray-900 uppercase">
                      Core Document Checklist
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm text-gray-700">
                      {activeTrack.checklist.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#202A36]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-gray-900 uppercase">
                      Yasvi Advisory Protocol
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm text-gray-700">
                      {activeTrack.yasviSupport.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#202A36]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 pt-6">
                <p className="text-xs text-gray-600">
                  Need a refusal review or custom timeline? Speak directly with a case officer.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectServiceInquiry(activeTrack.title)}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#202A36] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1a2229] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202A36]"
                >
                  <span>Book Consultation · Track {activeTrack.number}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step End-to-End Process Strip */}
      <section
        id="process"
        className="scroll-mt-8 border-t border-gray-200 bg-gray-50 py-20 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-gray-500">How We Work</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#202A36] [text-wrap:balance]">
              Four disciplined milestones from first audit to campus arrival.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="border-t border-gray-300 pt-6"
              >
                <p className="text-xs font-medium text-gray-500 tabular-nums">
                  {step.number} · {step.duration}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#202A36]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-600">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
