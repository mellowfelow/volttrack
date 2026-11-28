'use client'
import { useState } from 'react'
import { useRecord } from '@/components/admin/useRecord'
import { EnquiryRow } from '@/components/admin/Rows'

const EMPTY = []
const FILTERS = [
  { id: 'all', label: 'All', test: () => true },
  { id: 'new', label: 'New', test: (e) => (e.status || 'new') === 'new' },
  { id: 'replied', label: 'Replied', test: (e) => e.status === 'replied' },
  { id: 'contact', label: 'Contact', test: (e) => e.type === 'contact' },
  { id: 'wholesale', label: 'Wholesale', test: (e) => e.type === 'wholesale' || e.type === 'bulk' },
]

export default function EnquiriesPage() {
  const { data: enquiries, setData, loading, failed, passcode } = useRecord('/api/admin/enquiries', 'enquiries', EMPTY)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  async function handleDelete(id) {
    if (!window.confirm('Delete this enquiry? This cannot be undone.')) return
    const res = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, { method: 'DELETE', headers: { 'X-Admin-Passcode': passcode } })
    if (res.ok) setData((prev) => prev.filter((e) => e.id !== id))
  }

  const active = FILTERS.find((f) => f.id === filter) || FILTERS[0]
  const q = query.trim().toLowerCase()
  const shown = enquiries.filter((e) => active.test(e) && (!q || [e.name, e.email, e.message].join(' ').toLowerCase().includes(q)))

  return (
    <div>
      <h1 className="admin-page-title">Enquiries</h1>
      {failed ? <div className="alert alert-error">Couldn’t load enquiries — refresh and try again.</div> : null}
      <input type="search" className="form-input search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, email or message" aria-label="Search enquiries" />
      <div className="filter-pills" role="group" aria-label="Filter enquiries">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" onClick={() => setFilter(f.id)} className={`filter-pill${filter === f.id ? ' active' : ''}`} aria-pressed={filter === f.id}>
            {f.label} ({enquiries.filter(f.test).length})
          </button>
        ))}
      </div>
      {shown.length ? (
        <ul className="row-list">{shown.map((e) => <EnquiryRow key={e.id} enquiry={e} onDelete={handleDelete} />)}</ul>
      ) : (
        <div className="empty-state"><p>{loading ? 'Loading enquiries…' : enquiries.length ? 'No enquiries match.' : 'No enquiries yet.'}</p></div>
      )}
    </div>
  )
}
