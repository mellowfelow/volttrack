'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/admin/', label: 'Today', also: [] },
  { href: '/admin/orders/', label: 'Orders', also: ['/admin/send-payment-email/', '/admin/payment-verified/'] },
  { href: '/admin/enquiries/', label: 'Enquiries', also: ['/admin/reply-enquiry/'] },
]

export default function AdminNav({ onSignOut }) {
  const pathname = (usePathname() || '').replace(/\/?$/, '/')
  return (
    <nav className="admin-nav" aria-label="Admin">
      <Link href="/admin/" className="brand">Volt<span>Track</span><em>Reply portal</em></Link>
      {LINKS.map((l) => {
        const active = l.href === '/admin/' ? pathname === '/admin/' : [l.href, ...l.also].some((p) => pathname.startsWith(p))
        return (
          <Link key={l.href} href={l.href} className={active ? 'active' : undefined} aria-current={active ? 'page' : undefined}>
            {l.label}
          </Link>
        )
      })}
      <span style={{ flex: 1 }} />
      <button type="button" onClick={onSignOut} className="logout-btn">Sign out</button>
    </nav>
  )
}
