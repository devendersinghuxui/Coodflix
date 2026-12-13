export type CaseStudy = {
  slug: string
  name: string
  kind: string
  metaTitle: string
  metaDescription: string
  h1: string
  summary: string
  tags: string[]
  image: { src: string; alt: string; width: number; height: number }
  extra?: { src: string; alt: string; caption: string; width: number; height: number }[]
  sections: { title: string; paragraphs?: string[]; bullets?: string[] }[]
  credit: string
  links: { label: string; href: string }[]
  service: string
}

const P = 'https://devender-portfolio-ux.vercel.app'

export const work: CaseStudy[] = [
  {
    slug: 'allaypay',
    name: 'AllayPay',
    kind: 'Fintech · UX/UI design',
    metaTitle: 'AllayPay Case Study: Fintech Portal UX/UI',
    metaDescription:
      'How we designed the AllayPay partner portal for payment applications, merchants and residuals, plus the AllayPay marketing website for merchants.',
    h1: 'A payments portal that partners can run their day from.',
    summary:
      'AllayPay helps businesses accept payments. We designed its B2B partner portal and its B2C marketing website, working with the client and their product and development team.',
    tags: ['Fintech', 'B2B dashboard', 'Marketing website', 'Desktop and mobile'],
    image: {
      src: '/images/work-allaypay-portal.webp',
      alt: 'AllayPay Partner Portal dashboard with monthly reports, top merchants and open tickets',
      width: 1600,
      height: 1200,
    },
    extra: [
      { src: '/images/hero-allaypay-portal.webp', alt: 'AllayPay Partner Portal applications screen with status counts and an application list', caption: 'Applications: status cards filter the list below.', width: 1600, height: 926 },
      { src: '/images/work-allaypay-website.webp', alt: 'AllayPay marketing website homepage on a desktop monitor', caption: 'The AllayPay marketing website for merchants.', width: 1600, height: 1200 },
    ],
    sections: [
      {
        title: 'The brief',
        paragraphs: [
          'AllayPay works with sales partners who submit merchant applications and earn residuals. Partners needed one place to follow every application, find merchant details and see what they had earned. Merchants visiting the public website needed to understand the payment solutions and ask for a quote.',
        ],
      },
      {
        title: 'The partner portal',
        paragraphs: [
          'The portal opens on what partners check most: how many applications are new, pending, in underwriting, approved, declined or cancelled. Each status is a colour-coded card that filters the list below.',
        ],
        bullets: [
          'Application list with expandable records for business, owners, processing, equipment, documents and comments',
          'Sections for opportunities, merchants, residuals, reporting, support and users',
          'Global search, notifications and quick access to start a new application',
          'Consistent components so the development team could build screens quickly',
        ],
      },
      {
        title: 'The marketing website',
        paragraphs: [
          'The public site speaks to merchants in plain language: smart payments for their industry, a clear promise, and two obvious next steps, a free quote or learning more. It was designed for desktop and mobile, with solutions, industries, partners and developer integrations one tap away.',
        ],
      },
      {
        title: 'How we worked',
        paragraphs: [
          'Design was done in close collaboration with the client, a project manager and the developers, so every screen was reviewed for business rules and build effort before it was final.',
        ],
      },
    ],
    credit: 'Designed by Devender Singh, founder of Coodflix, as part of the project team with the client, a manager and developers.',
    links: [
      { label: 'Full portal case study', href: `${P}/work/allaypay` },
      { label: 'Full website case study', href: `${P}/work/allaypay-website` },
    ],
    service: 'mobile-app-ui-ux-design',
  },
  {
    slug: 'foodieland',
    name: 'Foodieland',
    kind: 'Events · Front-end development',
    metaTitle: 'Foodieland Case Study: WordPress to Next.js',
    metaDescription:
      'How the Foodieland food-stall events website moved from a hard-to-manage WordPress site to a fast Next.js website where new events go live without redesigning pages.',
    h1: 'From a hard-to-manage WordPress site to a fast Next.js website.',
    summary:
      'Foodieland hosts food-stall events. Its old WordPress site made every new event and design change slow and fiddly. The team rebuilt the client’s design in Next.js so events can be updated without redoing layouts.',
    tags: ['Events', 'Next.js', 'Front-end development', 'Website remake'],
    image: {
      src: '/images/work-foodieland-site.webp',
      alt: 'Foodieland events website homepage announcing the 2027 Phoenix event',
      width: 1600,
      height: 1200,
    },
    extra: [
      { src: '/images/work-foodieland.webp', alt: 'Foodieland website next to the event data file that drives it', caption: 'Events come from one data file, so new events do not mean new layouts.', width: 1256, height: 742 },
    ],
    sections: [
      {
        title: 'The problem',
        paragraphs: [
          'Foodieland runs food-stall events, so the website changes often: new dates, locations, schedules and activations. On WordPress, adding an event or adjusting the design meant fighting the theme, and the site was hard to manage.',
        ],
      },
      {
        title: 'What we built',
        bullets: [
          'The client’s design rebuilt in Next.js as fast, reusable sections',
          'Events driven from a single data file, so a new event does not mean redoing sections and CSS',
          'Mobile-first layouts for visitors checking schedules on their phones',
          'A clean code base that is simpler to maintain than the old theme',
        ],
      },
      {
        title: 'The result',
        paragraphs: [
          'Updating an event is now a small content change instead of a design job, and the site is quicker and easier to keep current between events.',
        ],
      },
    ],
    credit: 'Front-end development by Devender Singh, founder of Coodflix, as part of the project team.',
    links: [
      { label: 'Full case study', href: `${P}/work/foodieland` },
      { label: 'Visit foodielandnm.com', href: 'https://foodielandnm.com' },
    ],
    service: 'website-design-development',
  },
  {
    slug: 'opd-saathi',
    name: 'OPD Saathi',
    kind: 'Healthcare · UX case study',
    metaTitle: 'OPD Saathi Case Study: Hospital Queue App',
    metaDescription:
      'OPD Saathi is a UX/UI case study for an app that makes government hospital OPD visits simpler, with registration, a clear token and a live queue count.',
    h1: 'Making the government hospital OPD wait clearer and calmer.',
    summary:
      'OPD Saathi is a self-initiated app concept and UX case study. It looks at the long, crowded waits in government hospital outpatient departments and designs a simpler way to register, get a token and follow the queue.',
    tags: ['Healthcare', 'App concept', 'UX research', 'iOS and Android'],
    image: {
      src: '/images/work-opd-saathi.webp',
      alt: 'OPD Saathi app screen helping a patient plan a government hospital OPD visit',
      width: 1256,
      height: 742,
    },
    sections: [
      {
        title: 'The problem',
        paragraphs: [
          'In government hospital outpatient departments, patients often wait in long lines for registration and again to see the doctor, usually without knowing how long it will take. Waiting areas get crowded and the visit feels uncertain.',
        ],
      },
      {
        title: 'The idea',
        bullets: [
          'Plan the OPD visit from the phone, starting with the department',
          'Get a clear token number instead of guessing your place in line',
          'Follow a live count of the queue, so there is less need to crowd the waiting area',
          'Plain language and a calm interface for a stressful situation',
        ],
      },
      {
        title: 'Design approach',
        paragraphs: [
          'The screens follow iOS and Android guidelines for sizes, spacing, type and icons, with a calm, friendly visual style and the brand idea of a "saathi", a companion through the visit.',
        ],
      },
    ],
    credit: 'A self-initiated concept and case study by Devender Singh, founder of Coodflix. Not a launched product.',
    links: [{ label: 'Full case study', href: `${P}/work/opd-saathi` }],
    service: 'mobile-app-ui-ux-design',
  },
]

export const getWork = (slug: string) => work.find((w) => w.slug === slug)
