'use client'
import { useEffect, useState } from 'react'
import { useRecord } from '@/components/admin/useRecord'
import { OrderRow } from '@/components/admin/Rows'
import { ORDER_LABELS } from '@/components/admin/StatusBadge'

const EMPTY = []
const FILTERS = [{ id: 'all', label: 'All' }, ...Object.entries(ORDER_LABELS).map(([id, label]) => ({ id, label }))]

export default function OrdersPage() {
  const { data: orders, setData, loading, failed, passcode } = useRecord('/api/admin/orders', 'orders', EMPTY)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  // Dashboard tiles deep-link here with ?status=
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get('status')
    if (s && ORDER_LABELS[s]) setFilter(s)
  }, [])

  async function handleDelete(ref) {
    if (!window.confirm(`Delete order ${ref}? This cannot be undone.`)) return
    const res = await fetch(`/api/admin/orders/${encodeURIComponent(ref)}`, { method: 'DELETE', headers: { 'X-Admin-Passcode': passcode } })
    if (res.ok) setData((prev) => prev.filter((o) => o.orderNumber !== ref))
  }

  const q = query.trim().toLowerCase()
  const matches = (o, id) => id === 'all' || (o.status || 'pending') === id
  const shown = orders.filter((o) => matches(o, filter) && (!q || [o.orderNumber, o.customerName, o.customerEmail, o.paymentMethod].join(' ').toLowerCase().includes(q)))

  return (
    <div>
      <h1 className="admin-page-title">Orders</h1>
      {failed ? <div className="alert alert-error">Couldn’t load orders — refresh and try again.</div> : null}
      <input type="search" className="form-input search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, email, order number or method" aria-label="Search orders" />
      <div className="filter-pills" role="group" aria-label="Filter orders">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" onClick={() => setFilter(f.id)} className={`filter-pill${filter === f.id ? ' active' : ''}`} aria-pressed={filter === f.id}>
            {f.label} ({orders.filter((o) => matches(o, f.id)).length})
          </button>
        ))}
      </div>
      {shown.length ? (
        <ul className="row-list">{shown.map((o) => <OrderRow key={o.orderNumber} order={o} onDelete={handleDelete} />)}</ul>
      ) : (
        <div className="empty-state"><p>{loading ? 'Loading orders…' : orders.length ? 'No orders match.' : 'No orders yet — they appear here once customers check out.'}</p></div>
      )}
    </div>
  )
}
