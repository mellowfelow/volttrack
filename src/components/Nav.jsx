'use client'
import { useState } from 'react'
import Link from 'next/link'
import { SITE, CATEGORIES, BRANDS } from '@/config/site'
import CartCount from '@/components/CartCount'
import AnnounceBar from '@/components/AnnounceBar'

function ChevronDown() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 2 }}>
      <path d="M2.5 3.75 5 6.25l2.5-2.5"/>
    </svg>
  )
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <AnnounceBar />
      <div className="container">
        <nav className="nav" aria-label="Primary">
          <Link href="/" className="brand-logo">
            <svg className="brand-bolt" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            {SITE.name}
          </Link>
          <div className="nav-links">
            <div className="nav-item">
              <Link href="/shop/">Shop <ChevronDown /></Link>
              <div className="nav-menu" role="menu" aria-label="Shop by category">
                {CATEGORIES.filter((c) => !c.parent).map((c) => (
                  <Link key={c.slug} href={`/shop/${c.slug}/`} role="menuitem">{c.name}</Link>
                ))}
                <Link href="/shop/" className="nav-menu-all" role="menuitem">All bikes →</Link>
              </div>
            </div>
            <div className="nav-item">
              <Link href="/brands/">Brands <ChevronDown /></Link>
              <div className="nav-menu nav-menu--wide" role="menu" aria-label="Shop by brand">
                {BRANDS.map((b) => (
                  <Link key={b.slug} href={`/brands/${b.slug}/`} role="menuitem">{b.name}</Link>
                ))}
              </div>
            </div>
            <Link href="/parts-accessories/">Parts</Link>
            <Link href="/guides/">Guides</Link>
            <Link href="/blog/">Blog</Link>
            <Link href="/about/">About</Link>
            <Link href="/contact/">Contact</Link>
            <Link href="/search/" className="nav-icon-btn" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            </Link>
            <CartCount />
          </div>
          <button
            className="hamburger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
            )}
          </button>
        </nav>
        <div className={`mobile-menu${open ? ' open' : ''}`}>
          <Link href="/shop/" onClick={() => setOpen(false)}>Shop All Bikes</Link>
          {CATEGORIES.filter((c) => !c.parent).map((c) => (
            <Link key={c.slug} href={`/shop/${c.slug}/`} onClick={() => setOpen(false)}>
              {c.name}
            </Link>
          ))}
          <Link href="/brands/" onClick={() => setOpen(false)}>Brands</Link>
          <Link href="/parts-accessories/" onClick={() => setOpen(false)}>Parts &amp; Accessories</Link>
          <Link href="/guides/" onClick={() => setOpen(false)}>Guides</Link>
          <Link href="/blog/" onClick={() => setOpen(false)}>Blog</Link>
          <Link href="/about/" onClick={() => setOpen(false)}>About</Link>
          <Link href="/contact/" onClick={() => setOpen(false)}>Contact</Link>
          <Link href="/search/" onClick={() => setOpen(false)}>Search</Link>
          <Link href="/cart/" onClick={() => setOpen(false)}>Cart</Link>
        </div>
      </div>
    </header>
  )
}
