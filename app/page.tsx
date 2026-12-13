import Image from 'next/image'
import Link from 'next/link'
import AuditSection from '@/components/AuditSection'
import HomeMotion from '@/components/HomeMotion'
import JsonLd from '@/components/JsonLd'
import WorkGallery from '@/components/WorkGallery'
import { pageMeta } from '@/lib/meta'
import { posts, formatDate } from '@/lib/posts'
import { site, absUrl } from '@/lib/site'

export const metadata = pageMeta({
  title: 'Coodflix | Web Design, SEO & App UI/UX for Small Businesses',
  description:
    'Coodflix designs, builds and launches fast, mobile-first websites for small businesses, plus SEO and mobile app UI/UX design. Clear prices from $400. Get a free website audit.',
  path: '/',
  absoluteTitle: true,
})

const say =
  'One studio, from the first sketch to the day you launch. No hand-offs between designers and developers. No details lost. No waiting on three agencies to agree.'

const chip = { border: '1px solid #424245', borderRadius: 99, padding: '10px 18px', fontSize: 15 } as const

export default function Home() {
  const homeJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: site.name,
      url: site.url,
      publisher: { '@id': absUrl('/#org') },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      name: 'Coodflix website packages',
      itemListElement: [
        { '@type': 'Offer', name: 'Landing page', price: '400', priceCurrency: 'USD', url: absUrl('/services/website-design-development') },
        { '@type': 'Offer', name: 'Business website', price: '900', priceCurrency: 'USD', url: absUrl('/services/website-design-development') },
        { '@type': 'Offer', name: 'Care plan', price: '50', priceCurrency: 'USD', url: absUrl('/#pricing') },
      ],
    },
  ]

  return (
    <div className="home">
      <JsonLd data={homeJsonLd} />
      <HomeMotion />

      <section className="hero" id="top">
        <div className="wrap">
          <p className="name">Coodflix Studio</p>
          <h1 id="h1">Websites that work as hard as you do.</h1>
          <p className="sub">
            Designed, built and launched by one studio. Fast on every phone, simple to update, made to bring you calls and leads.
          </p>
          <div className="acts">
            <a className="pill" href="#audit">Get a free audit</a>
            <a className="more" href="#work">See our work</a>
          </div>
        </div>
        <div className="stage" aria-hidden="true">
          <div className="lap" id="lap">
            <Image src="/images/hero-allaypay-portal.webp" alt="" width={1600} height={926} loading="eager" fetchPriority="high" sizes="(max-width: 1000px) 86vw, 860px" />
          </div>
          <div className="phone" id="phone">
            <Image src="/images/hero-allaypay-phone.webp" alt="" width={522} height={1053} loading="eager" sizes="(max-width: 1000px) 18vw, 180px" />
          </div>
        </div>
        <div className="wrap"><p className="caption">From our work: the AllayPay partner portal and mobile website.</p></div>
      </section>

      <section className="band alt" id="services" aria-labelledby="svh">
        <div className="wrap">
          <div className="head">
            <h2 id="svh">Everything your business needs online.</h2>
            <p>Design, code and SEO from the same hands, so what you approve is exactly what goes live, and gets found.</p>
          </div>
          <div className="tiles">
            <article className="tile t-big">
              <span className="from">From $900</span>
              <h3>Business websites</h3>
              <p>Your services, photos, reviews, map and a quote form. Clear on every phone, easy for you to update.</p>
              <Link className="tlink more" href="/services/website-design-development">Website design &amp; development</Link>
              <div className="art" aria-hidden="true">
                <svg width="100%" height="170" viewBox="0 0 560 170" preserveAspectRatio="xMidYMax meet"><rect x="70" y="10" width="420" height="160" rx="14" fill="#F5F5F7" /><rect x="70" y="10" width="420" height="26" rx="13" fill="#E8E8ED" /><rect x="96" y="60" width="170" height="20" rx="4" fill="#1D1D1F" /><rect x="96" y="88" width="120" height="20" rx="4" fill="#1D1D1F" /><rect x="96" y="122" width="80" height="26" rx="13" fill="#1F4BFF" /><rect x="300" y="56" width="166" height="114" rx="10" fill="#D2D2D7" /></svg>
              </div>
            </article>
            <article className="tile t-sm ink">
              <span className="from">From $400</span>
              <h3>Landing pages</h3>
              <p>One focused page that turns visitors into inquiries.</p>
              <div className="art" aria-hidden="true">
                <svg width="96" height="170" viewBox="0 0 96 170"><rect width="96" height="190" rx="18" fill="#3A3A3C" /><rect x="8" y="10" width="80" height="180" rx="12" fill="#F5F5F7" /><rect x="18" y="28" width="56" height="10" rx="3" fill="#1D1D1F" /><rect x="18" y="44" width="40" height="10" rx="3" fill="#1D1D1F" /><rect x="18" y="66" width="60" height="50" rx="6" fill="#D2D2D7" /><rect x="18" y="130" width="60" height="18" rx="9" fill="#1F4BFF" /></svg>
              </div>
            </article>
            <article className="tile t-half ink">
              <span className="from">Quote after free audit</span>
              <h3>SEO</h3>
              <p>Technical fixes, on-page optimisation and Google Business Profile, so customers searching for you find you.</p>
              <Link className="tlink more" href="/services/seo">SEO for small businesses</Link>
              <div className="art" aria-hidden="true">
                <svg width="280" height="150" viewBox="0 0 280 150"><rect width="280" height="150" rx="14" fill="#2C2C2E" /><rect x="18" y="18" width="244" height="30" rx="15" fill="#F5F5F7" /><circle cx="38" cy="33" r="6" fill="none" stroke="#6E6E73" strokeWidth="2.5" /><rect x="52" y="29" width="100" height="8" rx="4" fill="#AEAEB2" /><rect x="18" y="64" width="150" height="10" rx="3" fill="#1F4BFF" /><rect x="18" y="80" width="220" height="7" rx="3" fill="#636366" /><rect x="18" y="104" width="130" height="10" rx="3" fill="#AEAEB2" /><rect x="18" y="120" width="200" height="7" rx="3" fill="#48484A" /></svg>
              </div>
            </article>
            <article className="tile t-half">
              <span className="from">Per project</span>
              <h3>App &amp; product UX/UI</h3>
              <p>Mobile apps, dashboards and portals for startups. Researched, designed in Figma and handed off clean.</p>
              <Link className="tlink more" href="/services/mobile-app-ui-ux-design">Mobile app UI/UX design</Link>
              <div className="art" aria-hidden="true">
                <svg width="300" height="150" viewBox="0 0 300 150"><rect width="300" height="150" rx="12" fill="#F5F5F7" /><rect width="64" height="150" rx="12" fill="#E8E8ED" /><rect x="80" y="16" width="60" height="34" rx="6" fill="#fff" /><rect x="148" y="16" width="60" height="34" rx="6" fill="#fff" /><rect x="216" y="16" width="68" height="34" rx="6" fill="#fff" /><g fill="#C7C7CC"><rect x="90" y="104" width="18" height="34" rx="3" /><rect x="118" y="86" width="18" height="52" rx="3" /><rect x="146" y="96" width="18" height="42" rx="3" /><rect x="174" y="72" width="18" height="66" rx="3" /><rect x="202" y="82" width="18" height="56" rx="3" /></g><rect x="230" y="58" width="18" height="80" rx="3" fill="#1F4BFF" /></svg>
              </div>
            </article>
            <article className="tile t-half">
              <span className="from">Quote after audit</span>
              <h3>Website remakes</h3>
              <p>Old, slow and painful to update? We rebuild it modern, fast and simple to run.</p>
              <div className="art" aria-hidden="true">
                <svg width="260" height="150" viewBox="0 0 260 150"><rect x="0" y="20" width="120" height="130" rx="10" fill="#E8E8ED" /><rect x="14" y="40" width="80" height="6" rx="3" fill="#AEAEB2" /><rect x="14" y="52" width="90" height="6" rx="3" fill="#AEAEB2" /><rect x="14" y="64" width="70" height="6" rx="3" fill="#AEAEB2" /><path d="M128 85h18m-6-6 6 6-6 6" stroke="#1D1D1F" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /><rect x="152" y="0" width="108" height="150" rx="10" fill="#1D1D1F" /><rect x="166" y="22" width="70" height="14" rx="3" fill="#F5F5F7" /><rect x="166" y="42" width="50" height="14" rx="3" fill="#F5F5F7" /><rect x="166" y="116" width="56" height="18" rx="9" fill="#1F4BFF" /></svg>
              </div>
            </article>
            <article className="tile t-half">
              <span className="from">$50 a month</span>
              <h3>Care plan</h3>
              <p>Updates, small changes and backups, every month.</p>
              <div className="art" aria-hidden="true">
                <svg width="150" height="140" viewBox="0 0 150 140"><rect x="5" y="10" width="140" height="130" rx="16" fill="#F5F5F7" /><rect x="5" y="10" width="140" height="32" rx="16" fill="#1D1D1F" /><g fill="#D2D2D7"><rect x="20" y="56" width="22" height="18" rx="4" /><rect x="50" y="56" width="22" height="18" rx="4" /><rect x="80" y="56" width="22" height="18" rx="4" /><rect x="110" y="56" width="22" height="18" rx="4" /><rect x="20" y="82" width="22" height="18" rx="4" /><rect x="80" y="82" width="22" height="18" rx="4" /><rect x="110" y="82" width="22" height="18" rx="4" /><rect x="20" y="108" width="22" height="18" rx="4" /><rect x="50" y="108" width="22" height="18" rx="4" /></g><rect x="50" y="82" width="22" height="18" rx="4" fill="#1F4BFF" /></svg>
              </div>
            </article>
            <article className="tile t-big ink" style={{ gridColumn: 'span 6', minHeight: 'auto' }}>
              <span className="from">Included in every website</span>
              <h3>Built to be found and to sell.</h3>
              <p>Mobile-first layouts, one-tap call and quote buttons, fast loading, basic SEO and Google Business set-up.</p>
              <div className="art" aria-hidden="true" style={{ justifyContent: 'flex-start', gap: 12, flexWrap: 'wrap', alignItems: 'center', minHeight: 'auto' }}>
                {['Mobile-first', 'One-tap call', 'Quote forms', 'Fast loading', 'Basic SEO'].map((c) => (
                  <span key={c} style={chip}>{c}</span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="band dark" id="about" aria-labelledby="abh">
        <div className="wrap split">
          <div>
            <p className="eyebrow-d">Who you work with</p>
            <h2 id="abh">A senior designer who also writes the code.</h2>
            <p className="lead">
              Coodflix is run by {site.founder}, a Senior UX/UI Designer who has designed websites, dashboards and apps since 2019,
              led design on client projects and mentored junior designers. You talk to the person doing the work, from the first call to launch.
            </p>
            <div className="acts-d">
              <a className="pill" href="#audit">Talk about your project</a>
              <a className="more" href={site.socials.upwork} target="_blank" rel="noopener">Read client reviews on Upwork</a>
            </div>
          </div>
          <ul className="checks">
            <li><div><b>Seven years of product and web design</b><span>Fintech dashboards, marketing websites, events sites and app concepts.</span></div></li>
            <li><div><b>Design and development in one place</b><span>What you approve in Figma is what gets built, with no hand-off gaps.</span></div></li>
            <li><div><b>Clear prices and written quotes</b><span>Starting prices on the site, and every quote confirmed before work begins.</span></div></li>
            <li><div><b>Direct communication</b><span>Updates by email or WhatsApp, and a reply within one working day.</span></div></li>
          </ul>
        </div>
      </section>

      <section className="band" id="work" aria-labelledby="wh">
        <div className="wrap head">
          <h2 id="wh">Recent work.</h2>
          <p>A fintech portal and website, an events website and a healthcare app concept.</p>
        </div>
        <WorkGallery />
      </section>

      <section className="wrap say" aria-label="How we work">
        <p id="say">
          {say.split(' ').map((w, i) => (
            <span key={i}><span className="w">{w}</span>{' '}</span>
          ))}
        </p>
      </section>

      <section className="band alt" id="pricing" aria-labelledby="prh">
        <div className="wrap">
          <div className="head">
            <h2 id="prh">Clear prices. No surprises.</h2>
            <p>Choose a starting point, or get an exact quote after your free audit.</p>
          </div>
          <div className="plans">
            <div className="plan"><span className="badge">&nbsp;</span><h3>Landing page</h3><p className="tagline">One page for an offer, service or campaign.</p><span className="price">$400</span><span className="unit">starting price</span><ul><li>Designed and built for you</li><li>Mobile-first and fast</li><li>Click-to-call and inquiry form</li><li>Live in about 7 days</li></ul><a className="pill" href="#audit">Start a project</a></div>
            <div className="plan"><span className="badge">Best for most businesses</span><h3>Business website</h3><p className="tagline">Your whole business, clearly online.</p><span className="price">$900</span><span className="unit">starting price</span><ul><li>4 to 5 pages</li><li>Quote form, map and reviews</li><li>Basic SEO and speed set-up</li><li>Live in 10 to 14 days</li></ul><a className="pill" href="#audit">Start a project</a></div>
            <div className="plan"><span className="badge">&nbsp;</span><h3>Care plan</h3><p className="tagline">Keep your site fresh, month after month.</p><span className="price">$50</span><span className="unit">per month</span><ul><li>Text, photo and price updates</li><li>Small design changes</li><li>Backups and checks</li><li>Cancel anytime</li></ul><a className="pill" href="#audit">Add care plan</a></div>
          </div>
          <p className="terms">50% to start, 50% at launch. Domain and hosting billed at cost. SEO and app design are quoted per project.</p>
        </div>
      </section>

      <section className="band" id="process" aria-labelledby="sh">
        <div className="wrap">
          <div className="head"><h2 id="sh">From hello to live in about two weeks.</h2></div>
          <div className="steps" id="steps">
            <span className="fill" id="sfill" />
            <div className="step"><h3>Audit</h3><span className="when">Free</span><p>We review your site and show what is costing you calls.</p></div>
            <div className="step"><h3>Design</h3><span className="when">Days 1 to 5</span><p>You see every page in Figma before any code is written.</p></div>
            <div className="step"><h3>Build</h3><span className="when">Days 5 to 12</span><p>Coded fast and mobile-first, with your real content.</p></div>
            <div className="step"><h3>Launch</h3><span className="when">Day 14</span><p>Live on your domain, tested on phones, set up on Google.</p></div>
            <div className="step"><h3>Care</h3><span className="when">Monthly</span><p>New prices, photos or pages whenever you need them.</p></div>
          </div>
        </div>
      </section>

      <section className="band" id="blog" aria-labelledby="bh">
        <div className="wrap">
          <div className="head">
            <h2 id="bh">Guides for small business owners.</h2>
            <p>Straight answers about websites, SEO and getting more customers online.</p>
          </div>
          <div className="grid3">
            {posts.slice(0, 3).map((p) => (
              <Link className="box" href={`/blog/${p.slug}`} key={p.slug}>
                <span className="pmeta"><time dateTime={p.date}>{formatDate(p.date)}</time><span>{p.readMinutes} min read</span></span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <span className="more">Read the guide</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AuditSection />
    </div>
  )
}
