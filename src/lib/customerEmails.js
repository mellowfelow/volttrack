// Every customer-facing email, one builder each. All pure: the API routes send
// their output and the admin composers render the same output as the preview.
// Each returns { subject, html, text }.
import { SITE } from '@/config/site'
import {
  buildEmailHtml,
  amountPanelHtml,
  paymentDetailsCardHtml,
  summaryTableHtml,
  stepsHtml,
  noteHtml,
  bulletsHtml,
  quoteHtml,
  signOffHtml,
  sectionTitleHtml,
  emailParagraphHtml,
  blockButtonHtml,
} from '@/lib/emailTemplate'
import {
  money,
  firstName,
  methodName,
  orderMethod,
  orderDueNow,
  isPayIn4,
  isFreightOrder,
  paymentMethodParts,
  paymentTermsLines,
  paymentDetailsUrl,
  confirmPaymentUrl,
  cleanFields,
} from '@/lib/order'
import { isWhatsAppConfigured, waPaymentConfirmationLink } from '@/lib/whatsapp'

export const PRICE_NOTE = 'Prices are estimates and may change due to import tariff conditions.'

const signOffText = `Warm regards,\nThe ${SITE.name} team\n${SITE.reply.channels.email}\n`

function itemLines(order) {
  return (order.items || []).map((i) => ({ label: `${i.quantity} × ${i.name}`, value: i.price || '' }))
}

function totalLines(order, dueNow) {
  const total = Number(order.amountDue) || 0
  const subtotal = Number(order.subtotal) || total
  return [
    ...(subtotal > total ? [{ label: 'Subtotal', value: money(subtotal) }, { label: 'Discounts', value: `−${money(subtotal - total)}` }] : []),
    { label: 'Order total', value: money(total), strong: true },
    ...(dueNow != null && Number(dueNow) !== total ? [{ label: 'Due now', value: money(dueNow), strong: true }] : []),
  ]
}

const itemText = (order) => itemLines(order).map((i) => `  ${i.label}  ${i.value}`).join('\n')

function instalmentNote(order, dueNow) {
  const total = Number(order.amountDue) || 0
  if (!isPayIn4(order) || !(Number(dueNow) < total)) return ''
  return `First of 4 interest-free instalments · order total ${money(total)}`
}

// ── 1. Order received (every method except crypto, which pays at once) ──────
export function orderReceivedEmail(order) {
  const ref = order.orderNumber
  const method = methodName(orderMethod(order).id, order)
  const dueNow = orderDueNow(order)
  const freight = isFreightOrder(order)
  const intro = `Hi ${firstName(order.customerName)},\n\nThank you for your order — we're really glad you chose ${SITE.name}. We've received it safely, and there's nothing to pay just yet.`
  const steps = [
    { title: 'We check your order', text: freight ? 'We confirm stock and quote freight delivery before you pay anything.' : 'We confirm stock and final pricing.' },
    { title: `We email your ${method} details`, text: `A second email will show exactly where to send your payment with ${method}.` },
    { title: 'You pay and send a screenshot', text: 'Upload it with one tap from that email so we can match it to your order.' },
    { title: 'We arrange dispatch', text: 'Once your payment clears, we get your order moving.' },
  ]
  const html = buildEmailHtml({
    title: "We've received your order",
    refBadge: ref,
    preheader: `Thank you — your ${method} details are coming in a separate email.`,
    intro,
    afterRows: [
      sectionTitleHtml('Your order'),
      summaryTableHtml(itemLines(order), [
        ...totalLines(order, isPayIn4(order) ? dueNow : null),
        { label: 'Payment method', value: method },
        { label: 'Payment plan', value: isPayIn4(order) ? 'Pay in 4' : 'Pay in full' },
      ]),
      sectionTitleHtml('What happens next'),
      stepsHtml(steps),
      emailParagraphHtml('Anything you want to ask or change? Just reply to this email.'),
      signOffHtml(),
      '<div style="height:8px;line-height:8px;font-size:0">&nbsp;</div>',
      blockButtonHtml({ label: 'Contact us', url: `https://${SITE.domain}/contact/` }, 'outline'),
    ].join(''),
    footer: PRICE_NOTE,
  })
  const text = `${intro}\n\nOrder ${ref}\n${itemText(order)}\n  Order total: ${money(order.amountDue)}\n${isPayIn4(order) ? `  First instalment: ${money(dueNow)}\n` : ''}  Payment method: ${method}\n\nWhat happens next:\n${steps.map((s, i) => `${i + 1}. ${s.title} — ${s.text}`).join('\n')}\n\nAnything you want to ask or change? Just reply to this email.\n\n${signOffText}\n${PRICE_NOTE}\n`
  return { subject: `We've received your order ${ref} — ${SITE.name}`, html, text }
}

export function defaultPaymentIntro(order, label) {
  return `Hi ${firstName(order.customerName)},\n\nThank you for your order. Everything you need to pay with ${label} is below — take your time, and reply if anything is unclear.`
}

// ── 2. Payment details ─────────────────────────────────────────────────────
// Everything the admin can edit arrives as an argument; anything left out falls
// back to the method's default wording.
export function paymentDetailsEmail({
  order, methodId, methodLabel, fields, opening, closing, note, dueNow, subject,
  title, intro, preheader, showItems = true,
}) {
  const ref = order.orderNumber
  const method = methodId || orderMethod(order).id
  const label = methodName(method, order, methodLabel)
  const rows = cleanFields(fields)
  const amount = dueNow != null && dueNow !== '' ? Number(dueNow) : orderDueNow(order)
  const parts = paymentMethodParts(method, amount, ref, label)
  const open = opening != null ? opening : parts.opening
  const close = closing != null ? closing : parts.closing
  const hello = intro != null ? intro : defaultPaymentIntro(order, label)
  const sub = instalmentNote(order, amount)
  const terms = paymentTermsLines(order, method)
  const viewUrl = paymentDetailsUrl(ref)
  const confirmUrl = confirmPaymentUrl(ref)
  const waConfirm = isWhatsAppConfigured() ? waPaymentConfirmationLink(ref) : ''
  const heading = title || `Your ${label} payment details`

  const html = buildEmailHtml({
    title: heading,
    refBadge: ref,
    preheader: preheader || `${money(amount)} due by ${label} for order ${ref}.`,
    intro: hello,
    afterRows: [
      amountPanelHtml({ label: 'Amount due now', value: money(amount), sub }),
      noteHtml(note),
      emailParagraphHtml(open),
      paymentDetailsCardHtml(rows, `Pay with ${label}`),
      emailParagraphHtml(close),
      blockButtonHtml({ label: 'Copy payment details', url: viewUrl }, 'primary'),
      blockButtonHtml({ label: "I've paid — upload my screenshot", url: confirmUrl }, 'outline'),
      waConfirm ? blockButtonHtml({ label: 'Confirm on WhatsApp', url: waConfirm }, 'outline') : '',
      bulletsHtml('Good to know', terms),
      showItems && (order.items || []).length ? sectionTitleHtml('Your order') + summaryTableHtml(itemLines(order), totalLines(order, amount)) : '',
      signOffHtml(),
    ].join(''),
    footer: PRICE_NOTE,
  })

  const text = [
    `${heading} — ${ref}`,
    hello,
    `Amount due now: ${money(amount)}${sub ? ` (${sub})` : ''}`,
    String(note || '').trim(),
    open,
    rows.map((f) => `${f.label}: ${f.value}`).join('\n'),
    close,
    `Copy the details: ${viewUrl}\nPaid already? Upload your screenshot: ${confirmUrl}${waConfirm ? `\nOr confirm on WhatsApp: ${waConfirm}` : ''}`,
    `Good to know:\n${terms.map((l) => `- ${l}`).join('\n')}`,
    showItems && (order.items || []).length ? `Your order:\n${itemText(order)}` : '',
    signOffText,
    PRICE_NOTE,
  ].filter(Boolean).join('\n\n')

  return {
    subject: String(subject || '').trim() || `Your ${label} payment details — order ${ref}`,
    html,
    text,
    fields: rows,
    opening: open,
    closing: close,
    amount,
    methodLabel: label,
  }
}

// ── 3. Screenshot received (automatic, after the customer uploads) ─────────
export function screenshotReceivedEmail(order) {
  const ref = order.orderNumber
  const intro = `Hi ${firstName(order.customerName)},\n\nThank you — your payment screenshot for order ${ref} reached us safely. We'll check that the payment has arrived and email you as soon as it's verified. You don't need to do anything else right now.`
  return {
    subject: `We've got your screenshot — order ${ref}`,
    html: buildEmailHtml({
      title: 'Screenshot received',
      refBadge: ref,
      preheader: "We're checking your payment now — nothing else for you to do.",
      intro,
      afterRows: signOffHtml(),
      footer: PRICE_NOTE,
    }),
    text: `${intro}\n\n${signOffText}`,
  }
}

// ── 4. Payment verified (sent by the admin) ────────────────────────────────
export function defaultVerifiedMessage(order) {
  return isFreightOrder(order)
    ? "Great news — your payment has arrived and your order is confirmed. We'll be in touch about freight delivery and send you updates as it moves."
    : "Great news — your payment has arrived and your order is confirmed. We're getting it ready and will email you as soon as there's a dispatch update."
}

export function paymentVerifiedEmail({ order, amount, message, subject }) {
  const ref = order.orderNumber
  const paid = amount != null && amount !== '' ? Number(amount) : orderDueNow(order)
  const body = message != null ? message : defaultVerifiedMessage(order)
  const intro = `Hi ${firstName(order.customerName)},`
  const total = Number(order.amountDue) || 0
  const partial = isPayIn4(order) && paid < total
  const html = buildEmailHtml({
    title: 'Payment received — thank you',
    refBadge: ref,
    preheader: `We've received ${money(paid)} for order ${ref}.`,
    intro,
    afterRows: [
      amountPanelHtml({ label: 'Payment received', value: money(paid), sub: partial ? `First instalment · order total ${money(total)}` : '' }),
      emailParagraphHtml(body),
      (order.items || []).length ? sectionTitleHtml('Your order') + summaryTableHtml(itemLines(order), [{ label: 'Order total', value: money(total), strong: true }]) : '',
      signOffHtml(),
    ].join(''),
    footer: PRICE_NOTE,
  })
  const text = `${intro}\n\nPayment received: ${money(paid)}\n\n${body}\n\n${(order.items || []).length ? `Your order:\n${itemText(order)}\n\n` : ''}${signOffText}`
  return { subject: String(subject || '').trim() || `Payment received — order ${ref}`, html, text }
}

// ── 5. Reply to a contact / wholesale enquiry ──────────────────────────────
export function enquiryReplyEmail({ enquiry, subject, message, includeOriginal = true }) {
  const subj = String(subject || '').trim() || `Re: your message to ${SITE.name}`
  const intro = `Hi ${firstName(enquiry.name)},`
  const original = includeOriginal ? String(enquiry.message || '').trim() : ''
  const html = buildEmailHtml({
    title: 'Thanks for getting in touch',
    preheader: String(message || '').replace(/\s+/g, ' ').slice(0, 110),
    intro,
    afterRows: [
      emailParagraphHtml(message),
      signOffHtml(),
      original ? quoteHtml('Your message', original) : '',
      '<div style="height:8px;line-height:8px;font-size:0">&nbsp;</div>',
      blockButtonHtml({ label: 'Browse electric dirt bikes', url: `https://${SITE.domain}/shop/` }, 'outline'),
    ].join(''),
  })
  const text = `${intro}\n\n${message || ''}\n\n${signOffText}${original ? `\n---\nYou wrote:\n${original}\n` : ''}`
  return { subject: subj, html, text }
}
