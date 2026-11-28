'use client'
import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { EnquiryStatusBadge } from '@/components/admin/StatusBadge'
import { ArrowLeftIcon, CheckIcon } from '@/components/admin/icons'
import EmailPreview from '@/components/admin/EmailPreview'
import ConfirmSend from '@/components/admin/ConfirmSend'
import { useRecord, adminSend } from '@/components/admin/useRecord'
import { enquiryReplyEmail } from '@/lib/customerEmails'
import { replyTemplates } from '@/lib/replyTemplates'

function ReplyForm({ enquiry, setEnquiry, passcode }) {
  const [subject, setSubject] = useState(null)
  const [message, setMessage] = useState('')
  const [includeOriginal, setIncludeOriginal] = useState(true)
  const [confirming, setConfirming] = useState(false)
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState(null)

  const mail = enquiryReplyEmail({ enquiry, subject: subject ?? '', message: message || 'Your reply will appear here as you type.', includeOriginal })
  const detailHref = `/admin/enquiries/${encodeURIComponent(enquiry.id)}/`

  function insert(body) {
    setMessage((m) => (m.trim() ? `${m.trimEnd()}\n\n${body}` : body))
    setResult(null)
  }

  async function send() {
    setSending(true)
    const res = await adminSend('/api/admin/reply-enquiry', passcode, { enquiryId: enquiry.id, subject: mail.subject, message, includeOriginal })
    setSending(false)
    setConfirming(false)
    setResult(res)
    if (res.type === 'sent') {
      setEnquiry((en) => ({ ...en, status: 'replied' }))
      setMessage('')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="composer-page">
      <Link href={detailHref} className="back-link"><ArrowLeftIcon /> Back to enquiry</Link>
      <div className="detail-header">
        <h1>Reply to {enquiry.name || 'enquiry'}</h1>
        <p className="detail-meta">{enquiry.email || 'No email address'} · <span className="cap">{enquiry.type}</span> <EnquiryStatusBadge status={enquiry.status} /></p>
      </div>

      {result?.type === 'sent' ? (
        <div className="success-box" role="status">
          <CheckIcon />
          <p>Reply sent to {enquiry.email}.</p>
          <div className="success-actions">
            <Link href="/admin/enquiries/" className="btn-sm">All enquiries</Link>
            <Link href={detailHref} className="btn-sm">Back to enquiry</Link>
          </div>
        </div>
      ) : null}

      <div className="composer">
        <div className="composer-edit">
          <section className="panel">
            <h2>Their message</h2>
            <p className="quoted">{enquiry.message || 'No message text.'}</p>
          </section>

          <section className="panel">
            <h2>Your reply</h2>
            <p className="panel-sub">Quick starts — each one adds text you can edit.</p>
            <div className="template-row">
              {replyTemplates().map((t) => (
                <button key={t.id} type="button" className="filter-pill" onClick={() => insert(t.body)}>{t.label}</button>
              ))}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="subject">Subject</label>
              <input id="subject" className="form-input" value={subject ?? mail.subject} onChange={(e) => setSubject(e.target.value)} />
            </div>
            <div className="form-group tight">
              <label className="form-label" htmlFor="message">Message</label>
              <textarea id="message" data-follow="Hi " className="form-textarea" rows={11} value={message} onChange={(e) => { setMessage(e.target.value); setResult(null) }} placeholder="Type your reply. Leave a blank line between paragraphs." />
              <p className="hint">“Hi {'{first name}'}” and your sign-off are added for you.</p>
            </div>
            <label className="check-row">
              <input type="checkbox" checked={includeOriginal} onChange={(e) => setIncludeOriginal(e.target.checked)} />
              <span>Quote their message under your reply</span>
            </label>
          </section>

          <div className="send-bar">
            {result?.type === 'warn' || result?.type === 'error' ? <div className={`alert alert-${result.type === 'warn' ? 'warning' : 'error'}`} role="alert">{result.text}</div> : null}
            <button type="button" className="btn-primary btn-block" disabled={sending || !message.trim() || !enquiry.email} onClick={() => setConfirming(true)}>
              Review and send
            </button>
          </div>
        </div>
        <EmailPreview mail={mail} to={enquiry.email} />
      </div>

      <ConfirmSend
        open={confirming}
        title="Send this reply?"
        busy={sending}
        confirmLabel="Send reply"
        onCancel={() => setConfirming(false)}
        onConfirm={send}
        rows={[{ label: 'To', value: enquiry.email }, { label: 'Subject', value: mail.subject }]}
      />
    </div>
  )
}

function Loader() {
  const id = useSearchParams().get('id') || ''
  const { data: enquiry, setData, loading, failed, passcode } = useRecord(id ? `/api/admin/enquiries/${encodeURIComponent(id)}` : '', 'enquiry')
  if (loading) return <p className="loading">Loading enquiry…</p>
  if (!enquiry) {
    return (
      <div className="empty-state">
        <p>{failed ? 'Couldn’t load the enquiry — refresh and try again.' : id ? 'Enquiry not found.' : 'Open this page from an enquiry.'}</p>
        <Link href="/admin/enquiries/" className="btn-sm">Back to enquiries</Link>
      </div>
    )
  }
  return <ReplyForm enquiry={enquiry} setEnquiry={setData} passcode={passcode} />
}

export default function ReplyEnquiryPage() {
  return (
    <Suspense fallback={<p className="loading">Loading…</p>}>
      <Loader />
    </Suspense>
  )
}
