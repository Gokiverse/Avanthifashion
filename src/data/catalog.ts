export type ProductCategory =
  | 'All'
  | 'Sarees'
  | 'Aari Blouses'
  | 'Kurtis & Sets'
  | 'Jewellery & Clutches';

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  subtitle: string;
  price: number;
  compareAt?: number;
  badge?: string;
  image: string;
  secondaryImage: string;
  shades: { name: string; hex: string }[];
  sizes: string[];
  fabric: string;
  care: string;
  dispatch: string;
  description: string;
  featured?: boolean;
}

export const CATEGORIES: ProductCategory[] = [
  'All',
  'Sarees',
  'Aari Blouses',
  'Kurtis & Sets',
  'Jewellery & Clutches',
];

export const PRODUCTS: Product[] = [
  {
    id: 'madhurai-wine-soft-silk',
    name: 'Madhura Wine Soft Silk',
    category: 'Sarees',
    subtitle: 'Signature Burgundy · Metallic Rose-Gold Zari',
    price: 4850,
    compareAt: 5900,
    badge: 'Bestseller',
    image: '/assets/hero-portrait.jpg',
    secondaryImage: '/assets/burgundy-zari-detail.jpg',
    shades: [
      { name: 'Logo Burgundy', hex: '#45101E' },
      { name: 'Plum Royale', hex: '#5D2337' },
      { name: 'Rosewood', hex: '#A4545B' },
    ],
    sizes: ['Free Size (5.5m + 0.8m Blouse)', 'With Fall & Pico Finish'],
    fabric: 'Pure-feel Kanjeevaram Soft Silk with fine antique rose-gold zari border and hand-knotted tassels.',
    care: 'Dry clean only. Store folded inside a breathable muslin cloth away from direct sunlight.',
    dispatch: 'Dispatches in 2–4 business days across India.',
    description:
      'Our house signature drape rendered in deep Avanthi burgundy. Feather-light pleats fall effortlessly while the hand-woven rose-gold motif border catches warm evening light.',
    featured: true,
  },
  {
    id: 'chandni-rosegold-kanjeevaram',
    name: 'Chandni Rose-Gold Kanjeevaram',
    category: 'Sarees',
    subtitle: 'Dusty Blush Silk · Woven Floral Zari',
    price: 5450,
    compareAt: 6400,
    badge: 'New Arrival',
    image: '/assets/rose-kanjeevaram.jpg',
    secondaryImage: '/assets/rose-zari-detail.jpg',
    shades: [
      { name: 'Dusty Rose Gold', hex: '#D58184' },
      { name: 'Champagne Blush', hex: '#E4C5C9' },
      { name: 'Ivory Pearl', hex: '#EAE0DC' },
    ],
    sizes: ['Free Size (5.5m + 0.8m Blouse)', 'With Fall & Pico Finish'],
    fabric: 'Luminous soft silk weave with all-over subtle zari buttas and heirloom temple border.',
    care: 'Dry clean only. Refold along alternate creases every few months.',
    dispatch: 'Dispatches in 2–4 business days across India.',
    description:
      'Inspired by dawn light across marble arches, this dusty rose-gold Kanjeevaram pairs modern restraint with unmistakable South Indian heirloom weaving.',
    featured: true,
  },
  {
    id: 'noor-aari-bridal-blouse',
    name: 'Noor Zardosi Aari Blouse',
    category: 'Aari Blouses',
    subtitle: 'Hand-Embroidered Sleeve · Antique Rose Thread',
    price: 3250,
    badge: 'Bespoke',
    image: '/assets/aari-detail.jpg',
    secondaryImage: '/assets/hero-portrait.jpg',
    shades: [
      { name: 'Deep Wine', hex: '#45101E' },
      { name: 'Mulberry Velvet', hex: '#742C39' },
      { name: 'Blush Silk', hex: '#D58184' },
    ],
    sizes: ['XS (32)', 'S (34)', 'M (36)', 'L (38)', 'XL (40)', 'Custom Measurements'],
    fabric: 'Pure raw silk base with hand-done Aari chain stitch, French knots, micro-pearls, and rose-gold zari.',
    care: 'Spot clean or specialist dry clean. Store flat in tissue wrap.',
    dispatch: 'Made to order in 7–12 business days.',
    description:
      'Delicate floral embroidery climbs cleanly along the neckline and elbow sleeve, engineered to pair with burgundy, blush, gold, and ivory bridal sarees.',
    featured: true,
  },
  {
    id: 'velvet-plum-pattu-edition',
    name: 'Raagini Plum Pattu Edition',
    category: 'Sarees',
    subtitle: 'Evening Wine Weave · Grand Zari Pallu',
    price: 6200,
    badge: 'Limited',
    image: '/assets/plum-silk-edition.jpg',
    secondaryImage: '/assets/burgundy-zari-detail.jpg',
    shades: [
      { name: 'Royal Plum', hex: '#3D1528' },
      { name: 'Wine Ink', hex: '#260710' },
    ],
    sizes: ['Free Size (5.5m + 0.8m Blouse)', 'With Fall & Pico Finish'],
    fabric: 'Rich double-twist Pattu silk featuring dense metallic pallu brocade and contrasting woven edging.',
    care: 'Dry clean only. Keep wrapped in pure cotton.',
    dispatch: 'Dispatches in 2–4 business days across India.',
    description:
      'Reserved for receptions and twilight muhurthams, Raagini deepens our signature burgundy into velvet plum for commanding presence with effortless drape.',
    featured: true,
  },
  {
    id: 'munga-pearl-cotton-silk',
    name: 'Aalisha Munga Cotton-Silk',
    category: 'Sarees',
    subtitle: 'Champagne Ivory · Minimalist Zari Border',
    price: 2650,
    compareAt: 3200,
    badge: 'New Arrival',
    image: '/assets/ivory-silk-edition.jpg',
    secondaryImage: '/assets/rose-zari-detail.jpg',
    shades: [
      { name: 'Warm Ivory', hex: '#EDE3DF' },
      { name: 'Petal Quartz', hex: '#E4C5C9' },
    ],
    sizes: ['Free Size (5.5m + 0.8m Blouse)', 'With Fall & Pico Finish'],
    fabric: 'Breathable Munga cotton-silk blend with matte metallic sheen suited for daytime celebrations.',
    care: 'Gentle dry clean recommended for lasting lustre.',
    dispatch: 'Ready to ship within 24–48 hours.',
    description:
      'Weightless daywear refined for temple mornings, festive brunches, and understated gifting — softly textured with whisper-fine woven borders.',
  },
  {
    id: 'zari-tassel-drape-set',
    name: 'Kaveri Stretchable Aari Edit',
    category: 'Aari Blouses',
    subtitle: 'Comfort-Fit Readymade · Zari Border Cuff',
    price: 1190,
    compareAt: 1550,
    image: '/assets/burgundy-zari-detail.jpg',
    secondaryImage: '/assets/aari-detail.jpg',
    shades: [
      { name: 'Rosewood', hex: '#A4545B' },
      { name: 'Burgundy', hex: '#45101E' },
      { name: 'Rose Gold', hex: '#D58184' },
    ],
    sizes: ['S–M (32–36)', 'L–XL (38–42)', '2XL (44)'],
    fabric: 'Breathable shimmer-knit stretchable fabric trimmed with subtle antique zari border finish.',
    care: 'Gentle cold hand wash separately. Do not iron directly on zari.',
    dispatch: 'Ready to ship within 24–48 hours.',
    description:
      'Designed for spontaneous festive dressing — instant sculpted fit with no tailoring wait, matching effortlessly across silk and cotton drapes.',
  },
  {
    id: 'mayura-chudidhar-ensemble',
    name: 'Mayura Chanderi Suit Set',
    category: 'Kurtis & Sets',
    subtitle: '3-Piece Unstitched / Stitched · Blush Organza',
    price: 2150,
    image: '/assets/courtyard-drapery.jpg',
    secondaryImage: '/assets/rose-zari-detail.jpg',
    shades: [
      { name: 'Sheer Blush', hex: '#E4C5C9' },
      { name: 'Antique Rose', hex: '#D58184' },
      { name: 'Warm Ivory', hex: '#FCF9F9' },
    ],
    sizes: ['Unstitched Material', 'XS (34)', 'S (36)', 'M (38)', 'L (40)', 'XL (42)'],
    fabric: 'Soft silk-cotton kurta fabric paired with breathable bottom and diaphanous rose-blush organza dupatta.',
    care: 'Dry clean first wash; gentle wash thereafter.',
    dispatch: 'Dispatches in 2–3 business days.',
    description:
      'Airy festive tailoring inspired by soft palace drapery. Fluid silhouette with minimal zari finish that transitions smoothly from daytime poojas to family dinners.',
  },
  {
    id: 'vaidehi-festive-kurti',
    name: 'Vaidehi Ivory Silk Kurti',
    category: 'Kurtis & Sets',
    subtitle: 'Straight Editorial Cut · Pearl Neck Trim',
    price: 1690,
    badge: 'New Arrival',
    image: '/assets/pearl-editorial.jpg',
    secondaryImage: '/assets/courtyard-drapery.jpg',
    shades: [
      { name: 'Pearl Ivory', hex: '#F3EAE8' },
      { name: 'Dusty Mauve', hex: '#C68C91' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    fabric: 'Silky viscose-modal blend with delicate satin sheen and lined yoke.',
    care: 'Hand wash cold inside out or dry clean.',
    dispatch: 'Ready to ship within 24–48 hours.',
    description:
      'Quiet luxury for everyday grace — crisp neckline finished to spotlight delicate pearl strands and antique drop earrings.',
  },
  {
    id: 'devika-bridal-jhumka-set',
    name: 'Devika Rose-Gold Jhumkas',
    category: 'Jewellery & Clutches',
    subtitle: 'Temple Matte Finish · Micro Pearl Drops',
    price: 890,
    compareAt: 1200,
    badge: 'Bestseller',
    image: '/assets/bridal-adornment.jpg',
    secondaryImage: '/assets/pearl-editorial.jpg',
    shades: [
      { name: 'Antique Rose Gold', hex: '#D58184' },
      { name: 'Heritage Matte Gold', hex: '#C69D73' },
    ],
    sizes: ['Standard Bridal Pair'],
    fabric: 'Premium skin-safe brass alloy finished in dual-tone antique rose-gold polish with pearl drops.',
    care: 'Keep away from perfume and moisture. Store in zip pouch.',
    dispatch: 'Ready to ship within 24–48 hours.',
    description:
      'Light enough for all-day bridal comfort yet intricately cast to frame soft silk drapes and jasmine-woven buns.',
  },
  {
    id: 'swarna-pearl-choker-edit',
    name: 'Swarna Pearl Choker & Studs',
    category: 'Jewellery & Clutches',
    subtitle: 'Classic Single-Strand · Boutique Gift Box',
    price: 1150,
    image: '/assets/rose-zari-detail.jpg',
    secondaryImage: '/assets/rose-kanjeevaram.jpg',
    shades: [
      { name: 'Lustrous Pearl', hex: '#F4EDEA' },
      { name: 'Blush Gold Clasp', hex: '#D58184' },
    ],
    sizes: ['Adjustable Ribbon / Clasp'],
    fabric: 'Luminous faux baroque pearls knotted with antique rose-gold clasp.',
    care: 'Wipe gently with soft dry cloth after wear.',
    dispatch: 'Ready to ship within 24–48 hours.',
    description:
      'Timeless neckline punctuation tailored to rest right above sweet-heart and boat-neck Aari blouses.',
  },
];

export const ATELIER_CHAPTERS = [
  {
    number: '01',
    eyebrow: 'CURATED SILK HOUSE',
    title: 'Loom-chosen drapes for movement & grace',
    description:
      'Every Soft Silk, Pattu, and Munga Cotton weave is personally handpicked for its fluid pleat fall, subtle metallic sheen, and enduring comfort through hours of celebration.',
    image: '/assets/rose-kanjeevaram.jpg',
    detail: 'Soft Silk · Pattu · Munga Cotton',
  },
  {
    number: '02',
    eyebrow: 'BESPOKE AARI STUDIO',
    title: 'Hand-embroidered stories in every stitch',
    description:
      'Our artisans translate your saree’s motifs into luminous Aari blouses using antique rose-gold zardosi, micro-pearls, and custom tailoring — alongside ready-to-wear stretchable silhouettes.',
    image: '/assets/aari-detail.jpg',
    detail: 'Bridal Aari · Custom Fit · Stretchable Edits',
  },
  {
    number: '03',
    eyebrow: 'FINISHED IN ADORNMENT',
    title: 'Jewellery & clutches made to complete the look',
    description:
      'From featherlight matte rose-gold jhumkas and pearl chokers to curated bridal clutches and chudidhar sets, every Avanthi parcel arrives styling-ready.',
    image: '/assets/bridal-adornment.jpg',
    detail: 'Temple Jewellery · Bridal Clutches · Kurtis',
  },
];

export const LOOKBOOK_SLIDES = [
  {
    id: 'look-01',
    code: 'LOOK 01',
    title: 'The Courtyard Muhurtham',
    subtitle: 'Madhura Wine Soft Silk & Noor Aari Blouse',
    image: '/assets/hero-portrait.jpg',
    productId: 'madhurai-wine-soft-silk',
  },
  {
    id: 'look-02',
    code: 'LOOK 02',
    title: 'Dawn in Rose-Gold',
    subtitle: 'Chandni Kanjeevaram with Pearl Choker',
    image: '/assets/rose-kanjeevaram.jpg',
    productId: 'chandni-rosegold-kanjeevaram',
  },
  {
    id: 'look-03',
    code: 'LOOK 03',
    title: 'Atelier Handwork',
    subtitle: 'Zardosi, Pearl & Burgundy Silk Embroidery',
    image: '/assets/aari-detail.jpg',
    productId: 'noor-aari-bridal-blouse',
  },
  {
    id: 'look-04',
    code: 'LOOK 04',
    title: 'Twilight Plum',
    subtitle: 'Raagini Evening Pattu Edition',
    image: '/assets/plum-silk-edition.jpg',
    productId: 'velvet-plum-pattu-edition',
  },
  {
    id: 'look-05',
    code: 'LOOK 05',
    title: 'Whisper Ivory',
    subtitle: 'Aalisha Munga Cotton-Silk Drape',
    image: '/assets/ivory-silk-edition.jpg',
    productId: 'munga-pearl-cotton-silk',
  },
];

export const JOURNAL_POSTS = [
  {
    image: '/assets/hero-portrait.jpg',
    caption: 'Burgundy soft silk & sunlit arches — Signature Edit',
    type: 'REEL',
  },
  {
    image: '/assets/aari-detail.jpg',
    caption: 'Inside the Aari frame: hand-done rose-gold zardosi',
    type: 'STUDIO',
  },
  {
    image: '/assets/rose-kanjeevaram.jpg',
    caption: 'Dusty blush Kanjeevaram restock — limited weaves',
    type: 'NEW DROP',
  },
  {
    image: '/assets/bridal-adornment.jpg',
    caption: 'Bridal jhumkas & styling pairings for muhurthams',
    type: 'EDIT',
  },
];
