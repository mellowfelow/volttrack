import { NextResponse } from 'next/server'
import { checkAdminPasscode } from '@/lib/adminAuth'
import { getOrder, markOrderSent, savePaymentDetails } from '@/lib/orderStore'
import { sendMail } from '@/lib/mailer'
import { paymentDetailsEmail } from '@/lib/customerEmails'
import { matchMethod, cleanFields, isConfigWalletField } from '@/lib/order'
import { SITE } from '@/config/site'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const fail = (error, status = 400) => NextResponse.json({ ok: false, error }, { status })
const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : undefined)

export async function POST(request) {
  const denied = checkAdminPasscode(request)
  if (denied) return denied

  let body
  try {
    body = await request.json()
  } catch {
    return fail('Invalid request body')
  }
  const { orderId } = body || {}
  if (!orderId) return fail('Missing order number.')

  const method = matchMethod(body.methodId)
  if (!method) return fail('Choose a payment method.')

  let fields = cleanFields(body.fields)
  // Wallet addresses only ever come from the site config.
  if (method.crypto) fields = fields.filter(isConfigWalletField)
  if (!fields.length) return fail('Add at least one payment detail before sending.')

  const dueNow = Number(body.dueNow)
  if (!Number.isFinite(dueNow) || dueNow <= 0) return fail('Enter the amount due — it must be more than zero.')

  const order = await getOrder(orderId)
  if (!order) return fail('Order not found.', 404)
  if (!order.customerEmail) return fail('This order has no customer email on file.')

  const note = str(body.note, 2000) || ''
  // Same arguments the composer preview uses, so the email matches it exactly.
  const mail = paymentDetailsEmail({
    order,
    methodId: method.id,
    methodLabel: str(body.methodLabel, 60),
    fields,
    intro: str(body.intro, 1500),
    opening: str(body.opening, 1500),
    closing: str(body.closing, 1500),
    note,
    subject: str(body.subject, 160),
    dueNow,
  })

  // Save first so the customer's tap-to-copy page works even if SMTP is down.
  await savePaymentDetails(order.orderNumber, {
    methodId: method.id,
    methodLabel: mail.methodLabel,
    fields: mail.fields,
    opening: mail.opening,
    closing: mail.closing,
    note,
    subject: mail.subject,
    dueNow,
  })

  const result = await sendMail({
    to: order.customerEmail,
    subject: mail.subject,
    html: mail.html,
    text: mail.text,
    replyTo: SITE.reply.channels.email,
  })

  if (result.sent) await markOrderSent(order.orderNumber)

  return NextResponse.json({ ok: true, sent: result.sent, reason: result.reason || null })
}
