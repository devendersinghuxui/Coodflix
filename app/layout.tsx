import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import WhatsAppButton from '@/components/WhatsAppButton'
import Analytics from '@/components/Analytics'
import JsonLd from '@/components/JsonLd'
import { site, absUrl } from '@/lib/site'
import './styles/site.css'
import './styles/pages.css'

const inter = localFont({ src: './fonts/Inter-Variable.woff2', variable: '--f-body', weight: '100 900', display: 'swap' })
const interTight = localFont({ src: './fonts/InterTight-Variable.woff2', variable: '--f-head', weight: '100 900', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Coodflix | Web Design, SEO & App UI/UX for Small Businesses',
    template: '%s | Coodflix',
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.founder }],
  creator: site.founder,
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_US',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Coodflix: websites that work as hard as you do' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og-image.jpg'] },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  colorScheme: 'light',
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': absUrl('/#org'),
  name: site.name,
  url: site.url,
  logo: absUrl('/icon.svg'),
  image: absUrl('/images/og-image.jpg'),
  email: site.email,
  description: site.description,
  priceRange: '$400-$900',
  areaServed: ['Canada', 'United Kingdom', 'Australia', 'India'],
  founder: {
    '@type': 'Person',
    name: site.founder,
    jobTitle: 'Senior UX/UI Designer',
    sameAs: [site.socials.linkedin, site.socials.upwork, site.socials.dribbble, site.socials.instagram, site.portfolio],
  },
  sameAs: [site.socials.linkedin, site.socials.dribbble, site.socials.instagram],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <WhatsAppButton />
        <Analytics />
        <JsonLd data={orgJsonLd} />
      </body>
    </html>
  )
}
