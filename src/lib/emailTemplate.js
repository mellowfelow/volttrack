// Branded transactional email builder — a soft, LIGHT shell: warm page, white
// rounded card, pale-blue header, brand colour as accent only. Never a dark body
// (Zoho/Gmail dark mode force-invert dark emails). Table-based inline CSS for
// Outlook/Gmail/Zoho. Brand values come from SITE.reply.
//
// Pure functions (no server imports): the admin composer renders these same
// builders in its preview, so what you see is exactly what is sent.
import { SITE } from '@/config/site'

const PAGE = '#F3F5F9'
const CARD = '#FFFFFF'
const TINT = '#F8FAFC'
const BORDER = '#E6EAF2'
const TEXT = '#1F2937'
const HEAD = '#0F172A'
const MUTED = '#5B6678'

const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"
const MONO = "SFMono-Regular,Consolas,'Liberation Mono',Menlo,monospace"

export function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

// Free text → paragraphs. Blank line = new paragraph, single newline = <br>.
export function emailParagraphHtml(text, { muted = false, size = 15 } = {}) {
  const blocks = String(text || '').replace(/\r/g, '').split(/\n{2,}/).map((b) => b.trim()).filter(Boolean)
  return blocks
    .map((b) => `<p style="margin:0 0 14px;font:400 ${size}px/1.7 ${SANS};color:${muted ? MUTED : TEXT};overflow-wrap:anywhere">${escapeHtml(b).replace(/\n/g, '<br>')}</p>`)
    .join('')
}

export function sectionTitleHtml(label) {
  return `<div style="margin:22px 0 10px;font:700 11px/1.4 ${SANS};letter-spacing:.09em;text-transform:uppercase;color:${MUTED}">${escapeHtml(label)}</div>`
}

// The one figure the reader is looking for, in a soft tinted panel.
export function amountPanelHtml({ label, value, sub }) {
  const { soft, softLine, primary } = SITE.reply.brand
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 18px;background:${soft};border:1px solid ${softLine};border-radius:16px;border-collapse:separate"><tr><td align="center" style="padding:20px 18px">
<div style="font:700 11px/1.4 ${SANS};letter-spacing:.09em;text-transform:uppercase;color:${MUTED}">${escapeHtml(label)}</div>
<div style="margin-top:6px;font:800 30px/1.2 ${SANS};color:${primary}">${escapeHtml(value)}</div>
${sub ? `<div style="margin-top:6px;font:400 13px/1.5 ${SANS};color:${MUTED}">${escapeHtml(sub)}</div>` : ''}
</td></tr></table>`
}

// Payment-details card: label above value so long bank/wallet values wrap
// cleanly at any width — no cramped two-column table on phones.
export function paymentDetailsCardHtml(fields, heading) {
  if (!fields || !fields.length) return ''
  const rows = fields
    .map((f, i) => `<tr><td style="padding:13px 18px;${i < fields.length - 1 ? `border-bottom:1px solid ${BORDER};` : ''}">
<div style="font:700 10.5px/1.4 ${SANS};letter-spacing:.08em;text-transform:uppercase;color:${MUTED};margin:0 0 4px">${escapeHtml(f.label)}</div>
<div style="font:600 15px/1.5 ${MONO};color:${HEAD};word-break:break-word;overflow-wrap:anywhere">${escapeHtml(f.value)}</div>
</td></tr>`)
    .join('')
  const head = heading
    ? `<tr><td style="padding:11px 18px;background:${SITE.reply.brand.soft};border-bottom:1px solid ${BORDER};border-radius:14px 14px 0 0;font:700 13px/1.4 ${SANS};color:${SITE.reply.brand.primary}">${escapeHtml(heading)}</td></tr>`
    : ''
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 18px;background:${TINT};border:1px solid ${BORDER};border-radius:14px;border-collapse:separate">${head}${rows}</table>`
}

// Order lines + totals. items: [{label, value}], totals: [{label, value, strong}]
export function summaryTableHtml(items, totals = []) {
  const line = (l, v, strong) => `<tr><td style="padding:10px 0;border-bottom:1px solid ${BORDER};font:${strong ? 700 : 400} 14px/1.5 ${SANS};color:${strong ? HEAD : TEXT};vertical-align:top">${escapeHtml(l)}</td><td style="padding:10px 0 10px 12px;border-bottom:1px solid ${BORDER};font:${strong ? 800 : 600} 14px/1.5 ${SANS};color:${HEAD};text-align:right;white-space:nowrap;vertical-align:top">${escapeHtml(v)}</td></tr>`
  const body = [
    ...(items || []).map((i) => line(i.label, i.value)),
    ...totals.map((t) => line(t.label, t.value, t.strong)),
  ].join('')
  return body ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 18px">${body}</table>` : ''
}

// Numbered "what happens next" list. steps: [{title, text}]
export function stepsHtml(steps) {
  const { soft, primary } = SITE.reply.brand
  const rows = (steps || [])
    .map((s, i) => `<tr><td width="38" style="width:38px;padding:0 0 14px;vertical-align:top"><div style="width:26px;height:26px;border-radius:13px;background:${soft};color:${primary};font:700 12.5px/26px ${SANS};text-align:center">${i + 1}</div></td><td style="padding:2px 0 14px;vertical-align:top"><div style="font:700 14px/1.5 ${SANS};color:${HEAD}">${escapeHtml(s.title)}</div>${s.text ? `<div style="font:400 13.5px/1.6 ${SANS};color:${MUTED}">${escapeHtml(s.text)}</div>` : ''}</td></tr>`)
    .join('')
  return rows ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 4px">${rows}</table>` : ''
}

// A personal note from the team, set apart from the standard wording.
export function noteHtml(text, from = `A note from the ${SITE.name} team`) {
  if (!String(text || '').trim()) return ''
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 18px;background:#FFF9EF;border:1px solid #F4E5C6;border-radius:14px;border-collapse:separate"><tr><td style="padding:15px 18px 3px"><div style="margin:0 0 6px;font:700 11px/1.4 ${SANS};letter-spacing:.09em;text-transform:uppercase;color:#8A6420">${escapeHtml(from)}</div>${emailParagraphHtml(text, { size: 14 })}</td></tr></table>`
}

export function bulletsHtml(title, lines) {
  if (!lines || !lines.length) return ''
  const items = lines
    .map((l) => `<li style="margin:0 0 7px;font:400 13px/1.65 ${SANS};color:${MUTED}">${escapeHtml(l)}</li>`)
    .join('')
  return `<div style="margin:18px 0 18px;padding:15px 18px 8px;background:${TINT};border-radius:14px"><div style="margin:0 0 8px;font:700 11px/1.4 ${SANS};letter-spacing:.09em;text-transform:uppercase;color:${MUTED}">${escapeHtml(title)}</div><ul style="margin:0;padding-left:18px">${items}</ul></div>`
}

// The customer's original message, quoted softly under a reply.
export function quoteHtml(title, text) {
  return `<div style="margin:20px 0 14px;padding:15px 18px 2px;background:${TINT};border-radius:14px"><div style="margin:0 0 8px;font:700 11px/1.4 ${SANS};letter-spacing:.09em;text-transform:uppercase;color:${MUTED}">${escapeHtml(title)}</div>${emailParagraphHtml(text, { muted: true, size: 13 })}</div>`
}

export function signOffHtml(line = 'Warm regards,') {
  return `<p style="margin:18px 0 6px;font:400 15px/1.7 ${SANS};color:${TEXT}">${escapeHtml(line)}<br><strong style="color:${HEAD}">The ${escapeHtml(SITE.name)} team</strong></p>`
}

// Full-width, tap-friendly stacked button. kind: 'primary' | 'outline' | 'ghost'.
export function blockButtonHtml(cta, kind = 'primary') {
  if (!cta || !cta.url) return ''
  const accent = SITE.reply.brand.primary
  const styles = {
    primary: `background:${accent};color:#ffffff;border:2px solid ${accent}`,
    outline: `background:${CARD};color:${accent};border:2px solid ${SITE.reply.brand.softLine}`,
    ghost: `background:${CARD};color:${MUTED};border:1px solid ${BORDER}`,
  }
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 10px"><tr><td align="center"><a href="${escapeHtml(cta.url)}" style="display:block;${styles[kind] || styles.primary};font:700 14.5px/1.2 ${SANS};text-decoration:none;padding:15px 18px;border-radius:999px;text-align:center">${escapeHtml(cta.label)}</a></td></tr></table>`
}

// Label/value rows — used by the internal (shop-facing) notifications.
function row(r) {
  const accent = SITE.reply.brand.primary
  if (r.heading) {
    return `<tr><td colspan="2" style="padding:20px 0 6px;border-bottom:2px solid ${SITE.reply.brand.softLine};font:700 11px/1.4 ${SANS};letter-spacing:.08em;text-transform:uppercase;color:${accent}">${escapeHtml(r.label)}</td></tr>`
  }
  if (r.highlight) {
    return `<tr><td style="padding:14px 0 0;font:700 12.5px/1.4 ${SANS};letter-spacing:.04em;text-transform:uppercase;color:${HEAD};vertical-align:middle">${escapeHtml(r.label)}</td><td style="padding:14px 0 0;font:800 22px/1.2 ${SANS};color:${accent};text-align:right;vertical-align:middle">${escapeHtml(r.value)}</td></tr>`
  }
  if (r.block) {
    return `<tr><td colspan="2" style="padding:10px 0;font:400 14px/1.65 ${SANS};color:${TEXT};white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(r.value)}</td></tr>`
  }
  return `<tr><td style="padding:9px 0;border-bottom:1px solid ${BORDER};font:400 13px/1.5 ${SANS};color:${MUTED};width:38%;vertical-align:top">${escapeHtml(r.label)}</td><td style="padding:9px 0;border-bottom:1px solid ${BORDER};font:600 13.5px/1.5 ${SANS};color:${HEAD};text-align:right;overflow-wrap:anywhere">${escapeHtml(r.value)}</td></tr>`
}

export function buildEmailHtml(opts) {
  const { primary, soft, softLine } = SITE.reply.brand
  const rowsHtml = (opts.rows || []).map(row).join('')
  const refPill = opts.refBadge
    ? `<div style="margin:0 0 16px"><span style="display:inline-block;background:${soft};color:${primary};font:700 12px/1 ${MONO};padding:8px 13px;border-radius:999px;letter-spacing:.04em">${escapeHtml(opts.refBadge)}</span></div>`
    : ''
  const intro = opts.intro ? emailParagraphHtml(opts.intro) : ''
  const buttons = [
    opts.cta ? blockButtonHtml(opts.cta, 'primary') : '',
    opts.secondaryCta ? blockButtonHtml(opts.secondaryCta, 'outline') : '',
  ].join('')
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><style>:root{color-scheme:light only;supported-color-schemes:light}@media (max-width:480px){.vt-pad{padding-left:20px!important;padding-right:20px!important}}</style></head>
<body style="margin:0;padding:0;background:${PAGE}">
${opts.preheader ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(opts.preheader)}</div>` : ''}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAGE}"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="580" cellpadding="0" cellspacing="0" style="max-width:580px;width:100%;background:${CARD};border-radius:20px;border:1px solid ${BORDER};border-collapse:separate;overflow:hidden">
<tr><td class="vt-pad" align="center" style="background:${soft};padding:24px 32px 20px;border-bottom:1px solid ${softLine}">
<div style="font:800 21px/1.2 ${SANS};letter-spacing:-.01em;color:${HEAD}">Volt<span style="color:${primary}">Track</span></div>
<div style="font:500 12px/1.5 ${SANS};color:${MUTED};margin-top:3px">${escapeHtml(SITE.reply.headerTagline)}</div>
</td></tr>
<tr><td class="vt-pad" style="padding:30px 32px 22px">
<h1 style="margin:0 0 14px;font:800 22px/1.35 ${SANS};color:${HEAD}">${escapeHtml(opts.title)}</h1>
${refPill}
${intro}
${rowsHtml ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px">${rowsHtml}</table>` : ''}
${opts.afterRows || ''}
${buttons ? `<div style="padding-top:4px">${buttons}</div>` : ''}
</td></tr>
<tr><td class="vt-pad" align="center" style="background:${TINT};padding:20px 32px;border-top:1px solid ${BORDER};font:400 12px/1.7 ${SANS};color:${MUTED}">
${opts.footer ? `${escapeHtml(opts.footer)}<br>` : ''}Questions? Write to <a href="mailto:${escapeHtml(SITE.reply.channels.email)}" style="color:${primary};text-decoration:none">${escapeHtml(SITE.reply.channels.email)}</a><br>${escapeHtml(SITE.name)} · ${escapeHtml(SITE.domain)}
</td></tr>
</table></td></tr></table></body></html>`
}
