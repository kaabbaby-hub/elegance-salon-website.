import { MEDIA_ASSETS } from './business';

export interface ServiceItem {
  name: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  services: ServiceItem[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'haircuts-styling',
    index: '01',
    title: 'Haircuts & Styling',
    summary: 'Precision cuts tailored to head shape, hair texture and everyday wear.',
    image: MEDIA_ASSETS.skinFade,
    imageAlt: 'Sharp low skin fade haircut and clean contoured taper',
    services: [
      {
        name: 'Haircut',
        description: 'Tailored men’s haircut finished with clean neck and side detailing.',
      },
      {
        name: 'Custom Cut',
        description: 'Bespoke cut shaped around your personal style and hair growth.',
      },
      {
        name: 'Fade Cut',
        description: 'Seamless gradient fade blended cleanly across the sides and back.',
      },
      {
        name: 'Buzz Cut',
        description: 'Even, crisp clipper finish with razor-clean perimeter edges.',
      },
      {
        name: 'Razor Cut',
        description: 'Textured shaping using a straight razor for lighter movement.',
      },
      {
        name: 'Scissor Cut',
        description: 'Classic hand-scissored precision ideal for medium to longer styles.',
      },
      {
        name: 'Long Haircut',
        description: 'Balanced layering and tidy maintenance for longer hair lengths.',
      },
      {
        name: 'Military Haircut',
        description: 'Disciplined high-and-tight silhouette with sharp clean lines.',
      },
      {
        name: 'Hair Shape-up',
        description: 'Quick hairline, temple and neckline refinement between full cuts.',
      },
      {
        name: "Children's Cuts",
        description: 'Patient, neat haircuts suited for younger guests.',
      },
      {
        name: 'Head Shave',
        description: 'Smooth close shave finished with soothing scalp care.',
      },
      {
        name: 'Curly Hair Styling',
        description: 'Defined shaping and finish designed for natural curl patterns.',
      },
    ],
  },
  {
    id: 'beard-shaving',
    index: '02',
    title: 'Beard & Shaving',
    summary: 'Sculpted beard geometry, straight-razor line work and warm towel rituals.',
    image: MEDIA_ASSETS.beardShave,
    imageAlt: 'Straight razor beard sculpting with warm towel steam',
    services: [
      {
        name: 'Beard Conditioning',
        description: 'Hydrating treatment to soften coarse facial hair and soothe skin.',
      },
      {
        name: 'Beard Dyeing',
        description: 'Natural-toned colour coverage for an even, refreshed beard.',
      },
      {
        name: 'Beard Maintenance',
        description: 'Structured trimming and cheek-to-neck shaping for balanced volume.',
      },
      {
        name: 'Beard Trim',
        description: 'Clean length control and tidy moustache and jawline contours.',
      },
      {
        name: 'Shave',
        description: 'Traditional close shave for clean, comfortable smoothness.',
      },
      {
        name: 'Straight Razor Shave',
        description: 'Crisp single-blade detailing along cheeks, edges and neck.',
      },
      {
        name: 'Hot Towel Shave',
        description: 'Warm towel preparation followed by a relaxing close razor shave.',
      },
    ],
  },
  {
    id: 'hair-colour-treatments',
    index: '03',
    title: 'Hair Colour & Treatments',
    summary: 'Targeted care, texture services and subtle colour refreshes for healthy hair.',
    image: MEDIA_ASSETS.hairTransformation,
    imageAlt: 'Healthy styled dark hair with natural shine and volume',
    services: [
      {
        name: 'Hair Colouring',
        description: 'Global colour, grey blending or natural shade enhancements.',
      },
      {
        name: 'Hair Straightening',
        description: 'Smoothing treatment to relax frizz and improve manageability.',
      },
      {
        name: 'Hair Extensions',
        description: 'Added length and fullness consultation tailored to your hair.',
      },
      {
        name: 'Hair Treatments',
        description: 'Restorative conditioning sessions for dryness, dullness or wear.',
      },
      {
        name: 'Scalp Treatment',
        description: 'Purifying and calming care focused on scalp balance and comfort.',
      },
      {
        name: 'Capillary Hair Treatment',
        description: 'Intensive fibre-focused care supporting stronger-feeling hair.',
      },
      {
        name: 'Perms',
        description: 'Controlled texture and wave creation for lasting shape.',
      },
      {
        name: 'Shampoo & Conditioning',
        description: 'Refreshing cleanse and nourishing rinse before or after styling.',
      },
    ],
  },
  {
    id: 'additional-grooming',
    index: '04',
    title: 'Additional Grooming',
    summary: 'Finishing touches and complete packages for sharp everyday and occasion readiness.',
    image: MEDIA_ASSETS.groomingTools,
    imageAlt: 'Precision grooming tools arranged on dark slate stone',
    services: [
      {
        name: 'Eyebrow Tinting',
        description: 'Subtle shade definition for balanced, fuller-looking brows.',
      },
      {
        name: 'Eyebrow Trimming',
        description: 'Neat tidying to maintain a clean, natural brow line.',
      },
      {
        name: 'Waxing',
        description: 'Smooth hair removal performed with care and comfort.',
      },
      {
        name: "Men's Manicures",
        description: 'Clean nail shaping, cuticle tidy and natural hand grooming.',
      },
      {
        name: 'Male Body Hair Removal',
        description: 'Discreet, tidy grooming options tailored to preference.',
      },
      {
        name: 'Groom Packages',
        description: 'Coordinated pre-wedding and occasion grooming combinations.',
      },
    ],
  },
];

export const ALL_SERVICE_NAMES: string[] = SERVICE_CATEGORIES.flatMap((category) =>
  category.services.map((item) => item.name),
);
