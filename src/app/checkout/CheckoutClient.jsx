'use client'
import CryptoWallets from '@/components/CryptoWallets'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { SITE, FORMS } from '@/config/site'
import { getCart, subscribe, totals, clearCart } from '@/lib/cart'

const THANK_YOU = '/thank-you-order/'
const ORDER_KEY = 'vt-last-order'

// Short human-shareable reference, e.g. VT-7K3F9X. No backend/database, so
// this is a client-generated reference for the customer + the order email —
// not a guaranteed-unique database ID (6 chars is plenty for this order volume).
function genOrderNumber() {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase()
  return `VT-${rand}`
}

export default function CheckoutClient() {
  const formRef = useRef(null)
  const [items, setItems] = useState([])
  const [method, setMethod] = useState(SITE.paymentMethods[0].id)
  const [plan, setPlan] = useState(SITE.paymentPlans[0].id)
  const [error, setError] = useState('')
  const [orderNumber] = useState(genOrderNumber)
  const [placing, setPlacing] = useState(false)
  // The ref locks instantly; state alone would let a fast second tap through.
  const lock = useRef(false)

  // Coming back with the browser's Back button must not leave the button stuck.
  useEffect(() => {
    const unlock = (e) => { if (e.persisted) { lock.current = false; setPlacing(false) } }
    window.addEventListener('pageshow', unlock)
    return () => window.removeEventListener('pageshow', unlock)
  }, [])

  useEffect(() => {
    setItems(getCart())
    return subscribe(setItems)
  }, [])

  const selected = SITE.paymentMethods.find((m) => m.id === method) || {}
  const isCrypto = !!selected.crypto
  const t = totals(items, isCrypto)
  const payIn4 = plan === 'pay-in-4'
  const installment = Math.round(t.total / 4)
  // What the customer owes right now: the whole total, or just the first Pay in 4 instalment.
  const dueNow = payIn4 ? installment : t.total
  const selectedPlan = SITE.paymentPlans.find((p) => p.id === plan) || {}

  const hasFreight = items.some((i) => i.freight)

  // Line format includes the variant name, e.g.
  // "Stark Varg EX — Alpha (80HP) × 1 — $13,900"
  const orderText = items
    .map((i) => `${i.name} × ${i.qty} — ${SITE.currencySymbol}${(i.price * i.qty).toLocaleString('en-US')}`)
    .join('\n')

  const keyPending = !FORMS.web3formsKey || FORMS.web3formsKey.startsWith('YOUR-')

  function onSubmit(e) {
    e.preventDefault()
    if (lock.current) return
    setError('')
    if (!items.length) { setError('Your cart is empty.'); return }
    lock.current = true
    setPlacing(true)
    const form = formRef.current
    const done = () => {
      // Snapshot the order for the thank-you page before the cart is cleared —
      // there's no backend/database, so this is the only place that data exists.
      try {
        sessionStorage.setItem(ORDER_KEY, JSON.stringify({
          orderNumber,
          date: new Date().toISOString(),
          items: items.map((i) => ({ key: i.key || i.slug, name: i.name, qty: i.qty, price: i.price })),
          subtotal: t.subtotal,
          bundleDiscount: t.bundleDiscount,
          discount: t.discount,
          total: t.total,
          paymentMethod: selected.label || method,
          paymentPlan: selectedPlan.label || plan,
          freight: hasFreight,
          installment: payIn4 ? installment : null,
          // Crypto orders pay immediately on the thank-you page (wallets + QR).
          crypto: isCrypto,
          dueNow,
          payIn4,
        }))
      } catch { /* sessionStorage unavailable (private mode etc.) — thank-you page falls back */ }
      clearCart()
      window.location.href = THANK_YOU
    }
    const fail = () => {
      lock.current = false
      setPlacing(false)
      setError('Something went wrong submitting your order. Please use the chat button or the contact page to reach us.')
    }

    if (FORMS.provider === 'web3forms') {
      if (keyPending) { done(); return }
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
        .then((r) => r.json().then((d) => ({ status: r.status, data: d })))
        .then((res) => {
          if (res.status === 200 && res.data.success) done()
          else throw new Error((res.data && res.data.message) || 'Submission failed')
        })
        .catch(fail)
      return
    }

    const endpoint = FORMS.provider === 'smtp' ? '/api/order' : '/api/submit'
    fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    })
      .then((r) => r.json().then((d) => ({ status: r.status, data: d })))
      .then((res) => {
        if (res.status === 200 && res.data.ok) done()
        else throw new Error((res.data && res.data.error) || 'Submission failed')
      })
      .catch(fail)
  }

  if (items.length === 0 && !placing) {
    return (
      <section className="section" style={{ paddingTop: 8 }}>
        <div className="container">
          <h1>Checkout</h1>
          <p className="lead">Your cart is empty.</p>
          <Link href="/shop/" className="btn">Shop electric dirt bikes</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="section" style={{ paddingTop: 8 }}>
      <div className="container">
        <h1>Checkout</h1>
        <form ref={formRef} onSubmit={onSubmit}>
          {/* hidden fields: web3forms (direct) or /api/submit (Resend), per FORMS.provider */}
          {FORMS.provider === 'web3forms' ? <input type="hidden" name="access_key" value={FORMS.web3formsKey} /> : null}
          <input type="hidden" name="subject" value={`VoltTrack — New Order ${orderNumber}`} />
          <input type="hidden" name="order_number" value={orderNumber} />
          <input type="hidden" name="from_name" value="VoltTrack Checkout" />
          <input type="hidden" name="replyto" value="" />
          <input type="hidden" name="order" value={orderText} />
          <input type="hidden" name="payment_method" value={selected.label || method} />
          <input type="hidden" name="has_freight" value={hasFreight ? 'yes' : ''} />
          <input type="hidden" name="payment_plan" value={selectedPlan.label || plan} />
          <input type="hidden" name="subtotal_usd" value={t.subtotal} />
          <input type="hidden" name="bundle_discount_usd" value={t.bundleDiscount} />
          <input type="hidden" name="crypto_discount_usd" value={t.discount} />
          <input type="hidden" name="total_usd" value={t.total} />
          <input type="hidden" name="amount_due_now_usd" value={dueNow} />
          <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" />

          <div className="grid cols-2" style={{ alignItems: 'start' }}>
            <div>
              <h2 style={{ fontSize: '1.2rem' }}>Your details</h2>
              <div className="field">
                <label htmlFor="name">Full name</label>
                <input id="name" name="name" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required autoComplete="email"
                  onChange={(e) => { const rt = formRef.current.querySelector('input[name="replyto"]'); if (rt) rt.value = e.target.value }} />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" />
              </div>
              <div className="field">
                <label htmlFor="address">Shipping address (Lower 48)</label>
                <textarea id="address" name="address" rows={3} required></textarea>
              </div>
              <div className="field">
                <label htmlFor="notes">Order notes (optional)</label>
                <textarea id="notes" name="notes" rows={2}></textarea>
              </div>

              <h2 style={{ fontSize: '1.2rem', marginTop: 18 }}>Payment method</h2>
              <div className="pay-options">
                {SITE.paymentMethods.map((m) => (
                  <label key={m.id} className={`pay-option${method === m.id ? ' selected' : ''}${m.disabled ? ' disabled' : ''}`} style={m.disabled ? { opacity: 0.5, cursor: 'not-allowed' } : undefined}>
                    <input
                      type="radio" name="payment_choice" value={m.id}
                      checked={method === m.id} onChange={() => !m.disabled && setMethod(m.id)}
                      disabled={m.disabled}
                    />
                    <span>
                      {m.label}{m.crypto ? ` — save ${Math.round(SITE.cryptoDiscount * 100)}%` : ''}
                      {method === m.id && m.hint ? <small className="pay-option-hint">{m.hint}</small> : null}
                    </span>
                  </label>
                ))}
              </div>

              {isCrypto ? (
                <div style={{ marginTop: 8 }}>
                  <p className="form-note" style={{ marginTop: 0 }}>
                    Our wallet addresses are below. After you place your order you’ll also see them
                    with QR codes straight away, and they’re emailed to you — so you can pay immediately.
                  </p>
                  <CryptoWallets />
                </div>
              ) : null}

              <h2 style={{ fontSize: '1.2rem', marginTop: 18 }}>Finance — Pay in 4</h2>
              <p className="form-note" style={{ marginTop: 0 }}>
                Choose Pay in 4 with <strong>any</strong> payment method above — 4 interest-free
                instalments, pay the first now to confirm your order.
              </p>
              <div className="pay-options">
                {SITE.paymentPlans.map((pl) => (
                  <label key={pl.id} className={`pay-option${plan === pl.id ? ' selected' : ''}`}>
                    <input
                      type="radio" name="payment_plan_choice" value={pl.id}
                      checked={plan === pl.id} onChange={() => setPlan(pl.id)}
                    />
                    <span>{pl.label}{pl.id === 'pay-in-4' ? ` — 4 × ${SITE.currencySymbol}${installment.toLocaleString('en-US')}` : ''}</span>
                  </label>
                ))}
              </div>
              {payIn4 ? (
                <p className="form-note" style={{ marginTop: 8 }}>{SITE.payIn4Detail}</p>
              ) : null}
            </div>

            <div className="order-summary">
              <h2 style={{ fontSize: '1.2rem' }}>Order summary</h2>
              <p className="form-note" style={{ marginTop: -4 }}>Order reference: <strong>{orderNumber}</strong></p>
              {items.map((i) => (
                <div className="order-row" key={i.key || i.slug}>
                  <span>{i.name} × {i.qty}</span>
                  <span>{SITE.currencySymbol}{(i.price * i.qty).toLocaleString('en-US')}</span>
                </div>
              ))}
              <div className="order-row"><span>Subtotal</span><span>{SITE.currencySymbol}{t.subtotal.toLocaleString('en-US')}</span></div>
              {t.bundleDiscount > 0 ? (
                <div className="order-row discount">
                  <span>Accessory bundle (−{Math.round(t.bundleRate * 100)}%)</span>
                  <span>−{SITE.currencySymbol}{t.bundleDiscount.toLocaleString('en-US')}</span>
                </div>
              ) : null}
              <div className="order-row muted"><span>Shipping</span><span>{hasFreight ? 'Freight quoted before you pay' : SITE.freeShippingText}</span></div>
              {isCrypto ? (
                <div className="order-row discount">
                  <span>Crypto discount ({Math.round(t.rate * 100)}%)</span>
                  <span>−{SITE.currencySymbol}{t.discount.toLocaleString('en-US')}</span>
                </div>
              ) : (
                <div className="order-row muted"><span>Crypto discount</span><span>pay with BTC/USDT to save {Math.round(SITE.cryptoDiscount * 100)}%</span></div>
              )}
              <div className="order-row total"><span>Total</span><span>{SITE.currencySymbol}{t.total.toLocaleString('en-US')}</span></div>
              {payIn4 ? (
                <>
                  <div className="order-row" style={{ color: 'var(--brand)', fontWeight: 700 }}>
                    <span>Pay in 4 (interest-free)</span><span>4 × {SITE.currencySymbol}{installment.toLocaleString('en-US')}</span>
                  </div>
                  <div className="order-row"><span>First instalment (due now to confirm)</span><span>{SITE.currencySymbol}{installment.toLocaleString('en-US')}</span></div>
                  <div className="order-row muted"><span>Then 3 × {SITE.currencySymbol}{installment.toLocaleString('en-US')}</span><span>over time</span></div>
                </>
              ) : null}

              {error ? <p style={{ color: '#b91c1c', fontWeight: 600 }}>{error}</p> : null}
              <button type="submit" className="btn" style={{ width: '100%' }} disabled={placing} aria-busy={placing}>
                {placing ? 'Placing your order…' : 'Place order'}
              </button>
              {placing ? <p className="form-note" role="status">This can take a few seconds. Please keep this page open.</p> : null}
              <p className="form-note">
                {SITE.financing}. {isCrypto ? 'Crypto orders show wallet details immediately; we confirm stock and final pricing once your payment is verified' : `We confirm stock and final pricing, then email your ${selected.label} payment details`} —
                no card is charged online. Prices are estimates and may change due to import tariffs.
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
