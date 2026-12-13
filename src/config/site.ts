/**
 * Central Brand, Navigation, Store Info & Contact Configuration
 * -------------------------------------------------------------
 * Edit this single file to update shop details, opening hours,
 * phone, WhatsApp, email, Google Maps link, and social handles.
 *
 * NOTE: Placeholder values are clearly marked with `isPlaceholder: true`
 * so you never accidentally publish fictional details.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface OpeningHour {
  days: string;
  hours: string;
  note?: string;
}

export interface ContactConfig {
  /** Shop street address (replace with your real physical address) */
  addressLines: string[];
  addressIsPlaceholder: boolean;
  /** Direct phone link (E.164 format e.g. "+905551234567") — leave empty string "" until ready */
  phoneDisplay: string;
  phoneHref: string;
  phoneIsPlaceholder: boolean;
  /** Direct email address — leave placeholder clearly labeled until updated */
  email: string;
  emailIsPlaceholder: boolean;
  /** WhatsApp international number digits only (e.g. "905551234567") — leave "" to hide/disable */
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappIsPlaceholder: boolean;
  /** Google Maps share or directions URL */
  googleMapsUrl: string;
  googleMapsIsPlaceholder: boolean;
  /** Social media profiles */
  instagramHandle: string;
  instagramUrl: string;
  instagramIsPlaceholder: boolean;
  facebookUrl?: string;
  openingHours: OpeningHour[];
  openingHoursIsPlaceholder: boolean;
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/**
 * Prefixes local `/public` asset paths with `BASE_PATH` so unoptimized
 * `<Image>` assets load cleanly on GitHub Pages project subpaths as well as
 * during local development.
 */
export function withBasePath(assetPath: string): string {
  if (
    !assetPath ||
    assetPath.startsWith('http://') ||
    assetPath.startsWith('https://') ||
    assetPath.startsWith('data:')
  ) {
    return assetPath;
  }
  const normalized = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  if (BASE_PATH && normalized.startsWith(`${BASE_PATH}/`)) {
    return normalized;
  }
  return `${BASE_PATH}${normalized}`;
}

export const SITE_CONFIG = {
  name: "Sheny's Gift Shop",
  shortName: "Sheny's",
  tagline: 'Thoughtful gifts, playful finds & everyday joy.',
  description:
    "Sheny's Gift Shop is an independent brick-and-mortar gift shop curating colourful home decor, charming stationery, kitchenware, seasonal pieces, and unexpected little discoveries.",
  /**
   * Brand assets stored in /public/images/brand and /public/images/store.
   * Swap these paths anytime if you update your logo or storefront photos.
   */
  assets: {
    wordmarkTransparent: withBasePath('/images/brand/logo-wordmark.png'),
    wordmarkYellow: withBasePath('/images/brand/logo-wordmark-yellow.jpg'),
    mascotTransparent: withBasePath('/images/brand/logo-mascot.png'),
    mascotYellow: withBasePath('/images/brand/logo-mascot-yellow.jpg'),
    storefrontPhoto: withBasePath('/images/store/storefront.jpg'),
  },
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'About the Shop', href: '/about' },
    { label: 'Contact & Visit', href: '/contact' },
  ] as NavItem[],
  contact: {
    addressLines: [
      '[Your Street Address & Building No.]',
      '[Neighbourhood / District]',
      '[City & Postal Code]',
    ],
    addressIsPlaceholder: true,
    phoneDisplay: '[+00 000 000 00 00]',
    phoneHref: '',
    phoneIsPlaceholder: true,
    email: 'hello@shenysgiftshop.example',
    emailIsPlaceholder: true,
    whatsappNumber: '',
    whatsappDisplay: '[Add WhatsApp Number]',
    whatsappIsPlaceholder: true,
    googleMapsUrl: '',
    googleMapsIsPlaceholder: true,
    instagramHandle: '@shenysgiftshop',
    instagramUrl: '',
    instagramIsPlaceholder: true,
    openingHours: [
      { days: 'Monday – Friday', hours: '09:30 – 19:00', note: 'Update with actual hours' },
      { days: 'Saturday', hours: '10:00 – 18:30' },
      { days: 'Sunday', hours: 'Closed', note: 'Check Instagram for seasonal hours' },
    ],
    openingHoursIsPlaceholder: true,
  } as ContactConfig,
  about: {
    headline: 'A warm neighbourhood shop filled with little surprises.',
    intro:
      "At Sheny's Gift Shop, every shelf is curated by hand to make finding a gift—or treating yourself—feel effortless, colourful, and genuinely fun.",
    /**
     * Replace these editable paragraphs with your mother's real story.
     * We deliberately avoid inventing a fictional company history.
     */
    storyPlaceholders: [
      "[Shop Story Paragraph 1 — Share how Sheny's Gift Shop began, what inspired opening the doors, and what you love most about welcoming visitors into the store.]",
      '[Shop Story Paragraph 2 — Describe how each piece is chosen, the atmosphere inside the shop under the blue awning, and the joy of helping someone pick out the right gift.]',
    ],
    storyIsPlaceholder: true,
    welcomingNote:
      '[Personal Welcome Note — Add a short, warm closing note directly from Sheny inviting neighbours and visitors to pop in for a browse.]',
    pillars: [
      {
        title: 'Curated by Hand',
        description:
          'Every mug, notebook, candle holder, and giftable find is chosen individually for its charm, colour, and quality.',
      },
      {
        title: 'Always Something New',
        description:
          'Our shelves shift with the seasons, holidays, and fresh small-batch arrivals—so every visit feels like a mini treasure hunt.',
      },
      {
        title: 'Personal Help in Store',
        description:
          'Not sure what to pick? Tell us who you are shopping for and we will gladly help you put together a memorable gift.',
      },
    ],
  },
} as const;

/**
 * Safely builds a mailto: link with optional prefilled product inquiry.
 */
export function buildMailtoHref(email: string, productName?: string): string {
  const cleanEmail = email.trim();
  if (!cleanEmail) return '#contact-details';
  if (!productName) return `mailto:${cleanEmail}`;
  const safeName = productName.slice(0, 120);
  const subject = encodeURIComponent(`Question about "${safeName}" — Sheny's Gift Shop`);
  const body = encodeURIComponent(
    `Hello Sheny's Gift Shop,\n\nI saw "${safeName}" on your website and would love to ask if it is currently available in the store.\n\nThank you!`
  );
  return `mailto:${cleanEmail}?subject=${subject}&body=${body}`;
}

/**
 * Safely builds a WhatsApp wa.me link with optional prefilled product inquiry.
 * Returns null if no real number has been configured yet.
 */
export function buildWhatsAppHref(
  rawNumber: string,
  productName?: string
): string | null {
  const digits = rawNumber.replace(/\D/g, '');
  if (!digits) return null;
  const text = productName
    ? `Hello Sheny's Gift Shop! I saw "${productName.slice(0, 120)}" on your website and wanted to ask about it.`
    : "Hello Sheny's Gift Shop! I have a quick question about your store.";
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/**
 * Safely builds a tel: href. Returns null if no real phone number is configured.
 */
export function buildTelHref(phoneHref: string): string | null {
  const cleaned = phoneHref.replace(/[^\d+]/g, '');
  if (!cleaned) return null;
  return `tel:${cleaned}`;
}
