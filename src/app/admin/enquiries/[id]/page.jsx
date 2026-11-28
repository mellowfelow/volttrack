'use client'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { EnquiryStatusBadge } from '@/components/admin/StatusBadge'
import { ArrowLeftIcon } from '@/components/admin/icons'
import { useRecord } from '@/components/admin/useRecord'
import { longDate } from '@/components/admin/Rows'

const titleCase = (s) => String(s).replace(/[_-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

export default function EnquiryDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const { data: enquiry, loading, failed, passcode } = useRecord(id ? `/api/admin/enquiries/${encodeURIComponent(id)}` : '', 'enquiry')

  async function handleDelete() {
    if (!window.confirm('Delete this enquiry? This cannot be undone.')) return
    const res = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, { method: 'DELETE', headers: { 'X-Admin-Passcode': passcode } })
    if (res.ok) router.push('/admin/enquiries/')
  }

  if (loading) return <p className="loading">Loading enquiry…</p>
  if (!enquiry) {
    return (
      <div className="empty-state">
        <p>{failed ? 'Couldn’t load the enquiry — refresh and try again.' : 'Enquiry not found.'}</p>
        <Link href="/admin/enquiries/" className="btn-sm">Back to enquiries</Link>
      </div>
    )
  }

  const meta = Object.entries(enquiry.meta || {})

  return (
    <div className="narrow">
      <Link href="/admin/enquiries/" className="back-link"><ArrowLeftIcon /> All enquiries</Link>
      <div className="detail-header split">
        <div>
          <h1>{enquiry.name || 'Website visitor'}</h1>
          <p className="detail-meta"><span className="cap">{enquiry.type}</span> · {longDate(enquiry.createdAt)} <EnquiryStatusBadge status={enquiry.status} /></p>
        </div>
        <button type="button" onClick={handleDelete} className="btn-danger">Delete enquiry</button>
      </div>

      <div className="next-actions">
        <Link href={`/admin/reply-enquiry/?id=${encodeURIComponent(enquiry.id)}`} className="btn-primary">
          {enquiry.status === 'replied' ? 'Send another reply' : 'Reply'}
        </Link>
      </div>

      <section className="panel">
        <h2>Message</h2>
        <p className="quoted">{enquiry.message || 'No message text.'}</p>
      </section>

      <section className="panel">
        <h2>Contact</h2>
        <p>{enquiry.email || 'No email'}</p>
        {enquiry.phone ? <p><a href={`tel:${enquiry.phone}`}>{enquiry.phone}</a></p> : null}
        {meta.map(([k, v]) => <p key={k} className="muted"><strong>{titleCase(k)}:</strong> {String(v)}</p>)}
      </section>

      {(enquiry.replies || []).length ? (
        <section className="panel">
          <h2>Your replies</h2>
          {[...enquiry.replies].reverse().map((r, i) => (
            <div key={i} className="past-reply">
              <p className="muted">{longDate(r.sentAt)} · {r.subject}</p>
              <p className="pre">{r.message}</p>
            </div>
          ))}
        </section>
      ) : null}
    </div>
  )
}
