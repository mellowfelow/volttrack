'use client'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { OrderStatusBadge } from '@/components/admin/StatusBadge'
import { ArrowLeftIcon, CheckIcon } from '@/components/admin/icons'
import { useRecord } from '@/components/admin/useRecord'
import { longDate } from '@/components/admin/Rows'
import { money, methodName, orderMethod, orderDueNow, isPayIn4, isFreightOrder } from '@/lib/order'

function timeline(order) {
  const s = order.status || 'pending'
  const paidProof = s === 'payment-confirmed' || !!order.paymentConfirmedAt
  const verified = s === 'verified'
  return [
    { label: 'Order placed', at: order.createdAt, done: true },
    { label: 'Payment details sent', at: order.paymentSentAt || (order.paymentDetails?.auto ? order.createdAt : ''), done: s !== 'pending' },
    { label: 'Screenshot received', at: order.paymentConfirmedAt, done: paidProof },
    { label: 'Payment verified', at: order.verifiedAt, done: verified },
  ]
}

export default function OrderDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const { data: order, loading, failed, passcode } = useRecord(id ? `/api/admin/orders/${encodeURIComponent(id)}` : '', 'order')

  async function handleDelete() {
    if (!window.confirm(`Delete order ${id}? This cannot be undone.`)) return
    const res = await fetch(`/api/admin/orders/${encodeURIComponent(id)}`, { method: 'DELETE', headers: { 'X-Admin-Passcode': passcode } })
    if (res.ok) router.push('/admin/orders/')
  }

  if (loading) return <p className="loading">Loading order…</p>
  if (!order) {
    return (
      <div className="empty-state">
        <p>{failed ? 'Couldn’t load the order — refresh and try again.' : 'Order not found.'}</p>
        <Link href="/admin/orders/" className="btn-sm">Back to orders</Link>
      </div>
    )
  }

  const ref = encodeURIComponent(order.orderNumber)
  const sent = order.paymentDetails
  const status = order.status || 'pending'
  const dueNow = sent?.dueNow ?? orderDueNow(order)
  const sendHref = `/admin/send-payment-email/?id=${ref}`
  const verifyHref = `/admin/payment-verified/?id=${ref}`
  const customerPageHref = `/order/payment-details/?id=${ref}`

  return (
    <div>
      <Link href="/admin/orders/" className="back-link"><ArrowLeftIcon /> All orders</Link>
      <div className="detail-header split">
        <div>
          <h1>{order.customerName || 'Order'}</h1>
          <p className="detail-meta"><strong>{order.orderNumber}</strong> · {longDate(order.createdAt)} <OrderStatusBadge status={status} /></p>
        </div>
        <button type="button" onClick={handleDelete} className="btn-danger">Delete order</button>
      </div>

      <ol className="timeline">
        {timeline(order).map((t) => (
          <li key={t.label} className={t.done ? 'done' : ''}>
            <span className="dot" aria-hidden="true">{t.done ? <CheckIcon /> : null}</span>
            <span className="t-label">{t.label}</span>
            <span className="t-time">{t.done && t.at ? longDate(t.at) : t.done ? '' : 'Not yet'}</span>
          </li>
        ))}
      </ol>

      {status === 'payment-confirmed' ? (
        <div className="alert alert-info">The customer uploaded a payment screenshot (it was emailed to you). Check the money has arrived before dispatching.</div>
      ) : null}
      {isFreightOrder(order) ? <div className="alert alert-warning">This order includes a freight item — quote delivery before payment.</div> : null}

      <div className="next-actions">
        {status === 'payment-confirmed' || status === 'payment-sent' ? (
          <Link href={verifyHref} className={status === 'payment-confirmed' ? 'btn-primary' : 'btn-ghost-a'}>Confirm payment received</Link>
        ) : null}
        {status !== 'verified' ? (
          <Link href={sendHref} className={status === 'pending' ? 'btn-primary' : 'btn-ghost-a'}>{status === 'pending' ? 'Send payment details' : 'Resend payment details'}</Link>
        ) : null}
        {order.customerEmail ? <a className="btn-ghost-a" href={`mailto:${order.customerEmail}?subject=${encodeURIComponent(`Order ${order.orderNumber}`)}`}>Email customer</a> : null}
      </div>

      <div className="detail-grid">
        <section className="panel">
          <h2>Customer</h2>
          <p><strong>{order.customerName || '—'}</strong></p>
          <p>{order.customerEmail || 'No email'}</p>
          {order.customerPhone ? <p><a href={`tel:${order.customerPhone}`}>{order.customerPhone}</a></p> : null}
          {order.address ? <p className="muted pre">{order.address}</p> : null}
        </section>
        <section className="panel">
          <h2>Payment</h2>
          <p><strong>{order.paymentMethod || '—'}</strong></p>
          <p className="muted">{isPayIn4(order) ? 'Pay in 4' : 'Pay in full'}</p>
          <p className="big-amount">{money(order.amountDue)}</p>
          {Number(dueNow) !== Number(order.amountDue) ? <p><strong>Due now: {money(dueNow)}</strong></p> : null}
          {order.subtotal != null && Number(order.subtotal) !== Number(order.amountDue) ? <p className="muted">Subtotal before discounts: {money(order.subtotal)}</p> : null}
          {order.verifiedAmount ? <p className="muted">Received: {money(order.verifiedAmount)}</p> : null}
        </section>
      </div>

      <section className="panel">
        <h2>Items</h2>
        {(order.items || []).map((item, i) => (
          <div key={i} className="item-row"><span>{item.quantity} × {item.name}</span><strong>{item.price}</strong></div>
        ))}
      </section>

      {order.notes ? <section className="panel"><h2>Customer notes</h2><p className="pre">{order.notes}</p></section> : null}

      {sent?.fields?.length ? (
        <section className="panel">
          <h2>{sent.auto ? 'Crypto wallets shown at checkout (and emailed)' : `Payment details prepared — ${methodName(sent.methodId || orderMethod(order).id, order, sent.methodLabel)}`}</h2>
          {status === 'pending' ? <div className="alert alert-warning">These were saved but the email did not go out. Open “Send payment details” to try again.</div> : null}
          <dl className="pay-preview">
            {sent.fields.map((f, i) => (
              <div key={`${f.label}-${i}`} className="pay-preview-row"><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
          {sent.note ? <p className="muted pre">Your note: {sent.note}</p> : null}
          <p className="hint"><a href={customerPageHref} target="_blank" rel="noopener noreferrer">See the customer’s payment page ↗</a></p>
        </section>
      ) : null}
    </div>
  )
}
