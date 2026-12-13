import { INVENTORY_CONFIG, type AvailabilityStatus } from '../config/inventory';

export type ProductCategoryId =
  | 'rc-drift'
  | 'die-cast'
  | 'formula-rc'
  | 'multi-pack'
  | 'display-frame';

export type ProductTypeTag = 'RC Car' | 'Die-Cast Collectible' | 'Multi-Car Pack' | '3D Display Frame';

export type ProductBadge =
  | 'FEATURED'
  | 'TRENDING'
  | 'BEST SELLER'
  | 'SPECIAL EDITION'
  | 'NEW ARRIVAL'
  | 'PACK OF 5 ONLY';

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategoryId;
  categoryLabel: string;
  productType: ProductTypeTag;
  scale: string;
  material: string;
  controlType: string;
  colors: string[];
  badges: ProductBadge[];
  packOnly?: boolean;
  packSize?: number;
  featuredRank: number;
  shortTagline: string;
  description: string;
  highlights: string[];
  specs: ProductSpecItem[];
  packageContents: string[];
  images: string[];
  imagePendingNote?: string;
}

export interface CollectionIdentity {
  id: ProductCategoryId | 'all';
  label: string;
  shortLabel: string;
  tagline: string;
  accentHex: string;
  description: string;
}

export const COLLECTION_IDENTITIES: CollectionIdentity[] = [
  {
    id: 'all',
    label: 'All Machines',
    shortLabel: 'All',
    tagline: 'Complete AUTO SPEEDZ Showroom',
    accentHex: '#FF9F1C',
    description: 'Browse every RC drift car, precision die-cast collectible, Formula racer, multi-car pack, and 3D frame.',
  },
  {
    id: 'rc-drift',
    label: 'Mini RC Drift',
    shortLabel: 'Drift RC',
    tagline: '4WD · Gyro · 2.4GHz Precision',
    accentHex: '#D7141A',
    description: 'Remote-controlled sideways drift machines built for desktop tracks and smooth indoor corners.',
  },
  {
    id: 'die-cast',
    label: 'Premium Die-Cast',
    shortLabel: 'Die-Cast',
    tagline: 'Alloy Chassis · Collector Grade',
    accentHex: '#FF9F1C',
    description: 'Non-RC detailed miniature collectibles crafted with alloy bodies and sharp motorsport liveries.',
  },
  {
    id: 'formula-rc',
    label: 'Formula RC',
    shortLabel: 'Formula RC',
    tagline: 'Open-Wheel 2.4GHz Speed',
    accentHex: '#D7141A',
    description: 'Motorsport-inspired remote-controlled open-wheel racer built for tight sprint lines.',
  },
  {
    id: 'multi-pack',
    label: 'Multi-Car Packs',
    shortLabel: 'Car Packs',
    tagline: 'Complete Pack of 5 Sets Only',
    accentHex: '#FF9F1C',
    description: 'Curated 5-car themed packs — available exclusively as complete sets.',
  },
  {
    id: 'display-frame',
    label: '3D Display Frame',
    shortLabel: '3D Frame',
    tagline: 'Wall-Mounted Collector Art',
    accentHex: '#D9DDE1',
    description: 'Framed 3D Porsche 911 GT3 RS Martini showcase with printed performance telemetry.',
  },
];

export const CATALOG_PRODUCTS: ProductItem[] = [
  {
    id: 'P1',
    slug: '88rc-bmw-m4-rc-drift-car',
    name: '88RC BMW M4 RC Drift Car',
    brand: '88RC / BMW M4',
    category: 'rc-drift',
    categoryLabel: 'Mini RC Drift',
    productType: 'RC Car',
    scale: '1:43',
    material: 'Durable Alloy Body',
    controlType: '2.4GHz Pistol-Grip Remote Control',
    colors: ['M-Motorsport White / Black / Red / Blue'],
    badges: ['FEATURED', 'TRENDING', 'SPECIAL EDITION'],
    featuredRank: 1,
    shortTagline: '4WD desktop drift powerhouse with 51,000 RPM motor & gyro stabilization.',
    description:
      'Flagship 1:43 scale 88RC BMW M4 RC Drift Car engineered for responsive sideways drifts. Combines an alloy body, full 4WD drivetrain, 615 hollow-cup motor (51,000 RPM), and gyro/ESP intervention for controlled slides up to 18 km/h.',
    highlights: [
      '4WD all-wheel-drive drift system',
      'Built-in gyro stabilization (ESP intervention)',
      '615 hollow-cup motor — 51,000 RPM, up to 18 km/h',
      'Durable alloy body with aerodynamic rear wing',
      '2.4GHz transmitter with 5 lighting modes & speed trim',
    ],
    specs: [
      { label: 'Product ID', value: 'P1' },
      { label: 'Type', value: 'Remote-Controlled (RC) Drift Car' },
      { label: 'Scale', value: '1:43' },
      { label: 'Dimensions (Approx.)', value: '11 × 4.5 × 9 cm' },
      { label: 'Drivetrain', value: 'Full 4WD' },
      { label: 'Motor', value: '615 Hollow Cup (51,000 RPM)' },
      { label: 'Top Speed', value: 'Up to 18 km/h' },
      { label: 'Controller', value: '2.4GHz Pistol-Grip (5 lighting modes)' },
      { label: 'Body Material', value: 'Alloy Body' },
    ],
    packageContents: [
      '88RC BMW M4 RC Drift Car',
      '2.4GHz Pistol-Grip Remote Controller',
      'USB Charging Cable',
      'Screwdriver',
      'User Manual',
      '4× Scene Roadblock Barrels',
      '2 Sets of Wheel Tires',
    ],
    // Exact mandated order: Main image -> M -> Mm -> Mmm -> Mmmm -> Mmmmmm (+ remaining gallery)
    images: [
      '/Car/bmwdrift/Main image.jpg',
      '/Car/bmwdrift/M.jpg',
      '/Car/bmwdrift/Mm.jpg',
      '/Car/bmwdrift/Mmm.jpg',
      '/Car/bmwdrift/Mmmm.jpg',
      '/Car/bmwdrift/Mmmmmm.jpg',
      '/Car/bmwdrift/Main2.jpg',
      '/Car/bmwdrift/Mmmmm.jpg',
      '/Car/bmwdrift/file_00000000867c8207a7d8872ef2d22cf6.png',
      '/Car/bmwdrift/file_0000000087048207a1c6632810921ce7.png',
      '/Car/bmwdrift/file_0000000096108211b735e86dd086427d.png',
    ],
  },
  {
    id: 'P2',
    slug: 'gtr-r34-app-supported-drift-rc',
    name: 'Nissan GT-R (R34) App-Supported Drift RC',
    brand: 'Nissan',
    category: 'rc-drift',
    categoryLabel: 'Mini RC Drift',
    productType: 'RC Car',
    scale: '1:64',
    material: 'Alloy / Composite Shell',
    controlType: 'App Supported & 2.4GHz 4-Channel Remote',
    colors: ['Silver / Blue Drift Livery'],
    badges: ['NEW ARRIVAL'],
    featuredRank: 2,
    shortTagline: 'Compact 1:64 RTR drift coupe with app support and speed adjustment.',
    description:
      'Ready-to-Run 1:64 scale Nissan GT-R R34 drift miniature featuring 2.4GHz 4-channel control, mobile app support, and adjustable speed modes for tight indoor runs.',
    highlights: [
      '1:64 Ready-To-Run (RTR) drift chassis',
      'App supported + 2.4GHz 4-channel control',
      'Speed adjustment & easy drift handling',
      'Compact 8.1 × 3.5 cm pocket footprint',
    ],
    specs: [
      { label: 'Product ID', value: 'P2' },
      { label: 'Type', value: 'Remote-Controlled (RC) Drift Car' },
      { label: 'Scale', value: '1:64' },
      { label: 'Dimensions', value: '8.1 × 3.5 cm' },
      { label: 'Signal', value: '2.4GHz 4-Channel + App Support' },
    ],
    packageContents: ['1:64 Drift RC Car', 'Compact Remote Controller'],
    images: [
      '/Car/Drift1/Screenshot_20261212_205106.jpg',
      '/Car/Drift1/Screenshot_20261212_205116.jpg',
      '/Car/Drift1/Screenshot_20261212_205124.jpg',
      '/Car/Drift1/Screenshot_20261212_205133.jpg',
    ],
  },
  {
    id: 'P3',
    slug: 'yegao-bmw-m4-mini-rc-alloy-drift',
    name: 'YEGAO BMW M4 Mini R/C Alloy Drift Car',
    brand: 'YEGAO / BMW',
    category: 'rc-drift',
    categoryLabel: 'Mini RC Drift',
    productType: 'RC Car',
    scale: '1:64',
    material: 'Alloy Body',
    controlType: '2.4GHz Mini Pad Controller',
    colors: ['Matte Black / M-Power Stripes'],
    badges: ['TRENDING'],
    featuredRank: 3,
    shortTagline: '1:64 full-proportion 4WD alloy drift coupe with cruise & speed modes.',
    description:
      'YEGAO 1:64 scale full-proportion four-wheel-drive alloy drift car styled in black with M-Power racing stripes and a compact 2.4GHz controller featuring Speed and Cruise modes.',
    highlights: [
      '1:64 alloy full-proportion 4WD drift chassis',
      '2.4GHz controller with Speed & Cruise buttons',
      'Detailed rear GT wing and racing tires',
    ],
    specs: [
      { label: 'Product ID', value: 'P3' },
      { label: 'Type', value: 'Remote-Controlled (RC) Drift Car' },
      { label: 'Scale', value: '1:64' },
      { label: 'Drivetrain', value: 'Four-Wheel Drive (4WD)' },
      { label: 'Material', value: 'Alloy Body' },
      { label: 'Controller', value: '2.4GHz Mini Pad (Speed / Cruise)' },
    ],
    packageContents: ['YEGAO 1:64 BMW M4 RC Car', '2.4GHz Mini Controller', 'Blister Retail Pack'],
    images: [
      '/Car/Drift2/Screenshot_20261212_225711_Brave.jpg',
      '/Car/Drift2/Screenshot_20261212_225725_Brave.jpg',
      '/Car/Drift2/Screenshot_20261212_225738_Brave.jpg',
    ],
  },
  {
    id: 'P4',
    slug: 'yegao-porsche-15-pink-mini-rc-drift',
    name: 'YEGAO Porsche #15 Pink Mini R/C Alloy Drift Car',
    brand: 'YEGAO / Porsche',
    category: 'rc-drift',
    categoryLabel: 'Mini RC Drift',
    productType: 'RC Car',
    scale: '1:64',
    material: 'Alloy Body',
    controlType: '2.4GHz Mini Pad Controller',
    colors: ['Racing Pink #15 Livery'],
    badges: ['SPECIAL EDITION'],
    featuredRank: 4,
    shortTagline: 'Eye-catching #15 pink livery 1:64 4WD alloy RC drift coupe.',
    description:
      'Standout YEGAO 1:64 4WD alloy mini RC drift car dressed in the iconic #15 pink racing livery with rear GT wing and 2.4GHz Speed/Cruise controller.',
    highlights: [
      '1:64 alloy full-proportion 4WD drift system',
      'Signature #15 Pink Racing livery',
      '2.4GHz control with Speed & Cruise modes',
    ],
    specs: [
      { label: 'Product ID', value: 'P4' },
      { label: 'Type', value: 'Remote-Controlled (RC) Drift Car' },
      { label: 'Scale', value: '1:64' },
      { label: 'Drivetrain', value: 'Four-Wheel Drive (4WD)' },
      { label: 'Material', value: 'Alloy Body' },
    ],
    packageContents: ['YEGAO 1:64 Pink #15 RC Car', '2.4GHz Mini Controller'],
    images: [
      '/Car/Drift3/Screenshot_20261212_210115.jpg',
      '/Car/Drift3/Screenshot_20261212_210125.jpg',
      '/Car/Drift3/Screenshot_20261212_210134.jpg',
      '/Car/Drift3/Screenshot_20261212_210142.jpg',
    ],
  },
  {
    id: 'P5',
    slug: 'cca-bmw-m4-gt3-die-cast',
    name: 'CCA BMW M4 GT3 (1:64 Die-Cast)',
    brand: 'CCA / BMW',
    category: 'die-cast',
    categoryLabel: 'Premium Die-Cast',
    productType: 'Die-Cast Collectible',
    scale: '1:64',
    material: 'Die-Cast Alloy',
    controlType: 'Non-RC Display Collectible',
    colors: ['White / Black / M-Stripes (#1)'],
    badges: ['BEST SELLER'],
    featuredRank: 5,
    shortTagline: '1:64 BMW M4 GT3 #1 die-cast collectible in collector window box.',
    description:
      'Non-remote-controlled 1:64 CCA BMW M4 GT3 die-cast collectible finished in motorsport white, black, blue, and red graphics with #1 door number and windowed collector box.',
    highlights: [
      '1:64 collector scale with display window box',
      'Detailed GT3 aero splitter & rear wing',
      'Non-RC precision die-cast display piece',
    ],
    specs: [
      { label: 'Product ID', value: 'P5' },
      { label: 'Type', value: 'Non-RC Die-Cast Collectible' },
      { label: 'Scale', value: '1:64' },
      { label: 'Packaging', value: 'CCA Display Window Box' },
    ],
    packageContents: ['1:64 CCA BMW M4 GT3 Model', 'Collector Display Box'],
    images: [
      '/Car/bmw/Screenshot_20261212_203729_Brave.jpg',
      '/Car/bmw/Screenshot_20261212_203751_Brave.jpg',
      '/Car/bmw/Screenshot_20261212_203802_Brave.jpg',
      '/Car/bmw/Screenshot_20261212_203814_Brave.jpg',
      '/Car/bmw/Screenshot_20261212_203900_Brave.jpg',
      '/Car/bmw/Screenshot_20261212_204302_Brave.jpg',
      '/Car/bmw/Screenshot_20261212_204337_Brave.jpg',
    ],
  },
  {
    id: 'P6',
    slug: 'cca-nissan-gtr-r35-s03-01',
    name: 'CCA Nissan GT-R (R35) S03-01',
    brand: 'CCA / Nissan',
    category: 'die-cast',
    categoryLabel: 'Premium Die-Cast',
    productType: 'Die-Cast Collectible',
    scale: 'Collector Scale',
    material: 'Die-Cast Body & Alloy Chassis',
    controlType: 'Non-RC Display Collectible',
    colors: ['Metallic Blue / White Twin Stripes'],
    badges: [],
    featuredRank: 6,
    shortTagline: 'Metallic blue Nissan GT-R R35 with white racing stripes & alloy base.',
    description:
      'CCA S03-01 Nissan GT-R (R35) die-cast collectible finished in metallic blue with twin white centre stripes, multi-spoke wheels, and solid alloy chassis.',
    highlights: [
      'Pure alloy chassis for substantial hand-feel',
      'Metallic blue paint with twin white stripes',
      'Detailed headlamps, rear wing & multi-spoke rims',
    ],
    specs: [
      { label: 'Product ID', value: 'P6' },
      { label: 'Type', value: 'Non-RC Die-Cast Collectible' },
      { label: 'Model Code', value: 'CCA S03-01' },
      { label: 'Material', value: 'Die-Cast Metal & Alloy Chassis' },
    ],
    packageContents: ['CCA Nissan GT-R (R35) Model', 'CCA Collector Box'],
    images: [
      '/Car/Car1/Screenshot_20261212_232056_Brave.jpg',
      '/Car/Car1/Screenshot_20261212_232105_Brave.jpg',
      '/Car/Car1/Screenshot_20261212_232120_Brave.jpg',
      '/Car/Car1/Screenshot_20261212_232129_Brave.jpg',
      '/Car/Car1/Screenshot_20261212_232135_Brave.jpg',
      '/Car/Car1/Screenshot_20261212_232138_Brave.jpg',
    ],
  },
  {
    id: 'P7',
    slug: 'cca-bmw-m4-s07-02-yellow',
    name: 'CCA BMW M4 S07-02',
    brand: 'CCA / BMW',
    category: 'die-cast',
    categoryLabel: 'Premium Die-Cast',
    productType: 'Die-Cast Collectible',
    scale: 'Collector Scale',
    material: 'Die-Cast Body & Alloy Chassis',
    controlType: 'Non-RC Display Collectible',
    colors: ['Neon Yellow / Black Roof'],
    badges: [],
    featuredRank: 7,
    shortTagline: 'High-visibility yellow BMW M4 coupe with black roof and red interior accents.',
    description:
      'CCA S07-02 BMW M4 die-cast miniature featuring a striking neon-yellow exterior, contrast black roof, black multi-spoke wheels, and red-accented interior.',
    highlights: [
      'Alloy chassis build with crisp shutlines',
      'Contrast black roof & red brake calipers',
      'Includes original CCA S07-02 box',
    ],
    specs: [
      { label: 'Product ID', value: 'P7' },
      { label: 'Type', value: 'Non-RC Die-Cast Collectible' },
      { label: 'Model Code', value: 'CCA S07-02' },
      { label: 'Material', value: 'Die-Cast Metal & Alloy Chassis' },
    ],
    packageContents: ['CCA BMW M4 S07-02 Model', 'CCA Collector Box'],
    images: [
      '/Car/Car2/Screenshot_20261212_204617_Brave.jpg',
      '/Car/Car2/Screenshot_20261212_204632_Brave.jpg',
      '/Car/Car2/Screenshot_20261212_204646_Brave.jpg',
    ],
  },
  {
    id: 'P8',
    slug: 'cca-gulf-porsche-911-gt2-rs-014',
    name: 'CCA Porsche 911 GT2 RS Gulf Edition (014)',
    brand: 'CCA / Porsche',
    category: 'die-cast',
    categoryLabel: 'Premium Die-Cast',
    productType: 'Die-Cast Collectible',
    scale: 'Collector Scale',
    material: 'Die-Cast Metal',
    controlType: 'Non-RC Display Collectible',
    colors: ['Gulf Light Blue / Orange'],
    badges: ['SPECIAL EDITION'],
    featuredRank: 8,
    shortTagline: 'Iconic Gulf Racing #014 Porsche 911 GT2 RS with gold multi-spoke wheels.',
    description:
      'Collector edition CCA Porsche 911 GT2 RS in classic Gulf Racing sky-blue and orange livery with gold mesh wheels, swan-neck wing, and matching Gulf window display box.',
    highlights: [
      'Iconic Gulf light-blue & orange stripe livery',
      'Gold multi-spoke wheels & black GT2 RS wing',
      'Windowed Gulf collector display box (#014)',
    ],
    specs: [
      { label: 'Product ID', value: 'P8' },
      { label: 'Type', value: 'Non-RC Die-Cast Collectible' },
      { label: 'Edition', value: 'Gulf #014 Display Box' },
      { label: 'Material', value: 'Die-Cast Metal' },
    ],
    packageContents: ['Porsche 911 GT2 RS Gulf Model', 'Gulf Display Window Box'],
    images: [
      '/Car/Car3/Screenshot_20261212_204442_Brave.jpg',
      '/Car/Car3/Screenshot_20261212_204452_Brave.jpg',
      '/Car/Car3/Screenshot_20261212_204507_Brave.jpg',
      '/Car/Car3/Screenshot_20261212_204521_Brave.jpg',
      '/Car/Car3/Screenshot_20261212_204523_Brave.jpg',
    ],
  },
  {
    id: 'P9',
    slug: 'cca-gulf-bmw-m4-gt3',
    name: 'CCA BMW M4 GT3 Gulf Edition',
    brand: 'CCA / BMW',
    category: 'die-cast',
    categoryLabel: 'Premium Die-Cast',
    productType: 'Die-Cast Collectible',
    scale: 'Collector Scale',
    material: 'Die-Cast Metal',
    controlType: 'Non-RC Display Collectible',
    colors: ['Gulf Light Blue / Orange'],
    badges: ['SPECIAL EDITION'],
    featuredRank: 9,
    shortTagline: 'Widebody BMW M4 GT3 finished in Gulf heritage racing colours.',
    description:
      'CCA BMW M4 GT3 die-cast collectible pairing aggressive GT3 widebody fenders and rear wing with the unmistakable Gulf Racing blue-and-orange colourway.',
    highlights: [
      'Widebody GT3 aero silhouette',
      'Gulf heritage livery & silver racing rims',
      'Matching Gulf collector window box',
    ],
    specs: [
      { label: 'Product ID', value: 'P9' },
      { label: 'Type', value: 'Non-RC Die-Cast Collectible' },
      { label: 'Edition', value: 'Gulf Display Box' },
      { label: 'Material', value: 'Die-Cast Metal' },
    ],
    packageContents: ['BMW M4 GT3 Gulf Model', 'Gulf Display Window Box'],
    images: [
      '/Car/Car4/Screenshot_20261212_204354_Brave.jpg',
      '/Car/Car4/Screenshot_20261212_204402_Brave.jpg',
      '/Car/Car4/Screenshot_20261212_204412_Brave.jpg',
      '/Car/Car4/Screenshot_20261212_204422_Brave.jpg',
    ],
  },
  {
    id: 'P10',
    slug: 'cca-dodge-challenger-srt-jailbreak',
    name: 'CCA 2022 Dodge Challenger SRT Jailbreak',
    brand: 'CCA / Dodge',
    category: 'die-cast',
    categoryLabel: 'Premium Die-Cast',
    productType: 'Die-Cast Collectible',
    scale: 'Collector Scale',
    material: 'Die-Cast Body & Alloy Chassis',
    controlType: 'Non-RC Display Collectible',
    colors: ['Matte Black / Twin White Stripes'],
    badges: [],
    featuredRank: 10,
    shortTagline: 'Matte-black muscle coupe with twin white stripes & alloy chassis.',
    description:
      'CCA 2022 Dodge Challenger SRT Jailbreak die-cast miniature featuring satin-matte black paint, dual white racing stripes, Hellcat fender emblem, and alloy chassis.',
    highlights: [
      'Matte black finish with white twin stripes',
      'Alloy chassis & dark gunmetal wheels',
      'Includes original CCA collector box',
    ],
    specs: [
      { label: 'Product ID', value: 'P10' },
      { label: 'Type', value: 'Non-RC Die-Cast Collectible' },
      { label: 'Model', value: '2022 Dodge Challenger SRT Jailbreak' },
      { label: 'Material', value: 'Die-Cast Metal & Alloy Chassis' },
    ],
    packageContents: ['2022 Challenger SRT Jailbreak Model', 'CCA Collector Box'],
    images: [
      '/Car/Car5/Screenshot_20261212_204908_Brave.jpg',
      '/Car/Car5/Screenshot_20261212_204922_Brave.jpg',
      '/Car/Car5/Screenshot_20261212_204938_Brave.jpg',
    ],
  },
  {
    id: 'P11',
    slug: 'mini-hatch-black-red-roof-164',
    name: '1:64 Classic Mini Hatch Die-Cast Model',
    brand: 'Mini',
    category: 'die-cast',
    categoryLabel: 'Premium Die-Cast',
    productType: 'Die-Cast Collectible',
    scale: '1:64',
    material: 'Die-Cast Metal',
    controlType: 'Non-RC Display Collectible',
    colors: ['Gloss Black / Red Roof'],
    badges: [],
    featuredRank: 11,
    shortTagline: 'Palm-sized 1:64 black-and-red-roof hatchback die-cast collectible.',
    description:
      'Compact palm-sized 1:64 scale die-cast collectible hatchback featuring a glossy black body, contrasting red roof, silver multi-spoke wheels, and detailed headlamps.',
    highlights: [
      'Authentic 1:64 palm-sized scale (7.6 × 3 × 2.2 cm)',
      'Gloss black body with red contrast roof',
      'Detailed interior & silver multi-spoke wheels',
    ],
    specs: [
      { label: 'Product ID', value: 'P11' },
      { label: 'Type', value: 'Non-RC Die-Cast Collectible' },
      { label: 'Scale', value: '1:64' },
      { label: 'Dimensions (Approx.)', value: '7.6 × 3.0 × 2.2 cm' },
    ],
    packageContents: ['1:64 Mini Hatch Die-Cast Collectible'],
    images: [
      '/Car/Car6/Screenshot_20261212_204800_Brave.jpg',
      '/Car/Car6/Screenshot_20261212_204810_Brave.jpg',
      '/Car/Car6/Screenshot_20261212_204820_Brave.jpg',
      '/Car/Car6/Screenshot_20261212_204832_Brave.jpg',
      '/Car/Car6/Screenshot_20261212_204749_Brave.jpg',
    ],
  },
  {
    id: 'P12',
    slug: 'trasped-formula-1-rc-car-16',
    name: 'TRASPED Formula 1 2.4GHz RC Car (#16)',
    brand: 'TRASPED',
    category: 'formula-rc',
    categoryLabel: 'Formula RC',
    productType: 'RC Car',
    scale: 'Mini Formula Scale',
    material: 'Composite Body',
    controlType: '2.4GHz Mini Remote Control',
    colors: ['Scuderia Red (#16)'],
    badges: ['NEW ARRIVAL'],
    featuredRank: 12,
    shortTagline: 'Open-wheel #16 red Formula RC racer with slick tires & 2.4GHz controller.',
    description:
      'TRASPED Formula 1 miniature RC car in vibrant racing red (#16) featuring front & rear aero wings, halo cockpit detail, wide slick tires, and a 2.4GHz wireless controller.',
    highlights: [
      'Open-wheel Formula silhouette with front & rear wings',
      '2.4GHz responsive directional control',
      'Compact 13.5 × 3.5 × 5.5 cm desktop racer',
    ],
    specs: [
      { label: 'Product ID', value: 'P12' },
      { label: 'Type', value: 'Remote-Controlled (RC) Formula Car' },
      { label: 'Dimensions', value: '13.5 × 3.5 × 5.5 cm' },
      { label: 'Controller', value: 'TRASPED 2.4GHz Wireless' },
    ],
    packageContents: ['TRASPED Formula 1 RC Car (#16)', '2.4GHz Controller'],
    images: [
      '/Car/F1/Screenshot_20261212_205952.jpg',
      '/Car/F1/Screenshot_20261212_210002.jpg',
      '/Car/F1/Screenshot_20261212_210011.jpg',
      '/Car/F1/Screenshot_20261212_210025.jpg',
      '/Car/F1/Screenshot_20261212_210029.jpg',
      '/Car/F1/Screenshot_20261212_210038.jpg',
    ],
  },
  {
    id: 'P13',
    slug: 'hot-wheels-ferrari-pack-of-5',
    name: 'Hot Wheels Ferrari Pack of 5',
    brand: 'Hot Wheels',
    category: 'multi-pack',
    categoryLabel: 'Multi-Car Packs',
    productType: 'Multi-Car Pack',
    scale: '1:64',
    material: 'Die-Cast Metal',
    controlType: 'Non-RC 5-Car Collector Pack',
    colors: ['Assorted Rosso Corsa & Metallic Maroon Reds'],
    badges: ['PACK OF 5 ONLY', 'TRENDING'],
    packOnly: true,
    packSize: 5,
    featuredRank: 13,
    shortTagline: 'Complete 5-car Ferrari collector pack — sold only as a full pack of 5.',
    description:
      'Official Hot Wheels 5-pack bringing together five red & deep-maroon Ferrari miniature silhouettes in sealed collector packaging. Available exclusively as a complete pack of 5 cars; individual cars are not sold separately.',
    highlights: [
      'Complete 5-car Ferrari lineup in one sealed box',
      'Sold strictly as a complete Pack of 5 only',
      '1:64 die-cast collector scale',
    ],
    specs: [
      { label: 'Product ID', value: 'P13' },
      { label: 'Type', value: 'Multi-Car Pack (Non-RC)' },
      { label: 'Pack Rule', value: 'Complete Pack of 5 Only (No individual car orders)' },
      { label: 'Scale', value: '1:64' },
    ],
    packageContents: ['Sealed Hot Wheels Ferrari 5-Car Pack (5 miniature cars)'],
    images: [
      '/Car/Hot1/Screenshot_20261212_230008_Brave.jpg',
      '/Car/Hot1/Screenshot_20261212_230023_Brave.jpg',
    ],
  },
  {
    id: 'P14',
    slug: 'formula-1-pack-of-5',
    name: 'Formula 1 Pack of 5',
    brand: 'Formula 1 Collector Set',
    category: 'multi-pack',
    categoryLabel: 'Multi-Car Packs',
    productType: 'Multi-Car Pack',
    scale: '1:64',
    material: 'Die-Cast Metal',
    controlType: 'Non-RC 5-Car Collector Pack',
    colors: ['Multi-Team Assorted Pack'],
    badges: ['PACK OF 5 ONLY'],
    packOnly: true,
    packSize: 5,
    featuredRank: 14,
    shortTagline: 'Complete 5-car Formula 1 collector pack — sold only as a full pack of 5.',
    description:
      'Complete 5-car Formula 1 miniature collector pack. Sold exclusively as a complete pack of five cars; individual cars cannot be selected or ordered separately.',
    highlights: [
      'Complete 5-car Formula 1 collector set',
      'Sold strictly as a complete Pack of 5 only',
      'Enquire on WhatsApp for live pack photos & availability',
    ],
    specs: [
      { label: 'Product ID', value: 'P14' },
      { label: 'Type', value: 'Multi-Car Pack (Non-RC)' },
      { label: 'Pack Rule', value: 'Complete Pack of 5 Only (No individual car orders)' },
      { label: 'Scale', value: '1:64' },
    ],
    packageContents: ['Complete Formula 1 Pack of 5'],
    images: [],
    imagePendingNote: 'Pack photography in Car/Hot2 is pending upload — enquire via WhatsApp for live pack photos.',
  },
  {
    id: 'P15',
    slug: '911-gt3-rs-martini-3d-display-frame',
    name: '911 GT3 RS Martini 3D Wall Display Frame',
    brand: 'KESEETOY / Porsche',
    category: 'display-frame',
    categoryLabel: '3D Display Frame',
    productType: '3D Display Frame',
    scale: 'Large Alloy Model + Frame',
    material: 'Framed Shadowbox + Alloy Car Model',
    controlType: 'Wall / Desk 3D Collector Display',
    colors: ['White Martini Livery / Black Frame'],
    badges: ['SPECIAL EDITION'],
    featuredRank: 15,
    shortTagline: '3D shadowbox wall frame housing a 20 cm alloy 911 GT3 RS Martini model.',
    description:
      'Premium 3D automotive wall art frame displaying a 20 cm alloy 911 GT3 RS Martini Racing model mounted over red-and-blue racing stripes with printed Power, Torque, Top Speed, and 0–100 km/h telemetry.',
    highlights: [
      '32.5 × 23.5 × 3.5 cm black collector shadowbox frame',
      '20 cm alloy car model with opening doors & Martini stripes',
      'Printed specification plaque on matte-black backing',
    ],
    specs: [
      { label: 'Product ID', value: 'P15' },
      { label: 'Type', value: '3D Wall / Desk Display Frame' },
      { label: 'Frame Dimensions', value: '23.5 × 32.5 × 3.5 cm' },
      { label: 'Car Model Dimensions', value: '20 × 8.5 × 5.5 cm' },
      { label: 'Car Material', value: 'Alloy Car Model' },
    ],
    packageContents: ['Framed 3D Display Shadowbox with Mounted 911 GT3 RS Alloy Model', 'Retail Box'],
    images: [
      '/Car/Frame your wheels/Screenshot_20261212_210311_Brave.jpg',
      '/Car/Frame your wheels/Screenshot_20261212_210401_Brave.jpg',
      '/Car/Frame your wheels/Screenshot_20261212_210415_Brave.jpg',
      '/Car/Frame your wheels/Screenshot_20261212_210426_Brave.jpg',
      '/Car/Frame your wheels/Screenshot_20261212_210459_Brave.jpg',
      '/Car/Frame your wheels/Screenshot_20261212_210515_Brave.jpg',
    ],
  },
];

export function getProductInventory(productId: string): {
  price: number | null;
  mrp: number | null;
  stock: number | null;
  maxDisplayStock: number;
  availability: AvailabilityStatus;
} {
  const entry = INVENTORY_CONFIG[productId];
  return {
    price: entry?.price ?? null,
    mrp: entry?.mrp ?? null,
    stock: entry?.stock ?? null,
    maxDisplayStock: entry?.maxDisplayStock ?? 10,
    availability: entry?.availability ?? 'enquire',
  };
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getAvailabilityLabel(status: AvailabilityStatus, stock: number | null): string {
  if (stock === 0 || status === 'out_of_stock') return 'Out of Stock';
  if (status === 'temporarily_unavailable') return 'Temporarily Unavailable';
  if (typeof stock === 'number' && stock > 0) return `Only ${stock} Left`;
  if (status === 'available') return 'Available';
  return 'Enquire for Availability';
}
