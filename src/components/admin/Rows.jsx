'use client'
import Link from 'next/link'
import { OrderStatusBadge, EnquiryStatusBadge } from '@/components/admin/StatusBadge'
import { money, orderDueNow, isPayIn4 } from '@/lib/order'

export const shortDate = (iso) => (iso ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '—')
export const longDate = (iso) => (iso ? new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—')

const initials = (name) => String(name || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?'

// The one thing to do next for an order.
export function orderAction(order) {
  const id = encodeURIComponent(order.orderNumber)
  const s = order.status || 'pending'
  if (s === 'pending') return { label: 'Send payment details', href: `/admin/send-payment-email/?id=${id}`, primary: true }
  if (s === 'payment-confirmed') return { label: 'Verify payment', href: `/admin/payment-verified/?id=${id}`, primary: true }
  return { label: 'Open', href: `/admin/orders/${id}/`, primary: false }
}

export function OrderRow({ order, onDelete }) {
  const href = `/admin/orders/${encodeURIComponent(order.orderNumber)}/`
  const action = orderAction(order)
  return (
    <li className="row-card">
      <span className="avatar" aria-hidden="true">{initials(order.customerName)}</span>
      <div className="row-main">
        <Link href={href} className="row-title">{order.customerName || 'Unnamed customer'}</Link>
        <div className="row-meta"><span className="mono">{order.orderNumber}</span> · {shortDate(order.createdAt)}</div>
        <div className="row-tags">
          <OrderStatusBadge status={order.status} />
          <span className="tag">{order.paymentMethod || 'No method'}</span>
          {isPayIn4(order) ? <span className="tag">Pay in 4</span> : null}
        </div>
      </div>
      <div className="row-side">
        <div className="row-amount">{money(order.amountDue)}</div>
        {orderDueNow(order) !== Number(order.amountDue) ? <div className="row-sub">{money(orderDueNow(order))} now</div> : null}
        <div className="row-actions">
          <Link href={action.href} className={action.primary ? 'btn-primary small' : 'btn-sm'}>{action.label}</Link>
          {onDelete ? <button type="button" onClick={() => onDelete(order.orderNumber)} className="btn-danger" aria-label={`Delete order ${order.orderNumber}`}>Delete</button> : null}
        </div>
      </div>
    </li>
  )
}

export function EnquiryRow({ enquiry, onDelete }) {
  const id = encodeURIComponent(enquiry.id)
  const isNew = (enquiry.status || 'new') === 'new'
  return (
    <li className="row-card">
      <span className="avatar alt" aria-hidden="true">{initials(enquiry.name)}</span>
      <div className="row-main">
        <Link href={`/admin/enquiries/${id}/`} className="row-title">{enquiry.name || 'Website visitor'}</Link>
        <div className="row-meta">{enquiry.email || enquiry.phone || 'No contact'} · {shortDate(enquiry.createdAt)}</div>
        {enquiry.message ? <p className="row-preview">{enquiry.message}</p> : null}
        <div className="row-tags">
          <EnquiryStatusBadge status={enquiry.status} />
          <span className="tag cap">{enquiry.type}</span>
        </div>
      </div>
      <div className="row-side">
        <div className="row-actions">
          <Link href={isNew ? `/admin/reply-enquiry/?id=${id}` : `/admin/enquiries/${id}/`} className={isNew ? 'btn-primary small' : 'btn-sm'}>{isNew ? 'Reply' : 'Open'}</Link>
          {onDelete ? <button type="button" onClick={() => onDelete(enquiry.id)} className="btn-danger" aria-label={`Delete enquiry from ${enquiry.name}`}>Delete</button> : null}
        </div>
      </div>
    </li>
  )
}
