export const BUSINESS = {
  name: 'Elegance Salon',
  tagline: 'Fresh Cuts. Sharp Looks.',
  subtitle: "Experience the art of modern men's grooming at Elegance Salon, Hyderabad.",
  category: "Men's Salon & Barber Shop",
  logoUrl: '/assets/aistudio/image_319ea17d.png',
  phoneDisplay: '+91 96669 56851',
  phoneHref: 'tel:+919666956851',
  whatsappNumber: '919666956851',
  whatsappHref: 'https://wa.me/919666956851',
  instagramHandle: '@elegancesalon.hyd',
  instagramFollowers: '3.3K+',
  instagramBio: "Best Men's Salon in Hyderabad. Fresh Cuts. Sharp Looks.",
  instagramHref: 'https://www.instagram.com/elegancesalon.hyd/',
  googleRating: '4.9',
  googleReviewCount: 195,
  address: {
    line1: 'Amba Theatre Road, Opposite Anusha Hospital',
    line2: 'HUDA Colony, Gudimalkapur',
    cityLine: 'Hyderabad, Telangana 500006, India',
    full: 'Amba Theatre Road, Opposite Anusha Hospital, HUDA Colony, Gudimalkapur, Hyderabad, Telangana 500006, India.',
  },
  hoursNotice: 'Open until 11 PM',
  hoursDisclaimer: 'Listed as open until 11 PM. Please call or message on WhatsApp to confirm opening time and current availability.',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Amba+Theatre+Road,+Opposite+Anusha+Hospital,+HUDA+Colony,+Gudimalkapur,+Hyderabad,+Telangana+500006,+India',
  googleDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Amba+Theatre+Road,+Opposite+Anusha+Hospital,+HUDA+Colony,+Gudimalkapur,+Hyderabad,+Telangana+500006,+India',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Amba%20Theatre%20Road,%20Opposite%20Anusha%20Hospital,%20HUDA%20Colony,%20Gudimalkapur,%20Hyderabad,%20Telangana%20500006,%20India&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export const MEDIA_ASSETS = {
  heroBarber: '/src/assets/images/hero_barber_editorial_1798004979087.jpg',
  skinFade: '/src/assets/images/service_skin_fade_1798004976347.jpg',
  beardShave: '/src/assets/images/service_beard_shave_1798004978122.jpg',
  salonInterior: '/src/assets/images/salon_interior_luxury_1798004979426.jpg',
  hairTransformation: '/src/assets/images/hair_transformation_style_1798004978251.jpg',
  groomingTools: '/src/assets/images/grooming_craft_tools_1798004977644.jpg',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message) {
    return BUSINESS.whatsappHref;
  }
  return `${BUSINESS.whatsappHref}?text=${encodeURIComponent(message)}`;
}
