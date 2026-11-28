'use client'
import { Suspense, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { OrderStatusBadge } from '@/components/admin/StatusBadge'
import { ArrowLeftIcon, CheckIcon } from '@/components/admin/icons'
import EmailPreview from '@/components/admin/EmailPreview'
import ConfirmSend from '@/components/admin/ConfirmSend'
import { useRecord, adminSend } from '@/components/admin/useRecord'
import { CRYPTO_WALLETS } from '@/config/site'
import { paymentDetailsEmail, defaultPaymentIntro } from '@/lib/customerEmails'
import {
  REPLY_METHODS, money, findMethod, orderMethod, orderDueNow, isPayIn4, isFreightOrder,
  paymentMethodParts, parsePastedDetails, walletFields,
} from '@/lib/order'

const SAVED_KEY = 'vt-pay-details-v1' // payment details remembered on THIS device only
const ALL_WALLETS = CRYPTO_WALLETS.map((w) => w.id)

function readSaved() {
  try { return JSON.parse(localStorage.getItem(SAVED_KEY) || '{}') } catch { return {} }
}
function writeSaved(next) {
  try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)) } catch { /* private mode */ }
}

const blankRows = (id) => findMethod(id).fields.map((f) => ({ label: f.label, value: '', required: !!f.required }))
const startRows = (id, saved) => (saved[id]?.length ? saved[id].map((f) => ({ ...f })) : blankRows(id))

function Composer({ order, passcode, setOrder }) {
  const chosen = orderMethod(order)
  const sentPd = order.paymentDetails && !order.paymentDetails.auto ? order.paymentDetails : null
  const initialId = findMethod(order.paymentDetails?.methodId || chosen.id).id

  const [saved, setSaved] = useState(readSaved)
  const [methodId, setMethodId] = useState(initialId)
  // Typed details are kept per method, so switching never loses or mixes them.
  const [rowsBy, setRowsBy] = useState(() => {
    const first = sentPd?.fields?.length && initialId !== 'crypto'
      ? sentPd.fields.map((f) => ({ ...f }))
      : startRows(initialId, readSaved())
    return { [initialId]: first }
  })
  const [wallets, setWallets] = useState(ALL_WALLETS)
  const [dueText, setDueText] = useState(String(order.paymentDetails?.dueNow ?? orderDueNow(order)))
  const [otherName, setOtherName] = useState(sentPd?.methodId === 'other' ? sentPd.methodLabel || '' : (chosen.id === 'other' ? order.paymentMethod || '' : ''))
  const [note, setNote] = useState(sentPd?.note || '')
  // null = "use the standard wording", so defaults keep following the amount.
  const [subject, setSubject] = useState(null)
  const [intro, setIntro] = useState(null)
  const [opening, setOpening] = useState(null)
  const [closing, setClosing] = useState(null)
  // Amounts typed into your own wording don't follow the amount box.
  const [amountAck, setAmountAck] = useState('') // the exact mismatch you approved
  // 'paste' = drop everything in one box; 'boxes' = fill each field. Details
  // already sent or saved open as boxes so they can be checked.
  const [mode, setMode] = useState(() => ((sentPd?.fields?.length || readSaved()[initialId]?.length) ? 'boxes' : 'paste'))
  const [pasteBy, setPasteBy] = useState({})
  const [remember, setRemember] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState(null)

  const method = findMethod(methodId)
  const isCrypto = !!method.crypto
  const label = methodId === 'other' ? (otherName.trim() || order.paymentMethod || 'your chosen payment method') : method.label
  const rows = isCrypto ? walletFields(wallets) : rowsBy[methodId] || blankRows(methodId)
  const total = Number(order.amountDue) || 0
  const instalment = Math.round(total / 4)
  const dueNow = Number(dueText)
  const dueValid = Number.isFinite(dueNow) && dueNow > 0
  const missing = isCrypto ? [] : rows.filter((r) => r.required && !r.value.trim()).map((r) => r.label)
  const filled = rows.filter((r) => r.value.trim())
  const pasting = !isCrypto && mode === 'paste'
  const paste = pasteBy[methodId] || ''
  // "Detail 2" means nothing to a customer, so it has to be renamed first.
  const unnamed = isCrypto ? [] : filled.filter((r) => /^Detail \d+$/.test(r.label.trim()))

  const defaults = paymentMethodParts(methodId, dueValid ? dueNow : 0, order.orderNumber, label)
  const base = {
    order, methodId, methodLabel: label, note, dueNow: dueValid ? dueNow : 0,
    opening: opening ?? defaults.opening, closing: closing ?? defaults.closing,
    subject: subject ?? '',
    intro: intro ?? defaultPaymentIntro(order, label),
  }
  // Unfilled required rows show as placeholders so the layout can be judged early.
  // Sending stays blocked until they're filled, so a placeholder can never go out.
  const placeholders = rows
    .filter((r) => r.value.trim() || (r.required && !pasting))
    .map((r) => ({ label: r.label, value: r.value.trim() || '— not filled in yet —' }))
  const previewFields = placeholders.length ? placeholders : [{ label: 'Payment details', value: '— not filled in yet —' }]
  const mail = paymentDetailsEmail({ ...base, fields: previewFields })

  const problems = [
    !order.customerEmail ? 'This order has no customer email.' : '',
    !dueValid ? 'Enter the amount due now.' : '',
    methodId === 'other' && !otherName.trim() && !order.paymentMethod ? 'Name the payment method.' : '',
    isCrypto && !wallets.length ? 'Tick at least one wallet.' : '',
    !isCrypto && !filled.length ? 'Paste or fill in the payment details.' : '',
    !pasting && missing.length && filled.length ? `Still empty: ${missing.join(', ')}. Fill them in or remove the row.` : '',
    unnamed.length ? `Give a proper name to: ${unnamed.map((r) => r.label).join(', ')}.` : '',
  ].filter(Boolean)

  const quoted = [subject, intro, opening, closing, note].join(' ').match(/\$\s?\d[\d,]*(\.\d+)?/g) || []
  const expected = [dueNow, total]
  const staleAmounts = [...new Set(quoted.filter((q) => !expected.includes(Number(q.replace(/[$,\s]/g, '')))))]
  const mismatch = staleAmounts.length ? `${staleAmounts.join(',')}|${dueNow}` : ''
  if (mismatch && amountAck !== mismatch) problems.push(`Your wording mentions ${staleAmounts.join(', ')}, which is neither the amount due nor the order total.`)

  const usedCrypto = !!chosen.crypto
  const discountWarning = usedCrypto && !isCrypto
    ? 'This order total already includes the crypto discount. If the customer is switching away from crypto, check the amount.'
    : !usedCrypto && isCrypto
      ? 'This total does not include the crypto discount. Adjust the amount if you are giving it.'
      : ''

  function pickMethod(id) {
    if (id === methodId) return
    setRowsBy((prev) => (prev[id] ? prev : { ...prev, [id]: startRows(id, saved) }))
    setMethodId(id)
    setSubject(null); setIntro(null); setOpening(null); setClosing(null)
    setResult(null)
  }

  const setRows = (next) => { setRowsBy((prev) => ({ ...prev, [methodId]: next })); setResult(null) }
  const setRow = (i, patch) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)))

  // Every change to the paste box re-separates it straight into the email.
  function onPaste(text) {
    setPasteBy((prev) => ({ ...prev, [methodId]: text }))
    const parsed = parsePastedDetails(text, methodId)
    setRows(parsed.length ? parsed.map((f) => ({ ...f, required: false, custom: true })) : blankRows(methodId))
  }

  function forgetSaved() {
    const next = { ...saved }
    delete next[methodId]
    writeSaved(next)
    setSaved(next)
    setRows(blankRows(methodId))
  }

  async function send() {
    setSending(true)
    const res = await adminSend('/api/admin/send-payment-email', passcode, {
      orderId: order.orderNumber, methodId, methodLabel: label, fields: filled,
      intro: base.intro, opening: base.opening, closing: base.closing, note, subject: mail.subject, dueNow,
    })
    setSending(false)
    setConfirming(false)
    setResult(res)
    if (res.type === 'sent') {
      if (remember && !isCrypto) {
        const next = { ...saved, [methodId]: filled }
        writeSaved(next)
        setSaved(next)
      }
      setOrder((o) => ({ ...o, status: ['payment-confirmed', 'verified'].includes(o.status) ? o.status : 'payment-sent' }))
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const customerPageHref = `/order/payment-details/?id=${encodeURIComponent(order.orderNumber)}`
  const orderHref = `/admin/orders/${encodeURIComponent(order.orderNumber)}/`

  return (
    <div className="composer-page">
      <Link href={orderHref} className="back-link"><ArrowLeftIcon /> Back to order</Link>
      <div className="detail-header">
        <h1>Send payment details</h1>
        <p className="detail-meta">
          <strong>{order.orderNumber}</strong> · {order.customerName}
          {order.customerEmail ? ` · ${order.customerEmail}` : ''} · {money(total)} <OrderStatusBadge status={order.status} />
        </p>
      </div>

      {result?.type === 'sent' ? (
        <div className="success-box" role="status">
          <CheckIcon />
          <p>Sent to {order.customerEmail}.</p>
          <p className="sub">They can copy each detail with one tap on their own payment page.</p>
          <div className="success-actions">
            <a href={customerPageHref} target="_blank" rel="noopener noreferrer" className="btn-sm">See their payment page ↗</a>
            <Link href={orderHref} className="btn-sm">Back to order</Link>
            <Link href="/admin/orders/" className="btn-sm">All orders</Link>
          </div>
        </div>
      ) : null}

      <div className="composer">
        <div className="composer-edit">
          <section className="panel">
            <h2><span className="step-n">1</span> Payment method</h2>
            <p className="panel-sub">Customer chose <strong>{order.paymentMethod || 'nothing recorded'}</strong>{isPayIn4(order) ? ' · Pay in 4' : ''}.</p>
            <div className="method-grid">
              {REPLY_METHODS.map((m) => (
                <button key={m.id} type="button" onClick={() => pickMethod(m.id)} aria-pressed={m.id === methodId} className={`method-chip${m.id === methodId ? ' active' : ''}`}>
                  <span>{m.label}</span>
                  {m.id === chosen.id && chosen.id !== 'other' ? <em>Customer’s choice</em> : null}
                </button>
              ))}
            </div>
            {chosen.id !== 'other' && methodId !== chosen.id ? (
              <div className="alert alert-warning">You’re replying with {label}, but the customer chose {chosen.label}. Only do this if you’ve agreed the change with them.</div>
            ) : null}
            {methodId === 'other' ? (
              <div className="form-group tight">
                <label className="form-label" htmlFor="other-name">Method name the customer will see</label>
                <input id="other-name" className="form-input" value={otherName} onChange={(e) => setOtherName(e.target.value)} placeholder={order.paymentMethod || 'e.g. Payment link'} />
              </div>
            ) : null}
          </section>

          <section className="panel">
            <h2><span className="step-n">2</span> Amount to request now</h2>
            <div className="amount-row">
              <span className="amount-prefix">$</span>
              <input data-follow="Amount due now" aria-label="Amount due now in US dollars" className="form-input amount-input" type="number" inputMode="decimal" min="0" step="0.01" value={dueText} onChange={(e) => { setDueText(e.target.value); setResult(null) }} />
              <button type="button" className="btn-sm" onClick={() => setDueText(String(total))}>Full {money(total)}</button>
              {isPayIn4(order) ? <button type="button" className="btn-sm" onClick={() => setDueText(String(instalment))}>1st of 4 · {money(instalment)}</button> : null}
            </div>
            {isPayIn4(order) ? <p className="hint">Pay-in-4 order: request the first instalment now.</p> : null}
            {isFreightOrder(order) ? <div className="alert alert-warning">Freight item: add the quoted delivery cost to the amount, and mention it in your note.</div> : null}
            {discountWarning ? <div className="alert alert-warning">{discountWarning}</div> : null}
          </section>

          <section className="panel">
            <h2><span className="step-n">3</span> Where they send it</h2>
            {isCrypto ? (
              <>
                <p className="panel-sub">Your wallet addresses come from the site settings and can’t be edited here.</p>
                {CRYPTO_WALLETS.map((w) => (
                  <label key={w.id} className="wallet-row">
                    <input type="checkbox" checked={wallets.includes(w.id)} onChange={(e) => setWallets(e.target.checked ? ALL_WALLETS.filter((x) => x === w.id || wallets.includes(x)) : wallets.filter((x) => x !== w.id))} />
                    <span><strong>{w.label}</strong><code>{w.address}</code></span>
                  </label>
                ))}
              </>
            ) : (
              <>
                <div className="seg detail-tabs" role="tablist" aria-label="How to add the details">
                  <button type="button" role="tab" aria-selected={pasting} className={pasting ? 'active' : ''} onClick={() => setMode('paste')}>Paste details</button>
                  <button type="button" role="tab" aria-selected={!pasting} className={!pasting ? 'active' : ''} onClick={() => setMode('boxes')}>Fill in boxes</button>
                </div>
                {pasting ? (
                  <div className="paste-box">
                    <textarea data-follow={`Pay with ${label}`} data-follow-values="" aria-label="Paste payment details" className="form-textarea mono" rows={6} value={paste} onChange={(e) => onPaste(e.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder={'Paste everything here, e.g.\nAccount number: 12345678\nRouting number: 021000021\nBank name: Example Bank'} />
                    <p className="hint">It separates into rows below and in the email as you go. One detail per line works best. Check each row; changing this box rebuilds the rows.</p>
                  </div>
                ) : null}
                {pasting && filled.length ? <p className="split-title">Separated into {filled.length} row{filled.length === 1 ? '' : 's'}</p> : null}
                {rows.map((r, i) => (pasting && !r.value && !r.custom ? null : (
                  <div className="field-row" key={i}>
                    {r.custom ? (
                      <input data-follow={`Pay with ${label}`} aria-label={`Label for row ${i + 1}`} className="form-input field-label-input" value={r.label} onChange={(e) => setRow(i, { label: e.target.value })} placeholder="Label" />
                    ) : (
                      <label className="field-label" htmlFor={`pf-${i}`}>{r.label}{r.required ? <b aria-label="required"> *</b> : null}</label>
                    )}
                    <input id={`pf-${i}`} data-follow={r.required ? r.label : `Pay with ${label}`} aria-label={r.label || `Value ${i + 1}`} className="form-input mono" value={r.value} onChange={(e) => setRow(i, { value: e.target.value })} autoComplete="off" autoCapitalize="off" spellCheck={false} />
                    <button type="button" className="row-remove" onClick={() => setRows(rows.filter((_, j) => j !== i))} aria-label={`Remove ${r.label || 'row'}`}>×</button>
                  </div>
                )))}
                <div className="row-tools">
                  <button type="button" className="btn-sm" onClick={() => setRows([...rows, { label: '', value: '', required: false, custom: true }])}>+ Add a row</button>
                  <button type="button" className="btn-sm" onClick={() => { setPasteBy((prev) => ({ ...prev, [methodId]: '' })); setRows(blankRows(methodId)) }}>Clear</button>
                  {saved[methodId] ? <button type="button" className="btn-danger" onClick={forgetSaved}>Forget saved details</button> : null}
                </div>
                <label className="check-row">
                  <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                  <span>Remember these {method.label} details on this device (saved after a successful send)</span>
                </label>
              </>
            )}
          </section>

          <section className="panel">
            <h2><span className="step-n">4</span> Your message</h2>
            <div className="form-group">
              <label className="form-label" htmlFor="note">Personal note <span className="optional">optional — shown in a highlighted box</span></label>
              <textarea id="note" data-follow="Amount due now" className="form-textarea" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Great choice of bike! Reply any time if you have questions before paying." />
            </div>
            <details className="wording">
              <summary>Edit the standard wording</summary>
              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input id="subject" className="form-input" value={subject ?? mail.subject} onChange={(e) => setSubject(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="intro">Greeting</label>
                <textarea id="intro" data-follow="Hi " className="form-textarea" rows={4} value={base.intro} onChange={(e) => setIntro(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="opening">Line above the details</label>
                <textarea id="opening" data-follow={`Pay with ${label}`} className="form-textarea" rows={2} value={base.opening} onChange={(e) => setOpening(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="closing">Line below the details</label>
                <textarea id="closing" data-follow="Copy payment details" className="form-textarea" rows={3} value={base.closing} onChange={(e) => setClosing(e.target.value)} />
              </div>
              <button type="button" className="btn-sm" onClick={() => { setSubject(null); setIntro(null); setOpening(null); setClosing(null) }}>Restore standard wording</button>
            </details>
          </section>

          <div className="send-bar">
            {problems.length ? (
              <ul className="send-problems">{problems.map((p) => <li key={p}>{p}</li>)}</ul>
            ) : (
              <p className="send-ready"><CheckIcon /> Ready: {money(dueNow)} by {label} to {order.customerEmail}</p>
            )}
            {staleAmounts.length ? (
              <label className="check-row">
                <input type="checkbox" checked={amountAck === mismatch} onChange={(e) => setAmountAck(e.target.checked ? mismatch : '')} />
                <span>That figure is intentional</span>
              </label>
            ) : null}
            {result?.type === 'warn' ? <div className="alert alert-warning" role="alert">{result.text} Your details were saved.</div> : null}
            {result?.type === 'error' ? <div className="alert alert-error" role="alert">{result.text}</div> : null}
            <button type="button" className="btn-primary btn-block" disabled={sending || problems.length > 0} onClick={() => setConfirming(true)}>
              {order.status === 'pending' ? 'Review and send' : 'Review and resend'}
            </button>
          </div>
        </div>

        <EmailPreview mail={mail} to={order.customerEmail} />
      </div>

      <ConfirmSend
        open={confirming}
        title="Send this email?"
        busy={sending}
        confirmLabel="Send email"
        onCancel={() => setConfirming(false)}
        onConfirm={send}
        rows={[
          { label: 'To', value: order.customerEmail },
          { label: 'Method', value: label },
          { label: 'Amount', value: money(dueValid ? dueNow : 0) },
          ...filled.map((f) => ({ label: f.label, value: f.value })),
        ]}
      />
    </div>
  )
}

function Loader() {
  const orderId = useSearchParams().get('id') || ''
  const { data: order, setData, loading, failed, passcode } = useRecord(orderId ? `/api/admin/orders/${encodeURIComponent(orderId)}` : '', 'order')

  if (loading) return <p className="loading">Loading order…</p>
  if (!order) {
    return (
      <div className="empty-state">
        <p>{failed ? 'Couldn’t load the order — refresh and try again.' : orderId ? `Order ${orderId} not found.` : 'Open this page from an order.'}</p>
        <Link href="/admin/orders/" className="btn-sm">Back to orders</Link>
      </div>
    )
  }
  return <Composer order={order} setOrder={setData} passcode={passcode} />
}

export default function SendPaymentEmailPage() {
  return (
    <Suspense fallback={<p className="loading">Loading…</p>}>
      <Loader />
    </Suspense>
  )
}
