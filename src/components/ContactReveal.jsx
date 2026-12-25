'use client'
import { useState } from 'react'
import { SITE } from '@/config/site'

function EmailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
  )
}
function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
  )
}

export function RevealEmail({ className = '' }) {
  const [shown, setShown] = useState(false)
  if (shown) {
    return (
      <a className={className} href={`mailto:${SITE.email}`}>
        <EmailIcon /> {SITE.email}
      </a>
    )
  }
  return (
    <button type="button" className={className} onClick={() => setShown(true)} aria-label="Show email address">
      <EmailIcon /> Email us
    </button>
  )
}

export function RevealPhone({ className = '' }) {
  return (
    <a className={className} href={`tel:${SITE.phone}`}>
      <PhoneIcon /> {SITE.phoneDisplay}
    </a>
  )
}
