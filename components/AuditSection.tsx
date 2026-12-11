import AuditForm from './AuditForm'
import { site } from '@/lib/site'

export default function AuditSection({
  title = 'Is your website losing customers?',
  lead = 'Send us your link. We will reply with three clear fixes to get more calls and leads. Free, with no obligation.',
  service,
  subject,
  plain = false,
}: {
  title?: string
  lead?: string
  service?: string
  subject?: string
  plain?: boolean
}) {
  return (
    <section className={`band cta ${plain ? 'plain' : 'alt'}`} id="audit" aria-labelledby="ah">
      <div className="wrap in">
        <div>
          <h2 id="ah">{title}</h2>
          <p className="lead">{lead}</p>
          <p className="mail">
            Prefer email? <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <AuditForm service={service} subject={subject} />
      </div>
    </section>
  )
}
