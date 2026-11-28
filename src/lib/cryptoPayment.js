// Crypto checkout helpers shared by the browser (success panel) and the server
// (order route + emails). Wallet addresses live in CRYPTO_WALLETS in site.js only.
import { SITE, CRYPTO_WALLETS, CRYPTO_NETWORK_WARNING } from '@/config/site'

// True when the chosen checkout method (SITE.paymentMethods id) is the crypto one.
export function isCryptoMethod(methodId) {
  const m = SITE.paymentMethods.find((x) => x.id === methodId)
  return !!(m && m.crypto)
}

// {label, value} rows — the same shape parsePaymentDetail produces — so the email
// card, the tap-to-copy payment page and the admin order view all render them.
export function cryptoPaymentFields() {
  return CRYPTO_WALLETS.map((w) => ({ label: w.label, value: w.address }))
}

export { CRYPTO_NETWORK_WARNING }

// Pay-in-4 orders only owe the first instalment up front.
export function cryptoOpening(dueNow, payIn4, fmt) {
  return `Send ${fmt(dueNow)} worth of Bitcoin or USDT${payIn4 ? ' (your first Pay in 4 instalment)' : ''} to the matching address below, at your wallet’s current rate. Choose one coin.`
}

// Same closing wording the admin composer uses, so a resend reads identically.
export const CRYPTO_CLOSING = SITE.paymentMethods.find((x) => x.crypto).closing

// Stored on the order at checkout so /order/payment-details/ works immediately.
export function cryptoPaymentDetails(dueNow, payIn4, fmt) {
  return {
    methodId: 'crypto',
    methodLabel: SITE.paymentMethods.find((x) => x.crypto).label,
    fields: cryptoPaymentFields(),
    opening: cryptoOpening(dueNow, payIn4, fmt),
    closing: CRYPTO_CLOSING,
    dueNow,
    sentAt: new Date().toISOString(),
    auto: true, // shown at checkout, not composed by an admin
  }
}
