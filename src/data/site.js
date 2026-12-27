// ===========================================================================
//  SITE CONTENT
//  All repeatable content lives here so it is easy to edit without touching
//  component logic. Images are served from /public/images.
// ===========================================================================

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES = [
  {
    id: 'deep-cleaning',
    name: 'Deep Cleaning',
    value: 'Deep Cleaning',
    image: '/images/service-deep-cleaning.jpg',
    alt: 'Close-up of a cleaner scrubbing a kitchen sink during a deep clean',
    description:
      'A detailed top-to-bottom clean for your home or office, including hard-to-reach areas, kitchens and bathrooms.',
  },
  {
    id: 'regular-home-cleaning',
    name: 'Regular Home Cleaning',
    value: 'Regular Home Cleaning',
    image: '/images/service-regular-cleaning.jpg',
    alt: 'Two professional cleaners vacuuming and mopping a modern living room',
    description:
      'Scheduled cleaning visits that keep your home fresh and tidy on a weekly or biweekly basis.',
  },
  {
    id: 'office-cleaning',
    name: 'Office Cleaning',
    value: 'Office Cleaning',
    image: '/images/service-office-cleaning.jpg',
    alt: 'Bright modern office interior with glass partitions and work tables',
    description:
      'Reliable cleaning for offices, meeting rooms and shared workspaces, arranged around your working hours.',
  },
  {
    id: 'sofa-upholstery-cleaning',
    name: 'Sofa and Upholstery Cleaning',
    value: 'Sofa and Upholstery Cleaning',
    image: '/images/service-sofa-cleaning.jpg',
    alt: 'Cleaner vacuuming a modern fabric sofa chair',
    description:
      'Careful cleaning of sofas, chairs and soft furnishings to refresh fabrics and remove everyday dust.',
  },
  {
    id: 'move-in-out-cleaning',
    name: 'Move-In / Move-Out Cleaning',
    value: 'Move-In / Move-Out Cleaning',
    image: '/images/service-move-in-out.jpg',
    alt: 'Bright empty penthouse living space with city views, ready for handover',
    description:
      'A thorough clean before you move in or after you move out, ready for handover or a fresh start.',
  },
  {
    id: 'villa-cleaning',
    name: 'Villa Cleaning',
    value: 'Villa Cleaning',
    image: '/images/service-villa-cleaning.jpg',
    alt: 'Spacious villa living room with glass doors opening to a poolside area',
    description:
      'Dedicated cleaning for villas and larger homes, tailored to your rooms, surfaces and schedule.',
  },
];

export const WHY_ITEMS = [
  {
    icon: 'calendar',
    title: 'Convenient booking',
    text: 'Request a clean in minutes with a short, simple enquiry form — no account or app required.',
  },
  {
    icon: 'quote',
    title: 'Clear quotation requests',
    text: 'Tell us what you need and receive a clear quotation before any work is confirmed.',
  },
  {
    icon: 'building',
    title: 'Residential and commercial',
    text: 'Apartments, villas and offices across Dubai, cleaned to the same consistent standard.',
  },
  {
    icon: 'chat',
    title: 'Easy communication',
    text: 'Reach us on WhatsApp or by email and get a straightforward response to your questions.',
  },
  {
    icon: 'badge',
    title: 'Professional presentation',
    text: 'A prepared, professional approach from the first enquiry through to the finished clean.',
  },
  {
    icon: 'sparkle',
    title: 'Simple enquiry process',
    text: 'One short form, a quick review of your request and a confirmed booking — nothing complicated.',
  },
];

export const STEPS = [
  {
    number: '01',
    title: 'Choose your cleaning service',
    text: 'Pick the service that fits your space, from a one-off deep clean to regular visits.',
  },
  {
    number: '02',
    title: 'Submit your quotation request',
    text: 'Fill in the short form with your property details and preferred date and time.',
  },
  {
    number: '03',
    title: 'Our team reviews your request',
    text: 'We check the details and prepare a clear quotation for the work you need.',
  },
  {
    number: '04',
    title: 'Confirm your booking',
    text: 'Once you are happy with the quotation, confirm your booking and we take care of the rest.',
  },
];

export const FAQS = [
  {
    question: 'What cleaning services do you offer?',
    answer:
      'We offer deep cleaning, regular home cleaning, office cleaning, sofa and upholstery cleaning, move-in / move-out cleaning and villa cleaning. If you need something more specific, send us an enquiry and we will confirm whether it is something we can help with.',
  },
  {
    question: 'Which areas in Dubai do you cover?',
    answer:
      'We cover communities across Dubai, including Dubai Marina, JBR, JLT, Downtown Dubai, Business Bay, DIFC, Palm Jumeirah, Arabian Ranches, JVC, Mirdif, Deira, Bur Dubai, Al Barsha and more. If your area is not listed, send us a message and we will confirm availability.',
  },
  {
    question: 'How can I request a quotation?',
    answer:
      'Use the quotation form on this page, or message us on WhatsApp. Tell us the service you need, your area in Dubai, your property type and your preferred date and time. We will review your request and come back with a clear quotation.',
  },
  {
    question: 'Can I request a specific cleaning date?',
    answer:
      'Yes. You can choose your preferred cleaning date and time in the quotation form. Your request is reviewed before anything is confirmed, and we will let you know if your preferred slot is available.',
  },
  {
    question: 'Do you offer residential and office cleaning?',
    answer:
      'Yes. We clean apartments, villas and homes as well as offices, meeting rooms and shared workspaces. Commercial cleaning can be scheduled around your working hours to avoid disruption.',
  },
  {
    question: 'How can I contact the company?',
    answer:
      'You can message us on WhatsApp, email us, or use the quotation form on this page. Every enquiry goes through the same simple review process before a quotation is prepared.',
  },
];

export const AREAS = [
  'Dubai Marina',
  'Jumeirah Beach Residence (JBR)',
  'Jumeirah Lakes Towers (JLT)',
  'Downtown Dubai',
  'Business Bay',
  'DIFC',
  'Palm Jumeirah',
  'Arabian Ranches',
  'Jumeirah Village Circle (JVC)',
  'Mirdif',
  'Deira',
  'Bur Dubai',
  'Al Barsha',
  'Silicon Oasis',
  'Studio City',
  'Motor City',
  'DAMAC Hills',
  'Emirates Hills',
  'Nad Al Sheba',
  'Al Quoz',
  'Other area in Dubai',
];

export const PROPERTY_TYPES = ['Apartment', 'Villa', 'Office', 'Other'];

export const TIME_SLOTS = [
  'Morning (8am – 12pm)',
  'Afternoon (12pm – 4pm)',
  'Evening (4pm – 8pm)',
];

export const PROPERTY_SIZES = [
  'Studio',
  '1 bedroom',
  '2 bedrooms',
  '3 bedrooms',
  '4+ bedrooms',
  'Large villa',
  'Office floor',
  'Not sure yet',
];

export const TRUST_ITEMS = [
  { icon: 'home', label: 'Residential & commercial cleaning' },
  { icon: 'quote', label: 'Clear quotation requests' },
  { icon: 'chat', label: 'WhatsApp enquiries' },
  { icon: 'pin', label: 'Serving communities across Dubai' },
];

export const FALLBACK_IMAGE = '/images/fallback-interior.jpg';
