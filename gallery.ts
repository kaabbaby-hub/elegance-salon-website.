import { MEDIA_ASSETS } from './business';

export type GalleryCategory =
  | 'All'
  | 'Haircuts'
  | 'Fades'
  | 'Beard Styling'
  | 'Hair Transformations'
  | 'Salon Interior';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  alt: string;
  aspectClass: string;
  caption: string;
  objectPosition?: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Haircuts',
  'Fades',
  'Beard Styling',
  'Hair Transformations',
  'Salon Interior',
];

/**
 * Placeholder editorial gallery collection.
 * Replace image URLs below with Elegance Salon's approved photographs when available.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-precision-scissor',
    title: 'Precision Scissor Craft',
    category: 'Haircuts',
    image: MEDIA_ASSETS.heroBarber,
    alt: 'Barber delivering a precision scissor haircut inside a moody modern salon',
    aspectClass: 'aspect-[16/10] md:col-span-2',
    caption: 'Structured scissor shaping balanced to natural crown movement and face contour.',
    objectPosition: 'object-center',
  },
  {
    id: 'g-modern-quiff',
    title: 'Textured Quiff & Contour',
    category: 'Hair Transformations',
    image: MEDIA_ASSETS.hairTransformation,
    alt: 'Modern textured quiff haircut and neatly sculpted beard portrait',
    aspectClass: 'aspect-[4/5] md:row-span-2',
    caption: 'Refined elevation and clean side tapers paired with balanced beard framing.',
    objectPosition: 'object-top',
  },
  {
    id: 'g-low-skin-fade',
    title: 'Clean Low Skin Fade',
    category: 'Fades',
    image: MEDIA_ASSETS.skinFade,
    alt: 'Three-quarter profile showcasing a sharp low skin fade and temple taper',
    aspectClass: 'aspect-[4/3]',
    caption: 'Gradual blend from skin to texture with a crisp, disciplined temple line.',
    objectPosition: 'object-top',
  },
  {
    id: 'g-razor-beard',
    title: 'Straight Razor Beard Ritual',
    category: 'Beard Styling',
    image: MEDIA_ASSETS.beardShave,
    alt: 'Barber sculpting beard line with straight razor and warm steamed towel',
    aspectClass: 'aspect-[4/3]',
    caption: 'Warm towel preparation followed by sharp single-blade beard line refinement.',
    objectPosition: 'object-center',
  },
  {
    id: 'g-calm-interior',
    title: 'Minimal Grooming Space',
    category: 'Salon Interior',
    image: MEDIA_ASSETS.salonInterior,
    alt: 'Dark minimalist salon interior with arched brass mirrors and black leather chairs',
    aspectClass: 'aspect-[16/10] md:col-span-2',
    caption: 'Illustrative interior mood showcasing calm, uncluttered luxury styling stations.',
    objectPosition: 'object-center',
  },
  {
    id: 'g-craft-tools',
    title: 'The Grooming Bench',
    category: 'Haircuts',
    image: MEDIA_ASSETS.groomingTools,
    alt: 'Forged hair shears, wooden brush, brass razor and folded warm ivory towel on dark slate',
    aspectClass: 'aspect-[4/3]',
    caption: 'Clean tools, warm towels and disciplined preparation for every appointment.',
    objectPosition: 'object-center',
  },
  {
    id: 'g-taper-blend',
    title: 'Side Taper Definition',
    category: 'Fades',
    image: MEDIA_ASSETS.skinFade,
    alt: 'Detailed view of blended temple fade and neat neckline transition',
    aspectClass: 'aspect-[4/3]',
    caption: 'Crisp line work designed to grow out cleanly between salon visits.',
    objectPosition: 'object-right-top',
  },
  {
    id: 'g-grooming-finish',
    title: 'Sharp Occasion Finish',
    category: 'Hair Transformations',
    image: MEDIA_ASSETS.heroBarber,
    alt: 'Finished modern haircut and styling under warm bronze pendant lights',
    aspectClass: 'aspect-[4/3]',
    caption: 'Polished texture and clean silhouette ready for everyday confidence or events.',
    objectPosition: 'object-right',
  },
];
