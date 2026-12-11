import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import { pageMeta } from '@/lib/meta'
import { formatDate, posts } from '@/lib/posts'
import { absUrl, site } from '@/lib/site'

export const metadata = pageMeta({
  title: 'Blog: Website & SEO Guides for Small Businesses',
  description:
    'Practical guides for small business owners on website costs, redesigns, local SEO and getting more calls and leads from your website.',
  path: '/blog',
})

export default function BlogIndex() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'Coodflix Blog',
          url: absUrl('/blog'),
          publisher: { '@id': absUrl('/#org'), name: site.name },
          blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: absUrl(`/blog/${p.slug}`), datePublished: p.date })),
        }}
      />
      <section className="phero">
        <div className="wrap">
          <span className="eyebrow">Blog</span>
          <h1>Guides for small business owners.</h1>
          <p className="sub">Straight answers about websites, SEO and getting more customers online. No jargon.</p>
        </div>
      </section>
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap posts">
          {posts.map((p) => (
            <Link className="post-card" href={`/blog/${p.slug}`} key={p.slug}>
              <span className="pmeta"><time dateTime={p.date}>{formatDate(p.date)}</time><span>{p.readMinutes} min read</span><span>{p.tags.join(' · ')}</span></span>
              <h2>{p.title}</h2>
              <p>{p.description}</p>
              <span className="more" style={{ color: 'var(--blue)', fontWeight: 500 }}>Read the guide</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
