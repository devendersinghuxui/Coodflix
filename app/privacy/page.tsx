import { pageMeta } from '@/lib/meta'
import { site } from '@/lib/site'

export const metadata = pageMeta({
  title: 'Privacy Policy',
  description: 'How Coodflix Studio collects, uses and protects your information when you visit coodflix.com or contact us.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <span className="eyebrow">Legal</span>
          <h1>Privacy policy</h1>
          <p className="sub">Last updated 11 December 2026</p>
        </div>
      </section>
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap legal">
          <p>
            This policy explains what information Coodflix Studio (&quot;Coodflix&quot;, &quot;we&quot;, &quot;us&quot;) collects when you visit
            coodflix.com or contact us, how we use it, and the choices you have. Coodflix is run by {site.founder}. If you have any
            questions, email <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>

          <h2>Information you give us</h2>
          <p>When you fill in a form on this site, we collect the details you enter:</p>
          <ul>
            <li>Your name and email address</li>
            <li>Your website address, if you add it</li>
            <li>Your message, and the page and service you contacted us about</li>
          </ul>
          <p>
            Forms are sent through Web3Forms, a form delivery service, which passes your message to our email inbox. If you email us
            or message us on WhatsApp, we receive the details you choose to share there.
          </p>

          <h2>Information collected automatically</h2>
          <p>
            Our hosting provider, Vercel, keeps standard technical logs such as IP address, browser type and pages requested, to run
            and secure the site.
          </p>
          <p>
            If you accept analytics, we use Google Analytics to understand how visitors find and use the site, for example which pages
            are popular and where visitors come from. Google Analytics uses cookies to do this. If you decline, or do not choose, Google
            Analytics is not loaded. Your choice is saved in your browser so we do not ask again, and you can change it by clearing your
            browser&apos;s site data for coodflix.com.
          </p>

          <h2>How we use your information</h2>
          <ul>
            <li>To reply to your request and send the audit or quote you asked for</li>
            <li>To discuss and deliver a project if you become a client</li>
            <li>To understand and improve how the website performs, if you accepted analytics</li>
          </ul>
          <p>We do not sell your information, and we do not add you to a mailing list without your permission.</p>

          <h2>Who we share it with</h2>
          <p>We share information only with the services that help us run this website and reply to you:</p>
          <ul>
            <li>Web3Forms, to deliver form messages</li>
            <li>Vercel, to host the website</li>
            <li>Google, for analytics if you accept it, and for email</li>
            <li>WhatsApp (Meta), if you choose to message us there</li>
          </ul>
          <p>These providers may process data outside your country. We may also share information if required by law.</p>

          <h2>How long we keep it</h2>
          <p>
            We keep inquiry emails for as long as needed to respond and follow up, and project records for as long as needed for the
            project, accounting and legal reasons. You can ask us to delete your messages at any time.
          </p>

          <h2>Your choices and rights</h2>
          <p>
            Depending on where you live, you may have the right to access, correct or delete the personal information we hold about you,
            or to object to how we use it. To make a request, email <a href={`mailto:${site.email}`}>{site.email}</a>. We will reply
            within 30 days.
          </p>

          <h2>Children</h2>
          <p>This website is for businesses and is not aimed at children. We do not knowingly collect information from children.</p>

          <h2>Changes to this policy</h2>
          <p>If we change this policy, we will update the date at the top of this page.</p>
        </div>
      </section>
    </>
  )
}
