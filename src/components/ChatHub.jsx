'use client'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { CHAT, SITE } from '@/config/site'
import { RevealEmail, RevealPhone } from '@/components/ContactReveal'

const LINK_META = {
  whatsapp: { label: 'WhatsApp', icon: '💬', href: (v) => `https://wa.me/${v}` },
  telegram: { label: 'Telegram', icon: '✈️', href: (v) => `https://t.me/${v}` },
  email: { label: 'Email us', icon: '✉️', href: (v) => `mailto:${v}` },
  phone: { label: 'Call us', icon: '📞', href: (v) => `tel:${v}` },
}

export default function ChatHub() {
  const [open, setOpen] = useState(false)
  const onAdmin = (usePathname() || '').startsWith('/admin')
  // Email addresses must never appear as plaintext in the static HTML (scrape
  // protection + CLAUDE.md rule). The mailto: href is assembled only after mount,
  // so the server-rendered markup carries a harmless placeholder instead.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const hrefFor = (c) => (c.type === 'email' && !mounted ? '#' : LINK_META[c.type].href(c.value))
  const links = CHAT.channels.filter((c) => LINK_META[c.type])
  const widget = CHAT.channels.find((c) => ['tawk', 'crisp', 'jivochat'].includes(c.type))

  // Load the Tawk.to widget shortly after mount so the chat icon appears on every
  // page (whichever comes first: a brief idle, or the first interaction). The
  // ChatHub lives in the root layout and does not remount on navigation, so the
  // widget persists across client-side route changes.
  useEffect(() => {
    if (onAdmin || !widget || widget.type !== 'tawk') return
    if (widget.value.includes('PROPERTY_ID')) return // pending — do not inject placeholder
    if (window.Tawk_API) return // already loaded (guards against a double-inject)
    let loaded = false
    const load = () => {
      if (loaded || window.Tawk_API) return
      loaded = true
      // Tawk's standard bootstrap globals, set before the embed script.
      window.Tawk_API = window.Tawk_API || {}
      window.Tawk_LoadStart = new Date()
      const s = document.createElement('script')
      s.async = true
      s.src = `https://embed.tawk.to/${widget.value}`
      s.charset = 'UTF-8'
      s.setAttribute('crossorigin', '*')
      document.body.appendChild(s)

      // Tawk rewrites document.title to "(1) …" / "New message…" for unread
      // agent messages (a dashboard-only setting we can't reach). Restore the
      // real title whenever it does — the real title is whatever Next set last.
      const titleEl = document.querySelector('title')
      if (titleEl && !window.__tawkTitleGuard) {
        window.__tawkTitleGuard = true
        let realTitle = document.title
        new MutationObserver(() => {
          if (/^\(\d+\)\s|new message/i.test(document.title)) document.title = realTitle
          else realTitle = document.title
        }).observe(titleEl, { childList: true })
      }
    }
    const t = setTimeout(load, 1000)
    window.addEventListener('scroll', load, { once: true, passive: true })
    window.addEventListener('click', load, { once: true })
    return () => clearTimeout(t)
  }, [widget, onAdmin])

  if (onAdmin || !links.length) return null

  // Single link channel, no expander needed
  if (links.length === 1) {
    const c = links[0]
    const m = LINK_META[c.type]
    return (
      <div className="chat-hub">
        <a className="chat-toggle" href={hrefFor(c)} aria-label={m.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {m.icon}
        </a>
      </div>
    )
  }

  return (
    <div className="chat-hub">
      <div className={`chat-panel${open ? ' open' : ''}`}>
        {links.map((c) => {
          // Email & phone reveal the real address/number on click (scrape-safe).
          if (c.type === 'email') return <RevealEmail key="email" className="chat-reveal" />
          if (c.type === 'phone') return <RevealPhone key="phone" className="chat-reveal" />
          const m = LINK_META[c.type]
          return (
            <a key={c.type} href={hrefFor(c)} aria-label={m.label}>
              <span aria-hidden="true">{m.icon}</span> {m.label}
            </a>
          )
        })}
        <span className="form-note" style={{ display: 'block', padding: '6px 10px' }}>
          Support {SITE.supportHours}
        </span>
      </div>
      <button
        className="chat-toggle"
        aria-label="Open chat options"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? '✕' : '💬'}
      </button>
    </div>
  )
}
