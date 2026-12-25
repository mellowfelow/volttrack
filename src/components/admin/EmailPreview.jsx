'use client'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { copyText } from '@/lib/clipboard'
import { SITE } from '@/config/site'

const VIEWS = [
  { id: 'desktop', label: 'Desktop' },
  { id: 'mobile', label: 'Phone' },
  { id: 'text', label: 'Plain text' },
]
const SIZES = [
  { id: 'hidden', label: 'Hide' },
  { id: 'small', label: 'Small' },
  { id: 'half', label: 'Half' },
  { id: 'full', label: 'Full' },
]
const DOCKS = [
  { id: 'pinned', label: 'Pinned' },
  { id: 'inline', label: 'Inline' },
]

// What to look for in the email for the box being edited: the line under the
// cursor, or the box's data-follow text when it's empty or a bare number.
function needleFor(el) {
  const anchor = el.getAttribute('data-follow') || ''
  if (el.type === 'number' || el.type === 'checkbox' || el.tagName === 'BUTTON') return anchor
  const value = String(el.value || '')
  let line = value
  if (el.tagName === 'TEXTAREA') {
    const at = el.selectionStart ?? value.length
    const start = value.lastIndexOf('\n', at - 1) + 1
    const end = value.indexOf('\n', at)
    line = value.slice(start, end === -1 ? undefined : end)
  }
  line = line.trim()
  // In the paste box the email shows the value without its "Label:" part.
  if (el.hasAttribute('data-follow-values')) line = line.replace(/^[^:]{2,40}:\s*/, '')
  // The end of a long line is where the typing is.
  if (line.length >= 3) return line.slice(-28)
  return anchor
}

// The real email — the same builder output the server sends — docked below the
// editor in a script-less sandboxed frame, so you edit and see it at once.
export default function EmailPreview({ mail, to }) {
  const [view, setView] = useState('desktop')
  const [size, setSize] = useState('half')
  const [dock, setDock] = useState(() => (typeof window !== 'undefined' && window.innerWidth < 760) ? 'inline' : 'pinned')
  const [height, setHeight] = useState(600)
  const [copied, setCopied] = useState(false)
  const [keyboard, setKeyboard] = useState(0)
  const dockRef = useRef(null)
  const stage = useRef(null)
  const frame = useRef(null)
  const latest = useRef(mail.html)
  const needle = useRef('')
  latest.current = mail.html

  // Set once per frame; later edits patch the page in place, so it never flashes.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const initialHtml = useMemo(() => latest.current, [view])

  const follow = useCallback(() => {
    const doc = frame.current?.contentDocument
    const box = stage.current
    if (!doc?.body || !box || !needle.current) return
    let hit = null
    doc.body.querySelectorAll('h1,p,div,td,li,a,strong').forEach((el) => {
      if (el.closest('[style*="display:none"]')) return
      if (!el.textContent.includes(needle.current)) return
      if (!hit || hit.contains(el)) hit = el
    })
    if (!hit) return
    const top = hit.getBoundingClientRect().top + frame.current.offsetTop
    const bottom = top + hit.offsetHeight
    // Scroll only the preview, and only when the spot is out of view.
    if (top < box.scrollTop + 8 || bottom > box.scrollTop + box.clientHeight - 8) {
      box.scrollTop = Math.max(0, bottom - box.clientHeight * 0.65)
    }
  }, [])

  const refresh = useCallback(() => {
    const doc = frame.current?.contentDocument
    if (!doc?.body) return
    const next = new DOMParser().parseFromString(latest.current, 'text/html').body.innerHTML
    if (doc.body.innerHTML !== next) doc.body.innerHTML = next
    setHeight(doc.body.scrollHeight || 600)
    follow()
  }, [follow])

  useEffect(() => { refresh() }, [mail.html, size, refresh])
  // Follow again once the frame has grown, or the scroll stops short.
  useEffect(() => { follow() }, [height, follow])

  useEffect(() => {
    window.addEventListener('resize', refresh)
    return () => window.removeEventListener('resize', refresh)
  }, [refresh])

  // Short screens start smaller so the editor keeps enough room.
  useEffect(() => {
    if (window.innerHeight < 760 || window.innerWidth < 600) setSize('small')
  }, [])

  // Watch the editor: follow what is being edited, and keep that box above the dock.
  useEffect(() => {
    const editor = dockRef.current?.closest('.composer')?.querySelector('.composer-edit')
    if (!editor) return
    const track = (e) => {
      needle.current = needleFor(e.target)
      requestAnimationFrame(follow)
    }
    const reveal = (e) => {
      if (!e.target.matches('input, textarea')) return
      setTimeout(() => {
        if (!dockRef.current) return
        const box = e.target.getBoundingClientRect()
        const over = box.bottom - dockRef.current.getBoundingClientRect().top + 16
        // Never push the top of the box under the top bar.
        const move = Math.min(over, box.top - 72)
        if (move > 0) window.scrollBy({ top: move, behavior: 'instant' })
      }, 60)
    }
    const events = ['input', 'focusin', 'keyup', 'click']
    events.forEach((n) => editor.addEventListener(n, track))
    const revealOn = ['focusin', 'click', 'input']
    revealOn.forEach((n) => editor.addEventListener(n, reveal))
    return () => {
      events.forEach((n) => editor.removeEventListener(n, track))
      revealOn.forEach((n) => editor.removeEventListener(n, reveal))
    }
  }, [follow])

  // Phone keyboards cover the bottom of the page; lift the dock above them.
  useEffect(() => {
    const vv = window.visualViewport
    if (!vv) return
    const lift = () => setKeyboard(Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)))
    vv.addEventListener('resize', lift)
    vv.addEventListener('scroll', lift)
    return () => { vv.removeEventListener('resize', lift); vv.removeEventListener('scroll', lift) }
  }, [])

  async function copy() {
    const ok = await copyText(mail.text)
    setCopied(ok)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`composer-preview${dock === 'inline' ? ' inline' : ''}`} ref={dockRef} style={dock === 'pinned' ? { bottom: keyboard } : undefined}>
      <section className="mail-preview" data-size={size} aria-label="Email preview">
        <div className="mail-preview-bar">
          <span className="mail-preview-title">Preview</span>
          <div className="seg" role="group" aria-label="Dock mode">
            {DOCKS.map((d) => (
              <button key={d.id} type="button" className={dock === d.id ? 'active' : ''} aria-pressed={dock === d.id} onClick={() => setDock(d.id)}>
                {d.label}
              </button>
            ))}
          </div>
          <div className="seg" role="group" aria-label="Preview type">
            {VIEWS.map((v) => (
              <button key={v.id} type="button" className={view === v.id ? 'active' : ''} aria-pressed={view === v.id} onClick={() => { setView(v.id); if (size === 'hidden') setSize('half') }}>
                {v.label}
              </button>
            ))}
          </div>
          <div className="seg" role="group" aria-label="Preview height">
            {SIZES.map((s) => (
              <button key={s.id} type="button" className={size === s.id ? 'active' : ''} aria-pressed={size === s.id} onClick={() => setSize(s.id)}>
                {s.label}
              </button>
            ))}
          </div>
          <button type="button" className="btn-sm" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
        </div>
        <dl className="mail-meta">
          <div className="meta-from"><dt>From</dt><dd>{SITE.name} · {SITE.reply.channels.email}</dd></div>
          <div><dt>To</dt><dd>{to || 'No email address on file'}</dd></div>
          <div><dt>Subject</dt><dd><strong>{mail.subject}</strong></dd></div>
        </dl>
        <div className="mail-stage" ref={stage}>
          {view === 'text' ? (
            <pre className="mail-text">{mail.text}</pre>
          ) : (
            <iframe
              key={view}
              ref={frame}
              title="Email as the customer will see it"
              className={view === 'mobile' ? 'mail-frame phone' : 'mail-frame'}
              sandbox="allow-same-origin"
              srcDoc={initialHtml}
              onLoad={refresh}
              style={{ height }}
            />
          )}
        </div>
      </section>
    </div>
  )
}
