import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLIENT_TESTIMONIALS,
  CONTACT_INFO,
  CORE_SERVICES,
  CONSULTANCY_HIGHLIGHTS,
  STUDY_DESTINATIONS,
} from '../data/consultancyData';
import {
  buildWhatsAppUrl,
  evaluateEligibility,
  filterDestinations,
  filterTestimonials,
  formatBookingWhatsAppMessage,
  generateReferenceCode,
  validateConsultationForm,
} from './consultancyLogic';

test('poster datasets include all 7 destinations with campus images, 6 services, and 7 highlights', () => {
  assert.equal(STUDY_DESTINATIONS.length, 7);
  for (const destination of STUDY_DESTINATIONS) {
    assert.ok(destination.imageUrl, `${destination.country} should have an imageUrl`);
    assert.ok(destination.imageAlt, `${destination.country} should have an imageAlt`);
  }
  assert.equal(CORE_SERVICES.length, 6);
  assert.equal(CONSULTANCY_HIGHLIGHTS.length, 7);
  assert.equal(CONTACT_INFO.phoneDisplay, '+91 99898 84094');
  assert.equal(CONTACT_INFO.websiteDisplay, 'yasvioverseas.com');
});

test('filterDestinations filters accurately across all 7 countries including New Zealand and Ireland', () => {
  const all = filterDestinations(STUDY_DESTINATIONS, 'all', 'all');
  assert.equal(all.length, 7);

  const nzOnly = filterDestinations(STUDY_DESTINATIONS, 'new-zealand', 'all');
  assert.equal(nzOnly.length, 1);
  assert.equal(nzOnly[0].country, 'New Zealand');

  const irelandOnly = filterDestinations(STUDY_DESTINATIONS, 'ireland', 'Postgraduate');
  assert.equal(irelandOnly.length, 1);
  assert.equal(irelandOnly[0].country, 'Ireland');

  const undergrad = filterDestinations(STUDY_DESTINATIONS, 'all', 'Undergraduate');
  assert.equal(undergrad.some((d) => d.id === 'germany'), false);
  assert.equal(undergrad.length, 6);
});

test('filterTestimonials narrows stories to matching destination', () => {
  assert.equal(filterTestimonials(CLIENT_TESTIMONIALS, 'all').length, 7);
  const irelandStories = filterTestimonials(CLIENT_TESTIMONIALS, 'ireland');
  assert.equal(irelandStories.length, 1);
  assert.equal(irelandStories[0].country, 'Ireland');
});

test('evaluateEligibility supports New Zealand, Ireland, and all readiness tiers', () => {
  const strong = evaluateEligibility({
    destination: 'new-zealand',
    degreeLevel: 'Postgraduate',
    academicPercentage: 82,
    ieltsScore: 7.5,
  });
  assert.equal(strong.tier, 'Strong Match');
  assert.match(strong.recommendedIntake, /FTS/);

  const competitive = evaluateEligibility({
    destination: 'ireland',
    degreeLevel: 'Postgraduate',
    academicPercentage: 66,
    ieltsScore: 6.5,
  });
  assert.equal(competitive.tier, 'Competitive Match');

  const targeted = evaluateEligibility({
    destination: 'usa',
    degreeLevel: 'Postgraduate',
    academicPercentage: 58,
    ieltsScore: 5.5,
  });
  assert.equal(targeted.tier, 'Targeted Preparation');
  assert.match(targeted.visaReadinessNote, /IELTS 6\.5\+/);
});

test('validateConsultationForm rejects empty or invalid inputs and accepts valid data', () => {
  const emptyErrors = validateConsultationForm({
    fullName: '',
    email: 'invalid-email',
    phone: '12345',
    destination: '',
    service: '',
    preferredIntake: '',
    notes: '',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.destination);
  assert.ok(emptyErrors.service);
  assert.ok(emptyErrors.preferredIntake);

  const validErrors = validateConsultationForm({
    fullName: 'Ananya Rao',
    email: 'ananya.rao@example.com',
    phone: '+91 99898 84094',
    destination: 'Ireland',
    service: 'Visa Guidance',
    preferredIntake: 'September / Fall 2027',
    notes: 'Targeting MSc Business Analytics',
  });
  assert.deepEqual(validErrors, {});
});

test('WhatsApp URL and booking message helpers format cleanly for +91 99898 84094', () => {
  const url = buildWhatsAppUrl('+91 99898 84094', 'Hello Yasvi Overseas!');
  assert.equal(url, 'https://wa.me/919989884094?text=Hello%20Yasvi%20Overseas!');

  const msg = formatBookingWhatsAppMessage({
    referenceCode: generateReferenceCode(1796911012345),
    submittedAt: '10 Dec 2026',
    fullName: 'Ananya Rao',
    email: 'ananya@example.com',
    phone: '+91 99898 84094',
    destination: 'New Zealand',
    service: 'Scholarship Guidance',
    preferredIntake: 'September / Fall 2027',
    notes: 'IELTS 7.0',
  });
  assert.match(msg, /Free Consultation \(Ref: YOC-012345\)/);
  assert.match(msg, /Email: ananya@example\.com/);
  assert.match(msg, /Target Destination: New Zealand/);
  assert.match(msg, /Service: Scholarship Guidance/);
});
