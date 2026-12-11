'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { site } from '@/lib/site'

type Field = 'name' | 'email' | 'website' | 'message'
type Errors = Partial<Record<Field, string>>
type Status =
  | { kind: 'idle' }
  | { kind: 'error'; text: string; mail?: boolean }
  | { kind: 'ok'; first: string; leaving?: boolean }

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/

const rules: Record<Field, (v: string) => string> = {
  name: (v) => (!v ? 'Please enter your name.' : v.length < 2 ? 'Name looks too short.' : ''),
  email: (v) =>
    !v
      ? 'Please enter your email so we can reply.'
      : !v.includes('@')
        ? 'An email needs an @ sign. Example: name@company.com'
        : !EMAIL_RE.test(v) || /\.\./.test(v) || /^\.|\.@/.test(v)
          ? "This email doesn't look right. Example: name@company.com"
          : '',
  website: (v) => {
    if (!v) return ''
    try {
      const u = new URL(/^https?:\/\//i.test(v) ? v : 'https://' + v)
      return /\./.test(u.hostname) ? '' : 'Please enter a full website address, like yoursite.com'
    } catch {
      return 'Please enter a full website address, like yoursite.com'
    }
  },
  message: (v) => (v.length > 2000 ? 'Please keep your message under 2000 characters.' : ''),
}

const fields: { id: Field; label: string; optional?: boolean }[] = [
  { id: 'name', label: 'Name' },
  { id: 'email', label: 'Email' },
  { id: 'website', label: 'Website', optional: true },
  { id: 'message', label: 'What do you need?', optional: true },
]

export default function AuditForm({ subject = 'New audit request from coodflix.com', service }: { subject?: string; service?: string }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [tried, setTried] = useState(false)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const value = (id: Field) =>
    ((formRef.current?.elements.namedItem(id) as HTMLInputElement | null)?.value ?? '').trim()

  const check = (id: Field) => {
    const err = rules[id](value(id))
    setErrors((e) => ({ ...e, [id]: err }))
    return !err
  }

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setTried(true)
    clearTimers()
    setStatus({ kind: 'idle' })

    const next: Errors = {}
    fields.forEach((f) => (next[f.id] = rules[f.id](value(f.id))))
    setErrors(next)
    const bad = fields.filter((f) => next[f.id])
    if (bad.length) {
      ;(form.elements.namedItem(bad[0].id) as HTMLElement).focus()
      setStatus({ kind: 'error', text: bad.length > 1 ? 'Please fix the highlighted fields.' : 'Please fix the highlighted field.' })
      return
    }
    if (!navigator.onLine) {
      setStatus({ kind: 'error', text: 'You seem to be offline. Check your internet connection and try again.' })
      return
    }

    const web = form.elements.namedItem('website') as HTMLInputElement
    if (web.value.trim() && !/^https?:\/\//i.test(web.value.trim())) web.value = 'https://' + web.value.trim()
    const name = value('name')

    const data = new FormData(form)
    data.append('access_key', site.web3formsKey)
    data.append('subject', subject)
    data.append('from_name', 'Coodflix website')
    if (service) data.append('service', service)
    data.append('page', location.pathname)

    setBusy(true)
    const ctl = new AbortController()
    const to = window.setTimeout(() => ctl.abort(), 15000)
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
        signal: ctl.signal,
      })
      const j = await r.json().catch(() => ({ success: false }))
      if (r.ok && j.success) {
        form.reset()
        setTried(false)
        setErrors({})
        setStatus({ kind: 'ok', first: name.split(' ')[0] })
        timers.current.push(
          window.setTimeout(() => {
            setStatus((s) => (s.kind === 'ok' ? { ...s, leaving: true } : s))
            timers.current.push(window.setTimeout(() => setStatus({ kind: 'idle' }), 400))
          }, 7000),
        )
        if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { form: 'audit', service })
      } else if (r.status === 429) {
        setStatus({ kind: 'error', text: 'Too many attempts. Please wait a minute and try again, or email ', mail: true })
      } else if (r.status >= 500) {
        setStatus({ kind: 'error', text: 'Our form service is having trouble right now. Please try again shortly, or email ', mail: true })
      } else {
        setStatus({ kind: 'error', text: "We couldn't send your request. Please try again, or email ", mail: true })
      }
    } catch (err) {
      setStatus({
        kind: 'error',
        mail: true,
        text:
          (err as Error).name === 'AbortError'
            ? 'This is taking too long. Please check your connection and try again, or email '
            : 'Could not connect. Please check your internet and try again, or email ',
      })
    } finally {
      clearTimeout(to)
      setBusy(false)
    }
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate>
      {fields.map((f) => {
        const err = errors[f.id]
        const common = {
          id: `f-${f.id}`,
          name: f.id,
          'aria-describedby': `f-${f.id}-e`,
          'aria-invalid': err ? true : tried || err === '' ? false : undefined,
          onInput: () => {
            if (tried || err) check(f.id)
            if (status.kind === 'error') setStatus({ kind: 'idle' })
          },
          onBlur: () => {
            if (value(f.id) || tried) check(f.id)
          },
        }
        return (
          <div className="fld" key={f.id}>
            <label htmlFor={`f-${f.id}`}>
              {f.label} {f.optional && <span className="opt">(optional)</span>}
            </label>
            {f.id === 'message' ? (
              <textarea {...common} maxLength={2000} />
            ) : f.id === 'email' ? (
              <input {...common} type="email" autoComplete="email" required />
            ) : f.id === 'website' ? (
              <input {...common} type="url" inputMode="url" placeholder="https://" />
            ) : (
              <input {...common} autoComplete="name" required />
            )}
            <p className="ferr" id={`f-${f.id}-e`}>{err}</p>
          </div>
        )
      })}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
      {/* mouseDown keeps focus in the field, so a blur error cannot shift the button away mid-click */}
      <button className="pill" type="submit" disabled={busy} onMouseDown={(e) => e.preventDefault()}>
        {busy ? (<><span className="spin" aria-hidden="true" />Sending...</>) : 'Get my free audit'}
      </button>
      <div
        id="fmsg"
        role="status"
        aria-live="polite"
        className={status.kind === 'error' ? 'err' : status.kind === 'ok' ? (status.leaving ? 'ok out' : 'ok') : ''}
      >
        {status.kind === 'error' && (
          <>
            {status.text}
            {status.mail && (<><a href={`mailto:${site.email}`}>{site.email}</a>.</>)}
          </>
        )}
        {status.kind === 'ok' && (
          <>
            <span className="tk" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <div>
              <strong>Thank you{status.first ? `, ${status.first}` : ''}!</strong>
              <span>Your request is in. We will reply within one working day.</span>
            </div>
          </>
        )}
      </div>
    </form>
  )
}
