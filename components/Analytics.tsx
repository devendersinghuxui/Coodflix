'use client'

import Link from 'next/link'
import Script from 'next/script'
import { useEffect, useState } from 'react'
import { site } from '@/lib/site'

const KEY = 'cf-analytics-consent'

export default function Analytics() {
  const [choice, setChoice] = useState<'yes' | 'no' | null | 'unknown'>('unknown')

  useEffect(() => {
    let saved: string | null = null
    try { saved = localStorage.getItem(KEY) } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read browser-only storage after mount
    setChoice(saved === 'yes' || saved === 'no' ? saved : null)
  }, [])

  if (!site.gaId) return null

  const decide = (v: 'yes' | 'no') => {
    try { localStorage.setItem(KEY, v) } catch {}
    setChoice(v)
  }

  return (
    <>
      {choice === 'yes' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${site.gaId}');`}
          </Script>
        </>
      )}
      {choice === null && (
        <div className="consent" role="region" aria-label="Analytics consent">
          <p>
            We use Google Analytics to understand how visitors use this site. Nothing is tracked unless you agree.{' '}
            <Link href="/privacy">Privacy policy</Link>
          </p>
          <div className="cbtns">
            <button type="button" className="yes" onClick={() => decide('yes')}>Accept</button>
            <button type="button" className="no" onClick={() => decide('no')}>Decline</button>
          </div>
        </div>
      )}
    </>
  )
}
