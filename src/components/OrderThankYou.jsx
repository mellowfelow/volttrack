'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { SITE } from '@/config/site'
import CryptoPaymentPanel from '@/components/CryptoPaymentPanel'
import OrderProgress from '@/components/OrderProgress'
import '@/app/order/order.css'

const ORDER_KEY = 'vt-last-order'

// Reads the order snapshot CheckoutClient stashed in sessionStorage right
// before clearing the cart (there's no backend/database to look the order up
// by ID, so this is the only place the details exist). Falls back to a plain
// confirmation message if it's missing (direct visit, cleared storage, etc).
export default function OrderThankYou() {
  const [order, setOrder] = useState(null)
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(ORDER_KEY)
      if (raw) setOrder(JSON.parse(raw))
    } catch { /* sessionStorage unavailable — fall back below */ }
    setChecked(true)
  }, [])

  // Before hydration (and on a direct visit with no stored order) render the
  // plain confirmation — this keeps a real <h1> in the server-rendered HTML.
  if (!checked || !order) {
    return (
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container prose" style={{ textAlign: 'center' }}>
          <h1>Order enquiry received</h1>
          <p className="lead">
            Thanks for your order enquiry. We&rsquo;ll confirm stock, shipping and the best
            payment method for you and follow up shortly.
          </p>
          <p><Link href="/shop/" className="btn">Keep browsing bikes</Link></p>
        </div>
      </section>
    )
  }

  return (
    <section className="section" style={{ paddingTop: 40 }}>
      <div className="container prose" style={{ textAlign: 'center' }}>
        <h1>{order.crypto ? 'Order received — pay now' : 'Order received'}</h1>
        {order.crypto ? (
          <p className="lead">
            Thanks — your order is logged. Pay with the crypto details below, then upload your
            payment confirmation. The same details are in your confirmation email.
          </p>
        ) : (
          <p className="lead">
            Thank you — your order is safely with us, and there&rsquo;s nothing to pay just yet.
          </p>
        )}
        <p className="form-note">Order reference: <strong>{order.orderNumber}</strong></p>
      </div>
      <div className="container next-steps">
        <OrderProgress stage={1} />
        {order.crypto ? null : (
          <ol>
            <li><strong>We check your order.</strong> {order.freight ? 'We confirm stock and quote freight delivery before you pay.' : 'We confirm stock and final pricing.'}</li>
            <li><strong>We email your {order.paymentMethod} details.</strong> Look for a message from {SITE.name} (check spam too).</li>
            <li><strong>You pay and upload a screenshot.</strong> There&rsquo;s a one-tap button in that email.</li>
            <li><strong>We arrange dispatch</strong> once your payment clears.</li>
          </ol>
        )}
      </div>
      {order.crypto ? (
        <div className="container" style={{ margin: '8px auto 24px' }}>
          <CryptoPaymentPanel
            amount={order.dueNow != null ? order.dueNow : order.total}
            orderNumber={order.orderNumber}
            payIn4={!!order.payIn4}
          />
        </div>
      ) : null}
      <div className="container" style={{ maxWidth: 480, margin: '24px auto 0' }}>
        <div className="order-summary">
          {order.items.map((i) => (
            <div className="order-row" key={i.key}>
              <span>{i.name} × {i.qty}</span>
              <span>{SITE.currencySymbol}{(i.price * i.qty).toLocaleString('en-US')}</span>
            </div>
          ))}
          <div className="order-row">
            <span>Subtotal</span><span>{SITE.currencySymbol}{order.subtotal.toLocaleString('en-US')}</span>
          </div>
          {order.bundleDiscount > 0 ? (
            <div className="order-row discount">
              <span>Accessory bundle discount</span><span>−{SITE.currencySymbol}{order.bundleDiscount.toLocaleString('en-US')}</span>
            </div>
          ) : null}
          {order.discount > 0 ? (
            <div className="order-row discount">
              <span>Crypto discount</span><span>−{SITE.currencySymbol}{order.discount.toLocaleString('en-US')}</span>
            </div>
          ) : null}
          <div className="order-row total">
            <span>Total</span><span>{SITE.currencySymbol}{order.total.toLocaleString('en-US')}</span>
          </div>
          <div className="order-row muted"><span>Payment method</span><span>{order.paymentMethod}</span></div>
          <div className="order-row muted"><span>Payment plan</span><span>{order.paymentPlan}</span></div>
          {order.installment ? (
            <div className="order-row muted">
              <span>First instalment (due now)</span><span>{SITE.currencySymbol}{order.installment.toLocaleString('en-US')}</span>
            </div>
          ) : null}
        </div>
      </div>
      <div className="container" style={{ textAlign: 'center', marginTop: 24 }}>
        <Link href="/shop/" className="btn">Keep browsing bikes</Link>
      </div>
    </section>
  )
}
