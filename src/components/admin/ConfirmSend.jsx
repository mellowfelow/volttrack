'use client'
import { useEffect, useRef } from 'react'

// Last look before anything leaves: who it goes to and what it says.
export default function ConfirmSend({ open, title, rows, confirmLabel, busy, onConfirm, onCancel }) {
  const cancelRef = useRef(null)

  useEffect(() => {
    if (!open) return
    cancelRef.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') onCancel() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  if (!open) return null
  return (
    <div className="modal-back" onClick={onCancel}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>
        <dl className="modal-rows">
          {rows.map((r) => (
            <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>
          ))}
        </dl>
        <div className="modal-actions">
          <button ref={cancelRef} type="button" className="btn-ghost-a" onClick={onCancel} disabled={busy}>Keep editing</button>
          <button type="button" className="btn-primary" onClick={onConfirm} disabled={busy}>{busy ? 'Sending…' : confirmLabel}</button>
        </div>
      </div>
    </div>
  )
}
