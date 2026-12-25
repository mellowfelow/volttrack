import { SITE } from '@/config/site'

export default function AnnounceBar() {
  const items = [
    SITE.freeShippingText,
    `Save ${Math.round(SITE.cryptoDiscount * 100)}% with Crypto`,
    SITE.financing,
    `Call Us: ${SITE.phoneDisplay}`,
    'Authorized US Dealer',
  ]
  return (
    <div className="announce" role="note" aria-label="Store announcements" style={{ '--n': items.length }}>
      <div className="announce-viewport">
        {items.map((t, i) => (
          <span key={i} className="announce-slide" style={{ '--i': i }}>{t}</span>
        ))}
      </div>
    </div>
  )
}
