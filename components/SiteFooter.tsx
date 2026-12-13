import Link from 'next/link'
import LogoMark from './Logo'
import { site } from '@/lib/site'
import { services } from '@/lib/services'

export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p className="fnote">
          Prices are starting points in US dollars. Final quotes depend on pages, content and features, and are
          confirmed in writing before work begins. Payments by bank transfer or Wise in USD, CAD or GBP.
        </p>
        <div className="fcols">
          <div>
            <h4>Services</h4>
            <ul>
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>
              ))}
              <li><Link href="/#pricing">Care plan</Link></li>
            </ul>
          </div>
          <div>
            <h4>Studio</h4>
            <ul>
              <li><Link href="/#work">Work</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/#process">Process</Link></li>
              <li><Link href="/#pricing">Pricing</Link></li>
              <li><Link href="/privacy">Privacy policy</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><Link href="/#audit">Free website audit</Link></li>
              <li>Taking projects from Canada, the UK, Australia and India</li>
            </ul>
          </div>
          <div>
            <h4>Follow</h4>
            <ul>
              <li><a href={site.socials.upwork} rel="noopener" target="_blank">Upwork reviews</a></li>
              <li><a href={site.socials.linkedin} rel="noopener" target="_blank">LinkedIn</a></li>
              <li><a href={site.socials.dribbble} rel="noopener" target="_blank">Dribbble</a></li>
              <li><a href={site.socials.instagram} rel="noopener" target="_blank">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="fbar">
          <span className="brand"><LogoMark size={16} />Coodflix Studio</span>
          <span>Copyright © 2026 Coodflix. All rights reserved.</span>
          <span>Designed and built by {site.founder}</span>
        </div>
      </div>
    </footer>
  )
}
