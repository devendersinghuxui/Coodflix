// Site-wide settings. Change values here, not inside pages.

export const site = {
  name: 'Coodflix Studio',
  shortName: 'Coodflix',
  url: 'https://coodflix.com',
  email: 'devender@coodflix.com',
  founder: 'Devender Singh',
  description:
    'Coodflix designs, builds and grows fast, mobile-first websites for small businesses: web design and development, SEO, and mobile app UI/UX design.',
  // Public Web3Forms access key for the contact form (safe to ship in the browser).
  web3formsKey: '1fedcdb1-7779-4bc2-b50b-ff1627dae62d',
  // Set these in Vercel > Project > Settings > Environment Variables.
  // WhatsApp number in international format, digits only, e.g. 919876543210
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '',
  // Google Analytics 4 measurement ID, e.g. G-ABC123XYZ
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? '',
  portfolio: 'https://devendersingh.com',
  socials: {
    linkedin: 'https://www.linkedin.com/in/devender-singh-ux/',
    dribbble: 'https://dribbble.com/devendersingh385',
    instagram: 'https://www.instagram.com/uxbydevender/',
    upwork: 'https://www.upwork.com/freelancers/~019d0f23a4b9a57955',
  },
} as const

export const absUrl = (path = '/') => new URL(path, site.url).toString()
