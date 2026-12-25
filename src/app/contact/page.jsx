import { SITE, CHAT } from '@/config/site'
import Breadcrumbs from '@/components/Breadcrumbs'
import WebForm from '@/components/WebForm'
import { buildMetadata, url, JsonLd } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Contact VoltTrack',
  description: 'Contact VoltTrack for honest electric dirt bike advice, orders, financing questions or aftercare. US support Mon–Sat 9am–6pm ET.',
  path: '/contact/',
})

const waChannel = CHAT.channels.find((c) => c.type === 'whatsapp')
const waHref = waChannel
  ? `https://wa.me/${waChannel.value.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`[${SITE.name}] Hi, I have a question about `)}`
  : null

export default function ContactPage() {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact VoltTrack',
    url: url('/contact/'),
  }
  return (
    <>
      <Breadcrumbs items={[{ name: 'Contact', href: '/contact/' }]} />
      <JsonLd data={ld} />
      <section className="section" style={{ paddingTop: 8 }}>
        <div className="container">
          <div className="grid cols-2" style={{ alignItems: 'start' }}>
            <div className="prose">
              <h1>Contact VoltTrack</h1>
              <p className="lead">
                Tell us your rider, terrain and budget and we&rsquo;ll recommend the right bike —
                honestly. Questions about orders, financing or aftercare are welcome too.
              </p>

              <div className="contact-cards">
                <a href={`tel:${SITE.phone}`} className="contact-card">
                  <span className="contact-card-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </span>
                  <span>
                    <strong>Call Us</strong>
                    <span className="contact-card-detail">{SITE.phoneDisplay}</span>
                  </span>
                </a>

                {waHref && (
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="contact-card contact-card--wa">
                    <span className="contact-card-icon">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                    </span>
                    <span>
                      <strong>WhatsApp</strong>
                      <span className="contact-card-detail">{SITE.phoneDisplay}</span>
                    </span>
                  </a>
                )}

                <a href={`mailto:${SITE.email}`} className="contact-card">
                  <span className="contact-card-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  </span>
                  <span>
                    <strong>Email</strong>
                    <span className="contact-card-detail">{SITE.email}</span>
                  </span>
                </a>
              </div>

              <p className="muted" style={{ marginTop: 16 }}>
                Support hours: {SITE.supportHours}
              </p>
            </div>
            <div className="card"><div className="card-body">
              <WebForm subject="VoltTrack — Contact / Enquiry" thankYou="/thank-you-contact/">
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" required autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" />
                </div>
                <div className="field">
                  <label htmlFor="interest">Which bike or category?</label>
                  <input id="interest" name="interest" placeholder="e.g. Sur-Ron Light Bee X, kids bikes…" />
                </div>
                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows={5} required></textarea>
                </div>
              </WebForm>
            </div></div>
          </div>
        </div>
      </section>
    </>
  )
}
