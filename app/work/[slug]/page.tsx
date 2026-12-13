import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import AuditSection from '@/components/AuditSection'
import JsonLd from '@/components/JsonLd'
import { pageMeta } from '@/lib/meta'
import { getService } from '@/lib/services'
import { absUrl, site } from '@/lib/site'
import { getWork, work } from '@/lib/work'

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const w = getWork((await params).slug)
  if (!w) return {}
  return pageMeta({ title: w.metaTitle, description: w.metaDescription, path: `/work/${w.slug}` })
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const w = getWork((await params).slug)
  if (!w) notFound()
  const svc = getService(w.service)
  const others = work.filter((o) => o.slug !== w.slug)
  const url = absUrl(`/work/${w.slug}`)

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: `${w.name} case study`,
            headline: w.h1,
            description: w.metaDescription,
            url,
            image: absUrl(w.image.src),
            creator: { '@type': 'Person', name: site.founder },
            publisher: { '@id': absUrl('/#org') },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') },
              { '@type': 'ListItem', position: 2, name: 'Work', item: absUrl('/#work') },
              { '@type': 'ListItem', position: 3, name: w.name, item: url },
            ],
          },
        ]}
      />
      <section className="phero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/#work">Work</Link><span aria-hidden="true">›</span><span>{w.name}</span>
          </nav>
          <span className="eyebrow">{w.name} · {w.kind}</span>
          <h1>{w.h1}</h1>
          <p className="sub">{w.summary}</p>
          <div className="cs-meta">{w.tags.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </section>

      <div className="wrap">
        <div className="cs-shot">
          <Image src={w.image.src} alt={w.image.alt} width={w.image.width} height={w.image.height} loading="eager" fetchPriority="high" sizes="(max-width: 1180px) 92vw, 1100px" />
        </div>
      </div>

      <section className="band">
        <div className="wrap cs-body">
          {w.sections.map((sec) => (
            <div key={sec.title}>
              <h2>{sec.title}</h2>
              {sec.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {sec.bullets && <ul>{sec.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
            </div>
          ))}
          {w.extra?.map((x) => (
            <figure className="cs-fig" key={x.src}>
              <Image src={x.src} alt={x.alt} width={x.width} height={x.height} sizes="(max-width: 800px) 92vw, 760px" style={{ width: '100%', height: 'auto' }} />
              <figcaption>{x.caption}</figcaption>
            </figure>
          ))}
          <p className="cs-credit">{w.credit}</p>
          <p>
            {w.links.map((l, i) => (
              <span key={l.href}>{i > 0 && ' · '}<a className="more" href={l.href} target="_blank" rel="noopener">{l.label}</a></span>
            ))}
          </p>
          {svc && (
            <p>Need something similar? See our <Link href={`/services/${svc.slug}`}>{svc.name.toLowerCase()}</Link> service.</p>
          )}
        </div>
      </section>

      <section className="band alt" aria-labelledby="more">
        <div className="wrap">
          <div className="head"><h2 id="more">More work.</h2></div>
          <div className="nextcs">
            {others.map((o) => (
              <Link className="box" href={`/work/${o.slug}`} key={o.slug}>
                <span className="num">{o.kind}</span><h3>{o.name}</h3><p>{o.summary}</p><span className="more">Read the case study</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AuditSection title="Have a project like this?" lead="Tell us what you are building. We will reply with first thoughts and a clear quote. Free, with no obligation." service={svc?.name} plain />
    </>
  )
}
