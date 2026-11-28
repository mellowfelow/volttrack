// Order + payment-method logic — one source, used by checkout, the admin
// composer, every email and the customer pages. Methods live in PAYMENT_METHODS.
import { SITE, PRODUCTS, PARTS, CRYPTO_WALLETS } from '@/config/site'

export function money(n) {
  const { symbol, code } = SITE.reply.currency
  return `${symbol}${Number(n || 0).toLocaleString('en-US')} ${code}`
}

// Catch-all for an order whose method isn't in the list (old data, or a method
// since removed). It must never silently turn into a different real method.
export const OTHER_METHOD = {
  id: 'other',
  label: 'Other / custom',
  opening: 'You can send {amount} by {method} using the details below.',
  closing: 'After sending, upload a screenshot of the completed payment so we can match it to your order.',
  fields: [
    { label: 'Send payment to', required: true },
    { label: 'Recipient name' },
  ],
}

// Methods the admin can reply with: everything checkout offers, plus "Other".
export const REPLY_METHODS = [...SITE.paymentMethods.filter((m) => !m.disabled), OTHER_METHOD]

// Accepts an id ('apple-pay') or a stored label ('Apple Pay'). Returns null when unknown.
export function matchMethod(value) {
  const v = String(value || '').trim().toLowerCase()
  if (!v) return null
  return REPLY_METHODS.find((m) => m.id === v || m.label.toLowerCase() === v) || null
}

export function findMethod(value) {
  return matchMethod(value) || OTHER_METHOD
}

// The method the customer chose at checkout.
export function orderMethod(order) {
  return matchMethod(order?.paymentMethodId) || findMethod(order?.paymentMethod)
}

// Customer-facing method name. For "other" we keep what the order actually says.
export function methodName(methodId, order, override) {
  if (override) return override
  const m = findMethod(methodId)
  if (m.id !== 'other') return m.label
  return order?.paymentMethod || 'your chosen payment method'
}

export function isPayIn4(order) {
  return /pay[\s-]*in[\s-]*4/i.test(order?.paymentPlan || '')
}

// What the customer owes right now. Pay-in-4 orders owe the first instalment only.
export function orderDueNow(order) {
  const total = Number(order?.amountDue) || 0
  if (order?.amountDueNow != null && Number(order.amountDueNow) > 0) return Number(order.amountDueNow)
  return isPayIn4(order) ? Math.round(total / 4) : total
}

// Freight items (electric quads, UTVs) never get the free-shipping line.
export function isFreightOrder(order) {
  if (order?.freight) return true
  const names = [...PRODUCTS, ...PARTS].filter((p) => p.freight).map((p) => p.name)
  return (order?.items || []).some((i) => names.some((n) => String(i.name || '').startsWith(n)))
}

export function firstName(name) {
  const first = String(name || '').trim().split(/\s+/)[0]
  return first || 'there'
}

export function fillTokens(tpl, { amount, ref, method } = {}) {
  return String(tpl || '')
    .replace(/\{amount\}/g, money(amount))
    .replace(/\{ref\}/g, ref || '')
    .replace(/\{method\}/g, method || '')
}

// Default opening/closing wording for a method, with tokens resolved.
export function paymentMethodParts(methodId, amount, ref, label) {
  const method = findMethod(methodId)
  const vars = { amount, ref, method: label || method.label }
  return {
    method,
    opening: fillTokens(method.opening, vars),
    closing: fillTokens(method.closing, vars),
  }
}

// "Good to know" lines under every payment request.
export function paymentTermsLines(order, methodId) {
  const r = SITE.reply
  const method = findMethod(methodId)
  const lines = [`Please complete payment within ${r.deadlineHours} hours to confirm your order.`]
  // Crypto transfers carry no reference/memo field, so that line would be an
  // instruction the customer cannot follow — methods opt out with noReference.
  if (!method.noReference) lines.push(`If there is a note or reference box, add your order number: ${order.orderNumber}.`)
  lines.push(isFreightOrder(order) ? r.freightDispatchLine : r.dispatchLine)
  return lines
}

// ── Payment-detail fields ───────────────────────────────────────────────────
// Trim, drop blanks, cap lengths. Shared by the composer preview and the send
// route so what is previewed is exactly what is sent.
export function cleanFields(fields) {
  return (Array.isArray(fields) ? fields : [])
    .map((f) => ({
      label: String(f?.label || '').trim().slice(0, 80) || 'Payment details',
      value: String(f?.value || '').trim().slice(0, 300),
    }))
    .filter((f) => f.value)
    .slice(0, 20)
}

// Wallet rows for a crypto reply. Addresses only ever come from CRYPTO_WALLETS.
export function walletFields(ids) {
  return CRYPTO_WALLETS.filter((w) => !ids || ids.includes(w.id)).map((w) => ({ label: w.label, value: w.address }))
}

export function isConfigWalletField(f) {
  return CRYPTO_WALLETS.some((w) => w.address === f.value && w.label === f.label)
}

// Public, no-auth customer pages. The order number is the access token.
export function paymentDetailsUrl(ref) {
  return `https://${SITE.domain}/order/payment-details/?id=${encodeURIComponent(ref)}`
}
export function confirmPaymentUrl(ref) {
  return `https://${SITE.domain}/order/confirm-payment/?id=${encodeURIComponent(ref)}`
}

// ── Pasted-block parsing ────────────────────────────────────────────────────
// The admin can paste ONE blob of payment info. Mail/WhatsApp copy often
// collapses it to a single line, so we split it into {label, value} fields.
//
// Known label vocabulary, longest first so "Beneficiary name & address" wins
// over "Beneficiary". Anything not matched falls back to "Label: value" lines.
const KNOWN_LABELS = [
  ['beneficiary\\s*name\\s*(?:&|and)\\s*address', 'Beneficiary name & address'],
  ['beneficiary\\s*name', 'Beneficiary name'],
  ['beneficiary\\s*address', 'Beneficiary address'],
  ['beneficiary', 'Beneficiary'],
  ['recipient\\s*name', 'Recipient name'],
  ['account\\s*holder(?:\\s*name)?', 'Account holder'],
  ['account\\s*name', 'Account name'],
  ['account\\s*(?:number|no\\.?|#)', 'Account number'],
  ['account\\s*type', 'Account type'],
  ['international\\s*routing\\s*(?:number|no\\.?)', 'International routing number'],
  ['(?:aba\\s*)?routing\\s*(?:number|no\\.?)', 'Routing number'],
  ['aba', 'ABA'],
  ['swift\\s*(?:\\/\\s*bic\\s*)?code', 'SWIFT code'],
  ['swift\\s*\\/\\s*bic', 'SWIFT / BIC'],
  ['swift', 'SWIFT'],
  ['bic', 'BIC'],
  ['iban', 'IBAN'],
  ['sort\\s*code', 'Sort code'],
  ['bank\\s*name', 'Bank name'],
  ['bank\\s*branch\\s*ad\\w*', 'Bank branch address'],
  ['branch\\s*ad\\w*', 'Branch address'],
  ['bank\\s*ad\\w*', 'Bank address'],
  ['wallet\\s*address', 'Wallet address'],
  ['network', 'Network'],
  ['memo', 'Memo'],
  ['zelle\\s*(?:email|phone|number)', 'Zelle email or phone'],
  ['apple\\s*pay\\s*(?:email|phone|number)', 'Apple Pay number or email'],
  ['cash\\s*tag', '$Cashtag'],
  ['chime\\s*sign', 'Chime $ChimeSign'],
  ['payment\\s*link', 'Payment link'],
  ['reference', 'Reference'],
]
const LABEL_RES = KNOWN_LABELS.map(([p, label]) => [new RegExp(`^(?:${p})$`, 'i'), label])
const FIND_LABEL = new RegExp(
  `(?:^|[\\s,;])((?:${KNOWN_LABELS.map(([p]) => p).join('|')}))(?![A-Za-z])\\s*[:\\-–]?\\s*`,
  'gi',
)

function canonicalLabel(raw) {
  const t = raw.trim()
  for (const [re, label] of LABEL_RES) if (re.test(t)) return label
  return t.charAt(0).toUpperCase() + t.slice(1)
}

function clean(v) {
  return String(v || '').replace(/\s+/g, ' ').replace(/^[\s,;:–-]+|[\s,;]+$/g, '').trim()
}

export function parsePaymentDetail(raw) {
  let text = String(raw || '').replace(/\r/g, '').trim()
  if (!text) return []
  // URL-encoded paste artefacts ("Beneficiary+name") — skip when it looks like a link.
  if (!/https?:\/\//i.test(text)) text = text.replace(/([A-Za-z])\+(?=[A-Za-z])/g, '$1 ')

  // 1) Known labels anywhere in the text (handles a single collapsed line).
  const hits = []
  FIND_LABEL.lastIndex = 0
  let m
  while ((m = FIND_LABEL.exec(text))) {
    const start = m.index + m[0].indexOf(m[1])
    hits.push({ start, end: m.index + m[0].length, label: canonicalLabel(m[1]) })
  }
  if (hits.length >= 2) {
    const fields = []
    hits.forEach((h, i) => {
      const value = clean(text.slice(h.end, i + 1 < hits.length ? hits[i + 1].start : undefined))
      if (value) fields.push({ label: h.label, value })
    })
    const lead = clean(text.slice(0, hits[0].start))
    if (lead) fields.unshift({ label: 'Payment details', value: lead })
    if (fields.length >= 2) return fields
  }

  // 2) Line-by-line "Label: value"; unlabelled lines continue the previous value.
  const fields = []
  let n = 0
  for (const line of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const c = /^([^:]{2,40}):\s*(.+)$/.exec(line)
    if (c && !/^https?$/i.test(c[1])) {
      fields.push({ label: canonicalLabel(c[1]), value: clean(c[2]) })
    } else if (fields.length && fields[fields.length - 1].cont) {
      fields[fields.length - 1].value += ` ${clean(line)}`
    } else {
      n += 1
      fields.push({ label: fields.length === 0 && !text.includes('\n') ? 'Payment details' : `Detail ${n}`, value: clean(line), cont: true })
    }
  }
  return fields.map(({ label, value }) => ({ label, value }))
}

// ── "Paste details" tab ─────────────────────────────────────────────────────
// Turns whatever was pasted into labelled rows, line by line, never dropping
// text. Unlabelled lines are named only when their shape is unmistakable;
// otherwise they come back as "Detail n" for the admin to name before sending.
const LONE_LABEL = new RegExp(`^(?:${KNOWN_LABELS.map(([p]) => p).join('|')})\\s*:?$`, 'i')
const LEADING_LABEL = new RegExp(`^(${KNOWN_LABELS.map(([p]) => p).join('|')})(?![A-Za-z])\\s*[:\\-–=]?\\s+(.+)$`, 'i')
const UNNAMED = /^(Payment details|Detail \d+)$/

function guessLabel(value, method, used) {
  const free = (l) => (l && !used.has(l.toLowerCase()) ? l : null)
  const labels = method.fields.map((f) => f.label)
  const contact = /email|phone/i.test(labels[0] || '') ? labels[0] : null
  if (/^https?:\/\//i.test(value)) return free('Payment link')
  if (/^\$[A-Za-z][\w-]*$/.test(value)) return free(labels.find((l) => /\$/.test(l)))
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || /^\+?1?[\s.-]?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/.test(value)) return free(contact)
  if (/^[A-Z][A-Za-z.'-]*,?( (&|[A-Z][A-Za-z.'-]*,?)){1,5}$/.test(value)) {
    if (/\b(bank|credit union)\b/i.test(value)) return free(labels.find((l) => l === 'Bank name'))
    return free(labels.find((l) => /^(recipient|beneficiary) name$/i.test(l)))
  }
  return null
}

export function parsePastedDetails(raw, methodId) {
  const method = findMethod(methodId)
  const lines = String(raw || '').replace(/\r/g, '').split('\n').map((l) => l.trim()).filter(Boolean)
  const found = []
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]
    // A label on its own line, with the value underneath (common in bank apps).
    if (LONE_LABEL.test(line) && lines[i + 1] && !LONE_LABEL.test(lines[i + 1])) {
      found.push({ label: canonicalLabel(line.replace(/\s*:$/, '')), value: clean(lines[i + 1]) })
      i += 1
      continue
    }
    let parts = parsePaymentDetail(line)
    if (parts.length === 1 && parts[0].label === 'Payment details') {
      const lead = LEADING_LABEL.exec(line)
      if (lead) parts = [{ label: canonicalLabel(lead[1]), value: clean(lead[2]) }]
    }
    found.push(...parts)
  }
  const used = new Set(found.filter((f) => !UNNAMED.test(f.label)).map((f) => f.label.toLowerCase()))
  const named = found.map((f) => {
    if (!UNNAMED.test(f.label)) return f
    const guess = guessLabel(f.value, method, used)
    if (guess) used.add(guess.toLowerCase())
    return { label: guess || '', value: f.value }
  })
  const unknown = named.filter((f) => !f.label).length
  let n = 0
  return named.map((f) => {
    if (f.label) return f
    n += 1
    return { label: unknown === 1 ? 'Payment details' : `Detail ${n}`, value: f.value }
  }).filter((f) => f.value)
}

