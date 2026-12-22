import { useEffect, useState } from 'react';
import { CheckCircle2, Globe, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/consultancyData';
import {
  buildWhatsAppUrl,
  formatBookingWhatsAppMessage,
  generateReferenceCode,
  validateConsultationForm,
  type BookedConsultation,
  type ConsultationFormInput,
} from '../utils/consultancyLogic';

export interface ConsultationPrefill {
  destination?: string;
  service?: string;
  notes?: string;
  nonce?: number;
}

interface ConsultationSectionProps {
  prefill: ConsultationPrefill | null;
}

const STORAGE_KEY = 'yasvi_booked_consultations_v1';

const INITIAL_FORM: ConsultationFormInput = {
  fullName: '',
  email: '',
  phone: '',
  destination: 'United Kingdom',
  service: 'University & Course Guidance',
  preferredIntake: 'September / Fall 2027',
  notes: '',
};

const DESTINATION_OPTIONS = [
  'United Kingdom',
  'United States',
  'Canada',
  'Australia',
  'New Zealand',
  'Ireland',
  'Germany',
  'Other / Undecided — Help Me Compare',
];

const SERVICE_OPTIONS = [
  'Free Study Abroad Consultation',
  'University & Course Guidance',
  'Application Support',
  'Scholarship Guidance',
  'Visa Guidance',
  'Pre-Departure Support',
  'Post Study Work Guidance',
  'Student Visa Filing & Compliance',
  'Scholarship & Education Loan Assistance',
  'Credibility & Consular Interview Coaching',
  'Pre-Departure, Travel & Post-Study Work',
];

const INTAKE_OPTIONS = [
  'May / July 2027',
  'September / Fall 2027',
  'January / Spring 2028',
  'Flexible / Exploring',
];

function loadSavedBookings(): BookedConsultation[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ConsultationSection({ prefill }: ConsultationSectionProps) {
  const [form, setForm] = useState<ConsultationFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedBookings, setSavedBookings] = useState<BookedConsultation[]>(() =>
    loadSavedBookings()
  );
  const [latestConfirmation, setLatestConfirmation] = useState<BookedConsultation | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({
      ...prev,
      destination: prefill.destination || prev.destination,
      service:
        prefill.service && SERVICE_OPTIONS.includes(prefill.service)
          ? prefill.service
          : prev.service,
      notes: prefill.notes !== undefined ? prefill.notes : prev.notes,
    }));
    setLatestConfirmation(null);
  }, [prefill]);

  const handleFieldChange = (field: keyof ConsultationFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateConsultationForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const booking: BookedConsultation = {
      ...form,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      notes: form.notes.trim(),
      referenceCode: generateReferenceCode(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const updated = [booking, ...savedBookings].slice(0, 5);
    setSavedBookings(updated);
    setLatestConfirmation(booking);
    setErrors({});
    setForm(INITIAL_FORM);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota restrictions
    }

    // Open WhatsApp with the full pre-filled consultation details inside the submit gesture
    const bookingWhatsAppUrl = buildWhatsAppUrl(
      CONTACT_INFO.whatsappDigits,
      formatBookingWhatsAppMessage(booking)
    );
    const whatsappLink = document.createElement('a');
    whatsappLink.href = bookingWhatsAppUrl;
    whatsappLink.target = '_blank';
    whatsappLink.rel = 'noopener noreferrer';
    document.body.appendChild(whatsappLink);
    whatsappLink.click();
    document.body.removeChild(whatsappLink);
  };

  const directWhatsAppMessage = [
    `Hello Yasvi Overseas Consultancy, I would like to schedule a Free Consultation.`,
    form.fullName.trim() ? `Name: ${form.fullName.trim()}` : '',
    form.phone.trim() ? `Phone: ${form.phone.trim()}` : '',
    `Target Destination: ${form.destination}`,
    `Service: ${form.service}`,
    `Preferred Intake: ${form.preferredIntake}`,
  ]
    .filter(Boolean)
    .join('\n');

  const directWhatsAppUrl = buildWhatsAppUrl(
    CONTACT_INFO.whatsappDigits,
    directWhatsAppMessage
  );

  return (
    <section
      id="book"
      className="scroll-mt-8 border-t border-gray-200 bg-white py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-8 lg:grid-cols-12">
        {/* Advisory Office & Direct Contact Details */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-sm font-medium text-gray-500">
              Contact Us Today for Free Consultation
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#202A36] [text-wrap:balance] md:text-4xl">
              {CONTACT_INFO.priorityLine}. Book your free consultation today.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-600">
              Visit our Hyderabad office or connect directly on phone and WhatsApp for
              personalized, honest guidance on universities, scholarships, education loans, and
              visa documentation.
            </p>

            <div className="mt-8 space-y-5 border-t border-gray-200 pt-7 text-sm text-gray-700">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#202A36]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-gray-900">
                    Yasvi Overseas Consultancy — Hyderabad Office
                  </p>
                  <p className="mt-0.5 text-gray-600">{CONTACT_INFO.addressLine1}</p>
                  <p className="text-gray-600">{CONTACT_INFO.addressLine2}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#202A36]" aria-hidden="true" />
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-medium text-gray-900 tabular-nums transition-colors hover:text-gray-600"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
                <span className="text-xs text-gray-500">· {CONTACT_INFO.hours}</span>
              </div>

              <div className="flex items-center gap-3">
                <Globe className="h-4 w-4 shrink-0 text-[#202A36]" aria-hidden="true" />
                <a
                  href={CONTACT_INFO.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-gray-900 transition-colors hover:text-gray-600"
                >
                  {CONTACT_INFO.websiteDisplay}
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-[#166534] sm:whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp ({CONTACT_INFO.phoneDisplay})</span>
                </a>
              </div>
            </div>
          </div>

          {savedBookings.length > 0 && (
            <div
              data-testid="saved-bookings-panel"
              className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-5"
            >
              <p className="text-xs font-semibold tracking-wide text-gray-700 uppercase">
                Your Scheduled Requests ({savedBookings.length})
              </p>
              <ul className="mt-3 divide-y divide-gray-200 text-xs">
                {savedBookings.map((item) => (
                  <li key={item.referenceCode} className="py-2.5 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#202A36] tabular-nums">
                        {item.referenceCode}
                      </span>
                      <span className="text-gray-500">{item.submittedAt}</span>
                    </div>
                    <div className="mt-0.5 flex items-center justify-between gap-2">
                      <p className="text-gray-700">
                        {item.fullName} · {item.destination} ({item.service})
                      </p>
                      <a
                        href={buildWhatsAppUrl(
                          CONTACT_INFO.whatsappDigits,
                          formatBookingWhatsAppMessage(item)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 font-semibold text-[#15803D] transition-colors hover:text-[#166534]"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Consultation Form Panel */}
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 md:p-9 lg:col-span-7">
          {latestConfirmation ? (
            <div
              data-testid="booking-confirmation"
              className="flex h-full flex-col justify-between py-4"
            >
              <div>
                <div className="flex items-center gap-2.5 text-[#15803D]">
                  <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <h3 className="text-2xl font-semibold tracking-tight text-[#202A36]">
                    Consultation ready on WhatsApp
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Thank you,{' '}
                  <span className="font-medium text-gray-900">{latestConfirmation.fullName}</span>.
                  Your consultation details have been prepared for our WhatsApp desk (
                  <span className="font-medium text-gray-900 tabular-nums">
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                  ). If WhatsApp did not open automatically, click below to send your consultation
                  immediately.
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-white p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-gray-500">Reference Number</dt>
                    <dd className="mt-1 font-semibold text-[#202A36] tabular-nums">
                      {latestConfirmation.referenceCode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-500">Target Destination</dt>
                    <dd className="mt-1 font-medium text-gray-900">
                      {latestConfirmation.destination}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-500">Advisory Track</dt>
                    <dd className="mt-1 font-medium text-gray-900">
                      {latestConfirmation.service}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-500">Preferred Intake</dt>
                    <dd className="mt-1 font-medium text-gray-900">
                      {latestConfirmation.preferredIntake}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  data-testid="confirmation-whatsapp-link"
                  href={buildWhatsAppUrl(
                    CONTACT_INFO.whatsappDigits,
                    formatBookingWhatsAppMessage(latestConfirmation)
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-[#166534] sm:whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Open Consultation in WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setLatestConfirmation(null)}
                  className="max-w-full rounded-full bg-[#202A36] px-6 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-[#1a2229] sm:whitespace-nowrap"
                >
                  Book Another Consultation
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="booking-name" className="block text-xs font-medium text-gray-700">
                    Full Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    placeholder="e.g. Ananya Rao"
                    value={form.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#202A36] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs font-medium text-gray-700"
                  >
                    Email Address
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#202A36] focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-medium text-gray-700"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    placeholder="+91 99898 84094"
                    value={form.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#202A36] focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-destination"
                    className="block text-xs font-medium text-gray-700"
                  >
                    Target Destination
                  </label>
                  <select
                    id="booking-destination"
                    value={form.destination}
                    onChange={(e) => handleFieldChange('destination', e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#202A36] focus:outline-none"
                  >
                    {DESTINATION_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-medium text-gray-700"
                  >
                    Advisory Service Needed
                  </label>
                  <select
                    id="booking-service"
                    value={form.service}
                    onChange={(e) => handleFieldChange('service', e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#202A36] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-intake"
                    className="block text-xs font-medium text-gray-700"
                  >
                    Preferred Intake
                  </label>
                  <select
                    id="booking-intake"
                    value={form.preferredIntake}
                    onChange={(e) => handleFieldChange('preferredIntake', e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#202A36] focus:outline-none"
                  >
                    {INTAKE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="booking-notes" className="block text-xs font-medium text-gray-700">
                  Academic Background & Questions (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  placeholder="Share your current degree, test scores (IELTS/GRE/GMAT), or visa timeline."
                  value={form.notes}
                  onChange={(e) => handleFieldChange('notes', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#202A36] focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-gray-500">
                  Submitting saves your request and opens WhatsApp ({CONTACT_INFO.phoneDisplay})
                  with your consultation details pre-filled.
                </p>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-7 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] sm:w-auto sm:whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send Consultation on WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
