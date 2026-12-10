import type {
  DegreeLevel,
  DestinationId,
  StudyDestination,
  TestimonialItem,
} from '../data/consultancyData';

export interface EligibilityInput {
  destination: DestinationId;
  degreeLevel: DegreeLevel;
  academicPercentage: number;
  ieltsScore: number;
}

export interface EligibilityResult {
  tier: 'Strong Match' | 'Competitive Match' | 'Targeted Preparation';
  recommendedIntake: string;
  scholarshipBand: string;
  visaReadinessNote: string;
  actionSummary: string;
}

export interface ConsultationFormInput {
  fullName: string;
  email: string;
  phone: string;
  destination: string;
  service: string;
  preferredIntake: string;
  notes: string;
}

export interface BookedConsultation extends ConsultationFormInput {
  referenceCode: string;
  submittedAt: string;
}

export function filterDestinations(
  destinations: StudyDestination[],
  countryFilter: DestinationId | 'all',
  degreeFilter: DegreeLevel | 'all'
): StudyDestination[] {
  return destinations.filter((dest) => {
    const matchesCountry = countryFilter === 'all' || dest.id === countryFilter;
    const matchesDegree =
      degreeFilter === 'all' || dest.degreeLevels.includes(degreeFilter);
    return matchesCountry && matchesDegree;
  });
}

export function filterTestimonials(
  testimonials: TestimonialItem[],
  countryFilter: DestinationId | 'all'
): TestimonialItem[] {
  if (countryFilter === 'all') {
    return testimonials;
  }
  return testimonials.filter((item) => item.destinationId === countryFilter);
}

export function evaluateEligibility(input: EligibilityInput): EligibilityResult {
  const pct = Math.max(0, Math.min(100, input.academicPercentage));
  const ielts = Math.max(0, Math.min(9, input.ieltsScore));

  const minIeltsByLevel: Record<DegreeLevel, number> = {
    Undergraduate: 6.0,
    Postgraduate: 6.5,
    'MBA & Executive': 6.5,
  };

  const intakeMap: Record<DestinationId, string> = {
    uk: 'September 2027 (Priority) or January 2028',
    usa: 'Fall 2027 (August) — apply by Dec–Feb',
    canada: 'September 2027 — PAL & study permit window',
    australia: 'July 2027 or February 2028',
    'new-zealand': 'July 2027 or February 2028 (FTS & university review)',
    ireland: 'September 2027 (Priority) or January 2028',
    germany: 'Winter 2027 (October) — start APS 6 months prior',
  };

  const requiredIelts = minIeltsByLevel[input.degreeLevel];
  const meetsLanguage = ielts >= requiredIelts;

  if (pct >= 75 && ielts >= requiredIelts + 0.5) {
    return {
      tier: 'Strong Match',
      recommendedIntake: intakeMap[input.destination],
      scholarshipBand:
        input.destination === 'germany'
          ? 'Public tuition-free (€0/yr) + DAAD merit eligibility'
          : '20% – 40% Merit Scholarship Eligibility',
      visaReadinessNote:
        'Meets direct academic and English thresholds with zero pre-sessional conditions.',
      actionSummary:
        'You qualify for top-tier partner universities and early scholarship rounds. Shortlist 5–6 institutions now to lock priority offers.',
    };
  }

  if (pct >= 62 && meetsLanguage) {
    return {
      tier: 'Competitive Match',
      recommendedIntake: intakeMap[input.destination],
      scholarshipBand:
        input.destination === 'germany'
          ? 'Public & Fachhochschule tracks (€0 – €6,000/yr)'
          : '10% – 25% Partial Bursary Eligibility',
      visaReadinessNote:
        'Meets standard direct entry requirements; strong SOP and sponsor financial seasoning recommended.',
      actionSummary:
        'Solid profile for reputable partner faculties. A tailored Statement of Purpose and early application window will maximize offer speed.',
    };
  }

  return {
    tier: 'Targeted Preparation',
    recommendedIntake: intakeMap[input.destination],
    scholarshipBand: 'Pathway & Conditional Offer Bursaries Available',
    visaReadinessNote:
      ielts < requiredIelts
        ? `Aim for IELTS ${requiredIelts.toFixed(1)}+ (or PTE/MOI waiver where eligible) before final visa filing.`
        : 'Consider pathway diplomas, work-experience positioning, or select flexible-entry universities.',
    actionSummary:
      'A consultant review will identify universities with holistic admissions, MOI English waivers, or structured pre-master pathways.',
  };
}

export function validateConsultationForm(
  form: ConsultationFormInput
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!form.fullName.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digitsOnly = form.phone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid 10-digit phone number (with optional country code).';
  }

  if (!form.destination.trim()) {
    errors.destination = 'Please select a target destination.';
  }

  if (!form.service.trim()) {
    errors.service = 'Please select the advisory service you need.';
  }

  if (!form.preferredIntake.trim()) {
    errors.preferredIntake = 'Please choose a preferred intake.';
  }

  return errors;
}

export function generateReferenceCode(timestamp = Date.now()): string {
  const tail = String(timestamp).slice(-6);
  return `YOC-${tail}`;
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const trimmedMessage = message.trim();
  if (!trimmedMessage) {
    return `https://wa.me/${cleanDigits}`;
  }
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(trimmedMessage)}`;
}

export function formatBookingWhatsAppMessage(booking: BookedConsultation): string {
  const lines = [
    `Hello Yasvi Overseas Consultancy, I would like to book a Free Consultation (Ref: ${booking.referenceCode}).`,
    `Name: ${booking.fullName}`,
    `Email: ${booking.email}`,
    `Phone: ${booking.phone}`,
    `Target Destination: ${booking.destination}`,
    `Service: ${booking.service}`,
    `Preferred Intake: ${booking.preferredIntake}`,
  ];
  if (booking.notes) {
    lines.push(`Notes: ${booking.notes}`);
  }
  return lines.join('\n');
}
