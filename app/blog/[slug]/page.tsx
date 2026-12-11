import Link from 'next/link'
import { notFound } from 'next/navigation'
import JsonLd from '@/components/JsonLd'
import { pageMeta } from '@/lib/meta'
import { formatDate, getPost, posts } from '@/lib/posts'
import { absUrl, site } from '@/lib/site'

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug)
  if (!p) return {}
  return pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}`, type: 'article', absoluteTitle: true, published: p.date, modified: p.updated })
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug)
  if (!p) notFound()
  const { Body } = p
  const url = absUrl(`/blog/${p.slug}`)
  const more = posts.filter((o) => o.slug !== p.slug).slice(0, 2)

  return (
    <article>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: p.title,
            description: p.description,
            url,
            mainEntityOfPage: url,
            datePublished: p.date,
            dateModified: p.updated ?? p.date,
            image: absUrl('/images/og-image.jpg'),
            author: { '@type': 'Person', name: site.founder, url: site.socials.linkedin },
            publisher: { '@id': absUrl('/#org'), '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: absUrl('/icon.svg') } },
            keywords: p.tags.join(', '),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: absUrl('/blog') },
              { '@type': 'ListItem', position: 3, name: p.title, item: url },
            ],
          },
        ]}
      />
      <header className="phero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/blog">Blog</Link>
          </nav>
          <h1 style={{ fontSize: 'clamp(36px,5.2vw,64px)' }}>{p.title}</h1>
          <p className="sub">{p.description}</p>
          <p className="pmeta" style={{ justifyContent: 'center', marginTop: 22 }}>
            <span>By {site.founder}</span><time dateTime={p.date}>{formatDate(p.date)}</time><span>{p.readMinutes} min read</span>
          </p>
        </div>
      </header>
      <div className="wrap" style={{ paddingBottom: 'clamp(64px,8vw,120px)' }}>
        <div className="prose"><Body /></div>
      </div>
      {more.length > 0 && (
        <section className="band alt" aria-labelledby="more">
          <div className="wrap">
            <div className="head"><h2 id="more">Keep reading.</h2></div>
            <div className="grid3">
              {more.map((o) => (
                <Link className="box" href={`/blog/${o.slug}`} key={o.slug}>
                  <span className="pmeta"><span>{o.readMinutes} min read</span></span><h3>{o.title}</h3><p>{o.description}</p><span className="more">Read the guide</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}
