export type Service = {
  slug: string
  name: string
  short: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  h1: string
  intro: string
  includedTitle: string
  includedLead: string
  included: { title: string; text: string }[]
  forWho: string[]
  prices: { name: string; amount: string; unit: string; text: string }[]
  priceNote?: string
  process: { title: string; text: string }[]
  faqs: { q: string; a: string }[]
  related: { label: string; href: string }[]
}

export const services: Service[] = [
  {
    slug: 'website-design-development',
    name: 'Website design & development',
    short: 'Fast, mobile-first business websites and landing pages, designed and coded by one studio.',
    metaTitle: 'Website Design & Development for Small Businesses',
    metaDescription:
      'Custom website design and development for small businesses: fast, mobile-first websites and landing pages that bring calls and leads. From $400. Free website audit.',
    eyebrow: 'Website design & development',
    h1: 'Websites that bring you calls and leads.',
    intro:
      'We design your site in Figma, build it in clean, fast code and launch it on your domain. One studio from first sketch to launch, so what you approve is exactly what goes live.',
    includedTitle: 'Everything a small business website needs.',
    includedLead: 'No templates stretched to fit. Every page is planned around what your customers need to decide.',
    included: [
      { title: 'Custom design in Figma', text: 'You see and approve every page, on desktop and phone, before any code is written.' },
      { title: 'Mobile-first build', text: 'Most visitors arrive on a phone, so we design for the small screen first.' },
      { title: 'Fast loading', text: 'Optimised images, clean code and modern hosting, so pages open quickly.' },
      { title: 'Calls and quote forms', text: 'One-tap call buttons and simple forms that send inquiries straight to your inbox.' },
      { title: 'SEO foundations', text: 'Page titles, descriptions, headings, sitemap and structured data set up from day one.' },
      { title: 'Easy to update', text: 'Change prices, photos and text yourself, or let our care plan handle it.' },
    ],
    forWho: [
      'Local service businesses: trades, clinics, salons, movers, restaurants',
      'Businesses with an old, slow site that is hard to update',
      'Startups that need a landing page for a launch or campaign',
      'Owners who want one person accountable for design and code',
    ],
    prices: [
      { name: 'Landing page', amount: '$400', unit: 'starting price', text: 'One focused page for an offer, service or campaign. Live in about 7 days.' },
      { name: 'Business website', amount: '$900', unit: 'starting price', text: '4 to 5 pages with quote form, map and reviews. Live in 10 to 14 days.' },
      { name: 'Website remake', amount: 'Quote', unit: 'after free audit', text: 'We rebuild your existing site to be modern, fast and simple to run.' },
      { name: 'Care plan', amount: '$50', unit: 'per month', text: 'Text, photo and price updates, small changes, backups and checks.' },
    ],
    priceNote: '50% to start, 50% at launch. Domain and hosting billed at cost.',
    process: [
      { title: 'Free audit', text: 'We review your current site or idea and show what is costing you calls.' },
      { title: 'Design', text: 'Days 1 to 5. Every page designed in Figma for you to review.' },
      { title: 'Build', text: 'Days 5 to 12. Coded mobile-first with your real content.' },
      { title: 'Launch', text: 'Day 14. Live on your domain, tested on phones, set up on Google.' },
    ],
    faqs: [
      { q: 'How much does a small business website cost?', a: 'Our landing pages start at $400 and business websites at $900. The final price depends on the number of pages, content and features, and is confirmed in writing before work begins.' },
      { q: 'How long does it take to build a website?', a: 'A landing page usually goes live in about 7 days and a 4 to 5 page business website in 10 to 14 days, once we have your content.' },
      { q: 'Do you write the content and provide photos?', a: 'We help structure and edit your content so it is clear and persuasive. You know your business best, so we start from your information. We can suggest stock photos, but real photos of your work almost always perform better.' },
      { q: 'Will I be able to update the website myself?', a: 'Yes. We set up the site so prices, photos and text can be changed easily. If you would rather not, the $50 per month care plan covers regular updates.' },
      { q: 'Do you work with clients outside India?', a: 'Yes. We work with clients in Canada, the UK, Australia and India, and accept payment by bank transfer or Wise in USD, CAD or GBP.' },
    ],
    related: [
      { label: 'SEO for small businesses', href: '/services/seo' },
      { label: 'How much does a small business website cost?', href: '/blog/small-business-website-cost' },
    ],
  },
  {
    slug: 'seo',
    name: 'SEO',
    short: 'Technical, on-page and local SEO so the people searching for you can find you.',
    metaTitle: 'SEO Services for Small Businesses',
    metaDescription:
      'SEO for small businesses: technical fixes, on-page optimisation, Google Business Profile and local SEO, with clear monthly reports. Start with a free SEO audit.',
    eyebrow: 'SEO for small businesses',
    h1: 'Get found on Google by people already looking for you.',
    intro:
      'A beautiful website does nothing if nobody finds it. We fix what stops Google from understanding your site, make every page answer what customers search for, and help you show up in local results.',
    includedTitle: 'What our SEO work covers.',
    includedLead: 'Clear, practical work you can see in plain-English reports. No jargon, no secret tricks.',
    included: [
      { title: 'SEO audit', text: 'A full check of your site: indexing, speed, mobile experience, content gaps and what competitors rank for.' },
      { title: 'Technical SEO', text: 'Page speed, Core Web Vitals, crawl errors, sitemap, robots.txt, redirects and structured data.' },
      { title: 'On-page SEO', text: 'Keyword research, page titles, meta descriptions, headings, internal links and image alt text.' },
      { title: 'Local SEO', text: 'Google Business Profile set-up and optimisation, consistent business details and a plan to earn more reviews.' },
      { title: 'Content plan', text: 'Service pages and blog topics based on the questions your customers actually search.' },
      { title: 'Reporting', text: 'Google Search Console and Analytics set up, with a simple monthly report on what changed.' },
    ],
    forWho: [
      'Businesses whose website gets few visitors or calls',
      'Local businesses that do not show up in Google Maps results',
      'New websites that need a strong SEO start',
      'Owners who want honest advice instead of ranking promises',
    ],
    prices: [
      { name: 'SEO audit', amount: 'Free', unit: 'to start', text: 'We review your site and send the top issues holding it back.' },
      { name: 'SEO set-up', amount: 'Quote', unit: 'one-time', text: 'Technical fixes, on-page optimisation and Google Business Profile, priced after the audit.' },
      { name: 'Monthly SEO', amount: 'Quote', unit: 'per month', text: 'Ongoing content, local SEO and reporting, sized to your goals.' },
    ],
    priceNote: 'Every website we build already includes basic SEO and Google Business set-up.',
    process: [
      { title: 'Audit', text: 'We find what is stopping your site from ranking and getting clicks.' },
      { title: 'Fix', text: 'Technical issues first, then titles, content and internal links.' },
      { title: 'Grow', text: 'New service pages, blog posts and local SEO, month by month.' },
      { title: 'Report', text: 'A plain-English summary of rankings, traffic and next steps.' },
    ],
    faqs: [
      { q: 'How long does SEO take to show results?', a: 'Technical fixes can help within weeks, but steady ranking gains usually take several months, depending on your competition and how much content your site has. Anyone promising instant results is guessing.' },
      { q: 'Do you guarantee first-page rankings?', a: 'No. Nobody controls Google, so an honest SEO provider cannot guarantee positions. We commit to the work, the fixes and clear reporting, and we show you what is improving.' },
      { q: 'Do I need a new website to do SEO?', a: 'Not always. Many sites can be improved where they are. If your current site is very slow or hard to edit, a rebuild can be the faster route, and we will tell you honestly after the audit.' },
      { q: 'What is local SEO?', a: 'Local SEO helps you appear when people nearby search for your service, for example "plumber near me". It covers your Google Business Profile, reviews, consistent business details and location-focused pages.' },
      { q: 'What is included in the monthly report?', a: 'Search impressions and clicks from Google Search Console, visitors and inquiries from Analytics, the work completed that month and what we plan next.' },
    ],
    related: [
      { label: 'Local SEO checklist for small businesses', href: '/blog/local-seo-checklist-small-business' },
      { label: 'Website design & development', href: '/services/website-design-development' },
    ],
  },
  {
    slug: 'mobile-app-ui-ux-design',
    name: 'Mobile app UI/UX design',
    short: 'Research, user flows and polished app screens in Figma, ready for your developers.',
    metaTitle: 'Mobile App UI/UX Design Services',
    metaDescription:
      'Mobile app UI/UX design for startups and businesses: user research, user flows, wireframes, high-fidelity Figma designs, prototypes and clean developer handoff.',
    eyebrow: 'Mobile app UI/UX design',
    h1: 'App designs your users understand at first tap.',
    intro:
      'We turn your app idea or existing product into clear user flows and polished screens. Designed in Figma by a senior UX/UI designer, tested as a clickable prototype, and handed off so your developers can build it without guesswork.',
    includedTitle: 'From idea to developer-ready screens.',
    includedLead: 'We design for iOS and Android, plus the web dashboards that often sit behind an app.',
    included: [
      { title: 'Research and user flows', text: 'We map who your users are, what they need to do and the shortest path to get it done.' },
      { title: 'Wireframes', text: 'Low-detail layouts to agree on structure before any visual design.' },
      { title: 'High-fidelity UI', text: 'Polished screens in Figma that follow iOS and Android conventions.' },
      { title: 'Clickable prototype', text: 'Tap through the app before it is built, to test with users and pitch to investors.' },
      { title: 'Design system', text: 'Reusable colours, type and components, so the app stays consistent as it grows.' },
      { title: 'Developer handoff', text: 'Organised Figma files, specs, states and assets, plus support while your team builds.' },
    ],
    forWho: [
      'Startups planning their first app or MVP',
      'Teams with an app that users find confusing',
      'Founders who need a prototype to test or pitch',
      'Companies that need a dashboard or portal designed alongside the app',
    ],
    prices: [
      { name: 'UX review', amount: 'Quote', unit: 'fixed price', text: 'An expert review of your existing app with prioritised fixes.' },
      { name: 'App design', amount: 'Quote', unit: 'per project', text: 'Flows, UI and prototype for your app, priced on screens and complexity.' },
      { name: 'Design partner', amount: 'Quote', unit: 'per month', text: 'Ongoing design for new features while your team ships.' },
    ],
    priceNote: 'We design the app and work with your developers. Tell us about your project for an exact quote.',
    process: [
      { title: 'Discovery', text: 'A call to understand your users, goals and constraints.' },
      { title: 'Flows and wireframes', text: 'We agree on structure and the key journeys.' },
      { title: 'UI and prototype', text: 'Polished screens and a clickable prototype to test.' },
      { title: 'Handoff', text: 'Developer-ready files and support during the build.' },
    ],
    faqs: [
      { q: 'Do you also develop the app?', a: 'We focus on UX/UI design and hand off developer-ready designs. We are happy to work closely with your in-house or outsourced developers throughout the build.' },
      { q: 'Do you design for both iOS and Android?', a: 'Yes. We follow each platform\'s conventions where it matters, and keep one consistent design system so your team builds once and adapts for each platform.' },
      { q: 'Which tools do you use?', a: 'Figma for design, prototypes and handoff. You get full access to the files.' },
      { q: 'How long does app design take?', a: 'It depends on the number of screens and how much research is needed. A focused MVP is usually a matter of weeks, not months. We share a timeline with the quote.' },
      { q: 'Can you redesign an existing app?', a: 'Yes. We start with a UX review of the current app, then redesign the flows that cause the most confusion or drop-off first.' },
    ],
    related: [
      { label: 'AllayPay partner portal case study', href: '/work/allaypay' },
      { label: 'OPD Saathi app concept', href: '/work/opd-saathi' },
    ],
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)
