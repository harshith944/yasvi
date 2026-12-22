export type DestinationId =
  | 'uk'
  | 'usa'
  | 'canada'
  | 'australia'
  | 'new-zealand'
  | 'ireland'
  | 'germany';

export type DegreeLevel = 'Undergraduate' | 'Postgraduate' | 'MBA & Executive';

export interface StudyDestination {
  id: DestinationId;
  country: string;
  shortLabel: string;
  regionLabel: string;
  tagline: string;
  summary: string;
  tuitionRange: string;
  postStudyWork: string;
  intakes: string[];
  avgDecisionWeeks: string;
  partnerUniversities: string[];
  degreeLevels: DegreeLevel[];
  imageUrl?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface CoreServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  detail: string;
}

export interface VisaServiceTrack {
  id: string;
  number: string;
  title: string;
  visaTypes: string;
  turnaround: string;
  approvalHighlight: string;
  description: string;
  checklist: string[];
  yasviSupport: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  detail: string;
}

export interface TestimonialItem {
  id: string;
  studentName: string;
  initials: string;
  degree: string;
  university: string;
  destinationId: DestinationId;
  country: string;
  visaOutcome: string;
  intake: string;
  beforeContext: string;
  quote: string;
  scholarshipSecured?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4';

export const ADVISORY_OFFICE_IMAGE =
  '/src/assets/images/visa_advisory_office_1796911021907.jpg';

export const CONTACT_INFO = {
  brandName: 'Yasvi Overseas Consultancy',
  tagline: 'Your Dreams · Our Guidance',
  promiseHeadline: 'Global Education, Brighter Future',
  mottoPillars: ['Dream', 'Plan', 'Achieve'] as const,
  journeyPillars: ['Study', 'Work', 'Settle Abroad'] as const,
  priorityLine: 'Your Future, Our Priority',
  phoneDisplay: '+91 99898 84094',
  phoneHref: 'tel:+919989884094',
  whatsappDigits: '919989884094',
  websiteDisplay: 'yasvioverseas.com',
  websiteHref: 'https://yasvioverseas.com',
  emailDisplay: 'info@yasvioverseas.com',
  addressLine1: 'Kamala Nagar Road Number 12, MS Complex, 4th Floor, 402',
  addressLine2: 'Vanasthalipuram, Hyderabad',
  fullAddress:
    'Kamala Nagar Road Number 12, MS Complex, 4th Floor, 402, Vanasthalipuram, Hyderabad',
  hours: 'Mon–Sat, 9:30 AM – 7:00 PM IST',
};

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: 'university-course-guidance',
    number: '01',
    title: 'University & Course Guidance',
    subtitle: 'Choose the right course and university',
    detail:
      'Profile-based shortlisting across top universities in UK, USA, Canada, Australia, New Zealand, Ireland, Germany, and more.',
  },
  {
    id: 'application-support',
    number: '02',
    title: 'Application Support',
    subtitle: 'Complete and hassle-free process',
    detail:
      'Structured SOP editing, LOR guidance, academic CV formatting, and timely portal submissions with zero missed deadlines.',
  },
  {
    id: 'scholarship-guidance',
    number: '03',
    title: 'Scholarship Guidance',
    subtitle: 'Get financial support for your dreams',
    detail:
      'Merit bursary discovery, tuition-waiver essays, and education loan coordination with leading banking partners.',
  },
  {
    id: 'visa-guidance',
    number: '04',
    title: 'Visa Guidance',
    subtitle: 'From documents to approval',
    detail:
      'Embassy-compliant financial audits, visa filing reviews, biometrics tracking, and one-on-one mock interview coaching.',
  },
  {
    id: 'pre-departure-support',
    number: '05',
    title: 'Pre-Departure Support',
    subtitle: 'Travel, accommodation & more',
    detail:
      'Student housing shortlists, forex transfers, health insurance, flight ticketing guidance, and pre-departure city briefings.',
  },
  {
    id: 'post-study-work',
    number: '06',
    title: 'Post Study Work Guidance',
    subtitle: 'Build your career abroad',
    detail:
      'Clear planning for Graduate Route, STEM OPT, PGWP, and post-study residency pathways to study, work, and settle abroad.',
  },
];

export const CONSULTANCY_HIGHLIGHTS: string[] = [
  'Expert Consultation',
  'Career Guidance',
  'End-to-End Application Support',
  'Scholarship & Education Loan Assistance',
  'Visa Guidance & Documentation',
  'Pre-Departure Briefing & Travel Support',
  'Personalized & Honest Guidance',
];

export const OUTCOME_METRICS = [
  {
    value: '98.4%',
    label: 'Visa approval rate',
    context: 'Across UK, USA, Canada, Australia, New Zealand, Ireland & Germany',
  },
  {
    value: '7+ Countries',
    label: 'Global study destinations',
    context: 'UK, USA, Canada, Australia, New Zealand, Ireland, Germany & more',
  },
  {
    value: '3,800+',
    label: 'Students placed',
    context: 'Enrolled across top international universities and career-ready programs',
  },
  {
    value: '100% Free',
    label: 'Initial consultation',
    context: 'Personalized, honest guidance at our Vanasthalipuram, Hyderabad office or online',
  },
];

export const STUDY_DESTINATIONS: StudyDestination[] = [
  {
    id: 'uk',
    country: 'United Kingdom',
    shortLabel: 'UK',
    regionLabel: 'Russell Group & 1-Year Masters',
    tagline: 'Accelerated postgraduate degrees with a 2-year Graduate Route stay.',
    summary:
      'Complete a globally recognized master’s degree in 12 months with direct access to London, Manchester, and Edinburgh financial and engineering hubs.',
    tuitionRange: '£16,500 – £32,000 / yr',
    postStudyWork: '2 Years (3 Years PhD)',
    intakes: ['September', 'January'],
    avgDecisionWeeks: '3–5 weeks',
    partnerUniversities: [
      'University of Manchester',
      'University of Bristol',
      'University of Warwick',
      'Queen Mary University of London',
    ],
    degreeLevels: ['Undergraduate', 'Postgraduate', 'MBA & Executive'],
    imageUrl: '/src/assets/images/campus_uk_oxford_1796911017738.jpg',
    imageAlt: 'Students walking across a historic sunlit British university limestone courtyard',
    featured: true,
  },
  {
    id: 'usa',
    country: 'United States',
    shortLabel: 'USA',
    regionLabel: 'STEM OPT & Research Universities',
    tagline: 'Flexible interdisciplinary curricula backed by up to 36 months of STEM OPT.',
    summary:
      'Access R1 research laboratories, merit assistantships, and industry co-ops across computer science, data analytics, biotechnology, and management.',
    tuitionRange: '$28,000 – $58,000 / yr',
    postStudyWork: 'Up to 36 Months (STEM OPT)',
    intakes: ['Fall (August)', 'Spring (January)'],
    avgDecisionWeeks: '6–10 weeks',
    partnerUniversities: [
      'Northeastern University',
      'Arizona State University',
      'University of Illinois Chicago',
      'University of Texas at Dallas',
    ],
    degreeLevels: ['Undergraduate', 'Postgraduate', 'MBA & Executive'],
    imageUrl: '/src/assets/images/campus_usa_ivy_1796911018133.jpg',
    imageAlt: 'Classic red-brick American university library overlooking an autumn quad',
    featured: true,
  },
  {
    id: 'canada',
    country: 'Canada',
    shortLabel: 'Canada',
    regionLabel: 'Co-op Pathways & PGWP',
    tagline: 'Paid industry co-op terms paired with clear post-graduation work permits.',
    summary:
      'Combine public university tuition stability with structured work-integrated learning across Toronto, Vancouver, and Montreal tech and healthcare corridors.',
    tuitionRange: 'CAD 22,000 – 42,000 / yr',
    postStudyWork: 'Up to 3 Years (PGWP)',
    intakes: ['September', 'January', 'May'],
    avgDecisionWeeks: '4–8 weeks',
    partnerUniversities: [
      'University of Waterloo',
      'Western University',
      'Dalhousie University',
      'York University',
    ],
    degreeLevels: ['Undergraduate', 'Postgraduate', 'MBA & Executive'],
    imageUrl: '/src/assets/images/campus_canada_toronto_1796911018748.jpg',
    imageAlt: 'Modern Canadian glass university pavilion beside heritage stone buildings and maple trees',
  },
  {
    id: 'australia',
    country: 'Australia',
    shortLabel: 'Australia',
    regionLabel: 'Group of Eight & Regional Bonus',
    tagline: 'World-ranked coastal campuses with extended regional post-study work rights.',
    summary:
      'High graduate employment outcomes in civil engineering, nursing, cybersecurity, and finance across Sydney, Melbourne, Brisbane, and Adelaide.',
    tuitionRange: 'AUD 30,000 – 48,000 / yr',
    postStudyWork: '2–4 Years (Subclass 485)',
    intakes: ['February', 'July'],
    avgDecisionWeeks: '3–6 weeks',
    partnerUniversities: [
      'University of Sydney',
      'Monash University',
      'University of Queensland',
      'UNSW Sydney',
    ],
    degreeLevels: ['Undergraduate', 'Postgraduate'],
    imageUrl: '/src/assets/images/campus_australia_sydney_1796911022328.jpg',
    imageAlt: 'Sandstone Australian university quadrangle with modern timber and glass hub in daylight',
  },
  {
    id: 'new-zealand',
    country: 'New Zealand',
    shortLabel: 'New Zealand',
    regionLabel: 'All 8 Public Universities Ranked Globally',
    tagline: 'Safe, welcoming campuses with up to 3 years of Post-Study Work Visa eligibility.',
    summary:
      'Study across all eight globally ranked New Zealand public universities with strong demand in agri-tech, healthcare, civil engineering, and IT.',
    tuitionRange: 'NZD 32,000 – 45,000 / yr',
    postStudyWork: 'Up to 3 Years (PSWV)',
    intakes: ['February', 'July'],
    avgDecisionWeeks: '3–6 weeks',
    partnerUniversities: [
      'University of Auckland',
      'University of Otago',
      'Victoria University of Wellington',
      'University of Canterbury',
    ],
    degreeLevels: ['Undergraduate', 'Postgraduate', 'MBA & Executive'],
    imageUrl: '/src/assets/images/campus_new_zealand_auckland_1796913071039.jpg',
    imageAlt: 'New Zealand university campus in Auckland with historic sandstone clock tower, timber pavilion, and green lawn',
  },
  {
    id: 'ireland',
    country: 'Ireland',
    shortLabel: 'Ireland',
    regionLabel: 'European Tech & Pharma Headquarters',
    tagline: '1-year English-taught master’s programs in Europe’s fastest-growing career hub.',
    summary:
      'Home to European headquarters of major global technology, finance, and pharmaceutical employers with 2-year Stamp 1G post-study work permission.',
    tuitionRange: '€14,500 – €26,000 / yr',
    postStudyWork: '2 Years (Stamp 1G)',
    intakes: ['September', 'January'],
    avgDecisionWeeks: '3–6 weeks',
    partnerUniversities: [
      'Trinity College Dublin',
      'University College Dublin',
      'University of Galway',
      'Dublin City University',
    ],
    degreeLevels: ['Undergraduate', 'Postgraduate', 'MBA & Executive'],
    imageUrl: '/src/assets/images/campus_ireland_dublin_1796913071308.jpg',
    imageAlt: 'Historic Georgian limestone Irish university quadrangle in Dublin bathed in golden-hour light',
  },
  {
    id: 'germany',
    country: 'Germany',
    shortLabel: 'Germany',
    regionLabel: 'Public Tuition-Free & TU9 Engineering Tracks',
    tagline: 'Low-to-zero tuition engineering and business degrees across public institutions.',
    summary:
      'Structured APS verification, blocked account (Sperrkonto) setup, and English-taught Master’s admissions across Germany’s top technical universities—plus more European destinations.',
    tuitionRange: '€0 – €6,000 / yr',
    postStudyWork: '18 Months Job-Seeker Visa',
    intakes: ['Winter (October)', 'Summer (April)'],
    avgDecisionWeeks: '6–12 weeks',
    partnerUniversities: [
      'RWTH Aachen University',
      'Technical University of Munich',
      'TU Berlin',
      'University of Stuttgart',
    ],
    degreeLevels: ['Postgraduate', 'MBA & Executive'],
    imageUrl: '/src/assets/images/campus_germany_munich_1796913072397.jpg',
    imageAlt: 'German technical university campus in Munich blending neoclassical sandstone halls and modern glass engineering facilities',
  },
];

export const VISA_SERVICE_TRACKS: VisaServiceTrack[] = [
  {
    id: 'student-visa',
    number: '01',
    title: 'Student Visa Filing & Compliance',
    visaTypes:
      'UK Student Route · US F-1 · Canada Study Permit · Australia Subclass 500 · NZ Fee Paying · Ireland Study D · Germany National D',
    turnaround: '2–6 weeks embassy cycle',
    approvalHighlight: 'From documents to approval',
    description:
      'Every application goes through a two-tier documentary audit against current embassy checklists before your biometrics or consular interview is booked.',
    checklist: [
      'Unconditional offer letter, CAS, I-20, CoE, or PAL verification',
      'Academic transcripts, backlog certificates, and APS validation (for Germany)',
      'Statement of Purpose / Genuine Student (GS) narrative alignment',
      'Biometrics scheduling, medical exam booking, and VFS / consular slot tracking',
    ],
    yasviSupport: [
      'Dedicated case officer assigned from offer acceptance to passport stamping',
      'Line-by-line review of DS-160, UKVI, IRCC, INZ, or ImmiAccount forms',
      'Refusal analysis and re-application filing for prior 214(b) or GTE cases',
    ],
  },
  {
    id: 'financial-docs',
    number: '02',
    title: 'Scholarship & Education Loan Assistance',
    visaTypes: 'Merit Bursaries · 28-Day Funds · GIC, FTS & Blocked Accounts · Education Loans',
    turnaround: '7–12 business days for sanction',
    approvalHighlight: '12 banking & NBFC lending partners',
    description:
      'Visa refusals most often stem from improperly seasoned bank balances or inconsistent sponsor records. We combine scholarship maximization with clean proof-of-funds planning.',
    checklist: [
      'Sponsor income tax returns (3 years), CA net-worth statements, and affidavits',
      'UK 28-day maintenance rule, NZ FTS, and Australian 12-month living fund calculation',
      'German Blocked Account (Sperrkonto) and Canadian GIC setup guidance',
      'Forex tuition wire transfers with transparent institutional exchange rates',
    ],
    yasviSupport: [
      'Side-by-side comparison of public bank and NBFC education loan terms',
      'Scholarship essay review for 15%–50% institutional tuition waivers',
      'Sponsor financial matrix formatted to embassy officer expectations',
    ],
  },
  {
    id: 'interview-prep',
    number: '03',
    title: 'Credibility & Consular Interview Coaching',
    visaTypes: 'US F-1 Consular · UKVI Credibility · Australian GS & NZ Phone Audit',
    turnaround: '3–5 structured mock rounds',
    approvalHighlight: 'Country-specific mock panels',
    description:
      'Clear, unscripted communication matters at the visa window. Our advisors conduct timed mock interviews tailored to your exact academic history and funding plan.',
    checklist: [
      'Curriculum mastery: course modules, faculty alignment, and career ROI',
      'Sponsor financing clarity and home-country tie articulation',
      'Handling study gaps, branch switches, or prior visa refusals calmly',
      'Final 72-hour dossier order and consular etiquette walkthrough',
    ],
    yasviSupport: [
      'Recorded 1-on-1 mock sessions with written answer-by-answer feedback',
      'Updated consular question logs from recent Hyderabad & India intake cohorts',
      'Targeted prep for STEM, MBA, and dependent visa applicants',
    ],
  },
  {
    id: 'pre-departure-psw',
    number: '04',
    title: 'Pre-Departure, Travel & Post-Study Work',
    visaTypes: 'Accommodation · Travel Briefing · Spouse Visas · Post-Study Work Pathways',
    turnaround: 'Ongoing through arrival & graduation',
    approvalHighlight: 'Study · Work · Settle Abroad',
    description:
      'Support continues beyond passport stamping—covering travel booking, student accommodation, pre-departure briefings, dependent visas, and post-study work planning.',
    checklist: [
      'Verified student housing shortlists near campus transit corridors',
      'Pre-departure packing, forex card, SIM, and OSHC / IHS health insurance setup',
      'Spouse dependent and parent visitor visa documentation packages',
      'Post-study work permit readiness (Graduate Route, STEM OPT, PGWP, Stamp 1G)',
    ],
    yasviSupport: [
      'Pre-departure briefings at our Vanasthalipuram, Hyderabad office or online',
      'Airport pickup coordination and alumni introductions at your campus',
      'Career-focused guidance on building your post-study pathway abroad',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Dream & Free Consultation',
    duration: 'Week 1',
    detail:
      'Meet our advisors in Vanasthalipuram, Hyderabad or on WhatsApp/video for personalized, honest career mapping and country shortlisting.',
  },
  {
    number: '02',
    title: 'Plan & Application Filing',
    duration: 'Weeks 2–4',
    detail:
      'Finalize your target universities and courses while our team prepares your SOP, LORs, scholarship essays, and complete portal applications.',
  },
  {
    number: '03',
    title: 'Scholarship, Loans & Visa Approval',
    duration: 'Weeks 5–9',
    detail:
      'Secure merit bursaries and education loans, audit your sponsor documents, and complete mock interviews for confident visa approval.',
  },
  {
    number: '04',
    title: 'Achieve & Pre-Departure Briefing',
    duration: 'Weeks 10–12',
    detail:
      'Lock in student accommodation, travel bookings, forex, and pre-departure orientation—plus post-study work planning for your global career.',
  },
];

export const CLIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    studentName: 'Rohan Deshmukh',
    initials: 'RD',
    degree: 'MSc Data Science',
    university: 'University of Manchester',
    destinationId: 'uk',
    country: 'United Kingdom',
    visaOutcome: 'UK Student Visa approved in 11 working days',
    intake: 'September 2025',
    beforeContext: 'Transitioning from mechanical engineering to data science with a 6-month gap',
    quote:
      'Yasvi helped me position my industrial analytics projects clearly in my SOP instead of hiding my branch switch. I received three Russell Group offers and a £6,000 merit bursary before my CAS even closed.',
    scholarshipSecured: '£6,000 Merit Bursary',
  },
  {
    id: 't2',
    studentName: 'Meera Krishnan',
    initials: 'MK',
    degree: 'MS Computer Science',
    university: 'Northeastern University, Boston',
    destinationId: 'usa',
    country: 'United States',
    visaOutcome: 'US F-1 Visa approved on first attempt (Hyderabad Consulate)',
    intake: 'Fall 2025',
    beforeContext: 'Needed non-collateral education loan and structured F-1 interview coaching',
    quote:
      'My mock F-1 sessions at the Vanasthalipuram office mirrored the exact questions I got at the Hyderabad consulate—down to how my co-op sequence fits my loan plan. Approved in under two minutes.',
    scholarshipSecured: '$10,000 Dean’s Award',
  },
  {
    id: 't3',
    studentName: 'Arjun Malhotra',
    initials: 'AM',
    degree: 'Master of Engineering (Electrical)',
    university: 'University of Waterloo',
    destinationId: 'canada',
    country: 'Canada',
    visaOutcome: 'Canada Study Permit approved in 24 days',
    intake: 'September 2025',
    beforeContext: 'Navigating updated provincial attestation letter (PAL) and GIC documentation',
    quote:
      'Canadian study permit documentation changed twice during my cycle, yet Yasvi kept my PAL, GIC, and sponsor financials completely compliant without a single document request from IRCC.',
  },
  {
    id: 't4',
    studentName: 'Divya Subramanian',
    initials: 'DS',
    degree: 'Master of Public Health',
    university: 'Monash University, Melbourne',
    destinationId: 'australia',
    country: 'Australia',
    visaOutcome: 'Australia Subclass 500 approved in 18 days',
    intake: 'February 2026',
    beforeContext: 'Applying with spouse dependent and strict Genuine Student statement audit',
    quote:
      'Our biggest worry was filing my Subclass 500 together with my husband’s dependent visa. Yasvi prepared both financial matrices with precision, and both grants came through the same week.',
    scholarshipSecured: 'AUD 8,000 International Grant',
  },
  {
    id: 't5',
    studentName: 'Sai Teja Varma',
    initials: 'SV',
    degree: 'MSc Business Analytics',
    university: 'University College Dublin',
    destinationId: 'ireland',
    country: 'Ireland',
    visaOutcome: 'Ireland Study Visa approved in 19 working days',
    intake: 'September 2025',
    beforeContext: 'Comparing 1-year European STEM degrees with strong post-study work demand',
    quote:
      'Yasvi walked me through Ireland’s Stamp 1G post-study pathway, helped me secure a €4,000 Global Excellence award, and even assisted with my Dublin student accommodation before departure.',
    scholarshipSecured: '€4,000 Global Excellence Award',
  },
  {
    id: 't6',
    studentName: 'Harika Nallamothu',
    initials: 'HN',
    degree: 'Master of Construction Management',
    university: 'University of Auckland',
    destinationId: 'new-zealand',
    country: 'New Zealand',
    visaOutcome: 'New Zealand Student Visa approved via FTS pathway',
    intake: 'February 2026',
    beforeContext: 'Seeking a safe destination with 3-year post-study work rights in engineering',
    quote:
      'From explaining the New Zealand FTS account to preparing my pre-departure travel checklist, the consultants gave honest, step-by-step guidance without pushing unwanted courses.',
  },
  {
    id: 't7',
    studentName: 'Karthik Reddy',
    initials: 'KR',
    degree: 'MSc Automotive Systems',
    university: 'RWTH Aachen University',
    destinationId: 'germany',
    country: 'Germany',
    visaOutcome: 'German National Student Visa approved post-APS',
    intake: 'Winter 2025',
    beforeContext: 'Targeting tuition-free German public universities with strict module matching',
    quote:
      'Public German applications fail on ECTS credit mismatch. Yasvi mapped every undergraduate syllabus module to RWTH requirements and guided my APS certificate and blocked account seamlessly.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Is the initial study abroad consultation session really free?',
    answer:
      'Yes. Your first consultation and profile evaluation at our Vanasthalipuram, Hyderabad office—or over phone, video, or WhatsApp (+91 99898 84094)—is completely free, with honest guidance on courses, countries, and budgets.',
  },
  {
    id: 'faq-2',
    question: 'Which countries does Yasvi Overseas Consultancy cover?',
    answer:
      'We provide end-to-end admissions and visa guidance for the UK, USA, Canada, Australia, New Zealand, Ireland, Germany, and additional European and global study destinations tailored to your course.',
  },
  {
    id: 'faq-3',
    question: 'Do you assist with scholarships and education loans?',
    answer:
      'Yes. We screen every shortlisted university for merit scholarships and tuition bursaries, help draft scholarship essays, and coordinate directly with public-sector banks and NBFCs for education loan sanctions.',
  },
  {
    id: 'faq-4',
    question: 'Can you help if I have a prior visa refusal or an academic study gap?',
    answer:
      'Yes. Our visa guidance specialists audit refusal notes, strengthen your academic and career narrative, structure your financial documentation properly, and coach you through mock interviews before re-applying.',
  },
  {
    id: 'faq-5',
    question: 'What pre-departure and post-study work support do you provide?',
    answer:
      'Once your visa is approved, we assist with flight bookings, student accommodation, forex transfers, insurance, and pre-departure travel briefings—and advise you on post-study work permits so you can build your career abroad.',
  },
  {
    id: 'faq-6',
    question: 'Where is the Yasvi Overseas Consultancy office located?',
    answer:
      'Visit us at Kamala Nagar Road Number 12, MS Complex, 4th Floor, 402, Vanasthalipuram, Hyderabad. You can also reach us directly on call or WhatsApp at +91 99898 84094 or via yasvioverseas.com.',
  },
];
