'use client'

export default function BeforeAfter() {
  const setCut = (v: number) =>
    document.getElementById('cutbox')?.style.setProperty('--cut', `${100 - v}%`)

  return (
    <div className="cutwrap" id="cutwrap">
      <div className="cutbox" id="cutbox" style={{ ['--cut' as string]: '12%' }}>
        <div className="scene old" aria-hidden="true">
          <div className="ot">Welcome to Our Website!!!</div>
          <p>
            We are a family owned company serving the area since many years. Please click the links below to learn
            more about our services, our history, our team and our contact information page...
          </p>
          <div className="om"><span>Home</span><span>About Us</span><span>Gallery</span><span>Links</span><span>Guestbook</span></div>
          <div className="oi" />
        </div>
        <div className="scene new" aria-hidden="true">
          <div>
            <b>Moving day, sorted.</b>
            <p>Careful crews, fixed prices, booked in two minutes.</p>
            <div className="nb"><i>Get a quote</i><i>Call now</i></div>
          </div>
          <div className="ni" />
        </div>
        <div className="splice" />
      </div>
      <div className="cutctl">
        <label htmlFor="cutr">Before</label>
        <input
          id="cutr"
          type="range"
          min={0}
          max={100}
          defaultValue={88}
          aria-label="Compare before and after"
          onInput={(e) => setCut(+e.currentTarget.value)}
        />
        <span>After</span>
      </div>
    </div>
  )
}
