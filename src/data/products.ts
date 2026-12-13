import type { CategorySlug } from './categories';

export type ImageBackdrop = 'warm' | 'white' | 'yellow' | 'sky';

export type PlaceholderMotif =
  | 'vase'
  | 'candle'
  | 'giftbox'
  | 'pouch'
  | 'notebook'
  | 'cards'
  | 'mug'
  | 'plate'
  | 'puzzle'
  | 'plush'
  | 'ornament'
  | 'wreath'
  | 'tote'
  | 'bottle';

export interface Product {
  /** Unique URL-safe ID */
  id: string;
  /** Product display name */
  name: string;
  /** Short editorial description shown on cards and product detail modal */
  description: string;
  /** Category slug from src/data/categories.ts */
  category: CategorySlug;
  /**
   * Path inside /public, e.g. "/images/products/ceramic-mug.jpg".
   * Leave empty "" while using a clearly labeled placeholder slot.
   */
  image: string;
  /** Descriptive alt text for accessibility */
  imageAlt: string;
  /**
   * How to frame the photograph inside the consistent 4:5 gallery container:
   * - "cover": fills container cleanly (best for styled lifestyle photos)
   * - "contain": shows entire object with studio padding (best for tall/cut-out items)
   */
  imageFit?: 'cover' | 'contain';
  /** CSS object-position value (e.g. "center", "center top", "50% 30%") */
  imagePosition?: string;
  /** Studio backdrop tone behind the photo (especially helpful with "contain") */
  imageBackdrop?: ImageBackdrop;
  /** Optional price display (e.g. "₺450" or "€18"). Omit to hide price. */
  price?: string;
  /** Show in the Homepage "Handpicked" curated grid */
  featured: boolean;
  /** Optional small editorial note (e.g. "In-store favourite", "Seasonal") */
  note?: string;
  /** Marks sample placeholder slots until replaced with real product photos */
  isPlaceholder?: boolean;
  /** Subtle illustration motif rendered ONLY when `image` is empty */
  placeholderMotif?: PlaceholderMotif;
}

/**
 * Sheny's Gift Shop — Product Catalogue Data
 * ------------------------------------------
 * This file is the single source of truth for all showcased items.
 * To add a real product:
 *   1. Drop the photograph into /public/images/products/your-photo.jpg
 *   2. Add or edit an entry below with `image: "/images/products/your-photo.jpg"`
 *      and set `isPlaceholder: false`.
 *   3. Set `imageFit: "contain"` if the product has delicate edges or tall proportions
 *      that should never be cropped, or `"cover"` for full-bleed lifestyle shots.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'hand-glazed-bud-vase',
    name: 'Sculptural Bud Vase',
    description:
      'A cheerful tabletop ceramic vase sized for a single stem or dried bouquet. Sample entry ready for your home decor photography.',
    category: 'home-decoration',
    image: '',
    imageAlt: 'Placeholder slot for Sculptural Bud Vase photograph',
    imageFit: 'cover',
    imagePosition: 'center',
    imageBackdrop: 'warm',
    featured: true,
    note: 'In-store favourite',
    isPlaceholder: true,
    placeholderMotif: 'vase',
  },
  {
    id: 'ribbed-taper-candle-holder',
    name: 'Coloured Glass Candle Holder',
    description:
      'Playful translucent candle holder that catches afternoon light on a dining table or windowsill.',
    category: 'home-decoration',
    image: '',
    imageAlt: 'Placeholder slot for Coloured Glass Candle Holder photograph',
    imageFit: 'contain',
    imagePosition: 'center',
    imageBackdrop: 'yellow',
    featured: false,
    isPlaceholder: true,
    placeholderMotif: 'candle',
  },
  {
    id: 'curated-keepsake-gift-box',
    name: 'Ready-to-Gift Keepsake Set',
    description:
      'A hand-picked trio of small surprises wrapped in crisp tissue and ribbon—ideal for birthdays and housewarmings.',
    category: 'gifts-accessories',
    image: '',
    imageAlt: 'Placeholder slot for Ready-to-Gift Keepsake Set photograph',
    imageFit: 'cover',
    imagePosition: 'center',
    imageBackdrop: 'yellow',
    featured: true,
    note: 'Gift-ready',
    isPlaceholder: true,
    placeholderMotif: 'giftbox',
  },
  {
    id: 'woven-zip-accessory-pouch',
    name: 'Patterned Everyday Zip Pouch',
    description:
      'Soft textured pouch for sunglasses, cosmetics, or desk bits—easy to slip into a tote or wrap as a quick treat.',
    category: 'gifts-accessories',
    image: '',
    imageAlt: 'Placeholder slot for Patterned Everyday Zip Pouch photograph',
    imageFit: 'contain',
    imagePosition: 'center',
    imageBackdrop: 'sky',
    featured: true,
    isPlaceholder: true,
    placeholderMotif: 'pouch',
  },
  {
    id: 'linen-bound-dot-notebook',
    name: 'Hardcover Illustrated Notebook',
    description:
      'Lay-flat stitched notebook with thick cream pages for sketches, lists, and everyday notes.',
    category: 'stationery',
    image: '',
    imageAlt: 'Placeholder slot for Hardcover Illustrated Notebook photograph',
    imageFit: 'cover',
    imagePosition: 'center',
    imageBackdrop: 'warm',
    featured: true,
    note: 'Desk staple',
    isPlaceholder: true,
    placeholderMotif: 'notebook',
  },
  {
    id: 'letterpress-greeting-cards',
    name: 'Illustrated Greeting Card Trio',
    description:
      'Thick textured note cards with matching envelopes for birthdays, thank-yous, and spontaneous notes.',
    category: 'stationery',
    image: '',
    imageAlt: 'Placeholder slot for Illustrated Greeting Card Trio photograph',
    imageFit: 'contain',
    imagePosition: 'center',
    imageBackdrop: 'white',
    featured: false,
    isPlaceholder: true,
    placeholderMotif: 'cards',
  },
  {
    id: 'painted-ceramic-morning-mug',
    name: 'Hand-Painted Morning Mug',
    description:
      'Generous stoneware mug with a bold handle and joyful glaze—the kind everyone reaches for first.',
    category: 'kitchen-dining',
    image: '',
    imageAlt: 'Placeholder slot for Hand-Painted Morning Mug photograph',
    imageFit: 'contain',
    imagePosition: 'center',
    imageBackdrop: 'sky',
    featured: true,
    note: 'Popular gift',
    isPlaceholder: true,
    placeholderMotif: 'mug',
  },
  {
    id: 'scalloped-dessert-plates',
    name: 'Scalloped Side Plate Duo',
    description:
      'Playful rimmed dessert plates made for afternoon cake, fruit, and cheerful weekend tables.',
    category: 'kitchen-dining',
    image: '',
    imageAlt: 'Placeholder slot for Scalloped Side Plate Duo photograph',
    imageFit: 'cover',
    imagePosition: 'center',
    imageBackdrop: 'warm',
    featured: false,
    isPlaceholder: true,
    placeholderMotif: 'plate',
  },
  {
    id: 'mini-illustrated-puzzle',
    name: '500-Piece Illustrated Puzzle',
    description:
      'A colourful weekend table puzzle packaged in a keepsake tube box that looks great on a bookshelf.',
    category: 'toys-games',
    image: '',
    imageAlt: 'Placeholder slot for 500-Piece Illustrated Puzzle photograph',
    imageFit: 'cover',
    imagePosition: 'center',
    imageBackdrop: 'yellow',
    featured: true,
    isPlaceholder: true,
    placeholderMotif: 'puzzle',
  },
  {
    id: 'soft-pocket-plush-companion',
    name: 'Soft Character Plush',
    description:
      'A charming, tactile plush friend made for little hands, nursery shelves, and playful desks.',
    category: 'toys-games',
    image: '',
    imageAlt: 'Placeholder slot for Soft Character Plush photograph',
    imageFit: 'contain',
    imagePosition: 'center',
    imageBackdrop: 'warm',
    featured: false,
    isPlaceholder: true,
    placeholderMotif: 'plush',
  },
  {
    id: 'seasonal-glass-ornament',
    name: 'Hand-Finished Seasonal Ornament',
    description:
      'Whimsical collectible ornament from our rotating seasonal display—available in limited quantities in store.',
    category: 'seasonal-gifts',
    image: '',
    imageAlt: 'Placeholder slot for Hand-Finished Seasonal Ornament photograph',
    imageFit: 'contain',
    imagePosition: 'center',
    imageBackdrop: 'sky',
    featured: true,
    note: 'Seasonal edition',
    isPlaceholder: true,
    placeholderMotif: 'ornament',
  },
  {
    id: 'festive-table-centerpiece',
    name: 'Seasonal Table Accent',
    description:
      'Warm decorative piece curated for seasonal gatherings, gift exchanges, and cosy evenings at home.',
    category: 'seasonal-gifts',
    image: '',
    imageAlt: 'Placeholder slot for Seasonal Table Accent photograph',
    imageFit: 'cover',
    imagePosition: 'center',
    imageBackdrop: 'warm',
    featured: false,
    isPlaceholder: true,
    placeholderMotif: 'wreath',
  },
  {
    id: 'heavy-canvas-market-tote',
    name: 'Heavyweight Canvas Carryall',
    description:
      'Sturdy everyday cotton tote with wide shoulder straps—equally handy for books, market runs, or weekend errands.',
    category: 'lifestyle-everyday',
    image: '',
    imageAlt: 'Placeholder slot for Heavyweight Canvas Carryall photograph',
    imageFit: 'contain',
    imagePosition: 'center',
    imageBackdrop: 'yellow',
    featured: true,
    note: 'Everyday essential',
    isPlaceholder: true,
    placeholderMotif: 'tote',
  },
  {
    id: 'colour-block-insulated-bottle',
    name: 'Insulated Everyday Tumbler',
    description:
      'Sleek matte insulated bottle in joyful colourways built to keep coffee warm or water chilled all day.',
    category: 'lifestyle-everyday',
    image: '',
    imageAlt: 'Placeholder slot for Insulated Everyday Tumbler photograph',
    imageFit: 'contain',
    imagePosition: 'center',
    imageBackdrop: 'white',
    featured: false,
    isPlaceholder: true,
    placeholderMotif: 'bottle',
  },
];

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function getCategoryCounts(): Record<CategorySlug, number> {
  return PRODUCTS.reduce(
    (acc, product) => {
      acc[product.category] = (acc[product.category] || 0) + 1;
      return acc;
    },
    {
      'home-decoration': 0,
      'gifts-accessories': 0,
      stationery: 0,
      'kitchen-dining': 0,
      'toys-games': 0,
      'seasonal-gifts': 0,
      'lifestyle-everyday': 0,
    } as Record<CategorySlug, number>
  );
}
