'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import LogoMark from './Logo'

const links = [
  { href: '/services', label: 'Services' },
  { href: '/#work', label: 'Work' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/#process', label: 'Process' },
  { href: '/blog', label: 'Blog' },
]

export default function SiteHeader() {
  const path = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  // Pages that include the audit form: link to it in place instead of leaving the page
  const hasForm = path === '/' || path === '/services' || path.startsWith('/services/') || path.startsWith('/work/')
  const auditHref = hasForm ? '#audit' : '/#audit'

  const current = (href: string) =>
    !href.includes('#') && (path === href || path.startsWith(href + '/')) ? 'page' : undefined

  return (
    <header className="gnav">
      <div className="wrap">
        <Link className="logo" href="/" aria-label="Coodflix home">
          <LogoMark />
          coodflix
        </Link>
        <nav aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="navr">
          <Link className="pill" href={auditHref}>Free audit</Link>
          <button
            type="button"
            className="menubtn"
            aria-expanded={open}
            aria-controls="mnav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
      <div className="mnav" id="mnav" hidden={!open}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
      </div>
    </header>
  )
}
