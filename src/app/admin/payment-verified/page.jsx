'use client'
import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { OrderStatusBadge } from '@/components/admin/StatusBadge'
import { ArrowLeftIcon, CheckIcon } from '@/components/admin/icons'
import EmailPreview from '@/components/admin/EmailPreview'
import ConfirmSend from '@/components/admin/ConfirmSend'
import { useRecord, adminSend } from '@/components/admin/useRecord'
import { paymentVerifiedEmail, defaultVerifiedMessage } from '@/lib/customerEmails'
import { money, orderDueNow } from '@/lib/order'

function Receipt({ order, setOrder, passcode }) {
  const [amountText, setAmountText] = useState(String(order.paymentDetails?.dueNow ?? orderDueNow(order)))
  const [message, setMessage] = useState(() => defaultVerifiedMessage(order))
  const [subject, setSubject] = useState(null)
  const [confirming, setConfirming] = useState(false)
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState(null)

  const amount = Number(amountText)
  const valid = Number.isFinite(amount) && amount > 0
  const mail = paymentVerifiedEmail({ order, amount: valid ? amount : 0, message, subject: subject ?? '' })
  const orderHref = `/admin/orders/${encodeURIComponent(order.orderNumber)}/`

  async function submit(sendEmail) {
    if (!sendEmail && !window.confirm('Mark this payment as verified without emailing the customer?')) return
    setSending(true)
    const res = await adminSend('/api/admin/payment-verified', passcode, {
      orderId: order.orderNumber, amount, message, subject: mail.subject, sendEmail,
    })
    setSending(false)
    setConfirming(false)
    setResult(res)
    if (res.type === 'sent' || res.type === 'skipped') {
      setOrder((o) => ({ ...o, status: 'verified' }))
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const done = result?.type === 'sent' || result?.type === 'skipped'

  return (
    <div className="composer-page">
      <Link href={orderHref} className="back-link"><ArrowLeftIcon /> Back to order</Link>
      <div className="detail-header">
        <h1>Confirm payment received</h1>
        <p className="detail-meta">
          <strong>{order.orderNumber}</strong> · {order.customerName} · {money(order.amountDue)} <OrderStatusBadge status={order.status} />
        </p>
      </div>

      <div className="alert alert-info">Only confirm once you can see the money in your account. A screenshot alone is not proof of payment.</div>

      {done ? (
        <div className="success-box" role="status">
          <CheckIcon />
          <p>{result.type === 'sent' ? `Receipt sent to ${order.customerEmail}.` : 'Marked as verified. No email was sent.'}</p>
          <div className="success-actions">
            <Link href={orderHref} className="btn-sm">Back to order</Link>
            <Link href="/admin/orders/" className="btn-sm">All orders</Link>
          </div>
        </div>
      ) : null}

      <div className="composer">
        <div className="composer-edit">
          <section className="panel">
            <div className="form-group">
              <label className="form-label" htmlFor="amount">Amount you received (USD)</label>
              <input id="amount" data-follow="Payment received" className="form-input amount-input" type="number" inputMode="decimal" min="0" step="0.01" value={amountText} onChange={(e) => setAmountText(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="subject">Subject</label>
              <input id="subject" className="form-input" value={subject ?? mail.subject} onChange={(e) => setSubject(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="message">Message</label>
              <textarea id="message" data-follow="Payment received" className="form-textarea" rows={6} value={message} onChange={(e) => setMessage(e.target.value)} />
              <p className="hint">The greeting, amount, order summary and sign-off are added for you.</p>
            </div>
          </section>

          <div className="send-bar">
            {result?.type === 'warn' || result?.type === 'error' ? <div className={`alert alert-${result.type === 'warn' ? 'warning' : 'error'}`} role="alert">{result.text}</div> : null}
            <button type="button" className="btn-primary btn-block" disabled={sending || !valid || !message.trim() || !order.customerEmail} onClick={() => setConfirming(true)}>
              Review and send receipt
            </button>
            <button type="button" className="btn-ghost-a btn-block" disabled={sending || !valid} onClick={() => submit(false)}>
              Mark verified without email
            </button>
          </div>
        </div>
        <EmailPreview mail={mail} to={order.customerEmail} />
      </div>

      <ConfirmSend
        open={confirming}
        title="Send this receipt?"
        busy={sending}
        confirmLabel="Send receipt"
        onCancel={() => setConfirming(false)}
        onConfirm={() => submit(true)}
        rows={[
          { label: 'To', value: order.customerEmail },
          { label: 'Amount', value: money(valid ? amount : 0) },
          { label: 'Subject', value: mail.subject },
        ]}
      />
    </div>
  )
}

function Loader() {
  const orderId = useSearchParams().get('id') || ''
  const { data: order, setData, loading, failed, passcode } = useRecord(orderId ? `/api/admin/orders/${encodeURIComponent(orderId)}` : '', 'order')
  if (loading) return <p className="loading">Loading order…</p>
  if (!order) {
    return (
      <div className="empty-state">
        <p>{failed ? 'Couldn’t load the order — refresh and try again.' : 'Order not found.'}</p>
        <Link href="/admin/orders/" className="btn-sm">Back to orders</Link>
      </div>
    )
  }
  return <Receipt order={order} setOrder={setData} passcode={passcode} />
}

export default function PaymentVerifiedPage() {
  return (
    <Suspense fallback={<p className="loading">Loading…</p>}>
      <Loader />
    </Suspense>
  )
}
