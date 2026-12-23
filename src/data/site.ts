export interface GalleryItem {
  id: string;
  badge: string;
  title: string;
  category: string;
  caption: string;
  placeholderLabel: string;
  /** Place image inside public/images/ and set e.g. "images/wedding-01.jpg". Leave empty for placeholder. */
  src: string;
  alt: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: 'camera' | 'heart' | 'film' | 'user' | 'sparkles' | 'book';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PillarItem {
  id: string;
  title: string;
  description: string;
  icon: 'sparkles' | 'eye' | 'award';
}

/**
 * Resolves a local image path placed in `public/` using Vite's BASE_URL
 * so the site works both locally and on GitHub Pages (`base: './'`).
 */
export function resolveAssetUrl(path: string): string {
  const trimmed = path.trim();
  if (!trimmed) return '';
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = trimmed.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}

/**
 * Builds a pre-filled WhatsApp chat URL.
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${site.contact.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

/**
 * Central studio configuration.
 * Edit all text, contact details, and local image paths (`public/images/...`) in this single file.
 */
export const site = {
  brand: {
    prefix: 'PHOTO',
    accent: 'GRAPHER',
    fullName: 'Photographer',
    tagline: 'Honest wedding and portrait photography crafted in Chandanpur.',
    copyrightYear: '2026',
  },

  navLinks: [
    {label: 'About', href: '#about'},
    {label: 'Gallery', href: '#gallery'},
    {label: 'Services', href: '#services'},
    {label: 'Contact', href: '#contact'},
  ],

  contact: {
    phoneDisplay: '+91 89370 12345',
    telHref: 'tel:+918937012345',
    whatsappDigits: '918937012345',
    defaultWhatsAppMessage:
      'Hello Photographer Studio, I would like to enquire about booking a photography session.',
    email: 'hello@photographer.example',
    studioHoursLabel: 'STUDIO HOURS',
    studioHoursValue: 'Mon – Sun, 10:00 AM – 7:00 PM',
    outdoorLabel: 'OUTDOOR SHOOTS',
    outdoorValue: 'Available across India',
    addressTitle: 'Photographer Studio',
    addressFull: 'Photographer Studio, 2nd Floor, Lotus Plaza, Nehru Marg, Chandanpur 800000',
    addressShort: '2nd Floor, Lotus Plaza, Nehru Marg, Chandanpur 800000',
    landmark: 'Landmark: Near Clock Tower',
    directionsUrl: '#studio-map',
  },

  socialLinks: [
    {label: 'Instagram', href: 'https://instagram.com/', key: 'instagram' as const},
    {label: 'Facebook', href: 'https://facebook.com/', key: 'facebook' as const},
    {label: 'YouTube', href: 'https://youtube.com/', key: 'youtube' as const},
    {label: 'Email', href: 'mailto:hello@photographer.example', key: 'mail' as const},
  ],

  hero: {
    eyebrow: 'WEDDING & PORTRAIT PHOTOGRAPHY',
    headlineTop: 'Framing moments',
    headlineAccent: 'you will keep forever',
    description:
      'Honest, thoughtful photography crafted for life’s biggest days — preserving quiet glances, warm laughter, and celebrations that stay with you.',
    packageTitle: 'Wedding Packages from ₹25,000',
    packageDescription: 'Full-day coverage, careful color editing, and premium layflat albums.',
    ratingLabel: '★ Your Rating',
    primaryCta: 'CHAT ON WHATSAPP',
    secondaryCta: 'SEE OUR WORK',
    stats: [
      {label: 'PROJECTS', value: '850+'},
      {label: 'CITY', value: 'Chandanpur'},
      {label: 'SINCE', value: '2019'},
    ],
    mainImage: {
      /** Example: "images/hero-main.jpg" */
      src: '',
      placeholderLabel: 'Add Hero Photo',
      alt: 'Wedding portrait showcase at Photographer Studio',
    },
    insetImage: {
      /** Example: "images/hero-inset.jpg" */
      src: '',
      placeholderLabel: 'Add Inset Photo',
      alt: 'Secondary editorial portrait detail',
      caption: 'STUDIO EDIT',
    },
  },

  about: {
    label: '// 01',
    headingPrimary: 'Behind the',
    headingAccent: 'Lens',
    intro:
      'We believe the best photographs feel effortless. From calm morning preparations to lively dance floors, our approach stays quiet, observant, and deeply personal.',
    pillars: [
      {
        id: 'creative-eye',
        title: 'Creative Eye',
        description: 'Balanced framing, gentle natural light, and timeless color tones.',
        icon: 'sparkles',
      },
      {
        id: 'candid-coverage',
        title: 'Candid Coverage',
        description: 'Unobtrusive storytelling that lets genuine moments unfold naturally.',
        icon: 'eye',
      },
      {
        id: 'premium-albums',
        title: 'Premium Albums',
        description: 'Handcrafted layflat prints designed to be held and revisited for years.',
        icon: 'award',
      },
    ] as PillarItem[],
    promiseLabel: 'OUR PROMISE',
    promiseQuote: 'Every frame should bring the feeling back.',
    image: {
      /** Example: "images/about-portrait.jpg" */
      src: '',
      placeholderLabel: 'Add About Photo',
      alt: 'Honest portrait session captured by Photographer Studio',
      overlayEyebrow: 'PEOPLE & EMOTION',
      overlayTitle: 'Honest Portraits',
    },
  },

  gallery: {
    label: '// 02 OUR WORK',
    headingPrimary: 'Featured',
    headingAccent: 'Moments',
    intro:
      'A curated look across weddings, pre-wedding stories, bridal portraits, and family celebrations photographed with care.',
    hint: 'Tap any photo to view it full size',
    items: [
      {
        id: 'weddings',
        badge: '01 • Weddings',
        title: 'Wedding Celebrations',
        category: 'Weddings',
        caption: 'Full-day coverage of rituals, family warmth, and evening festivities.',
        placeholderLabel: 'Add Photo 01',
        src: '',
        alt: 'Wedding celebration photograph placeholder',
      },
      {
        id: 'pre-wedding',
        badge: '02 • Pre-Wedding',
        title: 'Pre-Wedding Stories',
        category: 'Pre-Wedding',
        caption: 'Relaxed outdoor sessions built around natural chemistry and light.',
        placeholderLabel: 'Add Photo 02',
        src: '',
        alt: 'Pre-wedding couple photograph placeholder',
      },
      {
        id: 'bridal',
        badge: '03 • Bridal',
        title: 'Bridal Portraits',
        category: 'Bridal',
        caption: 'Quiet solo frames highlighting intricate textiles, jewelry, and grace.',
        placeholderLabel: 'Add Photo 03',
        src: '',
        alt: 'Bridal portrait photograph placeholder',
      },
      {
        id: 'portraits',
        badge: '04 • Portraits',
        title: 'Editorial Portraits',
        category: 'Portraits',
        caption: 'Clean studio and natural-light portraits with honest expression.',
        placeholderLabel: 'Add Photo 04',
        src: '',
        alt: 'Editorial portrait photograph placeholder',
      },
      {
        id: 'engagement',
        badge: '05 • Engagement',
        title: 'Engagement Evenings',
        category: 'Engagement',
        caption: 'Ring ceremonies and intimate gatherings filled with candid joy.',
        placeholderLabel: 'Add Photo 05',
        src: '',
        alt: 'Engagement ceremony photograph placeholder',
      },
      {
        id: 'birthday',
        badge: '06 • Birthday',
        title: 'Birthday Milestones',
        category: 'Birthday',
        caption: 'Lively family celebrations captured with warmth and crisp color.',
        placeholderLabel: 'Add Photo 06',
        src: '',
        alt: 'Birthday milestone photograph placeholder',
      },
      {
        id: 'events',
        badge: '07 • Events',
        title: 'Special Events',
        category: 'Events',
        caption: 'Anniversaries, cultural evenings, and private gatherings documented seamlessly.',
        placeholderLabel: 'Add Photo 07',
        src: '',
        alt: 'Special event photograph placeholder',
      },
    ] as GalleryItem[],
  },

  services: {
    label: '// 03 WHAT WE DO',
    headingPrimary: 'Crafted',
    headingAccent: 'Services',
    intro:
      'Flexible coverage options built around the rhythm of your event, from intimate portrait sessions to multi-day wedding celebrations.',
    items: [
      {
        id: 'wedding-photography',
        number: '01',
        title: 'Wedding Photography',
        description:
          'Complete candid and traditional coverage across ceremonies, portraits, and receptions.',
        icon: 'camera',
      },
      {
        id: 'pre-wedding-shoots',
        number: '02',
        title: 'Pre-Wedding Shoots',
        description:
          'Location planning and relaxed couple sessions timed for soft morning or golden-hour light.',
        icon: 'heart',
      },
      {
        id: 'cinematic-films',
        number: '03',
        title: 'Cinematic Films',
        description:
          'Story-driven highlight films and full ceremony edits with natural audio and pacing.',
        icon: 'film',
      },
      {
        id: 'portrait-sessions',
        number: '04',
        title: 'Portrait Sessions',
        description:
          'Individual, couple, and family portrait shoots in our Chandanpur studio or outdoors.',
        icon: 'user',
      },
      {
        id: 'events-birthdays',
        number: '05',
        title: 'Events & Birthdays',
        description:
          'Crisp, unobtrusive coverage for engagements, anniversaries, birthdays, and gatherings.',
        icon: 'sparkles',
      },
      {
        id: 'albums-prints',
        number: '06',
        title: 'Albums & Prints',
        description:
          'Custom-designed layflat wedding albums, framed enlargements, and archival prints.',
        icon: 'book',
      },
    ] as ServiceItem[],
    processHeading: 'How We Work',
    processSteps: [
      {
        number: '01',
        title: 'Enquire',
        description: 'Share your occasion, tentative date, and coverage ideas on WhatsApp or phone.',
      },
      {
        number: '02',
        title: 'Plan',
        description: 'We finalize timelines, locations, deliverables, and a package that fits.',
      },
      {
        number: '03',
        title: 'Shoot',
        description: 'Our team arrives prepared to capture every ritual, portrait, and candid laugh.',
      },
      {
        number: '04',
        title: 'Deliver',
        description: 'Receive carefully edited digital galleries and your custom-bound albums.',
      },
    ] as ProcessStep[],
  },

  reviews: {
    headingPrimary: 'Kind',
    headingAccent: 'Words',
    subtitle: 'Client review slots ready to be filled with verified feedback.',
    slots: [
      {id: 'review-1', quote: '[Client review goes here]', author: '[Client name]'},
      {id: 'review-2', quote: '[Client review goes here]', author: '[Client name]'},
      {id: 'review-3', quote: '[Client review goes here]', author: '[Client name]'},
    ],
  },

  faq: {
    headingPrimary: 'Common',
    headingAccent: 'Questions',
    subtitle: 'A few quick answers to help you plan your booking comfortably.',
    items: [
      {
        id: 'booking-advance',
        question: 'How far in advance should we book?',
        answer:
          'For weddings and peak festive dates, booking 2 to 4 months ahead is recommended. Portrait sessions and smaller events can usually be scheduled 1 to 2 weeks in advance, subject to availability.',
      },
      {
        id: 'delivery-time',
        question: 'When will we receive our edited photos and albums?',
        answer:
          'A preview set is typically shared within 5 to 7 days. The full edited gallery is delivered within 3 to 4 weeks, and printed albums are ready about 2 to 3 weeks after you finalize your selections.',
      },
      {
        id: 'travel-outside-city',
        question: 'Do you travel outside Chandanpur for shoots?',
        answer:
          'Yes, our team is available for outdoor and destination shoots across India. Travel and accommodation expenses outside Chandanpur are discussed clearly while preparing your quote.',
      },
      {
        id: 'raw-files',
        question: 'Are raw unedited files included?',
        answer:
          'Standard packages include all high-resolution, color-edited photographs. If you would also like unedited raw files for personal archiving, we can add them to your package on request.',
      },
      {
        id: 'rescheduling',
        question: 'Can we reschedule if our date changes?',
        answer:
          'Yes, we understand plans can shift. Please let us know as early as possible and we will gladly transfer your booking to the new date based on our calendar availability.',
      },
    ] as FaqItem[],
  },

  booking: {
    sectionLabel: '// 04 GET IN TOUCH',
    headingPrimary: "Let's Plan",
    headingAccent: 'Your Story.',
    intro:
      'Have a celebration or portrait session coming up? Reach out directly and we will help you put together the right coverage.',
    callLabel: 'CALL OR WHATSAPP',
    badge: 'FROM ₹25,000',
    primaryBtn: 'CHAT ON WHATSAPP',
    secondaryBtn: 'CALL NOW',
    cardEyebrow: 'BOOK A SHOOT',
    cardTitle: 'Plan Your Session',
    occasions: [
      'Wedding Photography',
      'Pre-Wedding Shoot',
      'Bridal Portraits',
      'Cinematic Films',
      'Engagement Ceremony',
      'Birthday / Event',
      'Portrait Session',
      'Albums & Prints',
    ],
    submitBtn: 'SEND INQUIRY VIA WHATSAPP',
    locationLabel: '// STUDIO LOCATION',
    locationHeadingPrimary: 'Find',
    locationHeadingAccent: 'Us',
    directionsLabel: 'Get Directions',
    mapLabels: {
      city: 'Chandanpur',
      street: 'Nehru Marg',
      landmark: 'Clock Tower',
      pinLabel: 'Lotus Plaza',
    },
  },
};
