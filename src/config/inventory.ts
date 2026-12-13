/**
 * SINGLE CENTRAL CONFIGURATION FILE FOR STOCK NUMBERS, AVAILABILITY, LAUNCH DATES & PROMOTIONS.
 *
 * Edit values in this file without touching any UI component:
 * - stock: set a positive number (e.g. 4) to show "Only X left" + Reserve Now bar,
 *          set 0 to show Sold Out + Notify Me,
 *          or keep null for neutral "Enquire for Availability" (no fake counts).
 * - launchDateIso: set an ISO-8601 date string (e.g. "2027-01-15T18:00:00+05:30")
 *          for a live countdown, or keep null for "Launch Date TBA".
 */

export type AvailabilityStatus =
  | 'enquire'
  | 'available'
  | 'out_of_stock'
  | 'temporarily_unavailable';

export interface InventoryOverride {
  price: number | null;
  mrp: number | null;
  stock: number | null;
  maxDisplayStock?: number;
  availability: AvailabilityStatus;
}

export interface ComingSoonEntry {
  id: string;
  name: string;
  categoryLabel: string;
  scaleLabel: string;
  launchDateIso: string | null;
  teaserImage: string | null;
  teaserNote: string;
}

export interface PromotionEntry {
  id: string;
  title: string;
  subtitle: string;
  badgeText: string;
  productId?: string;
  active: boolean;
}

export const INVENTORY_CONFIG: Record<string, InventoryOverride> = {
  P1: { price: 3199, mrp: 3199, stock: null, maxDisplayStock: 10, availability: 'enquire' },
  P2: { price: null, mrp: null, stock: null, availability: 'enquire' },
  P3: { price: null, mrp: null, stock: null, availability: 'enquire' },
  P4: { price: null, mrp: null, stock: null, availability: 'enquire' },
  P5: { price: null, mrp: null, stock: null, availability: 'enquire' },
  P6: { price: null, mrp: null, stock: null, availability: 'enquire' },
  P7: { price: null, mrp: null, stock: null, availability: 'enquire' },
  P8: { price: null, mrp: null, stock: null, availability: 'enquire' },
  P9: { price: null, mrp: null, stock: null, availability: 'enquire' },
  P10: { price: null, mrp: null, stock: null, availability: 'enquire' },
  P11: { price: null, mrp: null, stock: null, availability: 'enquire' },
  P12: { price: null, mrp: null, stock: null, availability: 'enquire' },
  P13: { price: null, mrp: null, stock: null, availability: 'enquire' },
  P14: { price: null, mrp: null, stock: null, availability: 'enquire' },
  P15: { price: null, mrp: null, stock: null, availability: 'enquire' },
};

/**
 * Product IDs surfaced in the Limited Stock / Availability Spotlight section.
 * Only displays "Only X left" when stock is a confirmed number > 0 in INVENTORY_CONFIG.
 */
export const LIMITED_STOCK_PRODUCT_IDS: string[] = ['P1', 'P8', 'P13', 'P15'];

/**
 * Upcoming drops displayed under the interactive Silk Cover in Coming Soon.
 * Keep launchDateIso: null until a confirmed launch timestamp is set.
 */
export const COMING_SOON_DROPS: ComingSoonEntry[] = [
  {
    id: 'CS-25',
    name: '25-Model Miniature Collector Series',
    categoryLabel: '25-Model Collection',
    scaleLabel: '1:64 Scale',
    launchDateIso: null,
    teaserImage: '/Car/Car1/Screenshot_20261212_232056_Brave.jpg',
    teaserNote: 'Curated 25-model miniature lineup with colour variants — tap to peek & register interest.',
  },
  {
    id: 'CS-F1P',
    name: 'Formula 1 Pack of 5 (Photo & Stock Release)',
    categoryLabel: 'Multi-Car Packs',
    scaleLabel: '1:64 Scale Pack',
    launchDateIso: null,
    teaserImage: '/Car/F1/Screenshot_20261212_205952.jpg',
    teaserNote: 'Complete 5-car Formula 1 collector pack — sold as a complete set only.',
  },
];

/**
 * Owner-editable seasonal offers & featured announcements.
 * Set active: true only for genuine offers.
 */
export const PROMOTIONS_CONFIG: PromotionEntry[] = [
  {
    id: 'PROMO-M4',
    title: 'Featured Release — 88RC BMW M4 RC Drift Car',
    subtitle: '4WD, Gyro Stabilization, 51,000 RPM Motor & Alloy Body at ₹3,199 MRP.',
    badgeText: 'FEATURED',
    productId: 'P1',
    active: true,
  },
];
