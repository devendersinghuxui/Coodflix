import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="phero" style={{ paddingBottom: 'clamp(80px,10vw,140px)' }}>
      <div className="wrap">
        <span className="eyebrow">404</span>
        <h1>This page could not be found.</h1>
        <p className="sub">It may have moved. Try one of these instead.</p>
        <div className="acts">
          <Link className="pill" href="/">Go to the homepage</Link>
          <Link className="more" href="/services">Services</Link>
          <Link className="more" href="/blog">Blog</Link>
        </div>
      </div>
    </section>
  )
}
