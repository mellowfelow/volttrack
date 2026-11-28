'use client'
import { useEffect, useState } from 'react'
import { useAdminContextPasscode } from '@/components/admin/AdminPasscodeContext'

// Loads one admin API resource. `key` is the property to read ('order', 'orders', …).
export function useRecord(url, key, fallback = null) {
  const passcode = useAdminContextPasscode()
  const [data, setData] = useState(fallback)
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!passcode || !url) { setLoading(false); return }
    let cancelled = false
    setLoading(true)
    fetch(url, { headers: { 'X-Admin-Passcode': passcode }, cache: 'no-store' })
      .then(async (r) => {
        if (!r.ok && r.status !== 404) throw new Error('load failed')
        return r.json()
      })
      .then((d) => { if (!cancelled) setData(d[key] || fallback) })
      .catch(() => { if (!cancelled) setFailed(true) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [passcode, url, key])

  return { data, setData, loading, failed, passcode }
}

// POST JSON to an admin endpoint and turn every outcome into a readable result.
export async function adminSend(url, passcode, body) {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Admin-Passcode': passcode },
      body: JSON.stringify(body),
    })
    const data = await res.json().catch(() => ({}))
    if (data.ok && data.sent) return { type: 'sent' }
    if (data.ok && data.skipped) return { type: 'skipped' }
    if (data.ok) {
      const why = data.reason === 'not-configured'
        ? 'email (SMTP) is not set up on the server'
        : 'the mail server rejected it'
      return { type: 'warn', text: `The email was NOT sent — ${why}. Please try again in a moment.` }
    }
    return { type: 'error', text: res.status === 401 ? 'Your session expired — sign out and back in.' : data.error || 'Something went wrong. Nothing was sent.' }
  } catch {
    return { type: 'error', text: 'Network error — check your connection and try again.' }
  }
}
