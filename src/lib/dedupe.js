// Server-side guard against the same form arriving twice (double tap, retry,
// back-and-resubmit). The first request claims a short-lived key in Redis with
// an atomic SET NX; repeats find it taken and send nothing.
// Fails OPEN: if Redis is unavailable the submission is processed — a repeat
// email is far better than a lost order.
import { createHash } from 'node:crypto'
import { setIfAbsent, del } from '@/lib/redis'

const WINDOW_SECONDS = 600

// Same content = same key. Change anything (cart, method, message) and it is a
// new submission.
export function submissionKey(kind, parts) {
  const hash = createHash('sha256').update(JSON.stringify(parts.map((p) => String(p || '').trim()))).digest('hex')
  return `claim:${kind}:${hash.slice(0, 32)}`
}

export async function claimSubmission(key) {
  try {
    return await setIfAbsent(key, 1, WINDOW_SECONDS)
  } catch (e) {
    console.error('[dedupe] claim failed:', e && e.message)
    return true
  }
}

// Called when processing blew up, so the customer's retry isn't swallowed.
export async function releaseSubmission(key) {
  try { await del(key) } catch { /* expires on its own */ }
}
