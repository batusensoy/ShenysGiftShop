export type CategorySlug =
  | 'home-decoration'
  | 'gifts-accessories'
  | 'stationery'
  | 'kitchen-dining'
  | 'toys-games'
  | 'seasonal-gifts'
  | 'lifestyle-everyday';

export type CategoryTone = 'yellow' | 'sky' | 'warm' | 'cream';

export interface ProductCategory {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  tone: CategoryTone;
  /** Icon key rendered by CategoryIcon component */
  icon:
    | 'lamp'
    | 'gift'
    | 'pencil'
    | 'coffee'
    | 'puzzle'
    | 'sparkles'
    | 'shopping-bag';
}

/**
 * Editable Product Categories
 * ---------------------------
 * Add, rename, reorder, or remove categories here to match the
 * real shelves at Sheny's Gift Shop.
 */
export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: 'home-decoration',
    name: 'Home & Decoration',
    shortName: 'Home & Decor',
    description:
      'Candle holders, colourful vases, tabletop accents, and small sculptural pieces that brighten a room.',
    tone: 'yellow',
    icon: 'lamp',
  },
  {
    slug: 'gifts-accessories',
    name: 'Gifts & Accessories',
    shortName: 'Gifts & Accessories',
    description:
      'Thoughtful gift sets, pouches, keychains, hair clips, and small treasures ready to wrap.',
    tone: 'sky',
    icon: 'gift',
  },
  {
    slug: 'stationery',
    name: 'Stationery',
    shortName: 'Stationery',
    description:
      'Tactile notebooks, greeting cards, planners, pens, and desk companions with personality.',
    tone: 'warm',
    icon: 'pencil',
  },
  {
    slug: 'kitchen-dining',
    name: 'Kitchen & Dining',
    shortName: 'Kitchen & Dining',
    description:
      'Playful mugs, patterned plates, linen napkins, tea tins, and joyful table pieces.',
    tone: 'cream',
    icon: 'coffee',
  },
  {
    slug: 'toys-games',
    name: 'Toys & Games',
    shortName: 'Toys & Games',
    description:
      'Tabletop games, puzzles, plush companions, and clever little distractions for all ages.',
    tone: 'yellow',
    icon: 'puzzle',
  },
  {
    slug: 'seasonal-gifts',
    name: 'Seasonal Gifts',
    shortName: 'Seasonal',
    description:
      'Limited-edition festive ornaments, holiday keepsakes, and sunny seasonal collections.',
    tone: 'sky',
    icon: 'sparkles',
  },
  {
    slug: 'lifestyle-everyday',
    name: 'Lifestyle & Everyday Objects',
    shortName: 'Everyday Objects',
    description:
      'Canvas totes, insulated bottles, travel tins, and clever everyday items worth keeping around.',
    tone: 'warm',
    icon: 'shopping-bag',
  },
];

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((cat) => cat.slug === slug);
}
