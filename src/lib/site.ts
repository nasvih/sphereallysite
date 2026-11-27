export const SITE_URL = 'https://sphereally.com';
export const SITE_NAME = 'SphereAlly';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const WHATSAPP_NUMBER = '917592947230';
export const WHATSAPP_DISPLAY = '+91 75929 47230';
export const EMAIL = 'info@sphereally.com';
export const INSTAGRAM_URL = 'https://instagram.com/sphereally';

export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const absoluteUrl = (path: string) =>
  path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
