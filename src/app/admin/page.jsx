'use client'
import Link from 'next/link'
import { useRecord } from '@/components/admin/useRecord'
import { OrderRow, EnquiryRow } from '@/components/admin/Rows'

const EMPTY = []

export default function AdminDashboard() {
  const o = useRecord('/api/admin/orders', 'orders', EMPTY)
  const e = useRecord('/api/admin/enquiries', 'enquiries', EMPTY)
  const orders = o.data
  const enquiries = e.data

  const needDetails = orders.filter((x) => (x.status || 'pending') === 'pending')
  const toVerify = orders.filter((x) => x.status === 'payment-confirmed')
  const awaiting = orders.filter((x) => x.status === 'payment-sent')
  const newEnquiries = enquiries.filter((x) => (x.status || 'new') === 'new')
  const todo = [...toVerify, ...needDetails]

  const stats = [
    { label: 'Need payment details', n: needDetails.length, href: '/admin/orders/?status=pending', tone: 'amber' },
    { label: 'Screenshots to verify', n: toVerify.length, href: '/admin/orders/?status=payment-confirmed', tone: 'blue' },
    { label: 'Awaiting payment', n: awaiting.length, href: '/admin/orders/?status=payment-sent', tone: 'slate' },
    { label: 'New enquiries', n: newEnquiries.length, href: '/admin/enquiries/', tone: 'green' },
  ]
  const loading = o.loading || e.loading

  return (
    <div>
      <h1 className="admin-page-title">Today</h1>
      <p className="page-sub">What needs your attention.</p>
      {o.failed || e.failed ? <div className="alert alert-error">Couldn’t load everything — refresh and try again.</div> : null}

      <div className="stat-grid">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className={`stat-card tone-${s.tone}`}>
            <div className="number">{loading ? '–' : s.n}</div>
            <div className="label">{s.label}</div>
          </Link>
        ))}
      </div>

      <div className="a-head">
        <h2 className="section-title">Orders waiting on you</h2>
        <Link href="/admin/orders/">All orders ({orders.length}) →</Link>
      </div>
      {todo.length ? (
        <ul className="row-list">{todo.slice(0, 8).map((x) => <OrderRow key={x.orderNumber} order={x} />)}</ul>
      ) : (
        <div className="empty-state"><p>{loading ? 'Loading…' : 'You’re all caught up on orders.'}</p></div>
      )}

      <div className="a-head">
        <h2 className="section-title">New enquiries</h2>
        <Link href="/admin/enquiries/">All enquiries ({enquiries.length}) →</Link>
      </div>
      {newEnquiries.length ? (
        <ul className="row-list">{newEnquiries.slice(0, 5).map((x) => <EnquiryRow key={x.id} enquiry={x} />)}</ul>
      ) : (
        <div className="empty-state"><p>{loading ? 'Loading…' : 'No unanswered enquiries.'}</p></div>
      )}
    </div>
  )
}
