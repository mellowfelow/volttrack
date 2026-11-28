'use client'
import { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { SITE } from '@/config/site'
import OrderProgress from '@/components/OrderProgress'
import { UploadIcon, CheckIcon } from '@/components/admin/icons'

const MAX_BYTES = 4 * 1024 * 1024
const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif']

function ConfirmPaymentForm() {
  const params = useSearchParams()
  const orderNumber = (params.get('id') || '').trim()

  const [file, setFile] = useState(null)
  const [thumb, setThumb] = useState('')
  const [note, setNote] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const email = SITE.reply.channels.email

  // Small preview so the customer can see they picked the right screenshot.
  useEffect(() => {
    if (!file) { setThumb(''); return }
    const url = URL.createObjectURL(file)
    setThumb(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  function pick(e) {
    const f = e.target.files?.[0] || null
    setError('')
    if (f && f.type && !OK_TYPES.includes(f.type.toLowerCase())) { setFile(null); setError('Please choose a JPG, PNG, WebP or HEIC screenshot.'); return }
    if (f && f.size > MAX_BYTES) { setFile(null); setError('That image is a little too large (4 MB max). Please try a smaller screenshot.'); return }
    setFile(f)
  }

  async function submit(e) {
    e.preventDefault()
    if (!orderNumber) { setError('This link is missing your order number — please use the link from your email.'); return }
    if (!file) { setError('Please choose a screenshot of your payment first.'); return }
    setSending(true)
    setError('')
    try {
      const form = new FormData()
      form.set('orderNumber', orderNumber)
      form.set('note', note)
      form.set('file', file)
      const res = await fetch('/api/order/confirm-payment/', { method: 'POST', body: form })
      const data = await res.json().catch(() => ({}))
      if (data.ok) setSent(true)
      else setError(data.error || 'The upload didn’t go through — please try again.')
    } catch {
      setError('The upload didn’t go through — please check your connection and try again.')
    }
    setSending(false)
  }

  return (
    <div className="pay-shell">
      <div className="pay-card">
        {sent ? (
          <>
            <div className="pay-success" role="status">
              <span className="pay-tick"><CheckIcon /></span>
              <h1>Thank you!</h1>
              <p>Your screenshot for order <strong>{orderNumber}</strong> reached us.</p>
            </div>
            <OrderProgress stage={2} />
            <p className="pay-text center">We’ll check that the payment has arrived and email you once it’s verified. There’s nothing else you need to do right now.</p>
            <div className="pay-actions"><Link href="/" className="pay-btn outline">Back to {SITE.name}</Link></div>
          </>
        ) : (
          <>
            <header className="pay-head">
              <h1>Share your payment screenshot</h1>
              <p>This helps us match your payment to your order quickly.</p>
              {orderNumber ? <p className="pay-order">Order <strong>{orderNumber}</strong></p> : null}
            </header>
            <OrderProgress stage={1} />
            <form onSubmit={submit} noValidate>
              <div className="pay-field" style={{ position: 'relative' }}>
                <span className="pay-field-title">Payment screenshot</span>
                <input id="screenshot" className="pay-file-input" type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" onChange={pick} />
                <label htmlFor="screenshot" className={`pay-drop${file ? ' has-file' : ''}`}>
                  {thumb && !/hei[cf]/i.test(file?.type || '') ? <img src={thumb} alt="Your selected screenshot" className="pay-thumb" /> : <UploadIcon />}
                  <span className="filename">{file ? file.name : 'Tap to choose a screenshot'}</span>
                  <span className="hint">{file ? 'Tap to choose a different one' : 'JPG, PNG, WebP or HEIC — up to 4 MB'}</span>
                </label>
              </div>

              <div className="pay-field">
                <label htmlFor="note">Anything we should know? <span>(optional)</span></label>
                <textarea id="note" value={note} onChange={(e) => setNote(e.target.value)} rows={3} maxLength={1000} placeholder="e.g. the name on the account you paid from" />
              </div>

              {error ? <p className="pay-error" role="alert">{error}</p> : null}

              <button type="submit" disabled={sending} className="pay-btn">
                {sending ? 'Uploading…' : 'Send my screenshot'}
              </button>
            </form>
          </>
        )}
        <p className="pay-note">Trouble uploading? Just email the screenshot to <a href={`mailto:${email}?subject=${encodeURIComponent(`Payment for ${orderNumber}`)}`}>{email}</a>.</p>
      </div>
    </div>
  )
}

export default function ConfirmPaymentPage() {
  return (
    <Suspense fallback={<div className="pay-shell" />}>
      <ConfirmPaymentForm />
    </Suspense>
  )
}
