// Public, no-auth endpoint behind the "Copy payment details" email link.
// The order number is the access token (same as the confirm-payment endpoint).
// Returns ONLY what the customer's own email already contained (plus their first
// name for the greeting) — never their email, phone, address or items.
import { NextResponse } from 'next/server'
import { SITE } from '@/config/site'
import { getOrder } from '@/lib/orderStore'
import { isValidOrderNumber } from '@/lib/orderNumber'
import { paymentTermsLines, orderDueNow, orderMethod, methodName, firstName, isPayIn4 } from '@/lib/order'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const NO_STORE = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }

export async function GET(request) {
  const id = String(new URL(request.url).searchParams.get('id') || '').trim().toUpperCase()
  if (!isValidOrderNumber(id, SITE.reply.orderPrefix)) {
    return NextResponse.json({ ok: false, error: 'That order link isn’t valid. Please use the link from your payment-details email.' }, { status: 400, headers: NO_STORE })
  }

  const order = await getOrder(id)
  if (!order || !order.paymentDetails || !order.paymentDetails.fields?.length) {
    return NextResponse.json(
      { ok: false, pending: true, error: 'Your payment details aren’t ready just yet. We’ll email them as soon as we’ve checked your order.' },
      { status: 404, headers: NO_STORE },
    )
  }

  const pd = order.paymentDetails
  const methodId = pd.methodId || orderMethod(order).id
  const amountDue = pd.dueNow != null ? Number(pd.dueNow) : orderDueNow(order)
  return NextResponse.json(
    {
      ok: true,
      orderNumber: order.orderNumber,
      firstName: firstName(order.customerName),
      amountDue,
      orderTotal: Number(order.amountDue) || amountDue,
      payIn4: isPayIn4(order),
      methodLabel: methodName(methodId, order, pd.methodLabel),
      status: order.status || 'pending',
      paymentDetails: { fields: pd.fields, opening: pd.opening || '', closing: pd.closing || '', note: pd.note || '' },
      terms: paymentTermsLines(order, methodId),
    },
    { headers: NO_STORE },
  )
}
