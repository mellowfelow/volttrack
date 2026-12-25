'use client'
import { useState, useEffect, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import { CHAT, SITE } from '@/config/site'

export default function ChatHub() {
  const [open, setOpen] = useState(false)
  const [tawkOpen, setTawkOpen] = useState(false)
  const onAdmin = (usePathname() || '').startsWith('/admin')
  const [tawkReady, setTawkReady] = useState(false)

  const widget = CHAT.channels.find((c) => c.type === 'tawk')
  const waChannel = CHAT.channels.find((c) => c.type === 'whatsapp')
  const emailChannel = CHAT.channels.find((c) => c.type === 'email')

  useEffect(() => {
    if (onAdmin || !widget || widget.type !== 'tawk') return
    if (widget.value.includes('PROPERTY_ID')) return
    if (window.Tawk_API) { setTawkReady(true); return }
    let loaded = false
    const load = () => {
      if (loaded || window.Tawk_API) return
      loaded = true
      window.Tawk_API = window.Tawk_API || {}
      window.Tawk_LoadStart = new Date()
      window.Tawk_API.customStyle = { visibility: { desktop: { popup: { display: 'none' } }, mobile: { popup: { display: 'none' } } } }
      window.Tawk_API.onLoad = () => {
        window.Tawk_API.hideWidget()
        setTawkReady(true)
      }
      window.Tawk_API.onChatMinimized = () => {
        window.Tawk_API.hideWidget()
        setTawkOpen(false)
      }
      window.Tawk_API.onChatHidden = () => {
        setTawkOpen(false)
      }
      const s = document.createElement('script')
      s.async = true
      s.src = `https://embed.tawk.to/${widget.value}`
      s.charset = 'UTF-8'
      s.setAttribute('crossorigin', '*')
      document.body.appendChild(s)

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

  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (!e.target.closest('.chat-hub')) setOpen(false)
    }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [open])

  const openTawk = useCallback(() => {
    setOpen(false)
    setTawkOpen(true)
    if (window.Tawk_API && window.Tawk_API.maximize) {
      window.Tawk_API.showWidget()
      window.Tawk_API.maximize()
    }
  }, [])

  const closeTawk = useCallback(() => {
    if (window.Tawk_API && window.Tawk_API.minimize) {
      window.Tawk_API.minimize()
      window.Tawk_API.hideWidget()
    }
    setTawkOpen(false)
    setOpen(true)
  }, [])

  if (onAdmin) return null

  const waHref = waChannel
    ? `https://wa.me/${waChannel.value.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`[${SITE.name}] Hi, I have a question about `)}`
    : null

  return (
    <div className="chat-hub">
      {tawkOpen && (
        <button
          className="chat-toggle chat-toggle--back"
          aria-label="Close live chat and show other contact options"
          onClick={closeTawk}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      )}
      <div className={`chat-menu${open ? ' open' : ''}`}>
        {widget && (
          <button className="chat-menu-item" onClick={openTawk}>
            <span className="chat-menu-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </span>
            <span>Live Chat</span>
          </button>
        )}
        <a className="chat-menu-item" href={`tel:${SITE.phone}`} onClick={() => setOpen(false)}>
          <span className="chat-menu-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </span>
          <span>Call {SITE.phoneDisplay}</span>
        </a>
        {waHref && (
          <a className="chat-menu-item" href={waHref} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <span className="chat-menu-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
            </span>
            <span>WhatsApp</span>
          </a>
        )}
        {emailChannel && (
          <a className="chat-menu-item" href={`mailto:${emailChannel.value}`} onClick={() => setOpen(false)}>
            <span className="chat-menu-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </span>
            <span>Email</span>
          </a>
        )}
      </div>
      {!tawkOpen && (
        <button
          className="chat-toggle"
          aria-label={open ? 'Close contact options' : 'Contact us'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          ) : (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          )}
        </button>
      )}
    </div>
  )
}
