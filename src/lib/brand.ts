export const BRAND = {
  name: 'AVANTHI',
  subName: 'FASHIONS',
  instagramHandle: '@avanthifashions_',
  instagramUrl: 'https://www.instagram.com/avanthifashions_/',
  youtubeHandle: '@avanthifashions',
  youtubeUrl: 'https://www.youtube.com/@avanthifashions',
  whatsappNumber: '919791624458',
  whatsappDisplay: '+91 97916 24458',
  location: 'Adambakkam, Chennai, Tamil Nadu',
  hours: 'Mon – Sat: 9:00 AM – 9:00 PM · Sun: 9:00 AM – 1:00 PM',
  freeShippingThreshold: 2999,
};

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encoded}`;
}
