import Link from 'next/link'
import AuditSection from '@/components/AuditSection'
import JsonLd from '@/components/JsonLd'
import { pageMeta } from '@/lib/meta'
import { services } from '@/lib/services'
import { absUrl } from '@/lib/site'

export const metadata = pageMeta({
  title: 'Services: Web Design, SEO & App UI/UX',
  description:
    'Coodflix services for small businesses and startups: website design and development, SEO, and mobile app UI/UX design. Clear prices and a free audit.',
  path: '/services',
})

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') },
            { '@type': 'ListItem', position: 2, name: 'Services', item: absUrl('/services') },
          ],
        }}
      />
      <section className="phero">
        <div className="wrap">
          <span className="eyebrow">Services</span>
          <h1>Design, build and get found.</h1>
          <p className="sub">Three services, one studio. Pick what you need now, and add the rest as your business grows.</p>
        </div>
      </section>
      <section className="band alt" style={{ paddingTop: 'clamp(56px,7vw,96px)' }}>
        <div className="wrap grid3">
          {services.map((s, i) => (
            <Link className="box" href={`/services/${s.slug}`} key={s.slug}>
              <span className="num">0{i + 1}</span>
              <h3>{s.name}</h3>
              <p>{s.short}</p>
              <span className="more">Learn more</span>
            </Link>
          ))}
        </div>
      </section>
      <AuditSection title="Not sure where to start?" lead="Send us your website or idea. We will tell you honestly which service will make the biggest difference first. Free, with no obligation." plain />
    </>
  )
}
