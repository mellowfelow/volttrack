import { NextResponse } from 'next/server'
import { checkAdminPasscode } from '@/lib/adminAuth'
import { getEnquiry, markEnquiryReplied } from '@/lib/enquiryStore'
import { sendMail } from '@/lib/mailer'
import { enquiryReplyEmail } from '@/lib/customerEmails'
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
  const { enquiryId, includeOriginal } = body || {}
  const message = String(body?.message || '').trim().slice(0, 8000)
  const subject = String(body?.subject || '').trim().slice(0, 160)
  if (!enquiryId || !message) return fail('Write a message before sending.')

  const enquiry = await getEnquiry(enquiryId)
  if (!enquiry) return fail('Enquiry not found.', 404)
  if (!enquiry.email) return fail('This enquiry has no email address.')

  const mail = enquiryReplyEmail({ enquiry, subject, message, includeOriginal: includeOriginal !== false })
  const result = await sendMail({
    to: enquiry.email,
    subject: mail.subject,
    html: mail.html,
    text: mail.text,
    replyTo: SITE.reply.channels.email,
  })

  if (result.sent) await markEnquiryReplied(enquiryId, { subject: mail.subject, message })

  return NextResponse.json({ ok: true, sent: result.sent, reason: result.reason || null })
}
