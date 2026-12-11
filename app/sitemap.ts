import type { MetadataRoute } from 'next'
import { posts } from '@/lib/posts'
import { services } from '@/lib/services'
import { absUrl } from '@/lib/site'
import { work } from '@/lib/work'

const SITE_UPDATED = '2026-12-11'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absUrl('/'), lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 1 },
    { url: absUrl('/services'), lastModified: SITE_UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    ...services.map((s) => ({ url: absUrl(`/services/${s.slug}`), lastModified: SITE_UPDATED, changeFrequency: 'monthly' as const, priority: 0.9 })),
    ...work.map((w) => ({ url: absUrl(`/work/${w.slug}`), lastModified: SITE_UPDATED, changeFrequency: 'yearly' as const, priority: 0.6 })),
    { url: absUrl('/blog'), lastModified: posts[0]?.date ?? SITE_UPDATED, changeFrequency: 'weekly', priority: 0.7 },
    ...posts.map((p) => ({ url: absUrl(`/blog/${p.slug}`), lastModified: p.updated ?? p.date, changeFrequency: 'yearly' as const, priority: 0.7 })),
    { url: absUrl('/privacy'), lastModified: SITE_UPDATED, changeFrequency: 'yearly', priority: 0.2 },
  ]
}
