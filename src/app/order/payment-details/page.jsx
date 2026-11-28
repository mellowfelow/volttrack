'use client'
import { Suspense, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { SITE } from '@/config/site'
import CopyField from '@/components/CopyField'
import OrderProgress from '@/components/OrderProgress'
import { copyText } from '@/lib/clipboard'
import { CopyIcon, CheckIcon } from '@/components/admin/icons'
import { money } from '@/lib/order'

const STAGE = { pending: 1, 'payment-sent': 1, 'payment-confirmed': 2, verified: 3 }

function PaymentDetailsView() {
  const params = useSearchParams()
  const orderNumber = (params.get('id') || '').trim()

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [waiting, setWaiting] = useState(false)
  const [copiedAll, setCopiedAll] = useState(false)
  const timer = useRef(null)

  useEffect(() => {
    if (!orderNumber) {
      setLoading(false)
      setError('This link is missing your order number — please use the link from your payment-details email.')
      return
    }
    let cancelled = false
    fetch(`/api/order/payment-details/?id=${encodeURIComponent(orderNumber)}`, { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (cancelled) return
        if (d.ok) setData(d)
        else { setError(d.error || 'We couldn’t find those payment details.'); setWaiting(!!d.pending) }
      })
      .catch(() => { if (!cancelled) setError('We couldn’t load your payment details — please check your connection and try again.') })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [orderNumber])

  async function copyAll() {
    const text = (data?.paymentDetails?.fields || []).map((f) => `${f.label}: ${f.value}`).join('\n')
    const ok = await copyText(text)
    setCopiedAll(ok)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopiedAll(false), 2200)
  }

  const email = SITE.reply.channels.email
  const pd = data?.paymentDetails
  const fields = pd?.fields || []
  const verified = data?.status === 'verified'
  const received = data?.status === 'payment-confirmed'

  return (
    <div className="pay-shell">
      <div className="pay-card">
        {loading ? <p className="pay-loading">Loading your payment details…</p> : null}

        {!loading && error ? (
          <div className="pay-state">
            <h1>{waiting ? 'Not quite ready yet' : 'We couldn’t open that link'}</h1>
            <p role="alert">{error}</p>
            <a className="pay-btn outline" href={`mailto:${email}`}>Email us</a>
          </div>
        ) : null}

        {!loading && data ? (
          <>
            <header className="pay-head">
              <h1>{verified ? 'You’re all paid' : received ? 'Thanks, we’re checking' : 'Your payment details'}</h1>
              <p>
                Hi {data.firstName} — {verified
                  ? 'your payment is verified. Thank you for your order.'
                  : received
                    ? 'we have your screenshot and will email you once the payment is verified.'
                    : `here’s everything you need to pay with ${data.methodLabel}. No rush — take it one step at a time.`}
              </p>
            </header>

            <OrderProgress stage={STAGE[data.status] ?? 1} />

            {verified ? null : (
              <>
                <div className="pay-hero">
                  <span className="pay-hero-label">{received ? 'Amount' : 'Amount due now'}</span>
                  <span className="pay-amount">{money(data.amountDue)}</span>
                  <span className="pay-hero-sub">
                    Order <strong>{data.orderNumber}</strong>
                    {data.payIn4 && data.amountDue < data.orderTotal ? ` · first of 4 instalments, order total ${money(data.orderTotal)}` : ''}
                  </span>
                </div>

                {pd.note ? (
                  <div className="pay-message">
                    <span>A note from the {SITE.name} team</span>
                    <p>{pd.note}</p>
                  </div>
                ) : null}

                {pd.opening ? <p className="pay-text">{pd.opening}</p> : null}

                <section aria-label={`Pay with ${data.methodLabel}`}>
                  <div className="pay-method">
                    <h2>Pay with {data.methodLabel}</h2>
                    <span>Tap a row to copy</span>
                  </div>
                  <div className="pay-fields">
                    {fields.map((f, i) => <CopyField key={`${f.label}-${i}`} label={f.label} value={f.value} />)}
                  </div>
                  {fields.length > 1 ? (
                    <button type="button" onClick={copyAll} className="pay-btn ghost">
                      {copiedAll ? <><CheckIcon /> Copied all details</> : <><CopyIcon /> Copy all details</>}
                    </button>
                  ) : null}
                </section>

                {pd.closing ? <p className="pay-text spaced">{pd.closing}</p> : null}

                {received ? null : (
                  <div className="pay-actions">
                    <Link href={`/order/confirm-payment/?id=${encodeURIComponent(data.orderNumber)}`} className="pay-btn">
                      I’ve paid — upload my screenshot
                    </Link>
                  </div>
                )}

                {data.terms?.length ? (
                  <div className="pay-info">
                    <h3>Good to know</h3>
                    <ul>{data.terms.map((t, i) => <li key={i}>{t}</li>)}</ul>
                  </div>
                ) : null}
              </>
            )}
          </>
        ) : null}

        <p className="pay-note">
          Not sure about something? We’re happy to help — <a href={`mailto:${email}?subject=${encodeURIComponent(`Order ${orderNumber}`)}`}>{email}</a>
          <br />Prices are estimates and may change due to import tariff conditions.
        </p>
      </div>
    </div>
  )
}

export default function PaymentDetailsPage() {
  return (
    <Suspense fallback={<div className="pay-shell" />}>
      <PaymentDetailsView />
    </Suspense>
  )
}
