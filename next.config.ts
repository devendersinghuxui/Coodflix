import type { NextConfig } from 'next'
import createMDX from '@next/mdx'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  pageExtensions: ['ts', 'tsx', 'mdx'],
  async redirects() {
    // Old one-page anchors and file names keep working
    return [{ source: '/index.html', destination: '/', permanent: true }]
  },
}

const withMDX = createMDX({
  options: { remarkPlugins: ['remark-gfm'] },
})

export default withMDX(nextConfig)
