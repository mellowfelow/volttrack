// Marks an order's payment as verified and (optionally) emails the customer a
// friendly "payment received" confirmation.
import { NextResponse } from 'next/server'
import { checkAdminPasscode } from '@/lib/adminAuth'
import { getOrder, markPaymentVerified } from '@/lib/orderStore'
import { sendMail } from '@/lib/mailer'
import { paymentVerifiedEmail } from '@/lib/customerEmails'
import { SITE } from '@/config/site'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const fail = (error, status = 400) => NextResponse.json({ ok: false, error }, { status })

export async function POST(request) {
  const denied = checkAdminPasscode(request)
  if (denied) return denied

  let body
  try {
    body = await request.json()
  } catch {
    return fail('Invalid request body')
  }
  const { orderId, sendEmail } = body || {}
  const amount = Number(body?.amount)
  if (!orderId) return fail('Missing order number.')
  if (!Number.isFinite(amount) || amount <= 0) return fail('Enter the amount you received.')

  const order = await getOrder(orderId)
  if (!order) return fail('Order not found.', 404)

  if (!sendEmail) {
    await markPaymentVerified(order.orderNumber, { amount, emailed: false })
    return NextResponse.json({ ok: true, sent: false, skipped: true })
  }
  if (!order.customerEmail) return fail('This order has no customer email on file.')

  const mail = paymentVerifiedEmail({
    order,
    amount,
    message: typeof body.message === 'string' ? body.message.slice(0, 3000) : undefined,
    subject: typeof body.subject === 'string' ? body.subject.slice(0, 160) : undefined,
  })
  const result = await sendMail({
    to: order.customerEmail,
    subject: mail.subject,
    html: mail.html,
    text: mail.text,
    replyTo: SITE.reply.channels.email,
  })
  // Only change the status once the customer has really been told.
  if (result.sent) await markPaymentVerified(order.orderNumber, { amount, emailed: true })

  return NextResponse.json({ ok: true, sent: result.sent, reason: result.reason || null })
}
