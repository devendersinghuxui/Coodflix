import type { ComponentType } from 'react'
import * as cost from '@/content/blog/small-business-website-cost.mdx'
import * as signs from '@/content/blog/signs-your-website-is-losing-customers.mdx'
import * as localSeo from '@/content/blog/local-seo-checklist-small-business.mdx'

export type PostMeta = {
  title: string
  description: string
  date: string // YYYY-MM-DD
  updated?: string
  readMinutes: number
  tags: string[]
}

type PostModule = { default: ComponentType; meta: PostMeta }

// To add a post: create content/blog/<slug>.mdx with `export const meta = {...}`,
// import it above and add it to this list.
const modules: Record<string, PostModule> = {
  'small-business-website-cost': cost as PostModule,
  'signs-your-website-is-losing-customers': signs as PostModule,
  'local-seo-checklist-small-business': localSeo as PostModule,
}

export const posts = Object.entries(modules)
  .map(([slug, m]) => ({ slug, ...m.meta, Body: m.default }))
  .sort((a, b) => (a.date < b.date ? 1 : -1))

export const getPost = (slug: string) => posts.find((p) => p.slug === slug)

export const formatDate = (d: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
