import Link from 'next/link'
import { notFound } from 'next/navigation'
import AuditSection from '@/components/AuditSection'
import JsonLd from '@/components/JsonLd'
import { pageMeta } from '@/lib/meta'
import { getService, services } from '@/lib/services'
import { absUrl, site } from '@/lib/site'

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug)
  if (!s) return {}
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}` })
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug)
  if (!s) notFound()
  const url = absUrl(`/services/${s.slug}`)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.name,
      serviceType: s.name,
      description: s.metaDescription,
      url,
      provider: { '@id': absUrl('/#org'), '@type': 'ProfessionalService', name: site.name, url: site.url },
      areaServed: ['Canada', 'United Kingdom', 'Australia', 'India'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Services', item: absUrl('/services') },
        { '@type': 'ListItem', position: 3, name: s.name, item: url },
      ],
    },
  ]

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="phero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/services">Services</Link><span aria-hidden="true">›</span><span>{s.name}</span>
          </nav>
          <span className="eyebrow">{s.eyebrow}</span>
          <h1>{s.h1}</h1>
          <p className="sub">{s.intro}</p>
          <div className="acts">
            <a className="pill" href="#audit">Get a free audit</a>
            <Link className="more" href="/#work">See our work</Link>
          </div>
        </div>
      </section>

      <section className="band alt" aria-labelledby="inc">
        <div className="wrap">
          <div className="head"><h2 id="inc">{s.includedTitle}</h2><p>{s.includedLead}</p></div>
          <div className="grid3">
            {s.included.map((it) => (
              <div className="box" key={it.title}><h3>{it.title}</h3><p>{it.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="who">
        <div className="wrap split">
          <div>
            <h2 id="who">Who it is for.</h2>
            <p className="lead">If any of these sound like you, we should talk.</p>
          </div>
          <ul className="checks">
            {s.forWho.map((w) => <li key={w}><span style={{ color: 'inherit', fontSize: 17 }}>{w}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="band alt" aria-labelledby="pr">
        <div className="wrap">
          <div className="head"><h2 id="pr">Pricing.</h2><p>Clear starting points. Every quote is confirmed in writing before work begins.</p></div>
          <div className="prices">
            {s.prices.map((p) => (
              <div className="box" key={p.name}>
                <h3>{p.name}</h3>
                <span className="amt">{p.amount}</span>
                <span className="unit">{p.unit}</span>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
          {s.priceNote && <p className="terms">{s.priceNote}</p>}
        </div>
      </section>

      <section className="band" aria-labelledby="how">
        <div className="wrap">
          <div className="head"><h2 id="how">How it works.</h2></div>
          <div className="grid3" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))' }}>
            {s.process.map((p, i) => (
              <div className="box" key={p.title}><span className="num">Step {i + 1}</span><h3>{p.title}</h3><p>{p.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="band alt" aria-labelledby="faq">
        <div className="wrap">
          <div className="head"><h2 id="faq">Questions, answered.</h2></div>
          <div className="faq">
            {s.faqs.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
          <p className="terms">
            Related:{' '}
            {s.related.map((r, i) => (
              <span key={r.href}>{i > 0 && ' · '}<Link href={r.href}>{r.label}</Link></span>
            ))}
          </p>
        </div>
      </section>

      <AuditSection
        title={s.slug === 'seo' ? 'Get a free SEO audit.' : s.slug === 'mobile-app-ui-ux-design' ? 'Tell us about your app.' : 'Get a free website audit.'}
        lead={
          s.slug === 'mobile-app-ui-ux-design'
            ? 'Share your idea or your current app. We will reply with first thoughts, a rough plan and a quote. Free, with no obligation.'
            : 'Send us your link. We will reply with three clear fixes to get more calls and leads. Free, with no obligation.'
        }
        service={s.name}
        plain
        subject={`New ${s.name} inquiry from coodflix.com`}
      />
    </>
  )
}
