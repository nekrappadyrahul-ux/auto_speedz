export const BUSINESS_INFO = {
  brandName: 'AUTO SPEEDZ',
  tagline: 'DRIVEN BY PASSION. BUILT FOR SPEED.',
  heroHeadline: 'FUEL YOUR PASSION.',
  heroSubheadline: 'SMALL CARS. BIG PASSION.',
  whatsappNumberE164: '919632861086',
  whatsappDisplay: '+91 96328 61086',
  instagramHandle: '@auto_speedz',
  instagramUrl: 'https://www.instagram.com/auto_speedz?evlk=MWFyend6OHhyYmRhdg==',
  emailDisplay: 'auto.speedz.online',
  logoUrl: '/Car/logo/IMG-20261212-WA0018.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumberE164}?text=${encodeURIComponent(message)}`;
}
