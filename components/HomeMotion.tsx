'use client'

import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function HomeMotion() {
  useEffect(() => {
    const root = document.documentElement
    const fill = document.getElementById('sfill')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      root.classList.add('no-anim')
      if (fill) fill.style.transform = 'none'
      return
    }
    gsap.registerPlugin(ScrollTrigger)
    const box = document.getElementById('cutbox')
    const rng = document.getElementById('cutr') as HTMLInputElement | null
    const setCut = (v: number) => {
      if (rng) rng.value = String(v)
      box?.style.setProperty('--cut', `${100 - v}%`)
    }

    const ctx = gsap.context(() => {
      gsap.from('.hero .name, .hero h1, .hero .sub, .hero .acts', { y: 30, opacity: 0, duration: 1.1, stagger: 0.12, ease: 'power3.out' })
      gsap.from('.stage', { y: 80, opacity: 0, duration: 1.4, delay: 0.35, ease: 'power3.out' })
      gsap.fromTo('#lap', { scale: 0.86 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.stage', start: 'top 85%', end: 'bottom 70%', scrub: true } })
      gsap.fromTo('#phone', { yPercent: 30 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.stage', start: 'top 85%', end: 'bottom 60%', scrub: true } })

      gsap.utils.toArray<HTMLElement>('.home .head').forEach((h) =>
        gsap.from(h.children, { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 85%' } }),
      )
      gsap.utils.toArray<HTMLElement>('.tile').forEach((t) =>
        gsap.from(t, { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: t, start: 'top 90%' } }),
      )
      gsap.from('.card', { x: 80, opacity: 0, duration: 1.1, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '#gal', start: 'top 85%' } })
      gsap.from('.plan', { y: 60, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.plans', start: 'top 85%' } })

      const o = { v: 0 }
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px)', () => {
        gsap.fromTo(o, { v: 0 }, { v: 100, ease: 'none', onUpdate: () => setCut(o.v), scrollTrigger: { trigger: '#cutwrap', start: 'center center', end: '+=900', pin: true, scrub: 0.6 } })
        gsap.to('#sfill', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#steps', start: 'top 75%', end: 'bottom 55%', scrub: true } })
      })
      mm.add('(max-width: 899px)', () => {
        gsap.fromTo(o, { v: 0 }, { v: 100, ease: 'none', onUpdate: () => setCut(o.v), scrollTrigger: { trigger: '#cutbox', start: 'top 80%', end: 'bottom 35%', scrub: 0.6 } })
        gsap.to('#sfill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#steps', start: 'top 75%', end: 'bottom 60%', scrub: true } })
      })

      const ws = gsap.utils.toArray<HTMLElement>('#say .w')
      ScrollTrigger.create({
        trigger: '#say', start: 'top 75%', end: 'bottom 45%', scrub: true,
        onUpdate: (s) => { const n = Math.round(s.progress * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < n)) },
      })
    })

    const refresh = () => ScrollTrigger.refresh()
    if (document.readyState === 'complete') requestAnimationFrame(refresh)
    else addEventListener('load', refresh, { once: true })

    return () => {
      removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [])

  return null
}
