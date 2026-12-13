'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, type KeyboardEvent } from 'react'

const items = [
  {
    key: 'allaypay-portal',
    href: '/work/allaypay',
    kind: 'Fintech · Dashboard UX/UI',
    name: 'AllayPay Partner Portal',
    text: 'A B2B payments portal where partners track applications, merchants, tickets and residuals, designed with the client’s product and development team.',
    img: '/images/work-allaypay-portal.webp',
    alt: 'AllayPay Partner Portal dashboard with monthly reports, top merchants and open tickets',
  },
  {
    key: 'allaypay-website',
    href: '/work/allaypay',
    kind: 'Fintech · Website UX/UI',
    name: 'AllayPay Website',
    text: 'The B2C marketing website for merchants: a clear promise, payment solutions by industry and two obvious next steps, a free quote or learn more.',
    img: '/images/work-allaypay-website.webp',
    alt: 'AllayPay marketing website homepage on a desktop monitor',
  },
  {
    key: 'foodieland',
    href: '/work/foodieland',
    kind: 'Events · Front-end development',
    name: 'Foodieland',
    text: 'A food-stall events business moved from a hard-to-manage WordPress site to a fast Next.js website, where new events go up without redoing layouts.',
    img: '/images/work-foodieland-site.webp',
    alt: 'Foodieland events website homepage announcing the 2027 Phoenix event',
  },
  {
    key: 'opd-saathi',
    href: '/work/opd-saathi',
    kind: 'Healthcare · UX case study',
    name: 'OPD Saathi',
    text: 'An app concept that turns the long wait in government hospital OPD queues into a clear token, a live count and less crowding.',
    img: '/images/work-opd-saathi.webp',
    alt: 'OPD Saathi app screen helping a patient plan a government hospital OPD visit',
  },
]

export default function WorkGallery() {
  const gal = useRef<HTMLDivElement>(null)
  const step = (d: number) => {
    const g = gal.current
    const c = g?.querySelector<HTMLElement>('.card')
    if (g && c) g.scrollBy({ left: d * (c.offsetWidth + 20), behavior: 'smooth' })
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) }
  }

  return (
    <>
      <div className="gal" id="gal" ref={gal} tabIndex={0} aria-label="Projects" onKeyDown={onKey}>
        {items.map((w) => (
          <article className="card" key={w.key}>
            <div className="txt">
              <span className="kind">{w.kind}</span>
              <h3>{w.name}</h3>
              <p>{w.text}</p>
              <Link className="soon" href={w.href}>Read the case study ›</Link>
            </div>
            <div className="shot">
              <Image src={w.img} alt={w.alt} width={1600} height={1200} sizes="(max-width: 760px) 86vw, 620px" />
            </div>
          </article>
        ))}
      </div>
      <div className="wrap galnav">
        <button type="button" aria-label="Previous project" onClick={() => step(-1)}>‹</button>
        <button type="button" aria-label="Next project" onClick={() => step(1)}>›</button>
      </div>
    </>
  )
}
