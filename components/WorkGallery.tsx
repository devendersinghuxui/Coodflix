'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, type KeyboardEvent } from 'react'
import { work } from '@/lib/work'

const blurbs: Record<string, string> = {
  allaypay: 'A B2B payments portal and the B2C marketing website, designed with the client’s product and development team.',
  foodieland: 'A food-stall events business moved from a hard-to-manage WordPress site to a fast Next.js website, where new events go up without redoing layouts.',
  'opd-saathi': 'An app concept that turns the long wait in government hospital OPD queues into a clear token, a live count and less crowding.',
}
const shots: Record<string, string> = {
  allaypay: '/images/work-allaypay.webp',
  foodieland: '/images/work-foodieland.webp',
  'opd-saathi': '/images/work-opd-saathi.webp',
}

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
        {work.map((w) => (
          <article className="card" key={w.slug}>
            <div className="txt">
              <span className="kind">{w.kind}</span>
              <h3>{w.name}</h3>
              <p>{blurbs[w.slug]}</p>
              <Link className="soon" href={`/work/${w.slug}`}>Read the case study ›</Link>
            </div>
            <div className="shot">
              <Image src={shots[w.slug]} alt={w.image.alt} width={1256} height={742} sizes="(max-width: 760px) 86vw, 620px" />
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
