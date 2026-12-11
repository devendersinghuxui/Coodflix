import type { Metadata } from 'next'

const ogImage = { url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Coodflix Studio' }

export function pageMeta({
  title,
  description,
  path,
  type = 'website',
  absoluteTitle = false,
  published,
  modified,
}: {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  absoluteTitle?: boolean
  published?: string
  modified?: string
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title,
      description,
      siteName: 'Coodflix Studio',
      locale: 'en_US',
      images: [ogImage],
      ...(type === 'article' ? { publishedTime: published, modifiedTime: modified ?? published, authors: ['Devender Singh'] } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage.url] },
  }
}
