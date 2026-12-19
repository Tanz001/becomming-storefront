import { FaqItem, Testimonial } from '../types';

export const TRUST_KEYWORDS = [
  'Licensed U.S. Physicians',
  'Board-Certified Providers',
  'Discreet Packaging',
  'Free Consultation',
  'Fast Shipping',
  'Cancel Anytime',
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    eyebrow: 'Step One',
    title: 'Take the quiz',
    description:
      'Share your goals, health history, and pace in under two minutes from the privacy of home—no waiting rooms, no rushed appointments.',
    detail: 'Private encrypted intake · Average 2 minutes',
    highlight: 'Guided clarity',
  },
  {
    number: '02',
    eyebrow: 'Step Two',
    title: 'Meet your provider',
    description:
      'A licensed, board-certified U.S. clinician carefully reviews your profile and crafts a personalized plan only if clinically appropriate.',
    detail: 'Reviewed within 24 hours · 50-state network',
    highlight: 'Human oversight',
  },
  {
    number: '03',
    eyebrow: 'Step Three',
    title: 'Receive your treatment',
    description:
      'Approved prescriptions are filled by accredited U.S. pharmacies and shipped directly in understated, temperature-safe packaging.',
    detail: 'Free express shipping · Plain exterior box',
    highlight: 'Delivered discreetly',
  },
  {
    number: '04',
    eyebrow: 'Step Four',
    title: 'Ongoing support',
    description:
      'Message your care team anytime, refine your dose as your body responds, and move forward with calm, consistent accountability.',
    detail: 'Unlimited secure messaging · Cancel anytime',
    highlight: 'At your pace',
  },
];

export const STATS = [
  { value: 50000, suffix: '+', label: 'Patients guided nationwide' },
  { value: 4.9, decimals: 1, suffix: '/5', label: 'Average member rating' },
  { value: 48, suffix: 'h', label: 'Average pharmacy delivery' },
  { value: 100, suffix: '%', label: 'Online & discreet care' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Elena M.',
    location: 'Austin, TX',
    program: 'Semaglutide Program',
    quote:
      'Everything felt calm and deeply respectful from day one. My provider answered every question thoughtfully, and for the first time a wellness plan actually fit into my life.',
    duration: '6 months with this clinic',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Marcus T.',
    location: 'Chicago, IL',
    program: 'Hair Restoration Serum',
    quote:
      'No awkward clinic visits and no guessing. The packaging looks refined on my shelf, dries in seconds, and my check-in provider walked me through what to expect.',
    duration: '5 months with this clinic',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Hannah R.',
    location: 'Seattle, WA',
    program: 'Anti-Aging Skin Rx',
    quote:
      'I had tried harsh retinoids before and always quit. Having a custom-buffered strength paired with real dermatology guidance made staying consistent effortless.',
    duration: '4 months with this clinic',
    rating: 5,
  },
  {
    id: 't4',
    name: 'David K.',
    location: 'Denver, CO',
    program: 'NAD+ Longevity Elixir',
    quote:
      'Transparent pricing, thoughtful unboxing, and zero hidden fees. My clinician took time to align my dosing schedule with travel and training weeks.',
    duration: '7 months with this clinic',
    rating: 5,
  },
  {
    id: 't5',
    name: 'Claire S.',
    location: 'Boston, MA',
    program: 'Restorative Balance Rx',
    quote:
      'Feeling genuinely listened to matters so much. Messaging my care team feels personal, calm, and never rushed—exactly how modern healthcare should feel.',
    duration: '3 months with this clinic',
    rating: 5,
  },
];

export const COMPARISON_ROWS = [
  {
    feature: 'Transparent monthly pricing',
    becoming: true,
    note: 'No surprise visit fees',
    traditional: false,
    traditionalNote: 'Separate consult & lab bills',
  },
  {
    feature: 'Licensed U.S. provider access',
    becoming: true,
    note: 'Unlimited messaging',
    traditional: 'Limited',
    traditionalNote: 'Weeks between appointments',
  },
  {
    feature: 'Discreet home delivery',
    becoming: true,
    note: 'Free express shipping',
    traditional: false,
    traditionalNote: 'Pharmacy pickup lines',
  },
  {
    feature: 'Personalized dosing support',
    becoming: true,
    note: 'Adjusted as you progress',
    traditional: 'Limited',
    traditionalNote: 'One-size refills',
  },
  {
    feature: 'Flexible pause or cancel',
    becoming: true,
    note: 'No long-term contracts',
    traditional: false,
    traditionalNote: 'Often locked into packages',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Is a prescription required?',
    answer:
      'Most treatment programs require a prescription written by a licensed U.S. healthcare provider. Completing our online assessment initiates a complimentary clinical review—medications are prescribed only when clinically appropriate. Select non-Rx essentials like our Calm Barrier Complex can be ordered directly.',
  },
  {
    id: 'faq-2',
    question: 'How does shipping work?',
    answer:
      'Once approved by your provider, your order is fulfilled by an accredited U.S. pharmacy and shipped free via express carrier in discreet, unmarked packaging. Temperature-sensitive treatments travel in insulated, cold-safe liners.',
  },
  {
    id: 'faq-3',
    question: 'Can I pause or cancel anytime?',
    answer:
      'Yes. You are never locked into a rigid contract. You can pause, adjust your refill cadence, or cancel your program anytime before your next renewal date directly through your account or care team.',
  },
  {
    id: 'faq-4',
    question: 'Is this clinic safe and regulated?',
    answer:
      'Your health history is reviewed individually by board-certified, state-licensed U.S. clinicians. All prescriptions are dispensed solely by licensed U.S. pharmacies that adhere to strict quality, safety, and sterility standards.',
  },
  {
    id: 'faq-5',
    question: 'How fast will I see results?',
    answer:
      'Every body responds differently and results vary. Some patients notice early appetite or energy shifts within weeks, while skin texture and hair density programs typically unfold over 3 to 6 months of consistent care.',
  },
  {
    id: 'faq-6',
    question: 'What does it cost and are there hidden fees?',
    answer:
      'Every program price listed includes your online medical evaluation, provider follow-up messaging, and discreet shipping. Choosing a quarterly plan saves 15% automatically, with no surprise membership surcharges.',
  },
  {
    id: 'faq-7',
    question: 'Which states do you serve?',
    answer:
      'This clinic works with a nationwide network of licensed clinicians across all 50 U.S. states and Washington, D.C. Specific prescription availability may vary slightly based on state pharmacy regulations.',
  },
  {
    id: 'faq-8',
    question: 'How do I contact my provider?',
    answer:
      'After completing your intake, you gain unlimited asynchronous messaging access to your assigned provider through your secure patient portal. Responses typically arrive within one business day.',
  },
];
