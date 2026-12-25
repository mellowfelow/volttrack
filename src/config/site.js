// ============================================================================
// VoltTrack — SINGLE SOURCE OF TRUTH
// Editing one entry here regenerates routes, meta, JSON-LD, sitemap and nav.
// The domain lives ONLY in SITE.domain. Never hand-write a domain elsewhere.
// ============================================================================

// 152 individual accessory products at /parts/[slug]/ live in parts-data.js
// (auto-generated from the product + keyword docs). Re-exported here so the rest
// of the app keeps importing everything from site.js.
import { PARTS as BASE_PARTS } from './parts-data.js'
import { QUAD_PARTS } from './parts-quads.js'
// parts-data.js is auto-generated; quad parts live in parts-quads.js.
export const PARTS = [...BASE_PARTS, ...QUAD_PARTS]
import { CATEGORY_CONTENT } from './category-content.js'
export { CATEGORY_CONTENT }
import { GUIDES_EXTRA } from './guides-extra.js'
import { QUAD_CATEGORIES, QUAD_BRANDS, QUAD_PRODUCTS } from './quads-data.js'

// Funds sent on the wrong network are unrecoverable, so this line travels with
// every place the wallet addresses are shown.
export const CRYPTO_NETWORK_WARNING =
  'Send each coin only to its own address and on its own network — Bitcoin to the Bitcoin address, USDT only on the network named on the address you use. Funds sent to the wrong network are lost.'

// ----------------------------------------------------------------------------
// PAYMENT_METHODS — the ONE list of payment methods. Checkout, the admin reply
// composer, every payment email, the customer pay page and the site copy all read
// it, so a customer can never pick a method the portal can't reply with.
//   opening/closing  default customer wording ({amount} {ref} {method} tokens)
//   fields           the blanks the admin fills in when sending payment details
//   hint             one line shown under the option at checkout
//   disabled         shown at checkout as unavailable; never offered in replies
// ----------------------------------------------------------------------------
export const PAYMENT_METHODS = [
  {
    id: 'crypto',
    label: 'Crypto (BTC / USDT)',
    crypto: true,
    noReference: true, // BTC/USDT transfers have no memo field for an order reference
    hint: 'Wallet addresses and QR codes appear as soon as you place your order.',
    opening: 'Please send {amount} in Bitcoin or USDT to the matching wallet below. Choose one coin.',
    closing: `${CRYPTO_NETWORK_WARNING} Once sent, upload a screenshot (or the transaction hash) so we can verify the payment and dispatch your order.`,
    fields: [], // filled from CRYPTO_WALLETS — never typed by hand
  },
  {
    id: 'bank-transfer',
    label: 'Bank / Wire Transfer',
    hint: 'We email our bank details after confirming your order.',
    opening: 'You can send {amount} by bank or wire transfer using the details below.',
    closing: 'Once the transfer is on its way, just upload a screenshot or receipt so we can look out for it.',
    fields: [
      { label: 'Beneficiary name', required: true },
      { label: 'Bank name', required: true },
      { label: 'Account number', required: true },
      { label: 'Routing number', required: true },
      { label: 'SWIFT code' },
      { label: 'Bank address' },
    ],
  },
  {
    id: 'apple-pay',
    label: 'Apple Pay',
    hint: 'We email you where to send your Apple Pay payment.',
    opening: 'You can send {amount} with Apple Pay using the details below.',
    closing: 'After sending, upload a screenshot of the completed Apple Pay payment so we can match it to your order.',
    fields: [
      { label: 'Apple Pay number or email', required: true },
      { label: 'Recipient name', required: true },
    ],
  },
  {
    id: 'credit-card',
    label: 'Credit Card',
    hint: 'We create a secure payment link for your order and email it to you.',
    opening: 'Use the secure link below to pay {amount} by credit or debit card.',
    closing: 'Once your payment goes through you will receive a confirmation email. Each link is single-use — contact us if you need a new one.',
    fields: [
      { label: 'Payment link URL', required: true },
    ],
  },
  {
    id: 'cashapp',
    label: 'Cash App',
    hint: 'We email you our $Cashtag after confirming your order.',
    opening: 'You can send {amount} with Cash App to the $Cashtag below.',
    closing: 'After sending, upload a screenshot of the completed payment so we can match it to your order.',
    fields: [
      { label: '$Cashtag', required: true },
      { label: 'Recipient name', required: true },
    ],
  },
  {
    id: 'chime',
    label: 'Chime',
    hint: 'We email you our Chime details after confirming your order.',
    opening: 'You can send {amount} with Chime using the details below.',
    closing: 'After sending, upload a screenshot of the completed payment so we can match it to your order.',
    fields: [
      { label: 'Chime $ChimeSign, email or phone', required: true },
      { label: 'Recipient name', required: true },
    ],
  },
  {
    id: 'zelle',
    label: 'Zelle',
    hint: 'We email you our Zelle details after confirming your order.',
    opening: 'You can send {amount} with Zelle to the details below.',
    closing: 'If your bank lets you add a memo, use your order number. Then upload a screenshot so we can match your payment.',
    fields: [
      { label: 'Zelle email or phone', required: true },
      { label: 'Recipient name', required: true },
    ],
  },
]

// "bank / wire transfer, Apple Pay, … or cryptocurrency" — for site copy, so the
// FAQ and finance wording can never advertise a method checkout doesn't offer.
export function paymentMethodSentence(joiner = 'and', cryptoText = 'cryptocurrency (Bitcoin BTC and Tether USDT)') {
  const names = PAYMENT_METHODS.filter((m) => !m.disabled && !m.crypto)
    .map((m) => (m.id === 'bank-transfer' ? 'bank / wire transfer' : m.label))
  return `${names.join(', ')} ${joiner} ${cryptoText}`
}

export const SITE = {
  // Canonical host = what Vercel serves (apex 308→www). Keeps canonicals,
  // sitemap and robots aligned with the served URL so Search Console indexes cleanly.
  domain: 'www.volttrackhub.com',
  target: 'vercel',
  name: 'VoltTrack',
  legalName: 'VoltTrack',
  tagline: "America's Electric Dirt Bike Experts",
  description:
    "VoltTrack is a US-based authorized dealer for the world's leading electric dirt bike brands — Sur-Ron, Stark Future, Talaria, STACYC, Razor, KTM, Segway and more. Founded by US off-road riders, VoltTrack offers honest expert advice, transparent legal and tariff information, fast shipping to the Lower 48, and real post-purchase support.",
  entityStatement:
    "VoltTrack is a US-based electric dirt bike retailer and authorized dealer established in 2025, offering genuine expert advice and manufacturer-warrantied electric dirt bikes for adult, youth and kids riders. VoltTrack ships across the Lower 48 US states and specializes in Sur-Ron, Stark Future, Talaria, STACYC, KTM and Razor electric motorcycles. What makes VoltTrack different: the team rides electric dirt bikes themselves and gives advice based on experience, not commission.",
  foundingYear: '2025',
  // Date the catalog / page copy last genuinely changed. Feeds sitemap <lastmod> for
  // pages with no date of their own. Bump it (YYYY-MM-DD) whenever products, prices or
  // page copy change — never set it to the build date, or Google learns to ignore lastmod.
  catalogUpdated: '2026-12-25',
  foundingLocation: 'United States',
  region: 'United States',
  areaServed: 'US (Lower 48 states)',
  color: '#2563eb',
  email: 'info@volttrackhub.com',
  phone: '+16266864650',            // tel: href (E.164, no spaces)
  phoneDisplay: '+1 (626) 686-4650',  // human-readable
  supportHours: 'Mon–Sat 9am–6pm ET',
  currency: 'USD',
  currencySymbol: '$',
  gscVerification: '4zJ9Taat5cPRI7qmYL1ym7n7oypwl6UZwjvOad36so4', // Google Search Console
  yandexVerification: '4b348fd46faf30e6', // Yandex Webmaster
  // Order rules
  minOrder: 0,
  freeShippingText: 'Free US Shipping (Lower 48)',
  financing: 'Pay in 4 — 4 interest-free instalments',
  // Pay-in-4 detail, reused at checkout and on the finance/product pages.
  payIn4Detail:
    'Split your order into 4 interest-free instalments. Pay the first instalment now to confirm your order; the remaining three are spread over time. Available with any payment method.',
  cryptoDiscount: 0.10, // 10% off when paying with crypto (BTC/USDT) — auto-applied at checkout
  // Extra loyalty discount: when a bike is in the cart, every accessory line gets
  // this % off, auto-applied in totals() and shown in the cart/checkout. Stacks
  // on top of (before) the crypto discount.
  bundleAccessoryDiscount: 0.05, // 5% off accessories added alongside a bike
  // ── Reply Portal config (single source of truth for the /admin dashboard,
  //    order/enquiry storage and all transactional emails). Everything brand/
  //    payment specific lives here so the plumbing stays generic. ──
  reply: {
    brand: { primary: '#1d4ed8', soft: '#eef4ff', softLine: '#dbe6fb' }, // primary = accent (AA on white); soft = email header + panels
    currency: { code: 'USD', symbol: '$' },
    orderPrefix: 'VT', // order refs → VT-XXXXXX
    headerTagline: "America's Electric Dirt Bike Experts",
    dispatchLine: 'Free US shipping to the Lower 48. We arrange dispatch once your payment clears.',
    freightDispatchLine: 'Your order includes a freight item, so delivery is quoted before you pay. We arrange dispatch once your payment clears.',
    bizNumber: null, // no public business number displayed
    channels: {
      email: 'info@volttrackhub.com',
      whatsapp: '+16266864650',
      whatsappCountryCode: '1',
    },
    deadlineHours: 48,
  },
  // Payment methods — see PAYMENT_METHODS above. `crypto: true` triggers the crypto discount.
  paymentMethods: PAYMENT_METHODS,
  // Payment plan (Pay in 4 / financing) is offered on TOP of any payment method.
  paymentPlans: [
    { id: 'full', label: 'Pay in full' },
    { id: 'pay-in-4', label: 'Pay in 4 — interest-free instalments' },
  ],
  // Real brand facts (never invent beyond these)
  authorizedBrands: ['Sur-Ron', 'Stark Future', 'Talaria', 'STACYC', 'KTM'],
  sameAs: [], // add real social profile URLs when available
}

export const FORMS = {
  // 'web3forms' (default): forms POST directly to api.web3forms.com from the
  // browser — no backend, no domain verification, works immediately. 'resend'
  // (Vercel only): forms POST to our own /api/submit route, which needs
  // RESEND_API_KEY set in Vercel env + a Resend-verified sending domain.
  // 'smtp' (default): forms POST to our own /api/order + /api/contact routes,
  // which save to the reply-portal store (Upstash Redis) and send branded emails
  // via nodemailer. Requires EMAIL_SERVER_* + EMAIL_FROM env vars in Vercel;
  // without them submissions are accepted (never dead-end) but not emailed until
  // the vars are set. 'web3forms' remains available as a no-env-var fallback.
  provider: 'smtp',
  web3formsKey: 'b81165bd-daf0-4e0f-bac9-a835965c06be', // inert while provider = 'smtp'
  smtpFrom: 'VoltTrack <info@volttrackhub.com>', // fallback From; EMAIL_FROM env var overrides
  resendFrom: 'VoltTrack <orders@volttrackhub.com>', // only used if provider is switched to 'resend'
  turnstileSiteKey: '',
  contactEmail: 'info@volttrackhub.com',
  orderEmail: 'info@volttrackhub.com',
}

// ----------------------------------------------------------------------------
// CRYPTO_WALLETS — the business's receiving addresses for BTC / USDT checkout.
// Single source of truth: the checkout success panel, the customer confirmation
// email and the public /order/payment-details/ page all read this list.
// USDT runs on three networks with three DIFFERENT addresses — sending to the
// wrong network loses funds, so never collapse them into one "USDT" entry.
// Addresses are checked by scripts/crosscheck.mjs (shape per network + unique).
// ----------------------------------------------------------------------------
export const CRYPTO_WALLETS = [
  { id: 'BTC', coin: 'BTC', name: 'Bitcoin', network: 'Bitcoin', label: 'Bitcoin (BTC)', address: 'bc1q95huj62jcxq4pvsa09herj0ssh4aeanc3v8jn2' },
  { id: 'USDT-TRC20', coin: 'USDT', name: 'USDT', network: 'TRC-20 (Tron)', label: 'USDT — TRC-20 (Tron)', address: 'TReykodL93PS3mtobzHEz3nZdtimDhWFVB' },
  { id: 'USDT-ERC20', coin: 'USDT', name: 'USDT', network: 'ERC-20 (Ethereum)', label: 'USDT — ERC-20 (Ethereum)', address: '0x3819109CAdeE74becf86F5Ddff8e8A57681ACd04' },
  { id: 'USDT-SOL', coin: 'USDT', name: 'USDT', network: 'Solana', label: 'USDT — Solana', address: '3ZeKxzf8ao7DRiK74KxRmQE5wHBnsTRMH7Q2x88VHoA4' },
]

export const CHAT = {
  channels: [
    { type: 'email', value: 'info@volttrackhub.com' },
    { type: 'phone', value: '+16266864650' },
    { type: 'whatsapp', value: '+16266864650' },
    { type: 'tawk', value: '6a64dd8797935d1d490199b7/1jud02ntb' }, // Tawk.to live chat (bottom-right)
  ],
}

// ----------------------------------------------------------------------------
// REDIRECTS — permanent 301s for removed/merged URLs. Generated into vercel.json
// by scripts/gen-agent-files.mjs. Add an entry here when a page is removed or
// merged into another rather than deleting it outright — never leave a dead URL
// that used to be indexed.
// ----------------------------------------------------------------------------
export const REDIRECTS = [
  // Blog post merged into the richer /guides/ version of the same topic
  // (keyword cannibalization fix, 2026-08-06) — both targeted "are electric
  // dirt bikes street legal" with near-identical titles/meta.
  { source: '/blog/are-electric-dirt-bikes-street-legal-usa/', destination: '/guides/are-electric-dirt-bikes-street-legal/', permanent: true },
  // /parts/ has no index page of its own (only /parts/[slug]/); the hub is /parts-accessories/.
  { source: '/parts/', destination: '/parts-accessories/', permanent: true },
]

// ----------------------------------------------------------------------------
// HERO SLIDES (homepage slider). First slide carries the single <h1>.
// `image`: filename in /public/images/ (optional) — falls back to brand gradient.
// ----------------------------------------------------------------------------
export const HERO = [
  {
    eyebrow: "America's Electric Dirt Bike Experts",
    heading: 'The Best Electric Dirt Bikes in the USA',
    sub: 'Sur-Ron, Stark Future, Talaria, STACYC, KTM and more — with honest advice, fast US shipping and financing. Founded by riders, for riders.',
    ctaText: 'Shop All Bikes',
    ctaHref: '/shop/',
    cta2Text: 'Read the Buying Guides',
    cta2Href: '/guides/',
    image: 'homepage-hero.webp',
  },
  {
    eyebrow: 'Lightweight Legends',
    heading: 'Sur-Ron & Talaria, In Stock',
    sub: 'The bikes that started the movement. Light Bee X, Ultra Bee HP and the Talaria Sting range — trail-ready and endlessly upgradeable.',
    ctaText: 'Shop Sur-Ron',
    ctaHref: '/brands/sur-ron/',
    cta2Text: 'Sur-Ron vs Talaria',
    cta2Href: '/compare/sur-ron-vs-talaria/',
    image: 'adult-dirt-bike.webp',
  },
  {
    eyebrow: 'For Every Rider',
    heading: 'Youth & Kids Electric Dirt Bikes',
    sub: 'From a first STACYC to a KTM SX-E, age-appropriate power and ride modes that grow with your rider.',
    ctaText: 'Shop Youth & Kids',
    ctaHref: '/shop/youth-electric-dirt-bikes/',
    cta2Text: 'Best Bikes for Kids',
    cta2Href: '/guides/best-electric-dirt-bikes-for-kids/',
    image: 'beginners-guide.webp',
  },
  {
    eyebrow: 'Buy With Confidence',
    heading: 'Financing, Fast Shipping & Real Aftercare',
    sub: 'Pay in 4 on eligible bikes, free US shipping to the Lower 48, and genuine post-purchase support from people who actually ride.',
    ctaText: 'Start Shopping',
    ctaHref: '/shop/',
    cta2Text: 'About VoltTrack',
    cta2Href: '/about/',
    image: 'enduro.webp',
  },
]

// ----------------------------------------------------------------------------
// CATEGORIES (shop by rider/use)
// `image`: filename in /public/images/ (optional) — falls back to placeholder.
// `h1`: the page's primary keyword, used verbatim as the H1 (falls back to name).
// `metaDesc`: 150–160 chars — primary KW + brand signals + commercial CTA.
// ----------------------------------------------------------------------------
export const CATEGORIES = [
  {
    slug: 'adult-electric-dirt-bikes',
    name: 'Adult Electric Dirt Bikes',
    metaDesc:
      'Adult electric dirt bikes from Sur-Ron, Talaria, Stark and KTM — trail to race-spec. Expert advice, financing and free Lower 48 shipping. Off-road / OHV use.',
    short: 'Full-performance electric dirt bikes for adult riders.',
    description:
      'Full-size, full-performance electric dirt bikes for adult riders — from trail-ready Sur-Ron builds to race-spec Stark and Talaria machines. Off-road use unless certified street-legal.',
    keyword: 'adult electric dirt bikes',
    image: 'adult-dirt-bike.webp',
  },
  {
    slug: 'youth-electric-dirt-bikes',
    name: 'Youth & Kids Electric Dirt Bikes',
    metaDesc:
      'Youth and kids electric dirt bikes from $229 — STACYC, Razor, KTM SX-E and GasGas. Age-matched power and ride-mode limits. Free Lower 48 shipping.',
    short: 'Age-appropriate electric dirt bikes for kids and teens.',
    description:
      'Right-sized electric dirt bikes for kids and teens, with adjustable power and ride modes for a safe way to learn. STACYC and Razor lead our youth lineup.',
    keyword: 'youth electric dirt bikes',
    image: 'youth-kids.webp',
  },
  {
    slug: 'electric-motocross-bikes',
    name: 'Electric Motocross Bikes',
    metaDesc:
      'Electric motocross bikes built for closed-course racing — Stark Varg, Sur-Ron Storm Bee, Talaria XXX. Full power and suspension travel. Free US shipping.',
    short: 'Race-ready electric motocross machines.',
    description:
      'Track-focused electric motocross bikes built for closed-course racing — high power, full suspension travel and competition geometry. Off-road / closed-course use only.',
    keyword: 'electric motocross bikes',
    image: 'motocross.webp',
  },
  {
    slug: 'electric-trail-bikes',
    name: 'Electric Trail Bikes',
    metaDesc:
      'Electric trail and enduro bikes tuned for range on OHV trails — Talaria Komodo, Sur-Ron Light Bee, Zero. Some with a street-legal path. Free US shipping.',
    short: 'Trail and enduro electric bikes for the backcountry.',
    description:
      'Electric trail and enduro bikes tuned for range and rideability on OHV trails and private land. Some models offer street-legal certification — check each listing.',
    keyword: 'electric trail bikes',
    image: 'enduro.webp',
  },
  {
    slug: 'electric-pit-bikes',
    name: 'Electric Pit Bikes',
    metaDesc:
      'Compact electric pit bikes for the yard and pit lane — Altis Delta, E-Ride Pro Mini and more. Playful power for newer riders. Free Lower 48 shipping.',
    short: 'Compact electric pit bikes for the yard and pit lane.',
    description:
      'Compact, playful electric pit bikes — perfect for the pit lane, the yard and newer riders building confidence. Off-road use only.',
    keyword: 'electric pit bikes',
    image: 'pit-bikes.webp',
  },
  {
    slug: 'cheap-electric-dirt-bikes',
    name: 'Cheap Electric Dirt Bikes',
    h1: 'Cheap Electric Dirt Bikes for Adults',
    metaDesc:
      'Cheap electric dirt bikes for adults and kids from $229 — Razor, STACYC, Altis, E-Ride Pro and Talaria. Real bikes, honest advice, free Lower 48 shipping.',
    short: 'Affordable electric dirt bikes that are still worth owning.',
    description:
      'Budget electric dirt bikes that we would actually recommend, from a $229 Razor Dirt Rocket to a sub-$3,500 Talaria. Cheap does not have to mean disposable: every bike here comes with a real warranty and parts availability. Spend less on the bike and put the difference into a helmet and protection. Off-road / OHV use only unless a street-legal path is stated on the listing.',
    keyword: 'cheap electric dirt bikes for adults',
    image: 'pit-bikes.webp',
  },
  {
    // Transactional page: "buy a street-legal electric dirt bike". The guide
    // /guides/are-electric-dirt-bikes-street-legal/ owns the informational query,
    // and /electric-dirt-bike-street-legal-by-state/ owns the by-state checker —
    // GSC flagged this page as a duplicate of one of them (2026-09), so the H1,
    // title and intro here are deliberately shopping-intent, not "are they legal".
    slug: 'street-legal-electric-bikes',
    name: 'Street Legal Electric Dirt Bikes',
    h1: 'Street Legal Electric Dirt Bikes for Sale',
    metaDesc:
      'Shop street legal electric dirt bikes with a real registration path — Sur-Ron Light Bee L1e, Stark Varg EX and SM. Authorized US dealer, free Lower 48 shipping.',
    short: 'Electric dirt bikes with a road-legal certification path.',
    description:
      'The electric dirt bikes VoltTrack sells with a route to street-legal registration in the US — the L1e-homologated Sur-Ron Light Bee and the street-legal Stark Varg EX and SM. Every other bike we sell is off-road / OHV only. Street legality still varies by state and needs the correct certification and registration; use our free street-legal checker to see the rules where you ride, and confirm DMV requirements with us before any public-road use. California riders: green-sticker / OHV rules under Vehicle Code Section 436.1 apply.',
    keyword: 'street legal electric dirt bike for sale',
    image: 'enduro.webp',
  },
  // Electric quad / ATV section (hub + adult + kids) lives in quads-data.js.
  ...QUAD_CATEGORIES,
]

// ----------------------------------------------------------------------------
// BRANDS
// ----------------------------------------------------------------------------
// `h1`: brand hub primary keyword. `authorized`: true ONLY for the five brands
// VoltTrack is an authorized dealer for (see SITE.authorizedBrands). The others we
// carry — the hub copy must never claim authorized status for them.
export const BRANDS = [
  {
    slug: 'sur-ron', name: 'Sur-Ron', officialSite: 'https://sur-ron.com', audience: 'adult', authorized: true,
    h1: 'Surron Electric Dirt Bikes',
    metaDesc:
      'Shop Sur-Ron electric dirt bikes — Light Bee X, Ultra Bee, Hyper Bee and Storm Bee. Authorized US dealer, free Lower 48 shipping and honest advice.',
    intro:
      'Sur-Ron is the brand that created the lightweight electric dirt bike category. The Light Bee X remains the reference point for a ~110 lb trail machine, while the Ultra Bee and Storm Bee move up to full-size chassis and serious power. Sur-Ron also has by far the deepest aftermarket of any brand we sell, which is why so many riders build on one for years.',
    faqs: [
      { q: 'Is a Sur-Ron street legal?', a: 'Most Sur-Ron models are sold for off-road, private-land and OHV use only and are not street legal. The Light Bee L1e is the exception, built for an L1e-category homologation path, but road legality still depends on your state’s registration rules. California riders follow Vehicle Code Section 436.1.' },
      { q: 'How fast does a Sur-Ron go?', a: 'It depends on the model: the Hyper Bee reaches around 50 mph, the Light Bee X around 47 mph, the Ultra Bee HP around 56 mph and the full-size Storm Bee around 68 mph. Every model has selectable ride modes that cap speed for newer riders.' },
      { q: 'Light Bee X or Ultra Bee — which should I buy?', a: 'Choose the Light Bee X for tight trails, easy transport and the deepest aftermarket. Choose the Ultra Bee HP if you want a full-size chassis, more suspension travel and more range for aggressive enduro riding. The Light Bee is the more forgiving first bike.' },
    ],
  },
  {
    slug: 'stark-future', name: 'Stark Future', officialSite: 'https://www.starkfuture.com', titleName: 'Stark', audience: 'adult', authorized: true,
    h1: 'Stark Varg Electric Dirt Bikes',
    metaDesc:
      'Shop the Stark Varg MX, EX and SM — 60HP Standard or 80HP Alpha. Authorized US dealer for Stark Future, with financing and free Lower 48 shipping.',
    intro:
      'Stark Future builds the Varg, the electric motocross bike that matches and beats gas 450s on the track. Every Varg shares a 7.2 kWh battery, KYB suspension and Brembo brakes, with power configurable through the onboard display. The range splits three ways: the off-road MX, the street-legal EX enduro and the 17-inch SM supermoto.',
    faqs: [
      { q: 'How fast does the Stark Varg go?', a: 'Top speed depends on the gearing and model, with the SM supermoto the fastest of the three at around 80 mph. More relevant than top speed is the configurable power output — you can dial the bike between beginner-friendly and full race tune from the display.' },
      { q: 'Is the Stark Varg street legal?', a: 'The Varg EX and SM are built as street-legal enduro and supermoto machines, but road legality depends on final homologation and your state’s registration rules. The Varg MX is off-road only. Confirm your state DMV requirements with us before riding on public roads.' },
      { q: 'MX vs EX vs SM — what is the difference?', a: 'The MX is a pure off-road motocross bike with 21"/18" wheels. The EX is a street-legal enduro with lights and mirrors on the same wheel sizes. The SM is a supermoto on 17" spoked wheels for city and trail. All three use the same core Varg platform.' },
      { q: 'What does Alpha mean on a Stark Varg?', a: 'Alpha is the higher-spec variant of each Varg. It raises output to 80 HP from the Standard’s 60 HP and adds roughly 33% more battery capacity, updated wiring, a new inverter and a new motor. You select Standard or Alpha on the product page.' },
    ],
  },
  {
    slug: 'talaria', name: 'Talaria', officialSite: 'https://www.talaria.bike', audience: 'adult', authorized: true,
    h1: 'Talaria X3 & Sting Electric Dirt Bikes',
    metaDesc:
      'Shop Talaria electric dirt bikes — X3, X3 Pro, Sting MX3, MX4, MX5 Pro, XXX and Komodo. Authorized US dealer with free Lower 48 shipping.',
    intro:
      'Talaria is the closest direct rival to Sur-Ron and often the better value stock. The Sting range spans budget-friendly trail bikes to the track-focused XXX, while the X3 and X3 Pro bring a lighter, more modern chassis. At the top, the 96V Komodo is a genuine mid-weight enduro machine. Note that the X3 and the XXX are completely different bikes, not trim levels.',
    faqs: [
      { q: 'What is the fastest Talaria?', a: 'The Talaria Dragon is the fastest at around 70 mph, followed by the Komodo at around 66 mph. Within the Sting range, the XXX is the quickest at around 60 mph. The entry MX3 tops out near 47 mph.' },
      { q: 'Talaria or Sur-Ron — which should I buy?', a: 'Talaria usually gives you more bike for the money as it comes and has slightly roomier ergonomics. Sur-Ron has the deeper aftermarket and the stronger resale. If you plan heavy upgrades, lean Sur-Ron; if you want the most stock performance per dollar, lean Talaria.' },
      { q: 'Is the Talaria X3 street legal?', a: 'No. The X3 and X3 Pro are sold for off-road, private-land and OHV use only and are not street legal without specific state certification and registration. California riders should follow green-sticker / OHV rules under Vehicle Code Section 436.1.' },
      { q: 'What is the difference between the X3 and the XXX?', a: 'They are separate bikes, not variants. The X3 is a lighter trail chassis with a 40Ah battery distributed in the frame. The Sting XXX is Talaria’s aggressive track build with a frame-spine 60V battery and a higher top speed.' },
    ],
  },
  {
    slug: 'ktm', name: 'KTM', officialSite: 'https://www.ktm.com', audience: 'adult', authorized: true,
    h1: 'KTM Electric Dirt Bikes',
    metaDesc:
      'Shop KTM electric dirt bikes — SX-E 2, SX-E 3, SX-E 5 youth motocross and the Freeride E-XC. Authorized US dealer, free Lower 48 shipping.',
    intro:
      'KTM’s electric range is built around youth motocross. The SX-E 2, SX-E 3 and SX-E 5 form a genuine progression from ages 3 through 12, each with adjustable seat height and selectable ride modes so a bike can grow with the rider rather than being outgrown in a season. The full-size Freeride E-XC is the adult trail machine in the range.',
    faqs: [
      { q: 'What electric KTM bikes are available?', a: 'The youth motocross line runs SX-E 2 (ages 3–6), SX-E 3 (ages 4–10) and SX-E 5 (ages 4–12), plus the adult Freeride E-XC trail bike. KTM also owns STACYC, which covers the younger balance-bike stage before the SX-E 2.' },
      { q: 'Is KTM the same as GasGas electric?', a: 'They are sister brands under the same group and share engineering and dealer networks. The GasGas MC-E 5 and KTM SX-E 5 are closely related machines with different bodywork and graphics. Choose on price, dealer support and which one your rider prefers the look of.' },
      { q: 'What age is the KTM SX-E 5 for?', a: 'The SX-E 5 suits riders roughly 4 to 12, thanks to an adjustable seat height and six selectable ride modes. It is a genuine competition-capable youth motocross bike rather than a toy, so it rewards a rider who is already confident on a balance or entry bike.' },
    ],
  },
  {
    slug: 'segway', name: 'Segway', officialSite: 'https://powersports.segway.com', audience: 'adult',
    h1: 'Segway Xaber 300 Electric Dirt Bike',
    metaDesc:
      'Shop the Segway Xaber 300 — 21kW, 60mph, Samsung battery and Marzocchi suspension. The replacement for the discontinued X260. Free Lower 48 shipping.',
    intro:
      'Segway Powersports entered the electric dirt bike market with the X160 and X260, both now discontinued. The 2026 Xaber 300 replaces them with a new chassis, a 72V Samsung 50S battery pack and Marzocchi suspension — a serious mid-weight machine rather than a lifestyle product. The Xyber and Xafari round out the range.',
    faqs: [
      { q: 'What replaced the Segway X260?', a: 'The Segway Xaber 300 replaces both the X260 and the smaller X160 for 2026. It brings a new chassis, a 72V/44Ah Samsung 50S battery and upgraded Marzocchi suspension with 220 mm of travel. The older models are no longer produced.' },
      { q: 'How fast is the Segway Xaber 300?', a: 'The Xaber 300 reaches around 60 mph from its 21 kW motor, with up to about 62 miles of range. That puts it squarely against mid-weight machines like the Sur-Ron Ultra Bee rather than the lighter Light Bee class.' },
      { q: 'What are the riding modes on the Xaber 300?', a: 'The Xaber 300 offers selectable ride modes that change power delivery and top speed, so you can soften the bike for a newer rider or technical terrain and open it up on faster trails. Contact us for the exact mode configuration on current US stock.' },
    ],
  },
  {
    slug: 'zero', name: 'Zero Motorcycles', officialSite: 'https://www.zeromotorcycles.com', titleName: 'Zero', audience: 'adult',
    h1: 'Zero Electric Dirt Bikes',
    metaDesc:
      'Shop Zero electric dirt bikes — the 2026 XB and XE trail models and the FX dual-sport. US-designed electric motorcycles, free Lower 48 shipping.',
    intro:
      'Zero Motorcycles is the established American electric motorcycle manufacturer, and for 2026 it has returned to dirt with the XB and XE. The XB is the lightest Zero and the natural entry point; the XE steps up to a 4.3 kWh pack and full 21"/18" wheels for real trail and dual-sport duty. The FX sits above both as the premium dual-sport.',
    faqs: [
      { q: 'Zero XB or XE — which should I buy?', a: 'The XB is the lighter and cheaper of the two at $5,095, running 19-inch wheels and aimed at trail riding. The XE steps up to $7,395 with a 4.3 kWh battery, 21"/18" wheels and around 65 miles of range, making it the better choice for longer days and rougher terrain.' },
      { q: 'Is the Zero FX street legal?', a: 'The FX is built as a dual-sport, but street legality still depends on the specific configuration and your state’s registration requirements. Never assume a dual-sport badge means road-legal everywhere — confirm your state DMV rules with us before riding on public roads.' },
      { q: 'How does Zero compare to Sur-Ron?', a: 'Zero builds full motorcycles with a long US track record and dealer support; Sur-Ron builds lightweight, highly upgradeable machines with a much deeper aftermarket. Zero costs more and feels more like a conventional motorcycle. Sur-Ron is lighter, cheaper and easier to modify.' },
    ],
  },
  {
    slug: 'altis', name: 'Altis', audience: 'adult',
    h1: 'Altis Sigma MX Electric Dirt Bikes',
    metaDesc:
      'Shop Altis Powersports electric dirt bikes — the 98V Sigma and Sigma MX, plus the Delta pit bike. 70–80+ mph performance. Free Lower 48 shipping.',
    intro:
      'Altis Powersports builds some of the highest-voltage machines in the lightweight class. The Sigma runs a 98V Samsung 50S pack and 22–25 kW for genuine 70–80+ mph performance at a price that undercuts the established names, offered in Standard 19"/19" and MX 19"/16" wheel setups. The Delta is the smaller pit bike below it.',
    faqs: [
      { q: 'How fast does the Altis Sigma go?', a: 'The Altis Sigma reaches 70–80+ mph depending on variant, gearing and rider weight, driven by a 98V/35Ah Samsung 50S pack and 22–25 kW output. That makes it one of the fastest bikes in its price class and firmly an experienced-rider machine.' },
      { q: 'Altis Sigma or Sur-Ron Ultra Bee?', a: 'The Sigma runs a higher-voltage 98V system and is faster on paper than the 74V Ultra Bee. The Sur-Ron has the far deeper aftermarket, wider dealer support and stronger resale. Choose the Sigma for outright performance per dollar, the Ultra Bee for the ecosystem.' },
      { q: 'What is the Altis Delta?', a: 'The Delta is Altis’s smaller machine — a 72V, 13 kW pit bike reaching around 62 mph, aimed at riders 14 and up. It is a step below the Sigma in size and power and a good option for the yard, pit lane and newer riders.' },
    ],
  },
  {
    slug: 'e-ride-pro', name: 'E-Ride Pro', audience: 'adult',
    h1: 'E Ride Pro Electric Dirt Bikes',
    metaDesc:
      'Shop E-Ride Pro electric dirt bikes — Mini, S, SS 3.0 and the 70mph SR. Full-size performance that undercuts the big names. Free Lower 48 shipping.',
    intro:
      'E-Ride Pro is the value play in full-size electric dirt bikes. The SS delivers 72V, 12 kW and 60 mph for well under what the established brands charge, the SR pushes to 25 kW and around 100 miles of range, and the Mini covers the pit bike end. You give up some aftermarket depth and resale strength; you get a lot more bike for the money.',
    faqs: [
      { q: 'E-Ride Pro SS 2.0 or SS 3.0 — which is better?', a: 'Both share the same 72V/40Ah battery, 12 kW motor and 60 mph top speed. The current SS 3.0 adds Bluetooth ride-mode tuning and upgraded brakes for $300 more. If discounted SS 2.0 stock is still available and you do not need the tuning app, it remains good value.' },
      { q: 'E-Ride Pro or Sur-Ron Light Bee X?', a: 'The E-Ride Pro SS is larger, faster on paper and cheaper than the Light Bee X. The Sur-Ron is lighter, more nimble on tight trails, and has a far deeper aftermarket and better resale. Choose the E-Ride Pro for value and speed, the Sur-Ron for the ecosystem.' },
      { q: 'How fast does the E-Ride Pro SR go?', a: 'The SR reaches roughly 62–70 mph from its 72V/50Ah pack and 25 kW motor, with up to around 100 miles of range and Bluetooth tuning. It is the flagship of the range and suits experienced adult riders 18 and over.' },
    ],
  },
  {
    slug: 'stacyc', name: 'STACYC', officialSite: 'https://www.stacyc.com', audience: 'youth', authorized: true,
    h1: 'STACYC Bikes',
    metaDesc:
      'Shop STACYC electric balance bikes — 12eDRIVE, 16eDRIVE, 18eDRIVE and 20eDRIVE. The best first electric bike for ages 3–10. Authorized US dealer.',
    intro:
      'STACYC invented the electric balance bike category and is now owned by KTM. The range runs 12eDRIVE through 20eDRIVE, covering roughly ages 3 to 10, and every model uses the same quick-swap 20V battery with three power modes. A spare battery is the single best accessory you can buy — it doubles ride time and ends the session on your terms, not the battery’s.',
    faqs: [
      { q: 'What age is the STACYC 12eDRIVE for?', a: 'The 12eDRIVE suits children roughly 3 to 5 years old. At around 17 lb with a low seat height and three power modes topping out near 7.5 mph, it lets a young child learn balance and throttle control safely with adult supervision.' },
      { q: 'What is the difference between the STACYC 12, 16, 18 and 20?', a: 'They step up in wheel size, seat height and speed: 12eDRIVE for ages 3–5 (~7.5 mph), 16eDRIVE for 4–7 with a brushless motor (~9 mph), 18eDRIVE for 5–8 (13 mph) and 20eDRIVE for 6–10 (17 mph). Pick by the rider’s size and confidence, not just age.' },
      { q: 'Does a STACYC have a speed limiter?', a: 'Yes. Every STACYC has three selectable power modes, so a parent can limit speed for a first-time rider and open it up as the child progresses. This is what lets one bike stay useful across a couple of years rather than a single season.' },
      { q: 'Can you use Milwaukee batteries on a STACYC?', a: 'Aftermarket adapters for Milwaukee M18, DeWalt 20V and Makita 18V packs exist at around $75–$80. Be aware that they void the STACYC manufacturer warranty on electrical components, are limited to 5Ah batteries, and are not official STACYC products.' },
    ],
  },
  {
    slug: 'razor', name: 'Razor', officialSite: 'https://www.razor.com', audience: 'youth',
    h1: 'Razor Electric Dirt Bikes',
    metaDesc:
      'Shop Razor Dirt Rocket electric dirt bikes — MX125, MX350, MX500 and MX650, from $229. The most affordable way to start riding. Free Lower 48 shipping.',
    intro:
      'Razor’s Dirt Rocket range is where a huge number of riders start, and for good reason: an MX125 costs $229 and an MX650 still lands under $600. These are simple, sealed-lead-acid machines rather than lithium performance bikes, with modest speeds and run times, but for a first taste of off-road riding at this price nothing else comes close.',
    faqs: [
      { q: 'Which Razor electric dirt bike is best for my child?', a: 'Match it to age and size: the MX125 for ages 7–10 (8 mph), MX350 for 10–13 (14 mph), MX500 for 13–16 (15 mph, dual suspension) and MX650 for 16+ (17 mph, 220 lb limit). The MX350 is the most popular for a reason — it fits the widest range of kids.' },
      { q: 'How long does a Razor MX650 battery last?', a: 'Expect around 40 minutes of continuous ride time from the 36V sealed lead-acid pack, less with heavier riders or hilly terrain. Charge it fully after every ride and never store it flat — SLA batteries are damaged by sitting discharged.' },
      { q: 'Does Razor make an electric 4 wheeler or quad?', a: 'Yes — the Razor Dirt Quad is a 24V electric 4 wheeler for ages 8 and up, with two speeds (5 and 8 mph), a reverse switch and a 120 lb rider limit. Razor states it is not an ATV and is for flat, smooth surfaces only. Replacement 24V chargers and battery packs are in our batteries and chargers range.' },
      { q: 'Is there a difference between the Razor MX350 and MX400?', a: 'They are effectively the same bike. The MX400 is a colour and trim variation on the MX350 platform with the same 24V system and performance, so we list the MX350 and can source the MX400 finish on request.' },
    ],
  },
  {
    slug: 'gasgas', name: 'GasGas', officialSite: 'https://www.gasgas.com', audience: 'youth',
    h1: 'GasGas E Bike — Electric Dirt Bikes',
    metaDesc:
      'Shop GasGas electric dirt bikes — the MC-E 2 for ages 3–7 and the 5kW MC-E 5 for ages 4–12. Austrian-built youth motocross. Free Lower 48 shipping.',
    intro:
      'GasGas sits alongside KTM in the same Austrian group, and its electric range is youth motocross: the MC-E 2 for the youngest riders and the water-cooled MC-E 5 for kids ready to race. They share engineering with the KTM SX-E bikes, so you are choosing between them on price, availability and which one your rider wants to be seen on. We list the electric models only.',
    faqs: [
      { q: 'Is GasGas the same as KTM?', a: 'They are sister brands in the same Austrian group and share engineering and dealer networks. The MC-E 5 and KTM SX-E 5 are closely related machines with different bodywork and graphics rather than fundamentally different bikes.' },
      { q: 'What age is the GasGas MC-E 5 for?', a: 'The MC-E 5 suits riders roughly 4 to 12. Its 5 kW water-cooled motor, 2025-generation frame and adjustable settings make it a genuine competition-capable youth motocross bike, best suited to a rider who is already confident on a smaller machine.' },
      { q: 'How does the MC-E 5 compare to the KTM SX-E 5?', a: 'Very closely — same group, same core engineering, same 5 kW water-cooled platform and the same $5,449 price. The meaningful differences are bodywork, graphics and colour. Buy whichever has better availability when you order, or whichever your rider prefers.' },
    ],
  },
  ...QUAD_BRANDS,
]

// ----------------------------------------------------------------------------
// PRODUCTS (real names + prices carried over from the source site)
// images: [] → placeholder generated. First image is primary.
// ----------------------------------------------------------------------------
// Product fields: slug · name · h1 (primary KW, defaults to name) · price (USD;
// for variant products = default/first variant) · brand · category · tags[] (extra
// category memberships e.g. 'street-legal') · badge · images[] · variants[] · specs ·
// faqs[] (FAQPage) · metaDesc · availNote. Prices reconciled to the July 2026 price doc.
export const PRODUCTS = [
  // ---- SUR-RON ----
  { slug: 'sur-ron-light-bee-x', name: 'Sur-Ron Light Bee X 2026', titleName: 'Light Bee X', h1: 'Surron Light Bee X', price: 4999, brand: 'sur-ron', category: 'adult-electric-dirt-bikes', badge: 'Bestseller', images: ['sur-ron-light-bee-x.webp'], specs: { power: '10 kW peak', topSpeed: '47 mph', range: '40 mi', weight: '110 lb', battery: '72V 35Ah', modes: '4', roadLegal: 'No (off-road / OHV)', age: '14+' },
    metaDesc: 'Buy the Sur-Ron Light Bee X for $4,999. 10kW, 72V/35Ah, 47mph and just 110lb — the original lightweight legend. Free US shipping from an authorized dealer.',
    short: 'The bike that started the electric dirt movement — light, torquey and endlessly upgradeable.',
    description: 'The Sur-Ron Light Bee X is the definitive lightweight electric dirt bike: around 110 lb, a punchy mid-drive motor and a removable battery. Ideal for trails, single-track and pit duty. Off-road use only unless certified street-legal in your state.' },
  { slug: 'sur-ron-ultra-bee-hp', name: 'Sur-Ron Ultra Bee HP 2026', titleName: 'Ultra Bee HP', h1: 'Surron Ultra Bee', price: 6499, brand: 'sur-ron', category: 'adult-electric-dirt-bikes', badge: 'Flagship', images: ['sur-ron-ultra-bee-hp.webp'], specs: { power: '21 kW peak', topSpeed: '56 mph', range: '55 mi', weight: '187 lb', battery: '74V 60Ah', modes: '4', roadLegal: 'No (off-road / OHV)', age: '16+' },
    metaDesc: 'Buy the Sur-Ron Ultra Bee HP for $6,499. 21kW HairPin motor, 74V/60Ah, 56mph and 55mi range. Full-size power. Free US shipping, authorized US dealer.',
    short: 'Sur-Ron’s full-size flagship — HairPin motor, more power, more range.',
    description: 'The Ultra Bee HP steps up to a full-size chassis, a 21 kW HairPin motor and long-travel suspension for aggressive trail and enduro riding. A genuine step between the Light Bee and full motocross machines.' },
  { slug: 'sur-ron-hyper-bee', name: 'Sur-Ron Hyper Bee', h1: 'Surron Hyper Bee', price: 3699, brand: 'sur-ron', category: 'adult-electric-dirt-bikes', badge: 'Lightest Sur-Ron', images: ['sur-ron-hyper-bee.webp'], specs: { power: '8 kW peak', topSpeed: '50 mph', range: '50 mi', weight: '86 lb', battery: '58V 22.5Ah', modes: '4', roadLegal: 'No (off-road / OHV)', age: '12+' },
    metaDesc: 'Buy the Sur-Ron Hyper Bee for $3,699. 8kW, 58V, 50mph and just 86lb — the lightest Sur-Ron made. Free US shipping from an authorized US dealer.',
    short: 'The lightest Sur-Ron — 86 lb of nimble, approachable trail fun for lighter and growing riders.',
    description: 'The Sur-Ron Hyper Bee is the lightest bike in the Sur-Ron range at just 86 lb, pairing an 8 kW motor with a compact 58V battery. Its low weight and approachable power make it ideal for lighter adults, teens and riders stepping up from a first bike. Off-road / OHV use only unless certified street-legal in your state.',
    faqs: [
      { q: 'How fast does the Sur-Ron Hyper Bee go?', a: 'The Sur-Ron Hyper Bee has a top speed of around 50 mph in its highest ride mode. Lower ride modes cap the speed for newer or lighter riders, so the bike can grow with the rider as their confidence and skill increase.' },
      { q: 'Is the Sur-Ron Hyper Bee street legal?', a: 'No. The Hyper Bee is sold for off-road, private-land and OHV use only and is not street legal without specific state certification and registration. California riders must follow green-sticker / OHV rules under Vehicle Code Section 436.1.' },
      { q: 'Who is the Hyper Bee best for?', a: 'At 86 lb it is the lightest Sur-Ron, so it suits lighter adults, teens (roughly 12+ with supervision) and riders moving up from a first electric bike. Its manageable weight makes it easier to handle on tight trails than a full-size Sur-Ron.' },
    ] },
  { slug: 'sur-ron-storm-bee', name: 'Sur-Ron Storm Bee', h1: 'Surron Storm Bee', price: 8499, brand: 'sur-ron', category: 'electric-motocross-bikes', badge: 'Full-size MX', images: ['sur-ron-storm-bee.webp'], specs: { power: '22.5 kW peak', topSpeed: '68 mph', range: '75 mi', weight: '265 lb', battery: '84V 55Ah', modes: '3', roadLegal: 'No (closed-course)', age: '18+' },
    metaDesc: 'Buy the Sur-Ron Storm Bee for $8,499. 22.5kW, 84V/55Ah and 68mph of full-size electric motocross. Free US shipping from an authorized US dealer.',
    short: 'Sur-Ron’s full-size electric motocross machine — 22.5 kW and 68 mph of closed-course power.',
    description: 'The Sur-Ron Storm Bee is a full-size electric motocross bike with a 22.5 kW motor, 84V battery and a top speed of around 68 mph. Full suspension travel and race geometry make it a true full-size MX machine for closed-course and off-road riding only.',
    availNote: 'Contact us to confirm current US Storm Bee stock and lead time before ordering.',
    faqs: [
      { q: 'How fast is the Sur-Ron Storm Bee?', a: 'The Sur-Ron Storm Bee reaches around 68 mph, making it one of the fastest bikes in the Sur-Ron lineup. It is a full-size machine built for experienced adult riders on closed courses and off-road terrain, not a lightweight trail bike.' },
      { q: 'Is the Storm Bee a full-size dirt bike?', a: 'Yes. Unlike the lightweight Light Bee and Hyper Bee, the Storm Bee is a full-size electric motocross bike weighing around 265 lb, with full suspension travel and a tall seat height suited to adult riders 18+.' },
      { q: 'Is the Sur-Ron Storm Bee street legal?', a: 'No. The Storm Bee is built for closed-course and off-road use only and is not street legal. Ride it on private land or designated OHV areas with the correct registration; California riders should follow Vehicle Code Section 436.1.' },
    ] },
  { slug: 'sur-ron-ultra-bee-mx', name: 'Sur-Ron Ultra Bee MX 2026', titleName: 'Ultra Bee MX', h1: 'Sur Ron Ultra Bee MX', price: 6799, brand: 'sur-ron', category: 'electric-motocross-bikes', badge: '', images: ['sur-ron-ultra-bee-mx.webp'], specs: { power: '21 kW peak', topSpeed: '56 mph', range: '55 mi', weight: '185 lb', battery: '74V 60Ah', modes: '4', roadLegal: 'No (closed-course)', age: '16+' },
    metaDesc: 'Buy the Sur-Ron Ultra Bee MX for $6,799. 21kW, 74V/60Ah and 56mph in a pure closed-course motocross build. Free US shipping from an authorized dealer.',
    short: 'Motocross-focused Ultra Bee build.',
    description: 'The Ultra Bee MX trims the road-oriented equipment for a purer closed-course setup — the same strong 21 kW motor and suspension, tuned for the track.' },
  { slug: 'sur-ron-light-bee-l1e', name: 'Sur-Ron Light Bee L1e', titleName: 'Light Bee L1e', h1: 'Surron Light Bee L1e', price: 4500, brand: 'sur-ron', category: 'electric-trail-bikes', tags: ['street-legal-electric-bikes'], badge: 'Street-legal path', images: ['sur-ron-light-bee-l1e.webp'], specs: { power: '6 kW peak', topSpeed: '28 mph (L1e limited)', range: '40 mi', weight: '112 lb', battery: '60V 38.5Ah', modes: '3', roadLegal: 'Yes (L1e path — state dependent)', age: '16+' },
    metaDesc: 'Buy the Sur-Ron Light Bee L1e for $4,500. The L1e-homologated Light Bee with lights, mirrors and a street-legal path. State rules vary — ask us first.',
    short: 'The L1e-homologated Light Bee for road-legal certification paths.',
    description: 'The Sur-Ron Light Bee L1e is prepared for L1e-category homologation, offering a route toward street-legal registration with lights, mirrors and a pedal kit. Road legality varies by US state — confirm your DMV requirements with us before road use.' },
  // ---- TALARIA ----
  { slug: 'talaria-sting-r-mx4', name: 'Talaria Sting R MX4', h1: 'Talaria Sting R', price: 3735, brand: 'talaria', category: 'adult-electric-dirt-bikes', badge: 'Popular', images: ['talaria-sting-r-mx4.webp'], specs: { power: '8 kW peak', topSpeed: '53 mph', range: '50 mi', weight: '128 lb', battery: '60V 45Ah', modes: '4', roadLegal: 'No (off-road / OHV)', age: '14+' },
    metaDesc: 'Buy the Talaria Sting R MX4 for $3,735. 8kW, 60V/45Ah and 53mph — the strongest Sur-Ron alternative at the price. Free US shipping, authorized dealer.',
    short: 'Talaria’s upgraded Sting R — a strong Sur-Ron alternative.',
    description: 'The Talaria Sting R MX4 offers full-size feel, strong low-end torque and a comfortable trail setup at a competitive price — a favorite alternative to the Sur-Ron Light Bee.' },
  { slug: 'talaria-sting-mx5-pro', name: 'Talaria Sting MX5 Pro', titleName: 'Sting MX5 Pro', h1: 'Talaria MX5', price: 4800, brand: 'talaria', category: 'adult-electric-dirt-bikes', badge: '', images: ['talaria-sting-mx5-pro.webp'], specs: { power: '8 kW peak', topSpeed: '55 mph', range: '55 mi', weight: '130 lb', battery: '72V 40Ah Samsung 50S', modes: '4', roadLegal: 'No (off-road / OHV)', age: '16+' },
    metaDesc: 'Buy the Talaria Sting MX5 Pro for $4,800. 72V/40Ah Samsung 50S cells, 55mph and refined power delivery. Free US shipping from an authorized US dealer.',
    short: 'Refined Sting with a 72V Samsung pack and improved power delivery.',
    description: 'The Sting MX5 Pro refines Talaria’s formula with a 72V/40Ah Samsung 50S pack, updated ergonomics and smoother, more controllable power — well suited to trail and light enduro riding.' },
  { slug: 'talaria-sting-xxx', name: 'Talaria Sting XXX', h1: 'Talaria XXX Pro', price: 6649, brand: 'talaria', category: 'electric-motocross-bikes', badge: '', images: ['talaria-sting-xxx.webp'], specs: { power: '10.5 kW peak', topSpeed: '60 mph', range: '55 mi', weight: '132 lb', battery: '60V frame-spine', modes: '4', roadLegal: 'No (closed-course)', age: '16+' },
    metaDesc: 'Buy the Talaria Sting XXX for $6,649. Frame-spine 60V battery, 10.5kW and 60mph — Talaria at its most aggressive. Free US shipping, authorized dealer.',
    short: 'The most aggressive Sting for track-focused riders.',
    description: 'The Sting XXX is Talaria’s most aggressive build with a frame-spine 60V battery, aimed at riders who want maximum performance for closed-course use.' },
  { slug: 'talaria-sting-mx3', name: 'Talaria Sting MX3', h1: 'Talaria MX3', price: 3390, brand: 'talaria', category: 'adult-electric-dirt-bikes', tags: ['cheap-electric-dirt-bikes'], badge: 'Value', images: ['talaria-sting-mx3.webp'], specs: { power: '6 kW peak', topSpeed: '47 mph', range: '40 mi', weight: '110 lb', battery: '60V 38.4Ah', modes: '4', roadLegal: 'No (off-road / OHV)', age: '14+' },
    metaDesc: 'Buy the Talaria Sting MX3 for $3,390. 6kW, 60V/38.4Ah and 47mph — the best-value way into the Talaria range. Free US shipping, authorized US dealer.',
    short: 'An accessible, value-focused entry into the Talaria range.',
    description: 'The Sting MX3 is an approachable, value-focused electric dirt bike with a 60V/38.4Ah pack — ideal for newer and lighter riders getting started off-road.' },
  { slug: 'talaria-komodo', name: 'Talaria Komodo (TL6000)', titleName: 'Talaria Komodo', h1: 'Talaria Komodo', price: 5999, brand: 'talaria', category: 'electric-trail-bikes', badge: 'New', images: ['talaria-komodo.webp'], specs: { power: '32 kW peak', topSpeed: '66 mph', range: '70 mi', weight: '203 lb', battery: '96V 45Ah', modes: '4', roadLegal: 'No (off-road / OHV)', age: '16+' },
    metaDesc: 'Buy the Talaria Komodo (TL6000) for $5,999. 32kW, 96V/45Ah, 66mph and 70mi of range from Talaria’s enduro flagship. Free US shipping, authorized dealer.',
    short: 'Talaria’s 96V enduro flagship — 32 kW, 66 mph and a genuine 70-mile range.',
    description: 'The Talaria Komodo (TL6000) is Talaria’s high-performance enduro machine, pairing a 96V/45Ah battery with a 32 kW motor for a 66 mph top speed and up to 70 miles of range. It slots between the lightweight Stings and full-size machines as a serious mid-weight all-rounder. Off-road / OHV use only.',
    faqs: [
      { q: 'How fast is the Talaria Komodo?', a: 'The Talaria Komodo (TL6000) reaches around 66 mph thanks to its 32 kW motor and 96V battery system. It is significantly more powerful than the Talaria Sting range and competes with mid-weight machines like the Sur-Ron Ultra Bee.' },
      { q: 'What is the range of the Talaria Komodo?', a: 'The Komodo offers up to around 70 miles of range from its 96V/45Ah battery, depending on ride mode, terrain and rider weight. That makes it one of the longer-range electric dirt bikes in its class for trail and enduro riding.' },
      { q: 'Is the Talaria Komodo street legal?', a: 'No. The Komodo is sold for off-road, private-land and OHV use only and is not street legal without specific state certification. California riders should follow green-sticker / OHV rules under Vehicle Code Section 436.1.' },
    ] },
  { slug: 'talaria-x3-pro', name: 'Talaria X3 Pro', h1: 'Talaria X3 Pro', price: 5299, brand: 'talaria', category: 'adult-electric-dirt-bikes', badge: 'New', images: ['talaria-x3-pro.webp'], specs: { power: '8 kW peak', topSpeed: '53 mph', range: '50 mi', weight: '128 lb', battery: '60V 45Ah', modes: '4', roadLegal: 'No (off-road / OHV)', age: '14+' },
    metaDesc: 'Buy the Talaria X3 Pro for $5,299. Lightweight trail chassis, upgraded suspension and 53mph in the top ride mode. Free US shipping, authorized US dealer.',
    short: 'The performance-tuned Talaria X3 — a lightweight trail bike with upgraded running gear.',
    description: 'The Talaria X3 Pro is the performance version of Talaria’s popular X3, adding upgraded suspension and running gear to a lightweight trail chassis. It stays nimble and approachable while adding capability for faster trail and enduro riding. Off-road / OHV use only. (The X3 Pro is a different bike from the Talaria XXX.)',
    faqs: [
      { q: 'How fast does the Talaria X3 Pro go?', a: 'The Talaria X3 Pro reaches around 53 mph in its highest ride mode. Selectable ride modes let you cap the speed and power for newer or lighter riders, so the bike can grow with the rider over time.' },
      { q: 'What is the difference between the Talaria X3 and X3 Pro?', a: 'The X3 Pro builds on the standard X3 with upgraded suspension and running gear for faster, more capable trail and enduro riding, while keeping the lightweight, approachable X3 chassis. Both are separate bikes from the Talaria XXX.' },
      { q: 'Is the Talaria X3 Pro street legal?', a: 'No. The X3 Pro is sold for off-road, private-land and OHV use only and is not street legal without specific state certification and registration. California riders should follow Vehicle Code Section 436.1.' },
    ] },
  // ---- STARK FUTURE (variant pages) ----
  { slug: 'stark-varg-ex', name: 'Stark Varg EX', h1: 'Stark Varg EX', price: 12900, brand: 'stark-future', category: 'electric-trail-bikes', tags: ['street-legal-electric-bikes'], badge: 'Street-legal enduro', images: ['stark-varg-ex.webp'],
    metaDesc: 'Buy the Stark Varg EX from $12,900. Street-legal enduro with 60HP Standard or 80HP Alpha, KYB suspension and Brembo brakes. Authorized Stark Future dealer.',
    variants: [
      { id: 'standard', label: 'Standard (60HP)', price: 12900, specs: { power: '60 HP', battery: '7.2 kWh' } },
      { id: 'alpha', label: 'Alpha (80HP)', price: 13900, specs: { power: '80 HP', battery: '7.2 kWh + 33% capacity' } },
    ],
    specs: { power: '60–80 HP (configurable)', topSpeed: '~75 mph', range: 'Up to ~6 hrs riding', weight: '265 lb', battery: '7.2 kWh (Alpha: +33%)', modes: 'App-configurable', roadLegal: 'Yes (street-legal enduro — state dependent)', age: '18+' },
    short: 'The street-legal enduro Varg — 21"/18" wheels, lights and mirrors, 60 or 80 HP.',
    description: 'The Stark Varg EX is the street-legal enduro version of the Varg platform, with 21"/18" wheels, lights and mirrors. Choose the 60 HP Standard or the 80 HP Alpha, which adds a higher power tune, 33% more battery, updated wiring and a new inverter and motor. Street legality depends on final certification and your state — confirm before road use.',
    faqs: [
      { q: 'What is the difference between the Stark Varg EX Standard and Alpha?', a: 'The Standard produces up to 60 HP, while the Alpha steps up to 80 HP and adds roughly 33% more battery capacity, updated wiring, a new inverter and a new motor. Both share the same 7.2 kWh-class platform, KYB suspension and Brembo brakes.' },
      { q: 'Is the Stark Varg EX street legal?', a: 'The Varg EX is built as a street-legal enduro with lights and mirrors, but road legality depends on final homologation and your US state’s registration rules. Confirm your state DMV requirements with us before riding on public roads.' },
      { q: 'How does the EX differ from the Varg MX and SM?', a: 'The MX is an off-road-only motocross bike, the EX is a street-legal enduro with 21"/18" wheels, and the SM is a supermoto with 17" spoked wheels for city and trail. All three share the same core Varg platform.' },
    ] },
  { slug: 'stark-varg-sm', name: 'Stark Varg SM', h1: 'Stark Varg SM', price: 12900, brand: 'stark-future', category: 'electric-trail-bikes', tags: ['street-legal-electric-bikes'], badge: 'Supermoto', images: ['stark-varg-sm.webp'],
    metaDesc: 'Buy the Stark Varg SM from $12,900. The 17-inch supermoto Varg in 60HP Standard or 80HP Alpha, for city and trail. Authorized US Stark Future dealer.',
    variants: [
      { id: 'standard', label: 'Standard (60HP)', price: 12900, specs: { power: '60 HP', battery: '7.2 kWh' } },
      { id: 'alpha', label: 'Alpha (80HP)', price: 13900, specs: { power: '80 HP', battery: '7.2 kWh + 33% capacity' } },
    ],
    specs: { power: '60–80 HP (configurable)', topSpeed: '~80 mph', range: 'Up to ~6 hrs riding', weight: '265 lb', battery: '7.2 kWh (Alpha: +33%)', modes: 'App-configurable', roadLegal: 'Yes (supermoto — state dependent)', age: '18+' },
    short: 'The supermoto Varg — 17" spoked wheels for city and trail, 60 or 80 HP.',
    description: 'The Stark Varg SM brings a 17" spoked wheelset and supermoto setup to the Varg platform for city and trail riding. Choose the 60 HP Standard or the 80 HP Alpha with more power and battery. Street legality depends on final certification and your state — confirm before road use.',
    faqs: [
      { q: 'What is the Stark Varg SM?', a: 'The Stark Varg SM is the supermoto version of the Stark Varg, with 17" spoked wheels and street-oriented setup for city and trail riding. It shares the Varg platform, KYB suspension and Brembo brakes with the MX and EX.' },
      { q: 'What is the difference between the SM Standard and Alpha?', a: 'The Standard makes up to 60 HP; the Alpha steps up to 80 HP with roughly 33% more battery, updated wiring, a new inverter and a new motor. The URL and page stay the same — you select the variant on this page.' },
      { q: 'Is the Stark Varg SM street legal?', a: 'The SM is built as a street-legal supermoto, but road legality depends on final homologation and your US state’s registration rules. Confirm your state DMV requirements with us before riding on public roads.' },
    ] },
  // ---- KTM ----
  { slug: 'ktm-sx-e-5', name: 'KTM SX-E 5 2026', h1: 'KTM E5', price: 5449, brand: 'ktm', category: 'youth-electric-dirt-bikes', badge: '', images: ['ktm-sx-e-5.webp'], specs: { power: '5 kW (water-cooled)', topSpeed: 'Adjustable', range: '~2 hrs', weight: '87 lb', battery: '907 Wh', modes: '6', roadLegal: 'No (closed-course)', age: '4–12' },
    metaDesc: 'Buy the KTM SX-E 5 for $5,449. A 5kW water-cooled youth motocross bike with a new 2025 frame, for ages 4–12. Authorized US KTM dealer, free shipping.',
    short: 'KTM’s premium youth electric motocross bike.',
    description: 'The KTM SX-E 5 is a factory-quality youth electric motocross bike with a 5 kW water-cooled motor, a new 2025-generation frame, adjustable seat height and six selectable ride modes to grow with the rider.' },
  { slug: 'ktm-sx-e-2', name: 'KTM SX-E 2 2025', h1: 'KTM E2', price: 2249, brand: 'ktm', category: 'youth-electric-dirt-bikes', tags: ['cheap-electric-dirt-bikes'], badge: 'Entry', images: ['ktm-sx-e-2.webp'], specs: { power: '1.8 kW hub motor', topSpeed: 'Adjustable', range: '~100 min', weight: '70 lb', battery: 'Integrated', modes: '3', roadLegal: 'No (closed-course)', age: '3–6' },
    metaDesc: 'Buy the KTM SX-E 2 for $2,249. A 1.8kW first motocross bike for ages 3–6, with an adjustable 470–500mm seat. Authorized US KTM dealer, free shipping.',
    short: 'A first real KTM for the youngest riders.',
    description: 'The KTM SX-E 2 is a right-sized first electric motocross bike for young riders (ages 3–6), with a 1.8 kW hub motor, an adjustable 470–500 mm seat height and easy, adjustable power.' },
  // ---- STACYC ----
  { slug: 'stacyc-12e-drive', name: 'STACYC 12eDRIVE', h1: 'STACYC 12', price: 649, brand: 'stacyc', category: 'youth-electric-dirt-bikes', badge: 'Ages 3–5', images: ['stacyc-12e-drive.webp'], specs: { power: '20V drive', topSpeed: '~7.5 mph', range: '30–60 min', weight: '17 lb', battery: '20V Li-ion (quick-swap)', modes: '3', roadLegal: 'No (off-road)', age: '3–5' },
    metaDesc: 'Buy the STACYC 12eDRIVE for $649. A 17lb electric balance bike with three power modes for ages 3–5. Authorized US STACYC dealer, free Lower 48 shipping.',
    short: 'The perfect first electric balance bike — 17 lb, 3 power modes, for ages 3–5.',
    description: 'The STACYC 12eDRIVE is the smallest STACYC, a lightweight 17 lb electric balance bike with three power modes and a quick-swap 20V battery. It is the ideal first electric dirt bike for kids aged 3–5 learning balance and throttle control. Off-road use only, with adult supervision.',
    faqs: [
      { q: 'What age is the STACYC 12eDRIVE for?', a: 'The STACYC 12eDRIVE is designed for children roughly 3–5 years old. At just 17 lb with a low seat height and three selectable power modes, it lets young kids learn balance and throttle control safely with adult supervision.' },
      { q: 'How fast does the STACYC 12eDRIVE go?', a: 'The 12eDRIVE has three power modes with a top speed of around 7.5 mph in the highest mode. Parents can start in the lowest mode to keep speed gentle for first-time riders and increase it as the child’s confidence grows.' },
      { q: 'How long does the STACYC 12eDRIVE battery last?', a: 'Expect roughly 30–60 minutes of ride time per charge from the 20V lithium battery, depending on power mode and terrain. The battery is quick-swap, so a spare pack lets your child keep riding while one charges.' },
    ] },
  { slug: 'stacyc-16e-drive', name: 'STACYC 16eDRIVE Brushless', titleName: 'STACYC 16eDRIVE', h1: 'STACYC 16', price: 899, brand: 'stacyc', category: 'youth-electric-dirt-bikes', badge: 'Ages 4–7', images: ['stacyc-16e-drive.webp'], specs: { power: '20V brushless', topSpeed: '~9 mph', range: '30–60 min', weight: '19 lb', battery: '20V Li-ion (quick-swap)', modes: '3', roadLegal: 'No (off-road)', age: '4–7' },
    metaDesc: 'Buy the STACYC 16eDRIVE Brushless for $899. A brushless-motor balance bike with three modes for ages 4–7. Authorized US STACYC dealer, free shipping.',
    short: 'The brushless-motor STACYC — a larger, faster balance bike for ages 4–7.',
    description: 'The STACYC 16eDRIVE Brushless steps up from the 12eDRIVE with a larger frame, a more efficient brushless motor and slightly higher speed for kids aged 4–7. Three power modes and a quick-swap 20V battery make it a confidence-building second bike. Off-road use only, with adult supervision.',
    faqs: [
      { q: 'What age is the STACYC 16eDRIVE for?', a: 'The STACYC 16eDRIVE Brushless suits children roughly 4–7 years old. Its larger 16-inch frame and brushless motor make it a natural step up from the 12eDRIVE for kids who have outgrown their first balance bike.' },
      { q: 'What is the difference between the STACYC 12 and 16eDRIVE?', a: 'The 16eDRIVE has a larger frame, a taller seat height and a more efficient brushless motor with a slightly higher top speed (~9 mph) than the 12eDRIVE (~7.5 mph). Choose the 12 for ages 3–5 and the 16 for ages 4–7.' },
      { q: 'Does the STACYC 16eDRIVE have a speed limiter?', a: 'Yes. Like all STACYC bikes it has three selectable power modes, so parents can limit speed for beginners and increase it as the child progresses. The highest mode tops out around 9 mph.' },
    ] },
  { slug: 'stacyc-18e-drive', name: 'STACYC 18eDRIVE', h1: 'STACYC 18', price: 1049, brand: 'stacyc', category: 'youth-electric-dirt-bikes', badge: 'Ages 5–8', images: ['stacyc-18e-drive.webp'], specs: { power: '20V drive', topSpeed: '13 mph', range: '30–60 min', weight: '19 lb', battery: '20V Li-ion (quick-swap)', modes: '3', roadLegal: 'No (off-road)', age: '5–8' },
    metaDesc: 'Buy the STACYC 18eDRIVE for $1,049. A 13mph electric balance bike with three power modes for ages 5–8. Authorized US STACYC dealer, free US shipping.',
    short: 'The balance-to-power stepping stone for young riders.',
    description: 'The STACYC 18eDRIVE is a lightweight electric balance bike with three real power modes — the ideal electric dirt bike for kids aged 5–8 building confidence. Off-road use only, with adult supervision.' },
  { slug: 'stacyc-20e-drive', name: 'STACYC 20eDRIVE', h1: 'STACYC 20', price: 1199, brand: 'stacyc', category: 'youth-electric-dirt-bikes', badge: 'Ages 6–10', images: ['stacyc-20e-drive.webp'], specs: { power: '20V drive', topSpeed: '17 mph', range: '30–60 min', weight: '21 lb', battery: '20V Li-ion (quick-swap)', modes: '3', roadLegal: 'No (off-road)', age: '6–10' },
    metaDesc: 'Buy the STACYC 20eDRIVE for $1,199. The largest STACYC at 17mph, with quick-swap 20V battery, for ages 6–10. Authorized US dealer, free US shipping.',
    short: 'The largest, fastest STACYC for growing riders.',
    description: 'The STACYC 20eDRIVE steps up in size and power for kids aged 6–10 ready for more speed and range, with a 17 mph top mode and quick-swap 20V battery. Off-road use only, with adult supervision.' },
  // ---- RAZOR ----
  { slug: 'razor-mx650', name: 'Razor MX650 Dirt Rocket', titleName: 'Razor MX650', h1: 'Razor MX650 Electric Dirt Bike', price: 599, brand: 'razor', category: 'youth-electric-dirt-bikes', tags: ['cheap-electric-dirt-bikes'], badge: 'Fastest Razor', images: ['razor-mx650.webp'], specs: { power: '650 W', topSpeed: '17 mph', range: '~10 mi', weight: '98 lb', battery: '36V SLA', modes: '1', roadLegal: 'No (off-road)', age: '16+' },
    metaDesc: 'Buy the Razor MX650 Dirt Rocket for $599. 36V, 17mph and a 220lb rider limit — the fastest Razor, for ages 16+. Free Lower 48 shipping from VoltTrack.',
    short: 'The fastest Razor Dirt Rocket — an affordable entry into electric dirt riding.',
    description: 'The Razor MX650 Dirt Rocket is the fastest bike in Razor’s Dirt Rocket range, with a 650 W motor, 17 mph top speed and a 220 lb rider limit. A budget-friendly first taste of off-road electric riding for teens and lighter adults.' },
  // ---- E-RIDE PRO ----
  { slug: 'e-ride-pro-mini', name: 'E-Ride Pro Mini', h1: 'E Ride Pro Mini', price: 2499, brand: 'e-ride-pro', category: 'electric-pit-bikes', tags: ['cheap-electric-dirt-bikes'], badge: 'Pit bike', images: ['e-ride-pro-mini.webp'], specs: { power: '~4 kW peak', topSpeed: '~30 mph', range: '~40 mi', weight: '~110 lb', battery: '60V', modes: '3', roadLegal: 'No (off-road)', age: '14+' },
    metaDesc: 'Buy the E-Ride Pro Mini electric pit bike for $2,499. Compact, ~30mph and easy to handle — ideal for the yard and pit lane. Free Lower 48 US shipping.',
    short: 'A compact, affordable electric pit bike for the yard, pit lane and newer riders.',
    description: 'The E-Ride Pro Mini is a compact electric pit bike that packs real performance into a small, approachable package. Its low weight and manageable power make it ideal for the pit lane, the yard and newer or lighter riders building confidence. Off-road use only.',
    faqs: [
      { q: 'How fast does the E-Ride Pro Mini go?', a: 'The E-Ride Pro Mini reaches around 30 mph, which is plenty for a compact pit bike used in the yard, pit lane or on tight off-road tracks. Selectable modes let you keep the speed gentle for newer or younger riders.' },
      { q: 'Who is the E-Ride Pro Mini for?', a: 'It suits newer and lighter riders (roughly 14+), younger teens with supervision, and anyone wanting a fun, low-cost pit bike. Its small size and light weight make it far easier to handle than a full-size electric dirt bike.' },
      { q: 'Is the E-Ride Pro Mini street legal?', a: 'No. The E-Ride Pro Mini is an off-road pit bike and is not street legal. Ride it on private land or designated off-road areas only; California riders should follow OHV rules under Vehicle Code Section 436.1.' },
    ] },
  { slug: 'e-ride-pro-ss', name: 'E-Ride Pro SS', h1: 'E Ride Pro SS 2.0', price: 3799, brand: 'e-ride-pro', category: 'adult-electric-dirt-bikes', badge: 'Best value', images: ['e-ride-pro-ss.webp'],
    variants: [
      { id: 'ss-3', label: 'SS 3.0 (current)', price: 3799, specs: { modes: '3 + Bluetooth ride-mode tuning' } },
      { id: 'ss-2', label: 'SS 2.0 (2025 stock)', price: 3499, badge: '2025 model', specs: { modes: '3' } },
    ],
    specs: { power: '12 kW peak', topSpeed: '60 mph', range: '~60 mi', weight: '~150 lb', battery: '72V 40Ah', modes: '3', roadLegal: 'No (off-road / OHV)', age: '16+' },
    metaDesc: 'Buy the E-Ride Pro SS electric dirt bike from $3,799 (SS 3.0). 72V, 12kW, 60mph — huge value vs a Sur-Ron. Free US shipping. Authorized US dealer.',
    short: 'A 60 mph, 72V full-size electric dirt bike at a fraction of the price — the value pick.',
    description: 'The E-Ride Pro SS is a full-size electric dirt bike that undercuts the big names while delivering a 72V/40Ah battery, a 12 kW motor and a 60 mph top speed. The current SS 3.0 adds Bluetooth tuning and upgraded brakes over the SS 2.0. Choose your version below. Off-road / OHV use only.',
    faqs: [
      { q: 'What is the difference between the E-Ride Pro SS 2.0 and SS 3.0?', a: 'Both share the same 72V/40Ah battery, 12 kW motor and 60 mph top speed. The current SS 3.0 adds Bluetooth ride-mode tuning and upgraded brakes over the SS 2.0. The SS 2.0 is offered as discounted 2025 stock while it lasts.' },
      { q: 'How does the E-Ride Pro SS compare to a Sur-Ron Light Bee X?', a: 'The E-Ride Pro SS is a larger, faster bike on paper — 72V and 60 mph versus the Light Bee X’s lighter, more nimble package — and costs less. The Sur-Ron has a deeper aftermarket and stronger resale. Choose the SS for value and speed, the Sur-Ron for the ecosystem.' },
      { q: 'Is the E-Ride Pro SS street legal?', a: 'No. The E-Ride Pro SS is sold for off-road, private-land and OHV use only and is not street legal without specific state certification. California riders should follow green-sticker / OHV rules under Vehicle Code Section 436.1.' },
    ] },
  // ---- TALARIA (Phase 3 additions) ----
  { slug: 'talaria-x3', titleName: 'Talaria X3', h1: 'Talaria X3', name: 'Talaria X3', price: 4799, brand: 'talaria', category: 'adult-electric-dirt-bikes', badge: 'Popular', images: ['talaria-x3.webp'], specs: { power: '8 kW peak', topSpeed: '~53 mph', range: '~55 mi', weight: '~121 lb', battery: '40Ah frame-distributed', modes: '4', roadLegal: 'No (off-road / OHV)', age: '14+' },
    metaDesc: 'Buy the Talaria X3 for $4,799. A lightweight trail chassis with a 40Ah frame-distributed battery and 53mph. Free US shipping, authorized dealer.',
    short: 'Talaria’s lighter, more modern chassis with the battery built into the frame.',
    description: 'The Talaria X3 moves away from the Sting’s removable-pack layout to a 40Ah battery distributed through the frame, giving a lower centre of gravity and a more planted feel on the trail. It is a different bike from the Sting XXX, not a trim level. Off-road / OHV use only.',
    faqs: [
      { q: 'How fast does the Talaria X3 go?', a: 'The X3 reaches around 53 mph in its highest ride mode. Selectable modes let you cap speed and power for newer or lighter riders, so the bike stays useful as their skill develops rather than being too much on day one.' },
      { q: 'What is the difference between the Talaria X3 and the XXX?', a: 'They are separate bikes. The X3 uses a 40Ah battery distributed through the frame for a lower centre of gravity, while the Sting XXX uses a frame-spine 60V pack and is tuned as an aggressive track machine. Neither is a variant of the other.' },
      { q: 'Is the Talaria X3 street legal?', a: 'No. The X3 is sold for off-road, private-land and OHV use only and is not street legal without specific state certification and registration. California riders should follow green-sticker / OHV rules under Vehicle Code Section 436.1.' },
    ] },
  { slug: 'talaria-dragon', titleName: 'Talaria Dragon', h1: 'Talaria Dragon', name: 'Talaria Dragon', price: 7649, brand: 'talaria', category: 'electric-trail-bikes', badge: 'Flagship', images: ['talaria-dragon.webp'], specs: { power: '28 kW peak', topSpeed: '70 mph', range: '93 mi', weight: '~220 lb', battery: '88V 58.5Ah', modes: '4', roadLegal: 'No (off-road / OHV)', age: '18+' },
    metaDesc: 'Buy the Talaria Dragon for $7,649. 88V/58.5Ah, 28kW, 70mph and 93 miles of range — Talaria’s enduro flagship. Free Lower 48 US shipping.',
    short: 'Talaria’s flagship — 28 kW, 70 mph and a genuine 93-mile range.',
    description: 'The Talaria Dragon sits at the top of the range: an 88V/58.5Ah battery driving 28 kW for a 70 mph top speed and up to 93 miles of range. It is the fastest and longest-legged Talaria made, and firmly an experienced adult rider’s machine. Off-road / OHV use only.',
    availNote: 'Contact us to confirm current US availability and lead time before ordering — Dragon stock arrives in limited batches.',
    faqs: [
      { q: 'How fast is the Talaria Dragon?', a: 'The Dragon reaches around 70 mph, making it the fastest bike Talaria builds. Its 28 kW output and 88V battery put it well beyond the Sting range and into genuine full-size performance territory for riders 18 and over.' },
      { q: 'What is the range of the Talaria Dragon?', a: 'Up to around 93 miles from the 88V/58.5Ah pack, depending on ride mode, terrain and rider weight. That is among the longest ranges of any electric dirt bike we sell and makes full-day trail riding realistic without a recharge.' },
      { q: 'Dragon or Komodo — which Talaria should I buy?', a: 'The Komodo is $5,999, 32 kW and 66 mph with 70 miles of range. The Dragon is $7,649, 70 mph and 93 miles. Choose the Komodo for the better value mid-weight; choose the Dragon if outright range and top speed justify the extra $1,650.' },
    ] },
  // ---- STARK FUTURE (Phase 3 addition) ----
  { slug: 'stark-varg-mx', titleName: 'Stark Varg MX', h1: 'Stark Varg MX', name: 'Stark Varg MX 1.2', price: 10490, brand: 'stark-future', category: 'electric-motocross-bikes', badge: 'Race spec', images: ['stark-varg-mx.webp'],
    variants: [
      { id: 'standard', label: 'Standard (60HP)', price: 10490, specs: { power: '60 HP', battery: '7.2 kWh' } },
      { id: 'alpha', label: 'Alpha (80HP)', price: 11490, specs: { power: '80 HP', battery: '7.2 kWh + 33% capacity' } },
    ],
    specs: { power: '60–80 HP (configurable)', topSpeed: 'Gearing dependent', range: 'Up to ~6 hrs riding', weight: '242 lb', battery: '7.2 kWh (Alpha: +33%)', modes: 'App-configurable', roadLegal: 'No (closed-course)', age: '18+' },
    metaDesc: 'Buy the Stark Varg MX from $10,490. 60HP Standard or 80HP Alpha, 7.2kWh, KYB suspension and Brembo brakes. Authorized US Stark Future dealer.',
    short: 'The electric motocross bike that beats gas 450s — 60 or 80 HP, closed-course.',
    description: 'The Stark Varg MX is the bike that proved electric motocross works, with configurable output up to 80 HP, a 7.2 kWh battery, KYB suspension and Brembo brakes on 21"/18" wheels. Power is dialled in from the onboard display, so the same bike suits a club rider and a pro. Closed-course and off-road use only — the MX has no street-legal path.',
    faqs: [
      { q: 'What is the difference between the Stark Varg MX Standard and Alpha?', a: 'The Standard produces up to 60 HP; the Alpha steps up to 80 HP and adds roughly 33% more battery capacity, updated wiring, a new inverter and a new motor. Both share the 7.2 kWh-class platform, KYB suspension and Brembo brakes.' },
      { q: 'Is the Stark Varg MX street legal?', a: 'No. The Varg MX is a closed-course motocross bike with no lights or mirrors and no street-legal path. If you need road legality, look at the Varg EX enduro or the Varg SM supermoto, and confirm your state DMV requirements with us first.' },
      { q: 'Can a Stark Varg MX be turned down for a less experienced rider?', a: 'Yes. Output is configurable from the onboard display, so the bike can be dialled well below its peak for training or for a lighter rider. It is still a full-size race machine at 242 lb, so it is not a first dirt bike.' },
    ] },
  // ---- E-RIDE PRO (Phase 3 additions) ----
  { slug: 'e-ride-pro-s', titleName: 'E-Ride Pro S', h1: 'E Ride Pro S', name: 'E-Ride Pro S', price: 3299, brand: 'e-ride-pro', category: 'adult-electric-dirt-bikes', badge: '', images: ['e-ride-pro-s.webp'],
    variants: [
      { id: 's-17', label: 'S 17" Standard', price: 3299, specs: { weight: '17" wheels — trail setup' } },
      { id: 's-16-fat', label: 'S 16" Fat Tire', price: 3499, specs: { weight: '16" fat tire — supermoto setup' } },
    ],
    specs: { power: '~10 kW peak', topSpeed: '~50 mph', range: '~50 mi', weight: '~140 lb', battery: '72V 30Ah', modes: '3', roadLegal: 'No (off-road / OHV)', age: '14+' },
    metaDesc: 'Buy the E-Ride Pro S from $3,299. A compact 72V trail bike in 17-inch standard or 16-inch fat tire setup. Free Lower 48 US shipping from VoltTrack.',
    short: 'A compact 72V trail bike, in 17-inch trail or 16-inch fat tire form.',
    description: 'The E-Ride Pro S is the compact machine in the range, running a 72V system in a frame smaller than the full-size SS. Pick the 17" Standard for trail riding, or the 16" Fat Tire for a supermoto stance and more grip on hardpack and street-style surfaces. Off-road / OHV use only.',
    faqs: [
      { q: 'What is the difference between the E-Ride Pro S 17" and 16" Fat Tire?', a: 'The mechanicals are shared; the wheels change the character. The 17" Standard is the trail setup at $3,299. The 16" Fat Tire at $3,499 runs a wider, lower-profile tyre for a supermoto stance and more grip on hardpack.' },
      { q: 'E-Ride Pro S or SS — which should I buy?', a: 'The S is the compact bike at $3,299, easier to handle and better for smaller or newer riders. The SS is the full-size machine at $3,799 with a bigger battery, 12 kW and 60 mph. Choose on rider size first, then on how fast you actually need to go.' },
      { q: 'Is the E-Ride Pro S street legal?', a: 'No. The S is sold for off-road, private-land and OHV use only and is not street legal without specific state certification, including the 16" Fat Tire supermoto setup. California riders should follow Vehicle Code Section 436.1.' },
    ] },
  { slug: 'e-ride-pro-sr', titleName: 'E-Ride Pro SR', h1: 'E Ride Pro SR', name: 'E-Ride Pro SR', price: 4799, brand: 'e-ride-pro', category: 'adult-electric-dirt-bikes', badge: 'Flagship', images: ['e-ride-pro-sr.webp'], specs: { power: '25 kW peak', topSpeed: '62–70 mph', range: '~100 mi', weight: '~165 lb', battery: '72V 50Ah', modes: '3 + Bluetooth tuning', roadLegal: 'No (off-road / OHV)', age: '18+' },
    metaDesc: 'Buy the E-Ride Pro SR for $4,799. 72V/50Ah, 25kW, 62–70mph and around 100 miles of range with Bluetooth tuning. Free Lower 48 US shipping.',
    short: 'The flagship E-Ride Pro — 25 kW, up to 70 mph and around 100 miles of range.',
    description: 'The E-Ride Pro SR tops the range with a 72V/50Ah pack, 25 kW output and 62–70 mph, plus Bluetooth ride-mode tuning from your phone. Around 100 miles of range makes it one of the longest-legged bikes at anywhere near the price. An experienced adult rider’s machine. Off-road / OHV use only.',
    faqs: [
      { q: 'How fast does the E-Ride Pro SR go?', a: 'The SR reaches 62–70 mph depending on gearing, rider weight and terrain, from its 25 kW motor and 72V/50Ah battery. That is genuine full-size performance, so it suits experienced riders 18 and over rather than newcomers.' },
      { q: 'What is the range of the E-Ride Pro SR?', a: 'Around 100 miles from the 72V/50Ah pack under moderate riding, less if you use full power throughout. It is one of the longest-range bikes at this price and makes all-day trail riding realistic without a recharge.' },
      { q: 'SR or SS — which E-Ride Pro should I buy?', a: 'The SS is $3,799 with 12 kW, 60 mph and a 40Ah pack. The SR is $4,799 with 25 kW, up to 70 mph and a 50Ah pack for roughly double the range. The extra $1,000 buys real capability if you ride long or fast; the SS is the better value otherwise.' },
    ] },
  // ---- ZERO (Phase 3 addition) ----
  { slug: 'zero-fx', titleName: 'Zero FX', h1: 'Zero FX Electric Dirt Bike', name: 'Zero FX 2025', price: 12495, brand: 'zero', category: 'electric-trail-bikes', badge: 'Premium', images: ['zero-fx.webp'], specs: { power: '34 kW peak', topSpeed: '~85 mph', range: '~91 mi city', weight: '~298 lb', battery: '7.2 kWh', modes: '3', roadLegal: 'Dual-sport — state dependent', age: '18+' },
    metaDesc: 'Buy the Zero FX for $12,495. A premium 7.2kWh dual-sport from an established US electric motorcycle maker. Free Lower 48 shipping from VoltTrack.',
    short: 'Zero’s premium dual-sport — a full motorcycle that also works off-road.',
    description: 'The Zero FX is a full electric motorcycle built for dual-sport duty rather than a lightweight e-moto. A 7.2 kWh pack and 34 kW output give it real road-capable performance alongside genuine off-road ability. Dual-sport registration depends on the configuration and your state — confirm with us before any road use.',
    availNote: 'Zero pricing moves with import tariff conditions — contact us to confirm current pricing and availability before ordering.',
    faqs: [
      { q: 'Is the Zero FX street legal?', a: 'The FX is built as a dual-sport, but road legality depends on the specific configuration and your state’s registration requirements. Never assume the dual-sport badge means street legal everywhere — confirm your state DMV rules with us before riding on public roads.' },
      { q: 'Is the Zero FX a dirt bike?', a: 'It is a dual-sport motorcycle rather than a dedicated dirt bike. At around 298 lb it is far heavier than a Sur-Ron or Talaria and better suited to fire roads, trails and road linking than tight single-track or motocross tracks.' },
      { q: 'Zero FX or Zero XE?', a: 'The XE is the lighter, cheaper and more dirt-focused option at $7,395. The FX is the premium dual-sport at $12,495, heavier but far more capable on the road. Buy the XE if you ride mostly dirt; the FX if you need to link trails by road.' },
    ] },
  // ---- RAZOR (Phase 3 addition) ----
  { slug: 'razor-mx500', titleName: 'Razor MX500', h1: 'Razor MX500 Dirt Rocket', name: 'Razor MX500 Dirt Rocket', price: 459, brand: 'razor', category: 'youth-electric-dirt-bikes', tags: ['cheap-electric-dirt-bikes'], badge: '', images: ['razor-mx500.webp'], specs: { power: '500 W', topSpeed: '15 mph', range: '~40 min', weight: '98 lb', battery: '36V SLA', modes: '1', roadLegal: 'No (off-road)', age: '13–16' },
    metaDesc: 'Buy the Razor MX500 Dirt Rocket for $459. 36V, 15mph and dual suspension for ages 13–16 — the mid-size Dirt Rocket. Free Lower 48 US shipping.',
    short: 'The dual-suspension Dirt Rocket — 15 mph for teens aged 13 to 16.',
    description: 'The Razor MX500 Dirt Rocket adds dual suspension and a 36V system to the Dirt Rocket formula, reaching 15 mph for around 40 minutes. It suits teens aged roughly 13 to 16 who have outgrown the MX350 but do not need the MX650’s higher rider weight limit. Off-road use only.',
    faqs: [
      { q: 'MX500 or MX650 — which Razor should I buy?', a: 'The MX500 is $459, 15 mph, and suits ages 13–16. The MX650 is $599, 17 mph, and carries a 220 lb rider limit for riders 16 and up. If your rider is near adult size or weight, go straight to the MX650.' },
      { q: 'Does the Razor MX500 have suspension?', a: 'Yes — dual suspension front and rear, which is the main upgrade over the MX350. It makes a real difference on rough ground and is the reason the MX500 feels more like a proper dirt bike than the smaller Dirt Rockets.' },
      { q: 'How long does the Razor MX500 run for?', a: 'Around 40 minutes of continuous riding from the 36V sealed lead-acid pack, less with a heavier rider or hilly terrain. Charge it fully after each ride — SLA batteries degrade quickly if stored discharged.' },
    ] },
  // ---- ALTIS ----
  { slug: 'altis-sigma', name: 'Altis Sigma', h1: 'Altis Sigma', price: 3999, brand: 'altis', category: 'adult-electric-dirt-bikes', badge: '98V performance', images: ['altis-sigma.webp'],
    variants: [
      { id: 'standard', label: 'Sigma Standard 19"/19"', price: 3999, specs: { topSpeed: '~70 mph' } },
      { id: 'mx', label: 'Sigma MX 19"/16"', price: 4199, specs: { topSpeed: '~80 mph (16" rear gearing)' } },
    ],
    specs: { power: '22–25 kW', topSpeed: '70–80+ mph', range: '~50 mi', weight: '~150 lb', battery: '98V 35Ah Samsung 50S', modes: '3', roadLegal: 'No (off-road / OHV)', age: '16+' },
    metaDesc: 'Buy the Altis Sigma from $3,999. 98V/35Ah Samsung 50S cells, 22–25kW and 70–80+mph in Standard or MX wheels. Free Lower 48 shipping from VoltTrack.',
    short: 'A 98V Samsung-powered machine hitting 70–80+ mph for under $4,200.',
    description: 'The Altis Sigma runs one of the highest-voltage systems in the lightweight class — a 98V/35Ah Samsung 50S pack driving 22–25 kW for a genuine 70–80+ mph. Choose the Standard with matched 19"/19" wheels, or the Sigma MX with a 16" rear for a motocross stance and quicker drive out of corners. This is an experienced-rider machine. Off-road / OHV use only.',
    faqs: [
      { q: 'How fast is the Altis Sigma?', a: 'The Sigma reaches 70–80+ mph depending on variant, gearing and rider weight, from a 98V/35Ah Samsung 50S pack and 22–25 kW output. That is faster than most bikes at twice the price, and it demands genuine off-road experience to use safely.' },
      { q: 'What is the difference between the Sigma and the Sigma MX?', a: 'The mechanicals are shared; the wheels differ. The Standard runs 19" front and rear for stability and a smoother ride, while the Sigma MX pairs a 19" front with a 16" rear for a motocross stance and harder drive out of corners. The MX is $200 more.' },
      { q: 'Is the Altis Sigma street legal?', a: 'No. The Sigma is sold for off-road, private-land and OHV use only and is not street legal without specific state certification and registration. California riders should follow green-sticker / OHV rules under Vehicle Code Section 436.1.' },
    ] },
  { slug: 'altis-delta', name: 'Altis Delta', h1: 'Altis Delta E Bike', price: 2799, brand: 'altis', category: 'electric-pit-bikes', tags: ['cheap-electric-dirt-bikes'], badge: '', images: ['altis-delta.webp'], specs: { power: '13 kW peak', topSpeed: '62 mph', range: '~45 mi', weight: '~130 lb', battery: '72V', modes: '3', roadLegal: 'No (off-road / OHV)', age: '14+' },
    metaDesc: 'Buy the Altis Delta electric pit bike for $2,799. A 72V, 13kW mid-size frame reaching 62mph — far more bike than the price suggests. Free US shipping.',
    short: 'A 62 mph mid-size pit bike with far more power than its price suggests.',
    description: 'The Altis Delta packs a 72V system and 13 kW into a mid-size pit bike frame, reaching around 62 mph. It sits between a true pit bike and a full-size trail machine, which makes it a strong option for smaller adults, confident teens and anyone wanting real speed without full-size weight. Off-road / OHV use only.',
    faqs: [
      { q: 'How fast is the Altis Delta?', a: 'The Delta reaches around 62 mph from its 72V system and 13 kW motor — well beyond what most pit bikes manage. Selectable modes let you cap the power for a newer or younger rider and open it up as they progress.' },
      { q: 'Is the Altis Delta suitable for a teenager?', a: 'It suits confident riders roughly 14 and up, under supervision. Its mid-size frame is easier to manage than a full-size bike, but 62 mph is real speed — start in the lowest mode, insist on full protective gear and ride on private land or OHV areas.' },
      { q: 'Delta or Sigma — which Altis should I buy?', a: 'The Delta is the smaller, cheaper and more manageable bike at $2,799 and 62 mph. The Sigma is a 98V machine hitting 70–80+ mph for $3,999 and up. Choose the Delta for a smaller rider or a pit and yard bike, the Sigma for open-terrain performance.' },
    ] },
  // ---- ZERO ----
  { slug: 'zero-xb', name: 'Zero XB 2026', h1: 'Zero XB Electric Dirt Bike', price: 5095, brand: 'zero', category: 'electric-trail-bikes', badge: 'New 2026', images: ['zero-xb.webp'], specs: { power: '~11 kW', topSpeed: '~55 mph', range: '~50 mi', weight: '~180 lb', battery: '~3.0 kWh', modes: '3', roadLegal: 'No (off-road / OHV)', age: '16+' },
    metaDesc: 'Buy the Zero XB for $5,095. The lightest Zero on 19-inch wheels, bringing US motorcycle engineering back to dirt for 2026. Free Lower 48 US shipping.',
    short: 'Zero returns to dirt — the lightest bike the brand makes, on 19-inch wheels.',
    description: 'The Zero XB marks Zero Motorcycles’ 2026 return to off-road. It is the lightest bike Zero builds, running 19-inch wheels and a trail-focused setup, and it brings the engineering and US support of an established motorcycle manufacturer to a segment dominated by newer names. Off-road / OHV use only.',
    availNote: 'Zero pricing moves with import tariff conditions — contact us to confirm current pricing and availability before ordering.',
    faqs: [
      { q: 'Is the Zero XB worth $5,095?', a: 'It costs more than a Sur-Ron Light Bee X and gives you a US manufacturer with a long track record, established dealer support and full-motorcycle engineering. If aftermarket depth and outright value matter more to you, a Sur-Ron or E-Ride Pro is the stronger buy.' },
      { q: 'Zero XB or Zero XE?', a: 'The XB is the lighter, cheaper entry at $5,095 on 19-inch wheels. The XE steps up to $7,395 with a 4.3 kWh battery, 21"/18" wheels and around 65 miles of range. Choose the XB for trail riding and easier handling, the XE for longer days and rougher ground.' },
      { q: 'Is the Zero XB street legal?', a: 'No. The XB is sold for off-road, private-land and OHV use only and is not street legal without specific state certification and registration. California riders should follow Vehicle Code Section 436.1.' },
    ] },
  { slug: 'zero-xe', name: 'Zero XE 2026', h1: 'Zero XE Electric Dirt Bike', price: 7395, brand: 'zero', category: 'electric-trail-bikes', badge: '', images: ['zero-xe.webp'], specs: { power: '15.5 kW', topSpeed: '~60 mph', range: '65 mi', weight: '~230 lb', battery: '4.3 kWh', modes: '3', roadLegal: 'No (off-road / OHV)', age: '16+' },
    metaDesc: 'Buy the Zero XE for $7,395. A 4.3kWh, 15.5kW trail bike on 21"/18" wheels with 65mi of range. US-designed quality. Free Lower 48 shipping from VoltTrack.',
    short: 'A 4.3 kWh dual-sport-capable trail bike with full-size 21"/18" wheels.',
    description: 'The Zero XE is the serious trail and enduro machine in Zero’s 2026 dirt range, with a 4.3 kWh battery, 15.5 kW motor and full-size 21"/18" wheels for around 65 miles of range. It is a genuine all-day trail bike from an established US manufacturer. Off-road / OHV use only.',
    availNote: 'Zero pricing moves with import tariff conditions — contact us to confirm current pricing and availability before ordering.',
    faqs: [
      { q: 'What is the range of the Zero XE?', a: 'The XE offers around 65 miles from its 4.3 kWh battery, depending on ride mode, terrain and rider weight. That is genuine all-day trail range and considerably more than the lightweight Sur-Ron and Talaria class delivers.' },
      { q: 'What wheel sizes does the Zero XE use?', a: 'The XE runs full-size 21-inch front and 18-inch rear wheels, the standard enduro setup. That gives it better rough-terrain capability than the 19-inch XB and lets you fit a much wider choice of dirt tyres.' },
      { q: 'A second Zero battery — how much?', a: 'A spare pack runs around $2,749. It is a significant outlay, so for most riders it only makes sense if you regularly ride beyond the standard range and have no charging option in between. Talk to us before ordering one.' },
    ] },
  // ---- KTM (Phase 2 additions) ----
  { slug: 'ktm-sx-e-3', name: 'KTM SX-E 3 2025', h1: 'KTM SX E 3 Electric Dirt Bike', price: 3649, brand: 'ktm', category: 'youth-electric-dirt-bikes', badge: '', images: ['ktm-sx-e-3.webp'], specs: { power: '~3 kW', topSpeed: 'Adjustable', range: '~2 hrs', weight: '~80 lb', battery: 'Integrated Li-ion', modes: '6', roadLegal: 'No (closed-course)', age: '4–10' },
    metaDesc: 'Buy the KTM SX-E 3 for $3,649. The bridge between SX-E 2 and SX-E 5, with six ride modes for ages 4–10. Authorized US KTM dealer, free Lower 48 shipping.',
    short: 'The missing step between the SX-E 2 and SX-E 5 — for ages 4 to 10.',
    description: 'The KTM SX-E 3 fills the gap in KTM’s youth motocross ladder, sitting between the entry SX-E 2 and the competition SX-E 5. With adjustable seat height and six ride modes it covers ages roughly 4 to 10, giving a rider who has outgrown their first bike somewhere to progress before stepping up to the SX-E 5. Closed-course and off-road use only.',
    faqs: [
      { q: 'What age is the KTM SX-E 3 for?', a: 'The SX-E 3 suits riders roughly 4 to 10 years old. Its adjustable seat height and six selectable ride modes mean one bike covers several years of growth rather than being outgrown in a single season.' },
      { q: 'SX-E 2, SX-E 3 or SX-E 5 — which should I buy?', a: 'The SX-E 2 is the entry bike for ages 3–6 at $2,249. The SX-E 3 bridges ages 4–10 at $3,649. The SX-E 5 is the competition-capable 5 kW machine for ages 4–12 at $5,449. Buy on your rider’s size and confidence, not their age alone.' },
      { q: 'Can the SX-E 3 be limited for a beginner?', a: 'Yes. Six selectable ride modes let a parent cap power and speed for early sessions and open the bike up as skill grows. This is the main reason a KTM SX-E stays useful far longer than a fixed-speed toy bike.' },
    ] },
  { slug: 'ktm-freeride-exc', name: 'KTM Freeride E-XC 2025', h1: 'KTM Freeride E-XC', price: 11499, brand: 'ktm', category: 'electric-trail-bikes', badge: 'Full-size trail', images: ['ktm-freeride-exc.webp'], specs: { power: '19.2 kW', topSpeed: '~50 mph', range: '2–3 hrs trail riding', weight: '247 lb', battery: '5.5 kWh', modes: '3', roadLegal: 'No (off-road / OHV)', age: '16+' },
    metaDesc: 'Buy the KTM Freeride E-XC for $11,499. 5.5kWh, 19.2kW, 247lb and 2–3 hours of full-size trail riding. Authorized US KTM dealer, free Lower 48 shipping.',
    short: 'KTM’s full-size electric trail bike — 5.5 kWh and 2–3 hours of real riding.',
    description: 'The KTM Freeride E-XC is a full-size electric enduro from a manufacturer with decades of off-road racing behind it. A 5.5 kWh battery and 19.2 kW motor give 2–3 hours of genuine trail riding at 247 lb, with the chassis quality you expect from KTM. Off-road / OHV use only.',
    availNote: 'Contact us to confirm current availability before ordering — we verify the US KTM supply channel on every Freeride order.',
    faqs: [
      { q: 'How long can you ride the KTM Freeride E-XC?', a: 'KTM quotes 2 to 3 hours of trail riding from the 5.5 kWh battery, depending on terrain, ride mode and how hard you ride. That is a genuine half-day on technical trails, well beyond the lightweight Sur-Ron and Talaria class.' },
      { q: 'Is the Freeride E-XC a full-size dirt bike?', a: 'Yes. At 247 lb with full-size geometry and suspension it is a proper adult enduro machine, not a lightweight e-moto. It suits experienced riders 16 and up who want KTM chassis quality with an electric drivetrain.' },
      { q: 'Is the KTM Freeride E-XC street legal?', a: 'No. The Freeride E-XC is sold for off-road, private-land and OHV use only and is not street legal without specific state certification and registration. California riders should follow Vehicle Code Section 436.1.' },
    ] },
  // ---- RAZOR (Phase 2 additions) ----
  { slug: 'razor-mx350', name: 'Razor MX350 Dirt Rocket', titleName: 'Razor MX350', h1: 'Razor MX350 Electric Dirt Bike', price: 389, brand: 'razor', category: 'youth-electric-dirt-bikes', tags: ['cheap-electric-dirt-bikes'], badge: 'Best seller', images: ['razor-mx350.webp'], specs: { power: '350 W', topSpeed: '14 mph', range: '~30 min', weight: '51 lb', battery: '24V SLA', modes: '1', roadLegal: 'No (off-road)', age: '10–13' },
    metaDesc: 'Buy the Razor MX350 Dirt Rocket for $389. 24V, 14mph and 30 minutes of ride time for ages 10–13 — the best seller. Free Lower 48 US shipping.',
    short: 'The best-selling kids electric dirt bike — 14 mph of first-bike fun for $389.',
    description: 'The Razor MX350 Dirt Rocket is the bike that introduces more kids to off-road riding than anything else on the market. A 24V system, 14 mph top speed and around 30 minutes of run time make it right-sized for ages 10 to 13, and at $389 it is an affordable way to find out whether your rider is serious before spending real money. Off-road use only, with adult supervision.',
    footnote: 'Looking for the Razor MX400? It is a colour and trim variation on the same MX350 platform with identical performance — ask us and we can source that finish.',
    faqs: [
      { q: 'What age is the Razor MX350 for?', a: 'The MX350 suits children roughly 10 to 13 years old, within Razor’s stated rider weight limit. Younger or smaller riders are better served by the MX125, while teens will outgrow the MX350 quickly and should look at the MX500 or MX650.' },
      { q: 'How fast does the Razor MX350 go?', a: 'The MX350 has a single speed setting topping out at around 14 mph. There is no selectable mode to limit it, so supervise early rides closely and choose the slower MX125 if 14 mph is too much for your rider.' },
      { q: 'How long does the Razor MX350 battery last?', a: 'Expect around 30 minutes of continuous riding from the 24V sealed lead-acid pack, less with a heavier rider or hilly ground. Charge it fully after every ride — SLA batteries are damaged by being stored flat.' },
    ] },
  { slug: 'razor-mx125', name: 'Razor MX125 Dirt Rocket', titleName: 'Razor MX125', h1: 'Razor MX125 Electric Dirt Bike', price: 229, brand: 'razor', category: 'youth-electric-dirt-bikes', tags: ['cheap-electric-dirt-bikes'], badge: 'Entry', images: ['razor-mx125.webp'], specs: { power: '125 W', topSpeed: '8 mph', range: '~30 min', weight: '38 lb', battery: '12V SLA', modes: '1', roadLegal: 'No (off-road)', age: '7–10' },
    metaDesc: 'Buy the Razor MX125 Dirt Rocket for $229. 12V, 8mph and a 110lb limit — the cheapest real electric dirt bike for ages 7–10. Free Lower 48 shipping.',
    short: 'The cheapest real electric dirt bike — 8 mph, ages 7 to 10, $229.',
    description: 'The Razor MX125 Dirt Rocket is the gentlest entry into electric dirt riding. A 12V system and 8 mph top speed keep things genuinely manageable for children aged 7 to 10 within the 110 lb rider limit, and at $229 it is the least expensive way to find out whether your child takes to it. Off-road use only, with adult supervision.',
    faqs: [
      { q: 'What age is the Razor MX125 for?', a: 'The MX125 suits children roughly 7 to 10 years old, up to the 110 lb rider weight limit. Its 8 mph top speed is deliberately gentle, which makes it a genuine first bike rather than something a nervous child has to grow into.' },
      { q: 'Is 8 mph fast enough?', a: 'For a first-time rider aged 7 to 10, yes — 8 mph feels quick on dirt and lets a child learn balance and throttle control without being overwhelmed. Confident kids will outgrow it within a season or two, at which point the MX350 is the natural step up.' },
      { q: 'MX125 or MX350 for my child?', a: 'Choose the MX125 for a younger or more cautious rider aged 7–10 at 8 mph. Choose the MX350 for a confident rider aged 10–13 at 14 mph. If your child is on the boundary, the slower bike almost always builds confidence faster.' },
    ] },
  // ---- GASGAS ----
  { slug: 'gasgas-mc-e-2', name: 'GasGas MC-E 2 2025', h1: 'GasGas E2', price: 2249, brand: 'gasgas', category: 'youth-electric-dirt-bikes', tags: ['cheap-electric-dirt-bikes'], badge: 'Entry', images: ['gasgas-mc-e-2.webp'], specs: { power: '1.8 kW hub motor', topSpeed: 'Adjustable', range: '~100 min', weight: '~70 lb', battery: 'Integrated Li-ion', modes: '3', roadLegal: 'No (closed-course)', age: '3–7' },
    metaDesc: 'Buy the GasGas MC-E 2 for $2,249. A 1.8kW Austrian-built first motocross bike with an adjustable seat, for ages 3–7. Free Lower 48 US shipping.',
    short: 'Austrian-built first motocross bike for ages 3 to 7 — the KTM SX-E 2’s sister.',
    description: 'The GasGas MC-E 2 is a proper first motocross bike for young riders, with a 1.8 kW hub motor, three power modes and an adjustable 470–500 mm seat height. Around 100 minutes of run time covers a full session. It shares its engineering with the KTM SX-E 2 — same group, different bodywork. Closed-course and off-road use only.',
    faqs: [
      { q: 'What age is the GasGas MC-E 2 for?', a: 'The MC-E 2 suits riders roughly 3 to 7 years old. The adjustable 470–500 mm seat height and three power modes let it fit a growing child across several seasons rather than a single summer.' },
      { q: 'Is the GasGas MC-E 2 the same as the KTM SX-E 2?', a: 'They are sister bikes from the same Austrian group, sharing core engineering and the same $2,249 price. The differences are bodywork, graphics and colour. Buy on availability when you order, or on which one your rider prefers.' },
      { q: 'How long does the MC-E 2 run for?', a: 'Around 100 minutes on a charge in normal use, which comfortably covers a practice session. Run time drops in the highest power mode and with a heavier rider, so start in the lowest mode — it extends the session as well as being safer.' },
    ] },
  { slug: 'gasgas-mc-e-5', name: 'GasGas MC-E 5 2025', h1: 'GasGas Electric Bike', price: 5449, brand: 'gasgas', category: 'youth-electric-dirt-bikes', badge: 'Race ready', images: ['gasgas-mc-e-5.webp'], specs: { power: '5 kW (water-cooled)', topSpeed: 'Adjustable', range: '~2 hrs', weight: '~87 lb', battery: '907 Wh (fast-swap)', modes: '6', roadLegal: 'No (closed-course)', age: '4–12' },
    metaDesc: 'Buy the GasGas MC-E 5 for $5,449. A 5kW water-cooled youth motocross bike with a fast-swap battery, for ages 4–12. Free Lower 48 shipping from VoltTrack.',
    short: 'A genuine race-capable youth motocross bike — 5 kW, water-cooled, ages 4 to 12.',
    description: 'The GasGas MC-E 5 is competition-grade youth motocross: a 5 kW water-cooled motor, a new-for-2025 frame and a fast-swap 907 Wh battery so a rider can be back out between motos. Six ride modes cover the span from first laps to racing. It shares its platform with the KTM SX-E 5. Closed-course and off-road use only.',
    faqs: [
      { q: 'What age is the GasGas MC-E 5 for?', a: 'The MC-E 5 suits riders roughly 4 to 12, with six ride modes covering the range from a cautious first lap to full race pace. It is a serious machine and best suited to a rider already confident on a smaller bike.' },
      { q: 'MC-E 5 or KTM SX-E 5?', a: 'They share the same group, the same 5 kW water-cooled platform and the same $5,449 price. The real differences are bodywork, graphics and colour. Order whichever has better availability, or whichever your rider wants to be seen on.' },
      { q: 'Can you swap the MC-E 5 battery between motos?', a: 'Yes — the 907 Wh pack is designed for fast swapping, so with a spare battery your rider can go straight back out rather than waiting on a charge. For anyone racing, a second pack is the first accessory worth buying.' },
    ] },
  // ---- SEGWAY ----
  { slug: 'segway-xaber-300', name: 'Segway Xaber 300 2026', titleName: 'Segway Xaber 300', h1: 'Segway Xaber 300', price: 5299, brand: 'segway', category: 'adult-electric-dirt-bikes', badge: 'New 2026', images: ['segway-xaber-300.webp'], specs: { power: '21 kW', topSpeed: '60 mph', range: '62 mi', weight: '~240 lb', battery: '72V 44Ah Samsung 50S', modes: '4', roadLegal: 'No (off-road / OHV)', age: '16+' },
    metaDesc: 'Buy the Segway Xaber 300 for $5,299. 21kW, 60mph, a 72V Samsung 50S pack, 62mi range and Marzocchi suspension. Free Lower 48 shipping from VoltTrack.',
    short: 'Segway’s all-new 2026 off-road machine — 21 kW, 60 mph, Samsung battery and Marzocchi suspension.',
    description: 'The Segway Xaber 300 is Segway Powersports’ all-new 2026 electric dirt bike, replacing the discontinued X260. It pairs a 21 kW motor and a 72V/44Ah Samsung 50S battery for a 60 mph top speed and 62 miles of range, with quality Marzocchi suspension and 220 mm of travel. Off-road / OHV use only.',
    faqs: [
      { q: 'How fast is the Segway Xaber 300?', a: 'The Segway Xaber 300 has a top speed of around 60 mph, driven by a 21 kW motor and a 72V/44Ah Samsung 50S battery. Selectable ride modes let you tailor power delivery for the trail or for newer riders.' },
      { q: 'What replaced the Segway X260?', a: 'The Segway Xaber 300 replaces the discontinued Segway X260 (and the smaller X160) as Segway Powersports’ 2026 off-road electric dirt bike, with a new chassis, a Samsung battery pack and upgraded Marzocchi suspension.' },
      { q: 'What is the range of the Segway Xaber 300?', a: 'The Xaber 300 offers up to around 62 miles of range from its 72V/44Ah battery, depending on ride mode, terrain and rider weight — competitive with other mid-weight electric dirt bikes in its price class.' },
    ] },
  // ---- SEGWAY: confirmed models, US price not yet fixed (enquiry only) ----
  { slug: 'segway-xyber', titleName: 'Segway Xyber', h1: 'Segway Xyber', name: 'Segway Xyber', price: 0, enquire: true, brand: 'segway', category: 'adult-electric-dirt-bikes', badge: 'Contact for pricing', images: ['segway-xyber.webp'], specs: { power: 'Contact us', topSpeed: 'Contact us', range: 'Contact us', weight: 'Contact us', battery: 'Contact us', modes: 'Contact us', roadLegal: 'No (off-road / OHV)', age: '16+' },
    metaDesc: 'The Segway Xyber e-moto style electric bike. US pricing and availability not yet confirmed — contact VoltTrack for a quote and delivery timeline.',
    short: 'Segway’s e-moto styled machine — contact us for US pricing.',
    description: 'The Segway Xyber is an e-moto styled machine in Segway Powersports’ range. We have not yet confirmed US pricing with Segway, so rather than publish a number we cannot honour, contact us and we will quote you the current figure and lead time. Off-road / OHV use only.',
    faqs: [
      { q: 'How much does the Segway Xyber cost?', a: 'US pricing is not confirmed with Segway yet, so we will not publish a figure we cannot stand behind. Contact us and we will give you the current price and delivery timeline before you commit to anything.' },
      { q: 'When can I get a Segway Xyber?', a: 'Availability depends on Segway’s US allocation. Get in touch and we will tell you honestly what the current lead time looks like — and whether the Xaber 300, which is in stock, is the better bike for what you actually want.' },
    ] },
  { slug: 'segway-xafari', titleName: 'Segway Xafari', h1: 'Segway Xafari', name: 'Segway Xafari', price: 0, enquire: true, brand: 'segway', category: 'electric-trail-bikes', badge: 'Contact for pricing', images: ['segway-xafari.webp'], specs: { power: 'Contact us', topSpeed: 'Contact us', range: 'Contact us', weight: 'Contact us', battery: 'Contact us', modes: 'Contact us', roadLegal: 'No (off-road / OHV)', age: '14+' },
    metaDesc: 'The Segway Xafari adventure trail e-bike. US pricing and availability not yet confirmed — contact VoltTrack for a quote and delivery timeline.',
    short: 'Segway’s adventure trail e-bike — contact us for US pricing.',
    description: 'The Segway Xafari is the adventure-oriented trail machine in Segway Powersports’ range. US pricing is not yet confirmed with Segway, so contact us for the current figure and lead time rather than relying on a placeholder number. Off-road / OHV use only.',
    faqs: [
      { q: 'How much does the Segway Xafari cost?', a: 'We have not confirmed US pricing with Segway, so we will not publish a number. Contact us and we will quote the current price and lead time, and tell you honestly how it compares to the bikes we already stock.' },
      { q: 'Is the Segway Xafari a dirt bike or an e-bike?', a: 'The Xafari sits toward the adventure trail e-bike end of Segway’s range rather than being a full electric dirt bike like the Xaber 300. If you want genuine dirt bike performance, the Xaber 300 is the model to look at.' },
    ] },
  // ---- PENDING (product doc Section 2) — Coming Soon / Enquire pages only ----
  { slug: 'stark-varg-mx-factory', titleName: 'Stark Varg MX Factory', h1: 'Stark Varg MX Factory Edition', name: 'Stark Varg MX Factory Edition', price: 0, enquire: true, pending: true, brand: 'stark-future', category: 'electric-motocross-bikes', badge: 'Coming soon', images: [], specs: { power: 'Contact us', topSpeed: 'Contact us', range: 'Contact us', weight: 'Contact us', battery: '7.2 kWh class', modes: 'App-configurable', roadLegal: 'No (closed-course)', age: '18+' },
    metaDesc: 'The Stark Varg MX Factory Edition, launched July 2026 at an estimated $15,990. Register your interest with VoltTrack for US availability updates.',
    short: 'The limited-production Factory Edition of the Varg MX — estimated $15,990.',
    description: 'Stark Future launched the Varg MX Factory Edition on 22 July 2026 at an estimated $15,990. We have not yet confirmed that we can source it in the US, so this is not an orderable page — register your interest and we will contact you the moment we can quote firm pricing and delivery.',
    faqs: [
      { q: 'Can I order the Stark Varg MX Factory Edition now?', a: 'Not yet. It launched in July 2026 and we have not confirmed a US supply route, so we are not taking orders. Register your interest and we will come back to you with firm pricing and a delivery date as soon as we have one.' },
      { q: 'What is the Factory Edition estimated price?', a: 'Around $15,990, roughly $4,500 above the standard Varg MX Alpha. Treat that as an estimate only — it is not confirmed US pricing, and tariff conditions can move it before stock actually lands.' },
    ] },
  { slug: 'stark-varg-ex-factory', titleName: 'Stark Varg EX Factory', h1: 'Stark Varg EX Factory Edition', name: 'Stark Varg EX Factory Edition', price: 0, enquire: true, pending: true, brand: 'stark-future', category: 'electric-trail-bikes', badge: 'Coming soon', images: [], specs: { power: 'Contact us', topSpeed: 'Contact us', range: 'Contact us', weight: 'Contact us', battery: '7.2 kWh class', modes: 'App-configurable', roadLegal: 'Street-legal enduro — state dependent', age: '18+' },
    metaDesc: 'The Stark Varg EX Factory Edition, launched July 2026 at an estimated $16,990. Register your interest with VoltTrack for US availability updates.',
    short: 'The limited-production Factory Edition of the Varg EX — estimated $16,990.',
    description: 'Stark Future launched the Varg EX Factory Edition on 22 July 2026 at an estimated $16,990. Production is limited and we have not confirmed US supply, so this page is for registering interest rather than ordering. Street legality depends on final certification and your state.',
    faqs: [
      { q: 'Can I order the Stark Varg EX Factory Edition now?', a: 'Not yet. Production is limited and we have not confirmed a US supply route. Register your interest and we will contact you with firm pricing and lead time as soon as we can genuinely commit to one.' },
      { q: 'Is the EX Factory Edition street legal?', a: 'The standard Varg EX is built as a street-legal enduro, and the Factory Edition is expected to follow. Road legality still depends on final homologation and your state’s registration rules — we will confirm specifics when US stock is verified.' },
    ] },
  { slug: 'altis-omega', titleName: 'Altis Omega', h1: 'Altis Omega', name: 'Altis Omega', price: 0, enquire: true, pending: true, brand: 'altis', category: 'adult-electric-dirt-bikes', badge: 'Coming soon', images: [], specs: { power: 'Contact us', topSpeed: 'Contact us', range: 'Contact us', weight: 'Contact us', battery: '144V (announced)', modes: 'Contact us', roadLegal: 'No (off-road / OHV)', age: '18+' },
    metaDesc: 'The Altis Omega is a 144V race flagship announced for 2026 and not yet shipping. Register your interest with VoltTrack for availability updates.',
    short: 'Altis’s announced 144V race flagship — not yet shipping.',
    description: 'The Altis Omega is a 144V race flagship announced for 2026. It is not yet available to consumers and we have no confirmed pricing or delivery date, so this page exists to register interest rather than to sell. We will update it when Altis ships.',
    faqs: [
      { q: 'When is the Altis Omega available?', a: 'No confirmed date. It was announced for 2026 as a 144V race flagship but is not yet shipping to consumers. Register your interest and we will contact you when Altis confirms availability and pricing.' },
      { q: 'Should I wait for the Omega or buy a Sigma?', a: 'If you want a bike this season, buy the Sigma — it is available now at $3,999 and already hits 70–80+ mph. The Omega has no confirmed date, price or independent performance data, so waiting is a gamble on all three.' },
    ] },
  { slug: 'stacyc-20h-drive', titleName: 'STACYC 20hDRIVE', h1: 'STACYC 20hDRIVE', name: 'STACYC 20hDRIVE', price: 0, enquire: true, pending: true, brand: 'stacyc', category: 'youth-electric-dirt-bikes', badge: 'Coming soon', images: [], specs: { power: 'Contact us', topSpeed: 'Contact us', range: 'Contact us', weight: 'Contact us', battery: '20V Li-ion (quick-swap)', modes: '3', roadLegal: 'No (off-road)', age: '6–10' },
    metaDesc: 'The STACYC 20hDRIVE heavy-duty variant, estimated around $1,399. We are confirming this SKU with STACYC — register your interest with VoltTrack.',
    short: 'A heavy-duty 20-inch STACYC variant — SKU being confirmed.',
    description: 'The STACYC 20hDRIVE is a heavy-duty variant of the 20eDRIVE, estimated around $1,399. We are still confirming with our STACYC distributor whether it is a separate US SKU, so we are not listing it as orderable. Register your interest and we will confirm.',
    faqs: [
      { q: 'How is the 20hDRIVE different from the 20eDRIVE?', a: 'It is understood to be a heavy-duty version of the same 20-inch platform. We are confirming the exact specification and whether it is a separate US SKU with our distributor before we list it — we would rather say "checking" than guess.' },
      { q: 'Should I just buy the 20eDRIVE?', a: 'For most riders aged 6–10, yes. The 20eDRIVE is available now at $1,199, hits 17 mph and uses the same quick-swap 20V battery. Wait for the 20hDRIVE only if you specifically need the heavier-duty build.' },
    ] },
  { slug: 'altis-delta-s', titleName: 'Altis Delta S', h1: 'Altis Delta S', name: 'Altis Delta S', price: 0, enquire: true, pending: true, brand: 'altis', category: 'electric-pit-bikes', badge: 'Coming soon', images: [], specs: { power: 'Contact us', topSpeed: 'Contact us', range: 'Contact us', weight: 'Contact us', battery: 'Contact us', modes: 'Contact us', roadLegal: 'No (off-road / OHV)', age: '12+' },
    metaDesc: 'The Altis Delta S youth variant, estimated around $2,299. We are confirming this SKU with Altis — register your interest with VoltTrack for updates.',
    short: 'A youth-sized variant of the Altis Delta — SKU being confirmed.',
    description: 'The Altis Delta S is understood to be a youth variant of the Delta at an estimated $2,299. We are confirming with our Altis dealer whether it is a separate SKU for the US market before listing it as orderable. Register your interest for an update.',
    faqs: [
      { q: 'How is the Delta S different from the Delta?', a: 'It is understood to be a smaller, youth-oriented version of the same platform. We are confirming the specification and US availability with Altis before we publish specs — we will not invent numbers for a bike we have not verified.' },
      { q: 'What should I buy for a younger rider now?', a: 'If your rider is under about 14, look at the E-Ride Pro Mini at $2,499 or, for a smaller child, the KTM and GasGas youth motocross bikes. The standard Altis Delta suits confident riders 14 and up at 62 mph.' },
    ] },
  { slug: 'zero-fxe', titleName: 'Zero FXE', h1: 'Zero FXE', name: 'Zero FXE 2025', price: 0, enquire: true, pending: true, brand: 'zero', category: 'electric-trail-bikes', badge: 'Enquire', images: [], specs: { power: 'Contact us', topSpeed: 'Contact us', range: 'Contact us', weight: 'Contact us', battery: '7.2 kWh', modes: '3', roadLegal: 'Supermoto / street — state dependent', age: '18+' },
    metaDesc: 'The Zero FXE is a supermoto-oriented street machine rather than a dirt bike. Contact VoltTrack to discuss whether it suits your riding.',
    short: 'Zero’s supermoto-oriented street machine — enquire if it suits your riding.',
    description: 'The Zero FXE is the supermoto and street-focused sibling to the FX, with an estimated $12,495 price. It is a road machine more than a dirt bike, so we list it on enquiry only — talk to us about whether it actually fits how you ride before ordering.',
    faqs: [
      { q: 'Is the Zero FXE a dirt bike?', a: 'Not really. The FXE is supermoto and street oriented, so if you mainly ride off-road the FX, XE or XB will serve you far better. We list it on enquiry because it comes up, not because we think it suits most of our customers.' },
      { q: 'How much is the Zero FXE?', a: 'Estimated around $12,495, but Zero pricing moves with import tariff conditions and we would rather quote you directly than publish a figure that changes. Contact us for the current price and availability.' },
    ] },
  // ---- ELECTRIC QUADS / ATVs (quads-data.js) ----
  ...QUAD_PRODUCTS,
]

// ----------------------------------------------------------------------------
// ENQUIRY-ONLY PRODUCTS
// `enquire: true` means: no price shown, no Add to Cart, an enquiry CTA instead.
// Used for confirmed models whose US price is not yet fixed, and for the pending
// models in the product doc's Section 2 (`pending: true`) that are not yet
// orderable. Schema omits `offers` — never publish a price we cannot honour.
// These carry price: 0 and are excluded from price ranges and buy flows.
// ----------------------------------------------------------------------------

// ----------------------------------------------------------------------------
// DISCONTINUED MODELS → successor product.
// Each generates a landing page at /product/<slug>/ AND a 301 in next.config.mjs.
// The 301 is what search engines follow (equity → successor); the landing page is
// the fallback for the static-export target, where next.config redirects do not apply.
// Never listed in the sitemap and never added to PRODUCTS (no price, not buyable).
// ----------------------------------------------------------------------------
export const DISCONTINUED = [
  {
    slug: 'sur-ron-light-bee-s',
    name: 'Sur-Ron Light Bee S',
    successor: 'sur-ron-hyper-bee',
    successorName: 'Sur-Ron Hyper Bee',
    note: 'The Sur-Ron Light Bee S has been discontinued. Its successor is the Sur-Ron Hyper Bee.',
  },
  {
    slug: 'segway-x260',
    name: 'Segway X260',
    successor: 'segway-xaber-300',
    successorName: 'Segway Xaber 300',
    note: 'The Segway X260 has been discontinued and replaced by the Segway Xaber 300.',
  },
  {
    slug: 'segway-x160',
    name: 'Segway X160',
    successor: 'segway-xaber-300',
    successorName: 'Segway Xaber 300',
    note: 'The Segway X160 has been discontinued and replaced by the Segway Xaber 300.',
  },
]

// ----------------------------------------------------------------------------
// PARTS & ACCESSORIES
// One entry generates /parts-accessories/<slug>/ with CollectionPage schema,
// breadcrumbs, nav + sitemap entries. Prices are indicative ranges quoted as
// strings — accessories are enquiry-led, not add-to-cart, until SKUs are firm.
// ----------------------------------------------------------------------------
export const ACCESSORY_HUB = {
  name: 'Electric Dirt Bike Parts & Accessories',
  h1: 'Electric Dirt Bike Parts',
  keyword: 'electric dirt bike parts',
  metaDesc:
    'Electric dirt bike parts and accessories for Sur-Ron, Talaria, STACYC, E-Ride Pro and Razor — batteries, chargers, graphics kits and upgrades. US dealer.',
  description:
    'Genuine and aftermarket parts for the electric dirt bikes we sell — Sur-Ron, Talaria, Stark, STACYC, E-Ride Pro, Razor and more. Batteries and chargers, drivetrain and brake upgrades, graphics kits, protection and maintenance gear. If you cannot see the part you need, ask us: we source from the same suppliers we use for our own bikes.',
}

export const ACCESSORY_CATEGORIES = [
  {
    slug: 'batteries-chargers',
    name: 'Batteries & Chargers',
    h1: 'Electric Dirt Bike Batteries & Chargers',
    keyword: 'surron battery',
    short: 'OEM and upgrade batteries, plus chargers, for every bike we sell.',
    metaDesc:
      'Sur-Ron, Talaria, STACYC, E-Ride Pro and Razor batteries and chargers. OEM replacements and 72V/74V upgrade packs from Chi, eWatt and EBMX. US dealer.',
    description:
      'Replacement and upgrade batteries and chargers for every electric dirt bike we sell. Choose an OEM pack for a straight swap, or step up to a Chi Battery Systems, eWatt or EBMX performance pack for more range or more power. Prices are indicative — battery pricing moves with cell supply and tariff conditions, so contact us to confirm before ordering.',
    brandLinks: ['sur-ron', 'talaria', 'stacyc', 'e-ride-pro', 'razor'],
    groups: [
      {
        name: 'Sur-Ron Batteries',
        note: '72V/81V upgrades require an aftermarket controller (e.g. EBMX X-9000, ~$499). For range alone, stay 60V. For speed and power, go 72V.',
        items: [
          { name: 'Sur-Ron LBX OEM 60V/40Ah Replacement', fits: 'Light Bee X', price: '~$1,499' },
          { name: 'Sur-Ron Hyper Bee OEM 50.4V Replacement', fits: 'Hyper Bee', price: '~$799' },
          { name: 'Sur-Ron Ultra Bee OEM 74V/60Ah Replacement', fits: 'Ultra Bee HP/MX', price: '~$1,799' },
          { name: 'Sur-Ron Storm Bee OEM 84V Battery', fits: 'Storm Bee', price: '~$2,299' },
          { name: 'Chi Battery Systems Gladiator 60 Max (60V/60Ah)', fits: 'Light Bee X', price: '~$1,600' },
          { name: 'Chi Battery Systems Gladiator 60 Touring (60V/70Ah)', fits: 'Light Bee X', price: '~$1,899' },
          { name: 'Chi Battery Systems Gladiator X60 Compact (60V/51Ah)', fits: 'Light Bee X', price: '~$1,299' },
          { name: 'Chi Battery Systems Gladiator X72 Compact (72V/38Ah)', fits: 'Light Bee X', price: '~$1,499' },
          { name: 'eWatt 60V/53Ah Long Range Battery', fits: 'Light Bee X', price: '~$1,600' },
          { name: 'eWatt 72V Race Battery v5 (28kW, QS8)', fits: 'Light Bee X', price: '~$1,755' },
          { name: 'DHS GT 72V/50Ah Battery', fits: 'Light Bee X', price: '~$1,999' },
          { name: 'EBMX 81V Ultra Bee Performance Pack + lid + charger', fits: 'Ultra Bee', price: '~$3,224' },
          { name: 'eWatt Ultra Bee 80V/76Ah Bundle + lid + charger', fits: 'Ultra Bee', price: '~$3,500' },
        ],
      },
      {
        name: 'Talaria Batteries',
        note: '72V and 74V XXX upgrades require an aftermarket controller. Entry 72V packs start around $1,500; premium 74V packs run $2,000–$2,200.',
        items: [
          { name: 'Talaria MX3/MX4 OEM 60V/38–45Ah Replacement', fits: 'Sting MX3, Sting R MX4', price: '~$799' },
          { name: 'Talaria MX5 Pro OEM 72V/40Ah Replacement', fits: 'Sting MX5 Pro', price: '~$999' },
          { name: 'Talaria XXX OEM 60V Battery Replacement', fits: 'Sting XXX', price: '~$899' },
          { name: 'eWatt 60V/53Ah Long Range Battery', fits: 'Sting MX3, Sting R MX4', price: '~$1,600' },
          { name: 'eWatt 72V/42Ah Race Battery (28kW)', fits: 'Sting MX3, Sting R MX4', price: '~$2,000' },
          { name: 'eWatt 72V/63Ah Race Battery', fits: 'Sting MX3, Sting R MX4', price: '~$3,000' },
          { name: 'Chi Battery Systems Titan X 72V', fits: 'Sting XXX', price: '~$1,599' },
          { name: 'eWatt 74V/44Ah Battery for XXX', fits: 'Sting XXX', price: '~$2,000' },
          { name: 'EBMX 74V/44Ah Battery for XXX + lid + harness', fits: 'Sting XXX', price: '~$2,199' },
        ],
      },
      {
        name: 'STACYC Batteries & Adapters',
        warn: 'Power tool battery adapters void the STACYC manufacturer warranty on electrical components. Max 5Ah batteries. Not an official STACYC product.',
        items: [
          { name: 'STACYC OEM 20V Battery (Standard)', fits: '12eDRIVE, 16eDRIVE', price: '~$199' },
          { name: 'STACYC OEM 20V Battery (5Ah High Capacity)', fits: 'All STACYC', price: '~$249' },
          { name: 'STACYC OEM Charger', fits: 'All STACYC', price: '~$49' },
          { name: 'Milwaukee M18 Battery Adapter', fits: '12eDRIVE, 16eDRIVE', price: '~$75–$80' },
          { name: 'DeWalt 20V Battery Adapter', fits: '12eDRIVE, 16eDRIVE', price: '~$75' },
          { name: 'Makita 18V Battery Adapter', fits: '12eDRIVE, 16eDRIVE', price: '~$80' },
          { name: 'STACYC Spare Battery Mount/Holder', fits: '12eDRIVE, 16eDRIVE', price: '~$50' },
        ],
      },
      {
        name: 'E-Ride Pro Batteries',
        items: [
          { name: 'E-Ride Pro SS 72V/40Ah OEM Battery', fits: 'SS 2.0, SS 3.0', price: '~$699' },
          { name: 'E-Ride Pro SR 72V/50Ah OEM Battery', fits: 'SR', price: '~$899' },
          { name: 'E-Ride Pro S 72V/30Ah Battery + Charger', fits: 'S models', price: '~$1,849' },
          { name: 'E-Ride Pro OEM 2nd Gen Charger', fits: 'SS, SR', price: '~$296' },
        ],
      },
      {
        name: 'Razor Batteries',
        items: [
          { name: 'Razor MX350 24V Replacement Battery', fits: 'MX350', price: '~$84' },
          { name: 'Razor MX650 36V Replacement Battery', fits: 'MX650', price: '~$69' },
          { name: 'Razor MX350 OEM Charger', fits: 'MX350', price: '~$35' },
          { name: 'Razor MX650 OEM Charger', fits: 'MX650', price: '~$35' },
          { name: 'Razor Dirt Quad 24V Charger', fits: 'Razor Dirt Quad (24V)', price: '~$35' },
          { name: 'Razor Dirt Quad 24V Replacement Battery Pack', fits: 'Razor Dirt Quad (24V)', price: '~$84' },
        ],
      },
      {
        name: 'Universal & Aftermarket Chargers',
        items: [
          { name: 'Fast Charger for eWatt / EBMX / CCW packs', fits: 'Light Bee X, Talaria upgrade packs', price: '~$160–$200' },
          { name: '60V Standard Aftermarket Charger', fits: 'Light Bee X, Talaria MX3/MX4 stock', price: '~$45–$79' },
          { name: '72V Standard Aftermarket Charger', fits: '72V upgrade packs', price: '~$79–$129' },
          { name: '74V Charger for EBMX/eWatt XXX packs', fits: 'Talaria XXX 74V', price: '~$149' },
          { name: 'Sur-Ron OEM Charger (60V)', fits: 'Light Bee X', price: '~$89' },
          { name: 'Sur-Ron OEM Charger (74V)', fits: 'Ultra Bee HP/MX', price: '~$119' },
        ],
      },
    ],
    faqs: [
      { q: 'What battery does a Sur-Ron use?', a: 'The Sur-Ron Light Bee X uses a 60V/40Ah pack, the Hyper Bee a 50.4V pack, the Ultra Bee a 74V/60Ah pack and the Storm Bee an 84V pack. OEM replacements are a straight swap; upgrade packs from Chi, eWatt and EBMX add range or power.' },
      { q: 'Should I upgrade my Sur-Ron to a 72V battery?', a: 'If you only want more range, stay on 60V and fit a higher-capacity pack — it is simpler and cheaper. If you want more speed and power, a 72V or 81V pack is the route, but it also requires an aftermarket controller such as the EBMX X-9000 at around $499.' },
      { q: 'Can you use Milwaukee or DeWalt batteries on a STACYC?', a: 'Adapters exist for Milwaukee M18, DeWalt 20V and Makita 18V packs at roughly $75–$80. Be aware: power tool battery adapters void the STACYC manufacturer warranty on electrical components, are limited to 5Ah batteries, and are not an official STACYC product.' },
      { q: 'How long does an electric dirt bike battery last?', a: 'Most lithium packs hold usable capacity for several hundred charge cycles, typically three to five years of regular riding. Avoid storing a pack fully charged or fully flat, keep it out of extreme heat, and use the correct charger for its voltage.' },
    ],
  },
  {
    slug: 'graphics-kits',
    name: 'Graphics Kits & Cosmetics',
    h1: 'Sur-Ron Graphics & Electric Dirt Bike Graphics Kits',
    keyword: 'surron graphics',
    short: 'Graphics kits, wraps, number plates and sticker sets.',
    metaDesc:
      'Sur-Ron graphics kits, wraps and number plates, plus Stark Varg, Talaria and STACYC graphics. Custom vinyl from $29. US dealer, free US shipping.',
    description:
      'Graphics kits, vinyl wraps, number plates and sticker sets for Sur-Ron, Stark Varg, Talaria, STACYC, KTM and GasGas. A graphics kit is the cheapest way to make a bike your own and it protects the plastics underneath from trail scuffs. Fitment is model-specific — tell us your exact model and year and we will confirm the right kit.',
    brandLinks: ['sur-ron', 'stark-future', 'talaria', 'stacyc'],
    groups: [
      {
        name: 'Sur-Ron Graphics',
        items: [
          { name: 'Sur-Ron LBX Full Graphics Kit', fits: 'Light Bee X', price: '~$129–$179' },
          { name: 'Sur-Ron Ultra Bee Graphics Kit', fits: 'Ultra Bee HP/MX', price: '~$149–$199' },
          { name: 'Sur-Ron Husqvarna-Style Graphics', fits: 'Ultra Bee', price: '~$149' },
          { name: 'Sur-Ron Custom Vinyl Wrap', fits: 'All Sur-Ron', price: '~$199–$349' },
          { name: 'Sur-Ron Number Plate', fits: 'All Sur-Ron', price: '~$29–$49' },
        ],
      },
      {
        name: 'Stark Varg Graphics',
        items: [
          { name: 'Stark Varg MX Graphics Kit', fits: 'Varg MX', price: '~$179–$249' },
          { name: 'Stark Varg EX Graphics Kit', fits: 'Varg EX', price: '~$179–$249' },
          { name: 'Stark Varg Sticker Set', fits: 'All Varg', price: '~$49–$89' },
        ],
      },
      {
        name: 'Talaria Graphics',
        items: [
          { name: 'Talaria X3 Graphics Kit', fits: 'X3, X3 Pro', price: '~$129–$169' },
          { name: 'Talaria MX4 Graphics Kit', fits: 'Sting R MX4', price: '~$129–$169' },
          { name: 'Talaria Number Plate', fits: 'All Talaria', price: '~$29–$49' },
        ],
      },
      {
        name: 'Youth & Kids Graphics',
        items: [
          { name: 'STACYC 12eDRIVE Graphics Kit', fits: '12eDRIVE', price: '~$69–$99' },
          { name: 'STACYC 16eDRIVE Graphics Kit', fits: '16eDRIVE', price: '~$69–$99' },
          { name: 'KTM SX-E 5 Graphics Kit', fits: 'SX-E 5', price: '~$99–$149' },
          { name: 'GasGas MC-E 5 Graphics Kit', fits: 'MC-E 5', price: '~$99–$149' },
        ],
      },
    ],
    faqs: [
      { q: 'Will a Sur-Ron graphics kit fit my bike?', a: 'Graphics kits are cut for a specific model and plastics generation — a Light Bee X kit will not fit an Ultra Bee. Tell us your exact model and year when you order and we will confirm fitment before shipping.' },
      { q: 'What is the difference between a graphics kit and a wrap?', a: 'A graphics kit is a set of pre-cut decals for the standard plastic panels, typically $129–$199. A full custom vinyl wrap covers more of the bike in one continuous finish and runs $199–$349, but takes longer to fit.' },
      { q: 'Do graphics kits protect the plastics?', a: 'Yes, to a degree. A thick vinyl kit takes the trail scuffs and roost that would otherwise scratch the panel underneath, which helps resale. It will not stop a hard impact, and it is not a substitute for frame guards or a skid plate.' },
    ],
  },
  {
    slug: 'parts-upgrades',
    name: 'Bike Parts & Upgrades',
    h1: 'Sur-Ron & Talaria Parts & Upgrades',
    keyword: 'surron upgrades',
    short: 'Drivetrain, brakes, suspension, wheels, body and electronics.',
    metaDesc:
      'Sur-Ron and Talaria parts and upgrades — controllers, brakes, suspension, wheels, plastics and more. E-Ride Pro, STACYC and Razor parts too. US dealer.',
    description:
      'Replacement parts and performance upgrades for the electric dirt bikes we sell. From a $19 brake pad to a $499 EBMX controller, we can source the drivetrain, braking, suspension, wheel, body and electronic parts for Sur-Ron, Talaria, E-Ride Pro, STACYC and Razor. Tell us your model and year and we will confirm the right part before shipping.',
    brandLinks: ['sur-ron', 'talaria', 'e-ride-pro', 'stacyc', 'razor'],
    groups: [
      {
        name: 'Sur-Ron Parts & Upgrades',
        note: 'A 72V/81V speed upgrade needs a matching controller such as the EBMX X-9000 (~$499) — a battery alone will not do it.',
        items: [
          { name: 'Controller replacement / EBMX X-9000 upgrade', fits: 'Light Bee X, Ultra Bee', price: '$79–$499' },
          { name: 'Brake pads, rotors, master cylinder, levers', fits: 'All Sur-Ron', price: '$19–$149' },
          { name: 'Fork seals, fork oil, rear shock upgrade', fits: 'All Sur-Ron', price: '$29–$299' },
          { name: 'Rims, spoke sets, hub sets', fits: 'All Sur-Ron', price: '$89–$299' },
          { name: 'Fenders, seat, seat cover, plastics set', fits: 'All Sur-Ron', price: '$29–$249' },
          { name: 'Headlight, taillight, display, speedometer', fits: 'All Sur-Ron', price: '$25–$149' },
          { name: 'Handlebars, grips, footpegs, pedal kit (L1e)', fits: 'All Sur-Ron', price: '$19–$129' },
          { name: 'Skid plate, frame guard, chain guide, sprockets', fits: 'All Sur-Ron', price: '$29–$149' },
        ],
      },
      {
        name: 'Talaria Parts & Upgrades',
        items: [
          { name: 'Controller, throttle, gearbox oil', fits: 'Sting range, X3', price: '$49–$399' },
          { name: 'Brake pads, 220x3mm rotors, master cylinder', fits: 'Sting range, X3', price: '$29–$179' },
          { name: 'Fenders, frame guards, seat cover', fits: 'Sting range, X3', price: '$29–$199' },
          { name: 'Pedal kit, display/screen, key fob, frame protectors', fits: 'Sting range, X3', price: '$39–$179' },
        ],
      },
      {
        name: 'E-Ride Pro, STACYC & Razor Parts',
        items: [
          { name: 'E-Ride Pro brakes, display, fender, direct-mount stem', fits: 'SS, SR, S, Mini', price: '$29–$249' },
          { name: 'STACYC motor, throttle, foot pegs, kickstand', fits: '12eDRIVE, 16eDRIVE', price: '$29–$199' },
          { name: 'Razor chain, brake pads, battery cables', fits: 'MX350, MX650', price: '$9–$49' },
        ],
      },
    ],
    faqs: [
      { q: 'What is the best first upgrade for a Sur-Ron?', a: 'For most riders it is suspension — fork oil and a rear shock upgrade transform how the bike rides for well under $300. A controller and battery upgrade adds speed but is a bigger job; do the suspension first and you will enjoy the bike more immediately.' },
      { q: 'Do you sell parts for bikes I did not buy from you?', a: 'Yes. We source parts for Sur-Ron, Talaria, E-Ride Pro, STACYC and Razor regardless of where the bike came from. Give us the exact model and year and we will confirm the right part before you order.' },
      { q: 'Can I make my Sur-Ron faster with a sprocket change?', a: 'A smaller rear or larger front sprocket raises top speed at the cost of acceleration and hill-climbing, for around $29–$149. It is the cheapest speed change you can make, but it does not add power — for that you need a controller and battery upgrade.' },
    ],
  },
  {
    slug: 'helmets-protection',
    name: 'Helmets & Protection',
    h1: 'Electric Dirt Bike Helmets & Protection',
    keyword: 'electric dirt bike helmets',
    short: 'Helmets, goggles and body armour for every rider size.',
    metaDesc:
      'MX helmets, goggles, chest protectors, knee guards and gloves for electric dirt bike riders — adult, youth and kids sizes. The gear that matters most.',
    description:
      'Protection is the highest-value money you will spend on electric dirt biking, and we will always tell you that before we sell you a faster bike. Full-face MX helmets, goggles, chest protectors, knee and elbow guards, neck braces and gloves, in adult, youth and kids sizes. If you buy nothing else with your bike, buy a proper helmet.',
    brandLinks: ['sur-ron', 'talaria', 'stacyc'],
    groups: [
      {
        name: 'Helmets',
        items: [
          { name: 'Full-Face MX Helmet (Adult)', fits: 'Adult riders', price: '~$89–$349' },
          { name: 'Full-Face MX Helmet (Youth)', fits: 'Youth riders', price: '~$59–$179' },
          { name: 'Full-Face MX Helmet (Kids/Mini)', fits: 'Kids / STACYC riders', price: '~$49–$99' },
        ],
      },
      {
        name: 'Goggles & Eyewear',
        items: [
          { name: 'Off-Road Goggles (Adult)', fits: 'Adult riders', price: '~$29–$89' },
          { name: 'Off-Road Goggles (Youth/Kids)', fits: 'Youth / kids riders', price: '~$19–$49' },
        ],
      },
      {
        name: 'Body Armour',
        items: [
          { name: 'Chest Protector (Adult)', fits: 'Adult riders', price: '~$49–$149' },
          { name: 'Chest Protector (Youth)', fits: 'Youth riders', price: '~$39–$99' },
          { name: 'Knee / Shin Guards', fits: 'All riders', price: '~$29–$89' },
          { name: 'Elbow Pads', fits: 'All riders', price: '~$19–$49' },
          { name: 'Neck Brace', fits: 'All riders', price: '~$99–$349' },
          { name: 'Gloves (Adult MX)', fits: 'Adult riders', price: '~$19–$79' },
          { name: 'Gloves (Youth/Kids)', fits: 'Youth / kids riders', price: '~$14–$39' },
        ],
      },
    ],
    faqs: [
      { q: 'What protection does a new rider actually need?', a: 'At minimum: a full-face MX helmet and goggles, gloves, and knee protection. A chest protector is the next priority, especially for kids. Everything else is worth adding as the rider goes faster, but nobody should take a first ride without at least a helmet and gloves.' },
      { q: 'Do kids need a full-face helmet on a STACYC?', a: 'Yes. Even at low STACYC speeds a fall onto hardpack can injure a face or jaw. A properly fitted kids full-face MX helmet from around $49 is non-negotiable, and it sets the habit early that riding means gearing up first.' },
      { q: 'How should an MX helmet fit?', a: 'Snug enough that it does not move when you shake your head, with the cheek pads firmly against your face. A loose helmet does not protect you. Sizes vary between brands, so tell us the rider’s head measurement and we will help you get it right.' },
    ],
  },
  {
    slug: 'riding-gear',
    name: 'Riding Gear & Clothing',
    h1: 'Electric Dirt Bike Riding Gear & Boots',
    keyword: 'enduro dirt bike boots',
    short: 'Jerseys, pants, boots and hydration for on the trail.',
    metaDesc:
      'MX jerseys, pants, enduro boots and hydration packs for electric dirt bike riders — adult and youth. Comfort and protection for a full day on the trail.',
    description:
      'The clothing that makes a full day of riding comfortable and adds a layer of protection: MX jersey and pant combos, off-road boots, hydration packs and base layers, in adult and youth sizes. Boots in particular are worth not skimping on — ankle protection is one of the most common injury gaps we see.',
    brandLinks: ['sur-ron', 'talaria'],
    groups: [
      {
        name: 'Clothing',
        items: [
          { name: 'MX Jersey + Pants Combo (Adult)', fits: 'Adult riders', price: '~$69–$199' },
          { name: 'MX Jersey + Pants Combo (Youth/Kids)', fits: 'Youth / kids riders', price: '~$49–$129' },
          { name: 'Neck Gaiter / Balaclava', fits: 'All riders', price: '~$14–$29' },
        ],
      },
      {
        name: 'Boots',
        items: [
          { name: 'Off-Road Boots (Adult)', fits: 'Adult riders', price: '~$99–$349' },
          { name: 'Off-Road Boots (Youth)', fits: 'Youth riders', price: '~$59–$149' },
        ],
      },
      {
        name: 'Hydration',
        items: [
          { name: 'Hydration Pack', fits: 'All riders', price: '~$39–$99' },
        ],
      },
    ],
    faqs: [
      { q: 'Do I really need dirt bike boots?', a: 'For anything beyond gentle riding, yes. Off-road boots protect your ankles and shins from impacts, the bike and the ground, and stiffen your foot against twisting injuries that ordinary shoes will not. They are one of the higher-value protective purchases after a helmet.' },
      { q: 'What should I wear on an electric dirt bike?', a: 'A full-face helmet and goggles, gloves, an MX jersey and pants, knee protection and off-road boots is the standard kit. The jersey and pants add abrasion resistance and comfort; the boots and knee guards do the real protective work alongside the helmet.' },
      { q: 'Is youth riding gear worth buying if they will grow out of it?', a: 'Yes — ill-fitting adult gear does not protect a child and puts them off riding. Youth-specific jerseys, pants and boots from $49 fit properly and cost far less than adult kit. Buy for the current size and hand it down or resell when they grow.' },
    ],
  },
  {
    slug: 'tyres-wheels',
    name: 'Tyres & Wheels',
    h1: 'Sur-Ron & Talaria Tyres & Wheels',
    keyword: 'surron tires',
    short: 'Knobbly tyres, tubes and wheel-set upgrades.',
    metaDesc:
      'Sur-Ron and Talaria tyres, inner tubes and wheel-set upgrades — 16", 18" and 19" knobbly off-road rubber. Fitment-checked before shipping. US dealer.',
    description:
      'Tyres are the cheapest upgrade that changes how your bike rides, and a fresh knobbly transforms grip on loose ground. We stock front and rear tyres and inner tubes in 16", 18" and 19" for Sur-Ron and Talaria, plus complete wheel-set upgrades. Tell us your model and current wheel sizes and we will confirm fitment before shipping.',
    brandLinks: ['sur-ron', 'talaria'],
    groups: [
      {
        name: 'Sur-Ron Tyres',
        items: [
          { name: 'Sur-Ron LBX Front Tyre 19" Knobbly', fits: 'Light Bee X', price: '~$39–$65' },
          { name: 'Sur-Ron LBX Rear Tyre (18" or 16")', fits: 'Light Bee X', price: '~$39–$59' },
          { name: 'Sur-Ron Ultra Bee Rear Tyre 16"', fits: 'Ultra Bee HP/MX', price: '~$45–$69' },
        ],
      },
      {
        name: 'Talaria Tyres',
        items: [
          { name: 'Talaria Sting Front Tyre 19"', fits: 'Sting range', price: '~$39–$65' },
          { name: 'Talaria Sting Rear Tyre (16" or 18")', fits: 'Sting range', price: '~$39–$59' },
        ],
      },
      {
        name: 'Tubes & Wheel Sets',
        items: [
          { name: 'Inner Tubes 18"/19"', fits: 'Sur-Ron, Talaria', price: '~$12–$19' },
          { name: 'Inner Tubes 16"', fits: 'Sur-Ron, Talaria', price: '~$12–$17' },
          { name: 'Sur-Ron Wheel Set Upgrade', fits: 'Light Bee X', price: '~$249–$449' },
          { name: 'Talaria Wheel Set Upgrade', fits: 'Sting range', price: '~$249–$399' },
        ],
      },
    ],
    faqs: [
      { q: 'What tyres come on a Sur-Ron Light Bee X?', a: 'The Light Bee X runs a 19" front and an 18" or 16" rear depending on setup. A fresh knobbly is the cheapest meaningful upgrade you can make — it improves grip on loose dirt far more than most riders expect for $40–$65.' },
      { q: 'Should I carry a spare inner tube?', a: 'On any longer ride, yes. A pinch flat miles from the truck ends your day otherwise, and a tube plus tyre levers is cheap insurance. Tubes are $12–$19 depending on size — keep a matching spare in your pack.' },
      { q: 'Is a wheel-set upgrade worth it?', a: 'For hard riders, yes. A stronger wheel set resists the dents and buckles that hard landings put into stock rims, and better hubs improve durability. At $249–$449 it is a considered upgrade rather than a first purchase, but it pays off if you ride aggressively.' },
    ],
  },
  {
    slug: 'stands-maintenance',
    name: 'Stands & Maintenance',
    h1: 'Electric Dirt Bike Stands & Maintenance',
    keyword: 'stacyc stand',
    short: 'Stands, cleaners, lubricants and tool kits.',
    metaDesc:
      'Electric dirt bike stands, chain lube, cleaners, tool kits and torque wrenches — including STACYC stands. Keep your bike maintained. US dealer, free shipping.',
    description:
      'Electric drivetrains need far less maintenance than gas bikes, but the basics still matter: a stand to work on, chain lube, a cleaner that will not attack seals, and the right tools to torque things correctly. STACYC stands for the little bikes too. Simple, cheap kit that keeps a bike running well for years.',
    brandLinks: ['sur-ron', 'stacyc'],
    groups: [
      {
        name: 'Stands',
        items: [
          { name: 'Paddock / Rear Stand', fits: 'Most electric dirt bikes', price: '~$39–$79' },
          { name: 'STACYC Bike Stand', fits: 'All STACYC', price: '~$50' },
          { name: 'Centre Stand (Sur-Ron compatible)', fits: 'Sur-Ron', price: '~$59–$99' },
        ],
      },
      {
        name: 'Cleaning & Lubrication',
        items: [
          { name: 'Bike Wash / Cleaner Spray', fits: 'All bikes', price: '~$14–$29' },
          { name: 'Chain Lube / Drivetrain Lube', fits: 'All chain-drive bikes', price: '~$9–$19' },
          { name: 'Battery Terminal Protector Spray', fits: 'All bikes', price: '~$9–$14' },
        ],
      },
      {
        name: 'Tools',
        items: [
          { name: 'Basic Tool Kit (hex, torx, spanners)', fits: 'All bikes', price: '~$29–$59' },
          { name: 'Torque Wrench', fits: 'All bikes', price: '~$39–$99' },
          { name: 'Puncture Repair Kit', fits: 'All bikes', price: '~$9–$19' },
        ],
      },
    ],
    faqs: [
      { q: 'What maintenance does an electric dirt bike need?', a: 'Far less than a gas bike — no oil, filters or spark plugs. You clean and lube the chain, check brake pads and tyre condition, keep bolts torqued correctly, and store the battery properly. A stand, chain lube and a torque wrench cover most of it.' },
      { q: 'How do I clean an electric dirt bike safely?', a: 'Use a gentle cleaner spray and a low-pressure hose or bucket — never a pressure washer aimed at the battery, connectors or bearings. Dry it, then relube the chain. High-pressure water forced past seals is the most common self-inflicted damage we see.' },
      { q: 'Why do I need a torque wrench?', a: 'Electric dirt bikes vibrate and see hard impacts, and both loose and over-tight bolts cause failures. A torque wrench from $39 lets you tighten to the manufacturer’s spec rather than by feel, which protects threads and keeps critical fasteners — axles, brakes, controllers — secure.' },
    ],
  },
  {
    slug: 'transport-storage',
    name: 'Transport & Storage',
    h1: 'Electric Dirt Bike Transport & Storage',
    keyword: 'dirt bike tie downs',
    short: 'Tie-downs, ramps, covers and battery storage.',
    metaDesc:
      'Dirt bike tie-down straps, loading ramps, covers and fireproof LiPo battery storage bags. Move and store your electric dirt bike safely. US dealer.',
    description:
      'Getting the bike to the trail and storing it safely between rides: tie-down straps, aluminium loading ramps, waterproof covers and — important for lithium bikes — fireproof battery storage bags. These are the unglamorous purchases that prevent a damaged bike or a garage fire, so they are worth doing properly.',
    brandLinks: ['sur-ron', 'stacyc'],
    groups: [
      {
        name: 'Transport',
        items: [
          { name: 'Dirt Bike Tie-Down Straps (x4)', fits: 'All bikes', price: '~$19–$39' },
          { name: 'Aluminium Loading Ramp', fits: 'All bikes', price: '~$99–$199' },
          { name: 'Padded Transport Bag (STACYC)', fits: 'STACYC', price: '~$39–$69' },
        ],
      },
      {
        name: 'Storage & Safety',
        items: [
          { name: 'Waterproof Bike Cover', fits: 'All bikes', price: '~$29–$49' },
          { name: 'Fireproof LiPo Battery Storage Bag', fits: 'All lithium packs', price: '~$19–$49' },
        ],
      },
    ],
    faqs: [
      { q: 'How do I transport an electric dirt bike safely?', a: 'Load it up an aluminium ramp into a truck or trailer and secure it with four tie-down straps, compressing the front suspension slightly so it cannot bounce loose. Never rely on a single strap or the side stand — a bike shifting in transit damages itself and the vehicle.' },
      { q: 'How should I store a lithium battery?', a: 'Store the pack at a partial charge (not full, not flat), somewhere cool and dry, ideally in a fireproof LiPo storage bag. Lithium packs are very safe in normal use, but a damaged pack is a fire risk, and a storage bag contains that risk for around $19–$49.' },
      { q: 'Do I need a cover if the bike lives in a garage?', a: 'It helps. A cover keeps dust off the bike, protects the seat and plastics from UV through a window, and discourages casual theft. A waterproof cover is essential if the bike lives outdoors or under a carport, from around $29.' },
    ],
  },
]

// ----------------------------------------------------------------------------
// POSTS (blog)
// ----------------------------------------------------------------------------
export const POSTS = [
  // Blog model: intro[] + sections[{h2, paras[]}] + optional faqs[] + cta.
  // Paragraphs may contain inline [text](/internal-link) markup (see Prose.jsx).
  {
    slug: 'electric-dirt-bike-maintenance-and-battery-care',
    metaTitle: 'Electric Dirt Bike Maintenance & Battery Care',
    title: 'Electric Dirt Bike Maintenance and Battery Care: The Complete Guide',
    date: '2026-08-08',
    primaryKw: 'electric dirt bike maintenance',
    metaDesc: 'Electric dirt bike maintenance and battery care basics: charging, storage, cleaning and pre-ride checks to keep your Sur-Ron or Talaria running longer.',
    excerpt: 'Charging habits, storage, cleaning and pre-ride checks that keep your electric dirt bike’s battery — and the rest of the bike — running strong for years.',
    intro: [
      'Electric dirt bikes trade the oil changes and spark plugs of a gas machine for a much shorter maintenance list — but the list is not zero, and the item that matters most is the battery. A little regular care in charging, storage and cleaning is the difference between a pack that is still strong in three years and one that is noticeably weaker by next season.',
      'This guide covers the basics for any lithium battery electric dirt bike we sell — Sur-Ron, Talaria, STACYC, E-Ride Pro and more — plus the quick pre-ride checks that catch small problems before they become expensive ones. For parts to keep on hand, see our [batteries & chargers](/parts-accessories/batteries-chargers/) and [stands & maintenance](/parts-accessories/stands-maintenance/) ranges.',
    ],
    sections: [
      { h2: 'Charging habits that extend battery life', paras: [
        'Lithium battery packs last longest when they spend most of their life between about 20% and 80% charge, rather than sitting at 100% or running down to empty. Charge after most rides rather than waiting until the pack is flat, and unplug once it hits full rather than trickle-charging overnight out of habit.',
        'Always use the charger that came with the bike, or a replacement rated for the same voltage and chemistry — see our [batteries & chargers](/parts-accessories/batteries-chargers/) range for OEM and upgrade options. Charge in a dry, ventilated space, and let a pack cool to room temperature after a hard ride before plugging it in.',
      ] },
      { h2: 'Storing your bike for a week, a month or the off-season', paras: [
        'For short breaks of a week or two, a battery left at roughly 50-60% charge holds up better than one left full or empty. Store the bike somewhere dry and temperature-stable — a hot garage or a freezing shed both age a lithium pack faster than a moderate indoor space.',
        'Going longer than a month without riding? Check the charge level every few weeks and top up if it has drifted low; a pack left fully discharged for an extended period can lose capacity permanently. If the bike has a removable battery, like most [Sur-Ron](/brands/sur-ron/) models, storing the pack indoors separately from the bike is the safest option in freezing weather.',
      ] },
      { h2: 'Cleaning without damaging the electronics', paras: [
        'Mud and dust are inevitable, but a pressure washer aimed directly at the battery box, controller or connectors is one of the most common ways riders cause electrical faults. Rinse with a garden hose or a low-pressure setting, keep the nozzle away from seams and connectors, and dry the bike before putting it away.',
        'A soft brush handles caked-on mud around the motor and swingarm better than blasting it with water. Wipe the battery case and charging port dry, and never charge a bike that is still wet from washing.',
      ] },
      { h2: 'Tyres, brakes and the pre-ride five-minute check', paras: [
        'Before any ride, check tyre pressure — electric dirt bikes are sensitive to it, since too low risks a pinch flat and too high costs grip — squeeze the brake levers to confirm they feel firm, and give the axle and swingarm bolts a visual check for anything obviously loose.',
        'Chain tension on chain-drive models and belt condition on belt-drive models are worth a quick look too — a chain that has stretched noticeably or a belt showing cracking should be addressed before it fails mid-ride. Keep spares on hand from our [stands & maintenance](/parts-accessories/stands-maintenance/) range so a five-minute check does not turn into a wasted ride day.',
      ] },
      { h2: 'Battery care mistakes to avoid', paras: [
        'The habits that shorten a pack’s life fastest: leaving it on the charger for days at a time, storing it fully drained over winter, charging immediately after a ride while it is still hot, and using a charger not rated for the pack’s voltage. Any one of these on its own will not ruin a battery overnight, but the effects compound over a season.',
        'If you notice range dropping off noticeably faster than it used to, or the pack getting unusually warm on a normal charge, that is worth investigating rather than ignoring — small changes are often the first sign of a cell going bad.',
      ] },
      { h2: 'When it is time for a new or upgraded pack', paras: [
        'Every lithium battery loses some capacity over time; it is normal to see meaningfully less range after a couple of hundred charge cycles. When a stock pack is no longer keeping up, an OEM replacement gets you back to original spec, while an upgrade pack from a brand like Chi Battery Systems, eWatt or EBMX can add both range and power — see the full [batteries & chargers](/parts-accessories/batteries-chargers/) range for what fits your bike.',
        'And if running costs are part of why you went electric in the first place, keeping the battery healthy is most of the game — we cover the bigger financial picture in our [electric vs gas cost of ownership guide](/blog/electric-vs-gas-dirt-bike-cost-of-ownership/).',
      ] },
    ],
    faqs: [
      { q: 'How often should I charge my electric dirt bike battery?', a: 'After most rides rather than letting it run flat, and unplug once it reaches full. Lithium packs last longest when kept mostly between 20% and 80% charge rather than sitting at empty or 100% for long periods.' },
      { q: 'Can I pressure wash my electric dirt bike?', a: 'Avoid aiming a pressure washer directly at the battery box, controller or connectors — this is one of the most common causes of electrical faults. Use a garden hose or low-pressure setting instead, and dry the bike fully before charging.' },
      { q: 'What charge level should I store the battery at?', a: 'For breaks of a few weeks, store the pack at roughly 50-60% charge rather than full or empty. For longer storage, check the level every few weeks and top up if it has drifted low, since leaving a lithium pack fully discharged for an extended period can cause permanent capacity loss.' },
      { q: 'How do I know when my battery needs replacing?', a: 'Watch for noticeably reduced range compared to when the bike was new, or the pack getting unusually warm during a normal charge. Some capacity loss over a couple hundred charge cycles is normal; a sudden or sharp drop is worth investigating.' },
    ],
    cta: { text: 'Shop batteries & chargers', href: '/parts-accessories/batteries-chargers/' },
  },
  {
    slug: 'stark-varg-factory-edition-2026',
    title: 'Stark Varg MX and EX Factory Editions: First Look at Stark’s Most Powerful Bikes Yet',
    metaTitle: 'Stark Varg Factory Edition: First Look',
    date: '2026-07-24',
    primaryKw: 'stark varg',
    metaDesc: 'Stark Varg MX and EX Factory Editions launched July 2026 at an estimated $15,990 and $16,990. First look at specs, price and US availability.',
    excerpt: 'Stark Future has unveiled Factory Edition versions of the Varg MX and EX. Here is what we know about price, specs and US availability.',
    intro: [
      'The Stark Varg is already the benchmark for electric motocross, and on July 22 2026 Stark Future pushed it further with two limited Factory Edition models — the Varg MX Factory Edition and the Varg EX Factory Edition. These are the most powerful, most exclusive bikes the company has built, and they sit above the standard [Stark Varg MX](/product/stark-varg-mx/) and [Stark Varg EX](/product/stark-varg-ex/) that we already stock.',
      'Here is our honest first look at what the Factory Editions are, what they are estimated to cost, and — the question we get asked most — when you will actually be able to buy one in the US.',
    ],
    sections: [
      {
        h2: 'What is the Stark Varg Factory Edition?',
        paras: [
          'The Factory Edition is a limited-production trim of the Varg platform, positioned above the 60 HP Standard and 80 HP Alpha versions that make up the current range. Stark Future builds the Varg around a 7.2 kWh battery, KYB suspension and Brembo brakes, with power configurable through the onboard display — and the Factory Edition takes that formula to its highest tune.',
          'There are two Factory Editions. The Varg MX Factory Edition is the closed-course motocross bike, built for the track. The Varg EX Factory Edition is based on the street-legal enduro EX, with lights and mirrors. Both are limited production, which is exactly why we are not listing them as orderable yet — more on that below.',
        ],
      },
      {
        h2: 'Stark Varg Factory Edition price',
        paras: [
          'Stark has positioned the Factory Editions at an estimated $15,990 for the MX and $16,990 for the EX. That is roughly $4,500 above the equivalent Alpha models. For context on where the rest of the range sits, browse the full [Stark Future range](/brands/stark-future/), and the [finance page](/finance/) covers Pay-in-4 options on eligible bikes.',
          'Treat those numbers as estimates. Stark Varg pricing — like all our pricing — moves with import tariff conditions, and Factory Edition allocation to the US is limited. We would rather quote you a firm figure when stock is confirmed than publish a number that changes before the bike lands.',
        ],
      },
      {
        h2: 'How does it compare to the standard Varg?',
        paras: [
          'If you are choosing between the range today, the standard bikes are the ones you can actually order. The [Stark Varg MX](/product/stark-varg-mx/) starts at $10,490 for the 60 HP Standard and $11,490 for the 80 HP Alpha. The street-legal [Stark Varg EX](/product/stark-varg-ex/) runs $12,900 and $13,900, and the supermoto [Stark Varg SM](/product/stark-varg-sm/) matches it.',
          'The Factory Editions add exclusivity and the highest factory tune, but the Alpha models already deliver 80 HP and the 33% larger battery. For the vast majority of riders, an Alpha is the sensible buy and it is available now rather than on an unconfirmed timeline.',
        ],
      },
      {
        h2: 'When can you buy one in the US?',
        paras: [
          'This is the honest part: we have not yet confirmed that we can source the Factory Editions for the US market. They launched days ago, production is limited, and allocation is not settled. We are not taking orders or deposits on them, and we would be wary of anyone who is.',
          'If you want one, the best move is to register your interest with us and buy an Alpha in the meantime if you need a bike this season. We will contact you the moment we can quote firm US pricing and a real delivery date. In the meantime, browse the full [Stark Future range](/brands/stark-future/) to see what is available today.',
        ],
      },
      {
        h2: 'Should you wait for the Factory Edition?',
        paras: [
          'For most riders, no. The Factory Edition adds exclusivity and the highest factory tune, but the 80 HP Alpha models already deliver enormous performance, the same KYB suspension and Brembo brakes, and they are available to order now rather than on an unconfirmed timeline. Waiting on a bike with no confirmed US price or delivery date is a gamble on all three.',
          'The riders who should wait are collectors and racers who specifically want the limited edition and are willing to accept an open-ended timeline to get it. If that is you, register your interest so you are first in line when allocation firms up. If you just want the best Varg you can ride this season, buy an Alpha and enjoy it now — you can always add the Factory Edition later if it lives up to the hype.',
        ],
      },
    ],
    faqs: [
      { q: 'How much is the Stark Varg Factory Edition?', a: 'Stark has positioned the Varg MX Factory Edition at an estimated $15,990 and the EX Factory Edition at an estimated $16,990 — roughly $4,500 above the equivalent Alpha models. These are estimates and not confirmed US pricing; tariff conditions and limited allocation can move them.' },
      { q: 'Is the Stark Varg Factory Edition street legal?', a: 'The EX Factory Edition is based on the street-legal enduro EX, so it is expected to follow the same path, while the MX Factory Edition is a closed-course motocross bike with no street-legal path. Road legality always depends on final certification and your state’s registration rules.' },
      { q: 'Can I order a Stark Varg Factory Edition now?', a: 'Not yet. The Factory Editions launched in July 2026, production is limited, and we have not confirmed US supply. We are not taking orders or deposits. Register your interest and consider a standard Varg Alpha if you need a bike this season.' },
    ],
    cta: { text: 'Explore the Stark Varg range', href: '/brands/stark-future/' },
  },
  {
    slug: 'sur-ron-hyper-bee-review',
    title: 'Sur-Ron Hyper Bee Review: The Lightest Sur-Ron Is Also the Most Exciting',
    metaTitle: 'Sur-Ron Hyper Bee Review 2026',
    date: '2026-07-24',
    primaryKw: 'surron hyper bee',
    metaDesc: 'Sur-Ron Hyper Bee review: 8kW, 50mph and just 86lb for $3,699. Why the lightest Sur-Ron is the most fun to ride, and who it is for.',
    excerpt: 'The Sur-Ron Hyper Bee is the lightest bike Sur-Ron makes — and after time on it, we think it is also the most fun. Full review.',
    intro: [
      'The Sur-Ron Hyper Bee is the lightest bike in the Sur-Ron range at just 86 lb, and that single number shapes everything about how it rides. Where the [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) built its reputation on being the benchmark lightweight, the Hyper Bee goes lighter still, and the result is a bike that flatters riders of every level.',
      'At $3,699 it is also the most affordable way into a genuine Sur-Ron. Here is our full review — what it is, who it suits, and where it sits against the rest of the [Sur-Ron range](/brands/sur-ron/).',
    ],
    sections: [
      { h2: 'Sur-Ron Hyper Bee specs and price', paras: [
        'The Hyper Bee pairs an 8 kW motor with a compact 58V battery for a top speed of around 50 mph, and it weighs just 86 lb. That is roughly 24 lb lighter than the Light Bee X, and on a bike this small the difference is enormous — you feel it every time you pick the bike up, turn it in tight terrain or catch a slide.',
        'Price is $3,699, which undercuts every other adult Sur-Ron. Remember that prices are estimates and can move with import tariff conditions, so confirm the current figure with us before ordering.',
      ] },
      { h2: 'How fast does the Sur-Ron Hyper Bee go?', paras: [
        'Top speed is around 50 mph in the highest ride mode. That is genuinely quick for an 86 lb bike, but the more important point is the ride modes: you can cap the power right down for a newer or lighter rider and open it up as their confidence grows. It is one of the few bikes that genuinely suits a nervous beginner and an experienced rider who wants a light play bike.',
      ] },
      { h2: 'Who is the Hyper Bee for?', paras: [
        'The low 86 lb weight makes the Hyper Bee ideal for lighter adults, teens (roughly 12 and up with supervision) and anyone stepping up from a first electric bike. It is far easier to handle on tight trails than a full-size machine, and its manageable power means it does not intimidate.',
        'If you are a larger or more aggressive rider who wants maximum performance, the Light Bee X or the full-size Ultra Bee will suit you better. But for sheer approachable fun per dollar, the Hyper Bee is hard to beat.',
      ] },
      { h2: 'Riding the Hyper Bee', paras: [
        'On the trail the low weight transforms the experience. Tight, technical single-track that would have you muscling a full-size bike around becomes playful on the Hyper Bee — you place the front wheel exactly where you want it, and picking the bike up after a fall barely interrupts your ride. That confidence-inspiring feel is the whole point of the bike.',
        'The 8 kW motor is not going to win drag races against an Ultra Bee, but it delivers its power in a smooth, controllable way that suits the chassis. On flowing trails and in the yard it feels lively rather than intimidating, and the ride modes mean you can dial that character up or down to match the day, the rider or the terrain.',
      ] },
      { h2: 'Living with the Hyper Bee', paras: [
        'Running costs are minimal — you charge it for pennies, and with no engine there are no oil changes, filters or spark plugs to worry about. Maintenance comes down to keeping the chain clean and lubed, checking the brake pads and tyres, and storing the battery sensibly. For a first proper electric dirt bike, it is about as low-hassle as ownership gets.',
        'The compact battery means charge times are short and the pack is easy to carry indoors, which matters if you do not have power in your garage. Range will not match a big 96V machine, but for the trail sessions this bike is designed for it is more than enough, and a spare pack is an easy way to extend a long day.',
      ] },
      { h2: 'Hyper Bee vs Light Bee X', paras: [
        'The [Light Bee X](/product/sur-ron-light-bee-x/) is heavier at 110 lb, faster to around 47 mph in stock form but far more upgradeable, and has the deepest aftermarket in the class. The Hyper Bee is lighter, cheaper and more nimble but has a smaller battery and less upgrade potential.',
        'Choose the Hyper Bee if weight and price matter most; choose the Light Bee X if you plan to modify heavily or want the strongest resale. Both are off-road / OHV use only unless certified street-legal in your state, and both belong to the wider [Sur-Ron range](/brands/sur-ron/) if you want to compare the whole lineup.',
      ] },
      { h2: 'The verdict', paras: [
        'The Hyper Bee is the bike we most often recommend to riders who are not sure a full-size Sur-Ron is right for them. It removes the two things that intimidate newcomers — weight and unmanageable power — without feeling like a toy, and it does so at the lowest price of any adult Sur-Ron. That combination is rare and genuinely valuable.',
        'It will not be the last word for a heavy, aggressive rider chasing outright speed, and it does not have the Light Bee’s bottomless upgrade path. But as a bike to actually ride, learn on and enjoy — rather than a project to build — the Hyper Bee punches well above its price. For lighter adults, teens and anyone stepping up from a first bike, it is one of the easiest recommendations in the whole range.',
      ] },
    ],
    faqs: [
      { q: 'How much is the Sur-Ron Hyper Bee?', a: 'The Sur-Ron Hyper Bee is $3,699, making it the most affordable adult Sur-Ron. Prices are estimates and can change with import tariff conditions, so contact us to confirm the current figure before ordering.' },
      { q: 'Is the Sur-Ron Hyper Bee good for beginners?', a: 'Yes — its 86 lb weight and selectable ride modes make it one of the most approachable electric dirt bikes available. Start in a low power mode and open it up as confidence grows. It suits lighter adults, teens and riders stepping up from a first bike.' },
      { q: 'How fast does the Sur-Ron Hyper Bee go?', a: 'Around 50 mph in its highest ride mode. Lower ride modes cap the speed for newer or lighter riders, so the bike can grow with the rider as their skill develops.' },
      { q: 'Is the Sur-Ron Hyper Bee street legal?', a: 'No. The Hyper Bee is sold for off-road, private-land and OHV use only and is not street legal without specific state certification. California riders should follow Vehicle Code Section 436.1.' },
    ],
    cta: { text: 'Shop the Sur-Ron Hyper Bee', href: '/product/sur-ron-hyper-bee/' },
  },
  {
    slug: 'stark-varg-price-2026',
    title: 'Stark Varg Price in 2026: How Much Does It Actually Cost?',
    metaTitle: 'Stark Varg Price 2026: Full Breakdown',
    date: '2026-07-24',
    primaryKw: 'stark varg price',
    metaDesc: 'Stark Varg price in 2026: MX from $10,490, EX and SM from $12,900, Alpha and Factory Editions explained. The full cost breakdown for every version.',
    excerpt: 'What does a Stark Varg actually cost in 2026? Every version, from the $10,490 MX to the Factory Editions, broken down.',
    intro: [
      'The Stark Varg price depends entirely on which version you choose, and the range now spans from $10,490 to nearly $17,000. With three models, a Standard and Alpha tune on each, and limited Factory Editions, it is easy to get lost — so here is the complete 2026 breakdown.',
      'For financing options across the range, the [finance page](/finance/) covers Pay-in-4 on eligible bikes.',
    ],
    sections: [
      { h2: 'Stark Varg MX price', paras: [
        'The [Stark Varg MX](/product/stark-varg-mx/) is the closed-course motocross bike and the most affordable way into the range: $10,490 for the 60 HP Standard and $11,490 for the 80 HP Alpha. It has no lights or mirrors and no street-legal path — it is a pure race machine.',
      ] },
      { h2: 'Stark Varg EX and SM price', paras: [
        'The street-legal [Stark Varg EX](/product/stark-varg-ex/) enduro costs $12,900 for the Standard and $13,900 for the Alpha. The supermoto [Stark Varg SM](/product/stark-varg-sm/) matches it exactly at $12,900 and $13,900. Both add lights and mirrors, and both have a street-legal path that depends on your state.',
      ] },
      { h2: 'What does Alpha add for the money?', paras: [
        'The Alpha tune adds roughly $1,000 over the Standard on every model. For that you get 80 HP instead of 60, around 33% more battery capacity, updated wiring, a new inverter and a new motor. For most riders it is the pick if the budget allows, though the Standard is far from slow.',
      ] },
      { h2: 'Factory Edition pricing', paras: [
        'The limited Factory Editions sit at an estimated $15,990 (MX) and $16,990 (EX). They are not yet confirmed for US order — read our [Factory Edition first look](/blog/stark-varg-factory-edition-2026/) for the full picture. All Stark Varg pricing is an estimate that can move with import tariff conditions, so confirm with us before ordering.',
      ] },
      { h2: 'What else affects the price?', paras: [
        'The sticker price is not the whole cost. Import tariff conditions can shift the figure between quote and delivery, which is why we treat all prices as estimates and confirm before you order. Shipping to the Lower 48 is included, but graphics kits, spare batteries and protective gear all add to your out-the-door total, so budget for the extras you actually want.',
        'On the other side of the ledger, running a Varg is cheap — you charge it for pennies and skip the fuel, oil and engine servicing a gas 450 demands. Over a few seasons of racing that running-cost saving is real money back against the higher purchase price.',
      ] },
      { h2: 'How the Varg compares on price', paras: [
        'Against gas 450 motocross bikes the Varg is priced in the same premium territory, but it changes the maths on running costs — no fuel, no oil, no top-ends. Against other electric dirt bikes it sits at the very top: a lightweight Sur-Ron or Talaria costs a third to a half as much. That gap is the honest reason most riders do not need a Varg, however good it is.',
        'What you are paying for is genuine race-winning performance and componentry that would cost a fortune to replicate through upgrades on a cheaper bike. If you race or ride at a high level, that is money well spent. If you ride trails at the weekend, it is more bike, and more money, than the riding calls for.',
      ] },
      { h2: 'Which Stark Varg should you buy?', paras: [
        'If you race or ride closed-course motocross, the MX is the one — it is the lightest, most focused Varg and the cheapest way in. If you want a street-legal enduro you can register and ride on trails and roads, the EX is your bike. If you want a supermoto for city and trail, the SM. Within each, the Alpha tune is worth the roughly $1,000 premium if the budget allows, but the Standard is far from slow.',
        'Whichever you choose, confirm the current figure with us before ordering — tariff conditions can move Stark Varg pricing, so every number here is an estimate rather than a locked quote.',
      ] },
      { h2: 'Is the Stark Varg worth it?', paras: [
        'For a rider who wants genuine, class-leading electric motocross performance — configurable power to 80 HP, KYB suspension, Brembo brakes — the Varg is the benchmark and the price reflects that. For casual trail riding it is far more bike than you need, and a lightweight Sur-Ron or Talaria from a few thousand less will serve you better. Match the bike to your riding, not to the spec sheet.',
      ] },
    ],
    faqs: [
      { q: 'How much does a Stark Varg cost?', a: 'The Stark Varg MX starts at $10,490 (60 HP Standard) / $11,490 (80 HP Alpha). The street-legal EX and SM are $12,900 / $13,900. Limited Factory Editions are estimated at $15,990–$16,990. All prices are estimates subject to tariff conditions.' },
      { q: 'What is the cheapest Stark Varg?', a: 'The Stark Varg MX Standard at $10,490 is the cheapest. It is a closed-course motocross bike with no street-legal path — the street-legal EX and SM start higher at $12,900.' },
      { q: 'Is the Stark Varg worth the price?', a: 'For a rider who wants class-leading electric motocross performance with KYB suspension, Brembo brakes and configurable power, the Varg is the benchmark. For casual trail riding, a lighter Sur-Ron or Talaria costs far less and is easier to live with.' },
    ],
    cta: { text: 'See the full Stark Varg range', href: '/brands/stark-future/' },
  },
  {
    slug: 'talaria-komodo-review',
    title: 'Talaria Komodo Review: Is This the Best Electric Dirt Bike Under $6,000?',
    metaTitle: 'Talaria Komodo Review 2026',
    date: '2026-07-24',
    primaryKw: 'talaria komodo',
    metaDesc: 'Talaria Komodo review: 32kW, 96V, 66mph and 70 miles of range for $5,999. Is the TL6000 the best electric dirt bike under $6,000? Full review.',
    excerpt: 'The Talaria Komodo brings 96V and 32kW to the mid-weight class for $5,999. We review the TL6000 and ask if it is the best under $6,000.',
    intro: [
      'The Talaria Komodo (TL6000) is the most powerful bike in Talaria’s range and one of the most capable electric dirt bikes you can buy for under $6,000. With a 96V battery system, 32 kW of power and a genuine 70-mile range, it slots between the lightweight Stings and full-size machines as a serious mid-weight all-rounder.',
      'At $5,999 it competes directly with the [Sur-Ron Ultra Bee HP](/product/sur-ron-ultra-bee-hp/). Here is our full review and where it sits in the [Talaria range](/brands/talaria/).',
    ],
    sections: [
      { h2: 'Talaria Komodo specs', paras: [
        'The Komodo runs a 96V/45Ah battery driving a 32 kW motor for a top speed of around 66 mph and up to 70 miles of range. At around 203 lb it is a proper mid-weight machine — heavier than a Light Bee but far more capable on open, fast terrain and long rides.',
      ] },
      { h2: 'How fast is the Talaria Komodo?', paras: [
        'Around 66 mph, which puts it well ahead of the Sting range and squarely against the Sur-Ron Ultra Bee. Its 32 kW output gives strong, sustained power rather than just a quick initial hit, which suits faster trails and enduro riding.',
      ] },
      { h2: 'Komodo vs Sur-Ron Ultra Bee', paras: [
        'The [Sur-Ron Ultra Bee HP](/product/sur-ron-ultra-bee-hp/) is $6,499 with a 21 kW motor and 74V system, versus the Komodo’s $5,999, 32 kW and 96V. On paper the Komodo has more power and range for less money; the Sur-Ron counters with a deeper aftermarket and stronger resale. For outright value the Komodo makes a strong case.',
      ] },
      { h2: 'Range and real-world riding', paras: [
        'The headline figure is that 70-mile range, and while your real number depends on ride mode, terrain and weight, the Komodo genuinely goes far between charges. That opens up riding that lighter bikes cannot — full-day trail loops, longer point-to-point rides and exploring without range anxiety hanging over every mile.',
        'On the trail the 32 kW motor gives strong, sustained pull rather than a quick hit that fades, which suits fast, open terrain and climbs. The extra weight over a Light Bee is noticeable in very tight going, but on the flowing trails this bike is built for it feels planted and confident rather than heavy.',
      ] },
      { h2: 'Who should buy the Komodo?', paras: [
        'The Komodo suits a rider who has outgrown the lightweight class and wants real range and mid-weight power without stepping up to an $8,000-plus machine. It is a serious bike for experienced adult riders rather than a beginner tool, and at 16+ with the right supervision it can suit a strong younger rider too.',
        'If you mostly ride tight, technical single-track, a lighter bike like the [Sur-Ron Hyper Bee](/product/sur-ron-hyper-bee/) may actually suit you better. But if your riding is fast, open and long, the Komodo is one of the most capable options at anywhere near the price, and it sits proudly at the top of the [Talaria range](/brands/talaria/).',
      ] },
      { h2: 'Build quality and components', paras: [
        'The Komodo feels like a step up from the Sting range in more than just power. The 96V system and 45Ah pack are matched to suspension and brakes that can handle the extra speed and weight, so the bike stays composed when you push it. It is a genuine performance machine rather than a lightweight bike with a bigger battery bolted in.',
        'That said, like most bikes in this class it still benefits from the usual sensible checks — keeping the chain clean and lubed, watching brake pad wear, and confirming everything is torqued correctly after the first few rides. Electric drivetrains remove the engine servicing, but the chassis is still a dirt bike and rewards basic care.',
        'The 96V system is also worth understanding before you buy. Higher voltage delivers the strong, sustained power the Komodo is known for, but it means the pack and charger are specific to this bike rather than shared with the lighter 60V and 72V machines. Keep that in mind if you already own accessories for a Sting or Sur-Ron — you will be starting fresh on batteries and chargers.',
      ] },
      { h2: 'Komodo vs the lightweight class', paras: [
        'It is worth being clear about what the Komodo is not. If your riding is tight, slow and technical, a 203 lb mid-weight bike is more machine than you want, and a lighter option like the [Sur-Ron Hyper Bee](/product/sur-ron-hyper-bee/) or a Talaria Sting will be more fun and less tiring. The Komodo’s weight and power are assets on fast, open ground and a liability in a tight woods section.',
        'Where it shines is exactly where the lightweight bikes run out of legs: sustained speed, long climbs, and range that lets you ride all day. If that describes your local terrain, the Komodo is transformative. If it does not, spend less and buy lighter — the most expensive bike is not automatically the right one.',
      ] },
      { h2: 'Is it the best under $6,000?', paras: [
        'For a rider who wants genuine mid-weight performance and long range rather than lightweight agility, yes — the Komodo is arguably the most bike you can buy for under $6,000 today. Just remember it is off-road / OHV use only, and prices are estimates that can move with tariff conditions.',
      ] },
    ],
    faqs: [
      { q: 'How much is the Talaria Komodo?', a: 'The Talaria Komodo (TL6000) is $5,999. Prices are estimates and can change with import tariff conditions, so contact us to confirm the current figure before ordering.' },
      { q: 'Is the Talaria Komodo good for beginners?', a: 'Not really — with 32 kW and 66 mph it is a serious mid-weight machine best suited to experienced adult riders. A beginner is better served by a lighter, gentler bike like the Talaria Sting MX3 or Sur-Ron Hyper Bee with the ride modes turned down.' },
      { q: 'How fast is the Talaria Komodo?', a: 'Around 66 mph, thanks to its 32 kW motor and 96V battery. That makes it significantly faster than the Talaria Sting range and competitive with the Sur-Ron Ultra Bee.' },
      { q: 'What is the range of the Talaria Komodo?', a: 'Up to around 70 miles from the 96V/45Ah battery, depending on ride mode, terrain and rider weight — one of the longer ranges in its class.' },
    ],
    cta: { text: 'Shop the Talaria Komodo', href: '/product/talaria-komodo/' },
  },
  {
    slug: 'electric-dirt-bike-for-10-year-olds-2026',
    title: 'Best Electric Dirt Bike for 10 Year Olds: A Parent’s Complete Guide',
    metaTitle: 'Best Electric Dirt Bike for 10 Year Olds',
    date: '2026-07-24',
    primaryKw: 'electric dirt bike for 10 year old',
    metaDesc: 'The best electric dirt bike for 10 year olds in 2026 — STACYC 20eDRIVE, KTM SX-E 5, GasGas MC-E 5 and Sur-Ron Hyper Bee compared by a parent-friendly guide.',
    excerpt: 'Choosing an electric dirt bike for a 10 year old? This parent’s guide covers the best options by budget, skill and ambition.',
    intro: [
      'Choosing the best electric dirt bike for a 10 year old comes down to one question: is your child a casual weekend rider or already serious about racing? Those two riders need very different bikes, and getting it right saves you buying twice.',
      'Below we cover the strongest options across budgets, all of which you can find in our [youth and kids range](/shop/youth-electric-dirt-bikes/).',
    ],
    sections: [
      { h2: 'For casual riders: STACYC 20eDRIVE', paras: [
        'The [STACYC 20eDRIVE](/product/stacyc-20e-drive/) at $1,199 tops out at 17 mph with three power modes and a quick-swap lithium battery. It suits ages 6–10, so a 10 year old is at the top of its range — ideal for a rider who wants fun rather than competition, with the build quality to hand down or resell.',
      ] },
      { h2: 'For serious and racing riders: KTM SX-E 5 and GasGas MC-E 5', paras: [
        'If your child is racing or heading that way, the [KTM SX-E 5](/product/ktm-sx-e-5/) and [GasGas MC-E 5](/product/gasgas-mc-e-5/) at $5,449 are competition-capable youth motocross bikes with 5 kW water-cooled motors, adjustable seat heights and six ride modes. They are sister bikes — choose on price, availability and which one your rider prefers.',
      ] },
      { h2: 'The step-up option: Sur-Ron Hyper Bee', paras: [
        'For a bigger, more confident 10 year old with supervision, the [Sur-Ron Hyper Bee](/product/sur-ron-hyper-bee/) is worth considering. At 86 lb and rated 12+, its ride modes cap the speed well below its 50 mph top figure, and it is a bike they will not outgrow in a year. It is a bigger commitment but a longer-term one.',
      ] },
      { h2: 'Budget vs long-term value', paras: [
        'It is tempting to spend as little as possible on a 10 year old’s bike, and for a child who is not sure they will stick with it, a lower-cost option makes sense. But there is a real difference between a cheap bike your child outgrows or breaks in a season and a quality machine that lasts several years and holds resale value.',
        'The KTM and GasGas youth motocross bikes are expensive, but they are genuine long-term investments that a committed young rider keeps for years and sells on well. The STACYC 20eDRIVE sits in the middle — quality build, sensible price. Match the spend to how serious your child is, and remember that gear matters as much as the bike.',
      ] },
      { h2: 'Don’t forget the protective gear', paras: [
        'Whatever bike you choose, budget for a properly fitted full-face helmet, goggles, gloves and knee and elbow protection before the first ride. This is the highest-value money you will spend — a good helmet matters far more than an extra few mph, and setting the gear-up habit early makes it second nature as your child progresses.',
        'Ill-fitting adult gear does not protect a child, so buy youth-specific kit that fits now. You can hand it down or resell as they grow. The same applies to the bike: fit and control come first, speed second.',
      ] },
      { h2: 'Electric vs gas for a 10 year old', paras: [
        'Parents often ask whether to start a child on electric or a small gas bike. For most families electric wins clearly at this age: there is no clutch or gears to master, the power is smooth and predictable, and selectable ride modes let you cap the speed precisely. A child can focus on balance, braking and body position without also wrestling a temperamental two-stroke.',
        'Electric is also quieter and lower-maintenance, which matters when you are the one running the pit. No premix, no fouled plugs, no cold-start drama — you charge it and go. When your rider is ready for more, they can step up within the electric range or move to gas with the fundamentals already in place.',
        'The quiet operation has a practical benefit too: you can ride in more places and at more times of day without upsetting neighbours, which for a lot of families is the difference between riding most weekends and barely riding at all. More seat time is what actually builds a young rider’s skill, so anything that removes friction from getting out is worth a lot.',
        'There is a safety angle as well. Because electric power is instant and smooth, a nervous child is not fighting a snatchy clutch or a two-stroke’s sudden powerband while also trying to stay upright. You set a gentle mode, they learn the fundamentals of balance and braking, and only then do you introduce more speed. That staged progression is far harder to manage on a peaky gas bike, which is a big part of why so many parents now start their kids on electric.',
      ] },
      { h2: 'How to choose the right size', paras: [
        'Size the bike so your child can touch the ground comfortably and pick it up after a fall. Start in the lowest power mode and progress slowly. Insist on a full-face helmet, goggles, gloves and knee protection, and ride only on private land or designated OHV areas — none of these bikes is street legal. Browse the full [youth and kids range](/shop/youth-electric-dirt-bikes/) to compare sizes and prices.',
      ] },
    ],
    faqs: [
      { q: 'What is the best electric dirt bike for a 10 year old?', a: 'For casual riding, the STACYC 20eDRIVE ($1,199, 17 mph). For serious or racing riders, the KTM SX-E 5 or GasGas MC-E 5 ($5,449). For a confident, larger child, the Sur-Ron Hyper Bee with its ride modes capped. Choose on your child’s size and ambition.' },
      { q: 'How much should I spend on a 10 year old’s electric dirt bike?', a: 'Anywhere from around $1,200 for a quality STACYC 20eDRIVE to $5,449 for a competition-capable KTM SX-E 5 or GasGas MC-E 5. Spend more only if your child is serious — a quality bike lasts years and resells well, but gear and fit matter more than raw price.' },
      { q: 'How fast should a 10 year old’s electric dirt bike go?', a: 'Start slow. A STACYC 20eDRIVE tops out at 17 mph, which feels quick on dirt. Bikes with selectable ride modes let you cap the speed for early sessions and increase it as skill grows, which is safer than a fixed higher speed.' },
      { q: 'Are electric dirt bikes safe for 10 year olds?', a: 'With the right size bike, full protective gear, adult supervision and riding limited to private land or OHV areas, yes. Selectable power modes are the key safety feature — they let you match the bike’s output to your child’s current ability.' },
    ],
    cta: { text: 'Shop youth & kids electric dirt bikes', href: '/shop/youth-electric-dirt-bikes/' },
  },
  {
    slug: 'sur-ron-vs-talaria',
    title: 'Sur-Ron vs Talaria in 2026: Which Electric Dirt Bike Should You Buy?',
    metaTitle: 'Sur-Ron vs Talaria 2026',
    date: '2026-07-24',
    primaryKw: 'surron vs talaria',
    metaDesc: 'Sur-Ron vs Talaria in 2026: price, weight, aftermarket, resale and performance compared by a US dealer that sells both. Which should you buy?',
    excerpt: 'Sur-Ron vs Talaria is the classic lightweight electric dirt bike question. We sell both — here is the honest comparison.',
    intro: [
      'Sur-Ron vs Talaria is the question we get asked more than any other. Both brands dominate the lightweight electric dirt bike class, and we sell both, so we have no reason to steer you either way. The honest summary: Talaria usually gives you more bike for the money as it comes; [Sur-Ron](/brands/sur-ron/) gives you a better ecosystem to own it in.',
      'Here is how they compare across the things that actually matter, drawing on the full [Talaria range](/brands/talaria/) too.',
    ],
    sections: [
      { h2: 'Price and stock spec', paras: [
        'Talaria wins on value. The [Talaria Sting R MX4](/product/talaria-sting-r-mx4/) delivers 8 kW and 53 mph for $3,735, undercutting the [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) at $4,999. Talaria ergonomics are also slightly roomier out of the box, which taller riders notice immediately.',
      ] },
      { h2: 'Aftermarket and resale', paras: [
        'Sur-Ron wins clearly here. The parts ecosystem around the Light Bee X — batteries from Chi, eWatt and DHS, EBMX controllers, suspension, wheels, plastics — is deeper than anything else in the class. If you plan to modify heavily, that depth is worth real money, and Sur-Rons hold their value better when you sell.',
      ] },
      { h2: 'Performance at the top end', paras: [
        'Higher up the range the comparison shifts. Talaria’s Komodo and Dragon offer 96V and 88V systems with 66–70 mph and long range, which is more outright performance per dollar than Sur-Ron’s Ultra Bee. If range and speed matter more than modding, Talaria makes a strong case.',
      ] },
      { h2: 'Weight, ergonomics and ride feel', paras: [
        'On the trail the two brands feel different. The Sur-Ron Light Bee X is around 110 lb and has a taut, planted feel that rewards an aggressive rider. Talaria’s Sting range tends to sit a touch taller with a roomier cockpit, which taller riders and those doing longer trail days often prefer. Neither is objectively better — it comes down to your size and riding style, and if you can throw a leg over both before buying, do it.',
        'Battery placement matters too. The Talaria X3 distributes its 40Ah pack through the frame for a low centre of gravity, while the classic removable-pack layout of the Light Bee makes swapping and charging batteries indoors easier. If you live in an apartment and charge inside, the removable Sur-Ron pack is a genuine convenience.',
      ] },
      { h2: 'Reliability and support', paras: [
        'Both brands are broadly reliable when maintained, and both are simple machines with few wear items beyond tyres, brakes, suspension and the chain. Where Sur-Ron pulls ahead is the breadth of independent knowledge and parts — years of being the class default mean almost any issue has a documented fix and a part on a shelf somewhere. Talaria’s support has improved enormously but the ecosystem is younger.',
        'For a rider who wants to fix and tinker, that Sur-Ron depth is reassuring. For a rider who just wants to buy, ride and let us handle servicing, it matters less, and Talaria’s value advantage comes back to the front.',
      ] },
      { h2: 'Which range suits which rider?', paras: [
        'Budget-focused and new to electric? A Talaria Sting MX3 or Sting R MX4 gives you a capable bike for less. Planning a project bike with battery and controller upgrades? Start with a Sur-Ron Light Bee X. Want maximum stock range and speed for the money? Look at the Talaria Komodo. Want the strongest resale and the deepest community? Sur-Ron.',
        'There is no wrong answer here — both brands make genuinely good bikes, which is exactly why the debate never ends. Match the bike to how you actually ride and what you plan to do with it, and either brand will serve you well.',
      ] },
      { h2: 'The used market', paras: [
        'If you are shopping used, the two brands behave differently. Used Sur-Rons are plentiful and hold strong prices, and because the parts ecosystem is so deep you can buy an older bike with confidence that anything worn can be replaced or upgraded. The trade-off is that you rarely find a bargain — demand keeps prices firm.',
        'Used Talarias can represent better value, especially newer models depreciating from a lower starting price, but the smaller parts network means you want to buy a clean example rather than a project. For either brand, our advice is the same: buy the best-condition bike you can afford, check the battery health, and factor in the cost of any upgrades you already know you want.',
      ] },
      { h2: 'What we would buy', paras: [
        'Put on the spot, here is how we would call it. First electric bike, tight budget, mostly stock riding: a Talaria Sting, likely the MX4. Planning to modify heavily and keep the bike for years: a Sur-Ron Light Bee X for the ecosystem. Want the most stock range and speed for the money: a Talaria Komodo. Lightest, most beginner-friendly option either brand makes: the Sur-Ron Hyper Bee.',
        'There is genuinely no wrong answer — both brands make bikes we are happy to sell and ride ourselves. The debate never settles because it is not really Sur-Ron versus Talaria; it is which bike fits your budget, your terrain and what you plan to do with it.',
        'One last piece of advice: do not buy on spec sheets alone. A bike that fits your body, suits your local trails and matches your appetite for tinkering will make you happier than one that wins a paper comparison. If you can, sit on both and picture your typical ride — and if you cannot, tell us your height, weight and where you ride, and we will point you honestly toward the one that fits.',
      ] },
      { h2: 'So which should you buy?', paras: [
        'If this is your first electric dirt bike and you want to keep it simple, buy on fit and price — that often means Talaria. If you already know you will be upgrading batteries and controllers within a year, buy Sur-Ron and save yourself the parts hunt. Both are off-road / OHV use only unless a listing states a street-legal path.',
      ] },
    ],
    faqs: [
      { q: 'Is Sur-Ron or Talaria better?', a: 'Neither is simply better. Talaria usually offers more performance per dollar in stock form and roomier ergonomics; Sur-Ron has the deeper aftermarket and stronger resale. Choose Talaria for value, Sur-Ron for the upgrade ecosystem.' },
      { q: 'Is a Talaria faster than a Sur-Ron?', a: 'It depends on the models compared. At the lightweight end the Talaria Sting R MX4 and Sur-Ron Light Bee X are close. Higher up, the Talaria Komodo (66 mph) and Dragon (70 mph) are faster than the Sur-Ron Ultra Bee, though all can be modified.' },
      { q: 'Which is better for a beginner, Sur-Ron or Talaria?', a: 'Both offer selectable ride modes that make them beginner-friendly when set low. Talaria’s lower entry price makes it a lower-risk first bike, while the lightweight Sur-Ron Hyper Bee is one of the most approachable machines either brand makes.' },
      { q: 'Is Talaria cheaper than Sur-Ron?', a: 'Generally yes at the entry level — the Talaria Sting R MX4 is $3,735 versus the Sur-Ron Light Bee X at $4,999. Higher up, Talaria’s Komodo also undercuts the Sur-Ron Ultra Bee while offering more power.' },
      { q: 'Which lasts longer, Sur-Ron or Talaria?', a: 'Both are durable with proper maintenance. Sur-Ron’s advantage is parts availability — the deep aftermarket means it is easier to keep an older Sur-Ron running and upgraded over many years.' },
    ],
    cta: { text: 'Compare Sur-Ron and Talaria bikes', href: '/brands/sur-ron/' },
  },
  {
    slug: 'segway-xaber-300-review',
    title: 'Segway Xaber 300 Review: Dakar-Inspired Electric Dirt Bike for $5,299',
    metaTitle: 'Segway Xaber 300 Review 2026',
    date: '2026-07-24',
    primaryKw: 'segway xaber 300',
    metaDesc: 'Segway Xaber 300 review: 21kW, 60mph, a 72V Samsung battery and Marzocchi suspension for $5,299. The replacement for the X260, fully reviewed.',
    excerpt: 'The Segway Xaber 300 replaces the X260 with Samsung cells and Marzocchi suspension for $5,299. Our full review.',
    intro: [
      'The Segway Xaber 300 is Segway Powersports’ all-new 2026 electric dirt bike, and it replaces the discontinued X260 and X160. With a 21 kW motor, a 72V/44Ah Samsung 50S battery and quality Marzocchi suspension, it is a serious mid-weight machine rather than a lifestyle product — and at $5,299 it competes hard with the established names.',
      'Here is our full review and where it fits in the [Segway range](/brands/segway/).',
    ],
    sections: [
      { h2: 'Segway Xaber 300 specs', paras: [
        'The Xaber 300 pairs a 21 kW motor with a 72V/44Ah Samsung 50S battery for a top speed of around 60 mph and up to 62 miles of range. It runs Marzocchi suspension with 220 mm of travel — genuinely good componentry at this price — and weighs around 240 lb.',
      ] },
      { h2: 'What replaced the Segway X260?', paras: [
        'The Xaber 300 is the direct replacement for both the X260 and the smaller X160, which are no longer produced. If you searched for an X260, this is the bike to look at — it brings a new chassis, the Samsung battery pack and upgraded suspension over the older models.',
      ] },
      { h2: 'Xaber 300 vs Sur-Ron Light Bee X', paras: [
        'The [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) is lighter and more nimble at 110 lb but slower in stock form and $4,999. The Xaber 300 is heavier and faster with a bigger battery and better stock suspension for $5,299. Choose the Sur-Ron for agility and aftermarket depth, the Xaber for stock performance and componentry.',
      ] },
      { h2: 'Suspension and componentry', paras: [
        'The Marzocchi suspension is the standout feature at this price. Where many bikes in the $5,000 class ship with adequate-at-best forks and shocks, the Xaber 300 gives you a name-brand setup with 220 mm of travel that soaks up rough terrain properly. Suspension is one of the most expensive things to upgrade after the fact, so having quality units from the factory is genuine added value.',
        'The Samsung 50S cells in the 72V/44Ah pack are the other quality signal — these are respected, high-output cells rather than anonymous ones, which bodes well for both performance and longevity. Together they make the Xaber feel like a considered machine rather than a spec-sheet special.',
      ] },
      { h2: 'Who is the Xaber 300 for?', paras: [
        'The Xaber 300 suits an experienced adult rider who wants strong mid-weight performance and does not want to spend their first weekend upgrading suspension. It rewards fast, open trails and riders who value quality componentry over outright lightness.',
        'If you want the lightest, most flickable bike or the deepest aftermarket, a Sur-Ron still makes more sense. But as a ride-it-as-it-comes package, the Xaber 300 is one of the more complete bikes at its price, and it anchors the refreshed [Segway range](/brands/segway/).',
      ] },
      { h2: 'Segway as a brand in dirt', paras: [
        'Some riders are surprised to see Segway making a serious dirt bike, associating the name with commuter scooters. But Segway Powersports is a substantial operation with real engineering behind it, and the Xaber 300 is the clearest statement yet that they are aiming at enthusiasts rather than the lifestyle market. The Samsung cells and Marzocchi suspension are not the choices of a company cutting corners.',
        'The X160 and X260 that came before were solid if unremarkable; the Xaber 300 is a genuine step up and a sign the brand is investing. For buyers that matters, because a manufacturer that keeps improving is more likely to support the bike with parts and updates down the line.',
      ] },
      { h2: 'What to know before you buy', paras: [
        'As with every bike in this class, the Xaber 300 is off-road / OHV use only — it is not street legal, and you should plan to ride it on private land or designated OHV areas with the correct registration. California riders should follow Vehicle Code Section 436.1. Confirm the current price with us before ordering, since tariff conditions can move it.',
        'If you are cross-shopping, the honest comparison is against the Sur-Ron Light Bee X and the mid-weight Talaria machines. The Xaber counters the Sur-Ron’s lightness and aftermarket with better stock componentry and more speed. Which matters more depends on whether you are a rider who upgrades or a rider who just wants a complete bike out of the crate.',
      ] },
      { h2: 'Is the Xaber 300 worth it?', paras: [
        'For a rider who wants strong mid-weight performance with quality suspension straight out of the box, the Xaber 300 is a compelling package. It is off-road / OHV use only, and as always prices are estimates that can move with tariff conditions.',
      ] },
    ],
    faqs: [
      { q: 'How fast is the Segway Xaber 300?', a: 'Around 60 mph, driven by a 21 kW motor and a 72V/44Ah Samsung 50S battery. Selectable ride modes let you tailor the power for the trail or for newer riders.' },
      { q: 'Does the Segway Xaber 300 have good suspension?', a: 'Yes — it ships with name-brand Marzocchi suspension offering 220 mm of travel, which is a genuine step up from the generic units many bikes in its price class use. Quality suspension is expensive to add later, so it is real value here.' },
      { q: 'What replaced the Segway X260?', a: 'The Segway Xaber 300 replaces both the X260 and the smaller X160 for 2026, with a new chassis, a Samsung battery and upgraded Marzocchi suspension. The older models are discontinued.' },
      { q: 'How much is the Segway Xaber 300?', a: 'The Segway Xaber 300 is $5,299. Prices are estimates and can change with import tariff conditions, so contact us to confirm before ordering.' },
    ],
    cta: { text: 'Shop the Segway Xaber 300', href: '/product/segway-xaber-300/' },
  },
  {
    slug: 'electric-vs-gas-dirt-bike-cost-of-ownership',
    metaTitle: 'Electric vs Gas Dirt Bike: Cost of Ownership',
    title: 'Electric Dirt Bike vs Gas Dirt Bike: Real Cost of Ownership in 2026',
    date: '2026-07-24',
    primaryKw: 'electric vs gas dirt bike',
    metaDesc: 'Electric vs gas dirt bike cost of ownership in 2026: purchase price, fuel, maintenance and resale compared. Where electric genuinely saves you money.',
    excerpt: 'Electric dirt bikes cost more up front but far less to run. We break down the real cost of ownership versus gas.',
    intro: [
      'Electric vs gas dirt bike is not just a question of purchase price — it is about what the bike costs you over years of riding. Electric machines usually cost more up front and far less to run, and once you add up fuel, oil and maintenance the gap narrows fast, and often reverses.',
      'Here is the honest breakdown. For the electric options, browse our [adult range](/shop/adult-electric-dirt-bikes/); for common questions, the [FAQ page](/faq/) covers more.',
    ],
    sections: [
      { h2: 'Running costs', paras: [
        'An electric dirt bike costs pennies to charge. A gas bike drinks premium fuel and, for two-strokes, premix oil every tank. Over a season of regular riding that adds up to real money, and it is the clearest win for electric.',
      ] },
      { h2: 'Maintenance', paras: [
        'Electric drivetrains have no pistons, valves, spark plugs, air filters or oil changes. You still maintain tyres, brakes, suspension and the chain, but you skip the engine-service treadmill entirely. Over five years this is a large saving in both money and time — one reason many riders switch after owning a Sur-Ron or other model from our [Sur-Ron range](/brands/sur-ron/).',
      ] },
      { h2: 'Where gas still wins', paras: [
        'Gas wins on refuelling speed and all-day backcountry range — a five-minute fuel stop beats any charger. It also has a deeper used market and more independent repair options. If you ride remote all-day loops with no power, gas remains practical.',
      ] },
      { h2: 'Noise, access and lifestyle', paras: [
        'One cost that never shows up on a spreadsheet is access. A near-silent electric bike can be ridden on land where a screaming two-stroke would draw complaints and get the spot shut down. It opens up early mornings, shared properties and places where noise rules apply. For a lot of riders this access is worth more than any dollar figure — it is the difference between riding regularly and not riding at all.',
        'Electric bikes are also simply easier to live with day to day: no fuel to store, no carburettor to fuss over in cold weather, and instant, quiet starts. For families with younger riders that ease matters, which is part of why so much of the youth market has gone electric first.',
      ] },
      { h2: 'Resale and depreciation', paras: [
        'Depreciation is real on both sides, but the strongest electric brands hold value well — a used Sur-Ron in good condition commands a healthy price thanks to the deep demand and aftermarket. Gas bikes have a larger used market overall, which cuts both ways: more buyers, but also more supply. Factor resale into the five-year picture, because a bike that holds value lowers your true cost of ownership regardless of drivetrain.',
      ] },
      { h2: 'Who should choose which', paras: [
        'For riders close to home, on private land or OHV parks, and especially for families with younger riders, electric is usually the better call — lower running costs, near-silent operation and minimal maintenance make it easy to ride often. For riders doing long backcountry days far from power, or those who value a deep used market and independent repair, gas still holds practical advantages.',
        'The good news is you no longer have to compromise much on performance either way. Modern electric dirt bikes match or beat comparable gas machines on acceleration and, increasingly, on range. The decision comes down to how and where you ride rather than whether electric can keep up — it can.',
      ] },
      { h2: 'The five-year picture', paras: [
        'Electric dirt bike pricing can move with import tariff conditions, so quoted prices are estimates. Even so, over a typical five-year hold, lower running and maintenance costs usually make electric competitive or cheaper overall — while being quieter and easier to ride where noise rules apply. Explore the [adult range](/shop/adult-electric-dirt-bikes/) to see where the numbers land for the riding you actually do.',
      ] },
    ],
    faqs: [
      { q: 'Are electric dirt bikes cheaper than gas to own?', a: 'Usually over time, yes. They cost more up front but far less to run — pennies to charge versus premium fuel, and no oil, filters or engine servicing. Over a typical five-year hold the total cost is often competitive or lower than gas.' },
      { q: 'Do electric dirt bikes hold their value?', a: 'The strongest brands do. A used Sur-Ron in good condition commands a healthy price thanks to deep demand and the aftermarket. Resale is part of the total cost picture, so a bike that holds value lowers your true cost of ownership.' },
      { q: 'Do electric dirt bikes need less maintenance?', a: 'Yes, significantly. There are no pistons, valves, spark plugs, air filters or oil changes. You maintain tyres, brakes, suspension and the chain, but skip the engine-service treadmill a gas bike demands.' },
      { q: 'Is a gas dirt bike better for long rides?', a: 'For all-day backcountry riding with no charging, gas still has the edge thanks to fast refuelling. Electric range has improved a lot — some models exceed 90 miles — but a jerry can is still faster than a charger.' },
    ],
    cta: { text: 'Shop adult electric dirt bikes', href: '/shop/adult-electric-dirt-bikes/' },
  },
  {
    slug: 'e-ride-pro-ss-vs-sur-ron-light-bee-x',
    title: 'E-Ride Pro SS 2.0 vs Sur-Ron Light Bee X: Which Wins for the Money?',
    metaTitle: 'E-Ride Pro SS vs Sur-Ron Light Bee X',
    date: '2026-07-24',
    primaryKw: 'e ride pro ss 2.0',
    metaDesc: 'E-Ride Pro SS 2.0 vs Sur-Ron Light Bee X: 60mph value versus the lightweight benchmark. Price, performance and aftermarket compared. Which wins?',
    excerpt: 'The E-Ride Pro SS undercuts the Sur-Ron Light Bee X while offering more speed on paper. Which is the smarter buy?',
    intro: [
      'The E-Ride Pro SS 2.0 vs Sur-Ron Light Bee X debate comes down to value versus ecosystem. The [E-Ride Pro SS](/product/e-ride-pro-ss/) delivers 72V, 12 kW and 60 mph for less than the [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/), which counters with the deepest aftermarket in the class. Which wins depends on what you value.',
      'We sell both, across the [E-Ride Pro](/brands/e-ride-pro/) and [Sur-Ron](/brands/sur-ron/) ranges — here is the honest comparison.',
    ],
    sections: [
      { h2: 'Price and performance', paras: [
        'The E-Ride Pro SS is a full-size bike with a 72V/40Ah battery, a 12 kW motor and a 60 mph top speed, and it undercuts the Light Bee X’s $4,999. On paper it is larger and faster. The Light Bee X is lighter at 110 lb and around 47 mph in stock form, but far more refined and upgradeable.',
      ] },
      { h2: 'Aftermarket and resale', paras: [
        'This is where the Sur-Ron pulls ahead. The Light Bee X has an enormous parts ecosystem and the strongest resale in the class. The E-Ride Pro has a smaller aftermarket, so it is less of a project platform and more of a ride-it-as-is value machine.',
      ] },
      { h2: 'Which should you buy?', paras: [
        'Choose the E-Ride Pro SS for the most speed and size per dollar if you plan to ride it largely stock. Choose the Sur-Ron Light Bee X for the lighter, more nimble feel, the deep aftermarket and the stronger resale. Both are off-road / OHV use only unless certified street-legal in your state.',
      ] },
      { h2: 'SS 2.0 or SS 3.0?', paras: [
        'The current SS 3.0 adds Bluetooth ride-mode tuning and upgraded brakes over the SS 2.0 for $300 more. Both share the same battery, motor and 60 mph top speed. If discounted SS 2.0 stock is available and you do not need the app, it remains good value.',
      ] },
      { h2: 'Ride feel and real-world use', paras: [
        'On the trail the two bikes ask for different things. The E-Ride Pro SS is bigger and rewards a rider who likes to point and shoot on faster, more open terrain, using that 60 mph and 12 kW to cover ground. The Light Bee X is lighter and asks to be thrown around — it shines in tight, technical single-track where you place the front wheel precisely and flick the bike between lines.',
        'Neither is wrong; they suit different riders and different trails. If your local riding is fast and open, the E-Ride Pro’s extra speed is genuinely usable. If it is tight and technical, the Sur-Ron’s agility will put a bigger grin on your face than a few extra mph ever could.',
      ] },
      { h2: 'Long-term ownership', paras: [
        'This is where the two diverge most. The Sur-Ron Light Bee X sits at the centre of a huge parts and upgrade ecosystem — batteries, controllers, suspension, plastics — and holds its value strongly on the used market. The E-Ride Pro SS has a smaller aftermarket, so it is better thought of as a ride-it-as-it-comes value machine than a long-term project platform.',
        'If you love tinkering and upgrading, that Sur-Ron depth is a real draw and part of what you pay the premium for. If you just want a lot of capable bike for your money and plan to ride it largely stock, the E-Ride Pro’s value is hard to argue with. Compare both across the [E-Ride Pro](/brands/e-ride-pro/) and [Sur-Ron](/brands/sur-ron/) ranges.',
      ] },
      { h2: 'Resale and running costs', paras: [
        'Both bikes are cheap to run — pennies to charge, no fuel or oil, and only tyres, brakes, suspension and the chain to maintain. Where they differ is resale. The Sur-Ron’s strong used-market demand means a well-kept Light Bee X gives much of its purchase price back when you sell, which narrows the real cost gap against the cheaper E-Ride Pro over time.',
        'Factor that in if you expect to upgrade in a couple of years. The E-Ride Pro SS costs less up front, but the Sur-Ron’s stronger resale and deeper parts support can make it the more sensible long-term buy for a rider who churns through bikes or plans to sell on.',
      ] },
      { h2: 'The bottom line', paras: [
        'If you want the most speed and size per dollar and plan to ride largely stock, the E-Ride Pro SS is outstanding value. If you want the lighter, more refined ride, the deepest aftermarket and the strongest resale, the Sur-Ron Light Bee X justifies its premium. Both are genuinely good bikes — the right one depends on whether you are a value buyer or an ecosystem buyer.',
        'Still torn? Think about the five-year picture rather than the sticker price. If you plan to modify, sell on and buy again, the Sur-Ron ecosystem and resale tilt the maths its way. If you want to buy once, ride it as it comes and keep it simple, the E-Ride Pro gives you more bike today for less money — and that is a perfectly good reason to choose it.',
      ] },
    ],
    faqs: [
      { q: 'Is the E-Ride Pro SS better than a Sur-Ron?', a: 'It is larger and faster on paper for less money, but the Sur-Ron Light Bee X is lighter, more refined and has a far deeper aftermarket and stronger resale. Choose the E-Ride Pro for value and speed, the Sur-Ron for the ecosystem.' },
      { q: 'How fast is the E-Ride Pro SS?', a: 'Around 60 mph, from its 72V/40Ah battery and 12 kW motor. That is faster in stock form than the Sur-Ron Light Bee X, though the Sur-Ron is lighter and more nimble.' },
      { q: 'What is the difference between the E-Ride Pro SS 2.0 and 3.0?', a: 'Both share the same 72V battery, 12 kW motor and 60 mph top speed. The current SS 3.0 adds Bluetooth ride-mode tuning and upgraded brakes for $300 more. The SS 2.0 is offered as discounted stock while it lasts.' },
    ],
    cta: { text: 'Shop the E-Ride Pro SS', href: '/product/e-ride-pro-ss/' },
  },
  {
    slug: '2026-stark-varg-sm-first-look',
    metaTitle: '2026 Stark Varg SM: First Look',
    title: '2026 Stark Varg SM First Look: Stark Takes It to the Streets',
    date: '2026-01-15',
    excerpt: 'Stark Future adds a supermoto build to the Varg lineup. Here is what the 2026 Varg SM means for street-legal electric riding.',
    keyword: 'stark varg sm',
    body: [
      'Stark Future built its reputation on the Varg, the electric motocross bike that outperformed gas 450s on the track. Now the company is taking the platform in a new direction with the 2026 Stark Varg SM — a supermoto build with street wheels, road-oriented rubber and a setup aimed at pavement as much as dirt.',
      'The Varg SM keeps the configurable power output that made the original Varg famous, letting riders dial performance up or down through the onboard display. What changes is the wheel and tire package and the suspension tune, which move the bike toward supermoto duty.',
      'The big question for US riders is street legality. A supermoto build only matters on the road if it can be registered, and that depends on final homologation and on your state’s rules for electric motorcycles. Do not assume the SM badge means road-legal everywhere — confirm certification and your state DMV requirements before riding on public roads.',
      'We will update this post with US pricing and availability as Stark confirms them. In the meantime, if street-legal electric performance is your goal, talk to us about which current models have the clearest registration path in your state.',
    ],
  },
  {
    slug: 'california-section-436-1-what-riders-need-to-know',
    metaTitle: 'California Section 436.1 Explained',
    title: 'California Section 436.1: What Electric Dirt Bike Riders Need to Know',
    date: '2025-12-01',
    excerpt: 'California’s Section 436.1 changes how off-highway electric dirt bikes are registered. Here is a plain-English rundown for riders.',
    keyword: 'california section 436.1 electric dirt bike',
    body: [
      'California Vehicle Code Section 436.1 affects how off-highway electric dirt bikes are treated for registration and use on public OHV land. If you ride in California, understanding it can be the difference between a legal ride and an impounded bike.',
      'In plain terms: most electric dirt bikes sold for off-road use are not street legal and must be operated on private land or on OHV routes with the correct registration. Section 436.1 clarifies the green-sticker / OHV registration expectations for these vehicles.',
      'This is general information, not legal advice. Rules change and enforcement varies by county. Always check the current California DMV and State Parks OHV guidance, and never assume a bike is street legal because it can be ridden fast.',
      'When you buy from VoltTrack, every listing states clearly whether a bike is off-road only or has a street-legal certification path. If you are a California rider and unsure, contact us before you buy and we will walk you through it honestly.',
    ],
  },

  // ---- Tier 1 batch (tracker posts 11–20), published Aug–Sep 2026 ----
  {
    slug: 'sur-ron-storm-bee-review',
    metaTitle: 'Sur-Ron Storm Bee Review 2026',
    title: 'Sur-Ron Storm Bee Review: Full-Size Electric Motocross, Tested',
    date: '2026-08-15',
    primaryKw: 'surron storm bee',
    metaDesc: 'Sur-Ron Storm Bee review: 22.5kW, 84V/55Ah, 68mph and 265lb of full-size electric motocross for $8,499. Specs, who it is for and how it compares.',
    excerpt: 'The Storm Bee is the full-size motocross bike in the Sur-Ron range — 22.5 kW, 68 mph and a very different machine from the Light Bee. Our review.',
    intro: [
      'The [Sur-Ron Storm Bee](/product/sur-ron-storm-bee/) is the bike that answers the question every Light Bee owner eventually asks: what does a full-size Sur-Ron feel like? At around 265 lb with race geometry and a 22.5 kW motor, it is not a scaled-up Light Bee — it is a genuine electric motocross machine that competes with gas 250s and 450s on a closed course.',
      'At $8,499 it also sits at the top of the [Sur-Ron range](/brands/sur-ron/) on price. Here is what the Storm Bee is, who should buy one, and where it fits against the rest of the [electric motocross bikes](/shop/electric-motocross-bikes/) we stock.',
    ],
    sections: [
      { h2: 'Sur-Ron Storm Bee specs and price', paras: [
        'The Storm Bee runs a 22.5 kW peak motor, an 84V/55Ah battery and full long-travel suspension, for a top speed of around 68 mph and a claimed range near 75 miles depending on how hard it is ridden. It weighs roughly 265 lb — more than double the [Light Bee X](/product/sur-ron-light-bee-x/) — with a tall seat height and a chassis built for jumps and race pace rather than tight trail.',
        'US pricing is $8,499 as an estimate; like all our pricing it moves with import tariff conditions, so confirm the current figure with us before ordering. The Storm Bee is sold for closed-course and off-road use only — it is not street legal, and California riders should follow green-sticker / OHV rules under Vehicle Code Section 436.1.',
      ] },
      { h2: 'How it rides compared to the Light Bee', paras: [
        'The Light Bee and Hyper Bee reward a light touch and are forgiving of mistakes. The Storm Bee is the opposite kind of bike — the power, weight and suspension travel all assume an experienced rider who wants to push. On a motocross track it feels planted and fast; on a narrow trail its size and weight work against it.',
        'If your riding is mostly trails, single-track or pit duty, the Storm Bee is more bike than you need and the [Ultra Bee HP](/product/sur-ron-ultra-bee-hp/) or Light Bee X is the smarter buy. If you ride a track, want to jump, and are stepping across from a gas MX bike, the Storm Bee is the Sur-Ron built for you.',
      ] },
      { h2: 'Storm Bee vs Stark Varg', paras: [
        'The obvious rival is the Stark Varg, which starts at $10,490 for the 60 HP Standard. The Varg has more configurable power, a bigger 7.2 kWh battery and a more refined chassis, and it costs meaningfully more. The Storm Bee undercuts it by around $2,000 and brings Sur-Ron’s deeper aftermarket and dealer familiarity.',
        'For a rider who wants the outright best electric MX bike and has the budget, the Varg is the pick. For a rider who wants a full-size electric motocross bike at the lowest sensible price and values the Sur-Ron ecosystem, the Storm Bee makes the case. Browse both in the [electric motocross bikes](/shop/electric-motocross-bikes/) category.',
      ] },
      { h2: 'Who should buy the Storm Bee', paras: [
        'The Storm Bee suits experienced adult riders (18+) who ride closed courses or open desert, want to jump, and are comfortable managing a 265 lb machine at speed. It is not a first electric dirt bike and it is not a trail bike.',
        'Availability on the Storm Bee can be tighter than on the lightweight Sur-Ron models, so contact us to confirm current US stock and lead time before you commit. For the rest of the range, the [Sur-Ron brand page](/brands/sur-ron/) has every model side by side.',
      ] },
    ],
    faqs: [
      { q: 'How fast is the Sur-Ron Storm Bee?', a: 'The Storm Bee reaches around 68 mph from its 22.5 kW motor and 84V battery, making it one of the fastest bikes in the Sur-Ron lineup. It is a full-size machine for experienced adult riders on closed courses and off-road terrain.' },
      { q: 'Is the Sur-Ron Storm Bee street legal?', a: 'No. The Storm Bee is built for closed-course and off-road use only and has no street-legal path. Ride it on private land or designated OHV areas with the correct registration; California riders follow Vehicle Code Section 436.1.' },
      { q: 'Storm Bee or Ultra Bee HP?', a: 'Choose the Ultra Bee HP for trail and aggressive enduro at 187 lb, or the Storm Bee if you ride a motocross track, want to jump and are coming from a full-size gas MX bike. The Storm Bee is larger, heavier and race-focused.' },
    ],
    cta: { text: 'See the Sur-Ron Storm Bee', href: '/product/sur-ron-storm-bee/' },
  },
  {
    slug: 'talaria-mx5-pro-review',
    metaTitle: 'Talaria MX5 Pro Review 2026',
    title: 'Talaria Sting MX5 Pro Review: The Refined Sting',
    date: '2026-08-18',
    primaryKw: 'talaria mx5 pro',
    metaDesc: 'Talaria Sting MX5 Pro review: 72V/40Ah Samsung 50S cells, 55mph and smoother power for $4,800. How it compares to the MX4 and the Sur-Ron Light Bee X.',
    excerpt: 'The MX5 Pro is Talaria’s most refined Sting — Samsung 50S cells, updated ergonomics and smoother power delivery. Our review and who it suits.',
    intro: [
      'The [Talaria Sting MX5 Pro](/product/talaria-sting-mx5-pro/) is the version of the Sting that fixes most of the small complaints riders had about earlier models. The headline change is the battery — a 72V/40Ah pack built with Samsung 50S cells — but the more noticeable improvement in the seat is how much smoother the power comes on.',
      'At $4,800 it sits just below the [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) and above the value [Sting MX3](/product/talaria-sting-mx3/). Here is our review and where it fits in the [Talaria range](/brands/talaria/).',
    ],
    sections: [
      { h2: 'Talaria MX5 Pro specs and price', paras: [
        'The MX5 Pro pairs an 8 kW motor with the 72V/40Ah Samsung 50S battery for a top speed of around 55 mph and a real-world range near 55 miles at trail pace. It weighs about 130 lb, has four selectable ride modes, and is sold for off-road and OHV use only — it is not street legal without specific state certification.',
        'US pricing is $4,800 as an estimate and subject to import tariff conditions. Confirm the current figure and stock with us before ordering. California riders should understand green-sticker / OHV rules under Vehicle Code Section 436.1 before buying any off-road bike.',
      ] },
      { h2: 'What the "Pro" and Samsung cells actually change', paras: [
        'The Samsung 50S cells give the pack better sustained output and a flatter voltage curve, which in practice means the bike holds its power deeper into the battery rather than going soft at 40%. The updated controller tuning also smooths the initial throttle response, so the MX5 Pro is easier to ride cleanly on loose or technical terrain than the older Stings.',
        'Ergonomically it gets a slightly roomier riding position than the compact early Stings, which matters if you are a taller adult. None of this makes it a different class of bike — it is still a lightweight trail machine — but it is a more polished one.',
      ] },
      { h2: 'MX5 Pro vs MX4 vs Sur-Ron Light Bee X', paras: [
        'Against the [Sting R MX4](/product/talaria-sting-r-mx4/) at $3,735, the MX5 Pro costs about $1,000 more and buys you the better battery, smoother power and updated ergonomics. If your budget is tight and you do not mind the older feel, the MX4 is still a lot of bike for the money.',
        'Against the Sur-Ron Light Bee X at $4,999, the two are close on price and performance. The Talaria typically gives slightly roomier ergonomics and more stock performance per dollar; the Sur-Ron has the deeper aftermarket and stronger resale. We cover that trade-off in detail in our [Sur-Ron vs Talaria guide](/blog/sur-ron-vs-talaria/).',
      ] },
      { h2: 'Who should buy the MX5 Pro', paras: [
        'The MX5 Pro suits adult and teen riders (roughly 16+) who want a lightweight trail bike that feels modern and rides smoothly, and who value stock refinement over building the bike up themselves. It is a strong first "real" electric dirt bike.',
        'If you already know you will be upgrading batteries and controllers within a year, lean Sur-Ron for the parts availability. If you want the best-sorted bike straight out of the crate at this price, the MX5 Pro is it.',
      ] },
    ],
    faqs: [
      { q: 'How fast is the Talaria MX5 Pro?', a: 'The Talaria Sting MX5 Pro tops out around 55 mph in its highest ride mode, with lower modes that cap speed for newer riders. Its 72V Samsung 50S battery holds power better than earlier Stings deep into the charge.' },
      { q: 'Is the Talaria MX5 Pro street legal?', a: 'No. The MX5 Pro is sold for off-road, private-land and OHV use only and is not street legal without specific state certification and registration. California riders follow green-sticker / OHV rules under Vehicle Code Section 436.1.' },
      { q: 'MX5 Pro or Sur-Ron Light Bee X?', a: 'They are close on price and performance. The Talaria gives roomier ergonomics and more stock performance per dollar; the Sur-Ron has the deeper aftermarket and better resale. Choose Talaria for value as-delivered, Sur-Ron if you plan heavy upgrades.' },
    ],
    cta: { text: 'See the Talaria Sting MX5 Pro', href: '/product/talaria-sting-mx5-pro/' },
  },
  {
    slug: 'sur-ron-ultra-bee-vs-light-bee-x',
    metaTitle: 'Sur-Ron Ultra Bee vs Light Bee X',
    title: 'Sur-Ron Ultra Bee vs Light Bee X: Which Should You Choose?',
    date: '2026-08-21',
    primaryKw: 'surron ultra bee',
    metaDesc: 'Sur-Ron Ultra Bee vs Light Bee X compared: 21kW vs 10kW, 187lb vs 110lb, $6,499 vs $4,999. Which Sur-Ron suits your riding, honestly.',
    excerpt: 'The two Sur-Rons most buyers choose between. One is a nimble 110lb trail bike, the other a full-size 187lb enduro machine. Here is how to pick.',
    intro: [
      'The [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) and the [Sur-Ron Ultra Bee HP](/product/sur-ron-ultra-bee-hp/) are the two bikes most Sur-Ron buyers end up choosing between. They share a badge and an aftermarket, but they are genuinely different machines — a nimble lightweight versus a full-size enduro bike — and the right answer depends entirely on where and how you ride.',
      'This is the honest comparison from a dealer that sells both. For the wider range, the [Sur-Ron brand page](/brands/sur-ron/) has every model.',
    ],
    sections: [
      { h2: 'The core numbers', paras: [
        'The Light Bee X: 10 kW peak, 72V/35Ah, around 47 mph, 40-mile range, and 110 lb. The Ultra Bee HP: 21 kW peak with the HairPin motor, 74V/60Ah, around 56 mph, 55-mile range, and 187 lb. Price is $4,999 for the Light Bee X and $6,499 for the Ultra Bee HP — both estimates, subject to import tariff conditions.',
        'Both are sold for off-road and OHV use only; neither is street legal. The [L1e version of the Light Bee](/product/sur-ron-light-bee-l1e/) is the only Sur-Ron with a road-legal certification path, and even that depends on your state.',
      ] },
      { h2: 'Weight is the real difference', paras: [
        'The 77 lb between these bikes changes everything about how they ride. The Light Bee X is easy to pick up after a fall, easy to load into a truck bed alone, and flickable in tight single-track. The Ultra Bee HP feels planted and stable at speed, soaks up rough ground its little brother would skip across, and has the seat height and presence of a real motorcycle.',
        'If your trails are tight and technical, or you transport the bike solo, the Light Bee X’s weight is a genuine advantage every ride. If you ride faster, rougher, more open terrain, the Ultra Bee’s size and suspension travel are worth the extra effort.',
      ] },
      { h2: 'Power and range', paras: [
        'The Ultra Bee HP more than doubles the Light Bee’s peak power and adds around 40% more range from its larger 60Ah pack. For a heavier or more aggressive rider, that extra headroom means the bike never feels like it is working hard. For a lighter rider or a beginner, the Light Bee’s 10 kW is already plenty and easier to manage.',
        'Both bikes have four ride modes, so either can be dialled down for a newer rider and opened up as skill grows. The Light Bee is simply the more forgiving starting point.',
      ] },
      { h2: 'Which one to buy', paras: [
        'Buy the Light Bee X if it is your first electric dirt bike, if you ride tight trails, if you transport the bike alone, or if you want the deepest aftermarket and best resale in the lightweight class. It is the more versatile bike for most riders.',
        'Buy the Ultra Bee HP if you are an experienced rider (16+), ride faster or rougher terrain, want a full-size feel, or are a heavier rider who wants power in reserve. If you want to go further still, the [Storm Bee](/product/sur-ron-storm-bee/) is the full motocross machine above both.',
      ] },
    ],
    faqs: [
      { q: 'Is the Sur-Ron Ultra Bee faster than the Light Bee X?', a: 'Yes. The Ultra Bee HP tops out around 56 mph with a 21 kW motor, versus about 47 mph and 10 kW for the Light Bee X. It also has roughly 40% more range from its larger 74V/60Ah battery.' },
      { q: 'Is the Ultra Bee too big for a beginner?', a: 'For most beginners, yes. At 187 lb with a tall seat height and 21 kW on tap, the Ultra Bee HP is a lot to manage. The 110 lb Light Bee X, or the lighter Hyper Bee, is the more forgiving first bike.' },
      { q: 'Do they use the same parts and upgrades?', a: 'They share the Sur-Ron aftermarket ecosystem but are different chassis, so many parts — batteries, suspension, bodywork — are model-specific. Both have far more upgrade options than rival brands.' },
    ],
    cta: { text: 'Compare Sur-Ron models', href: '/brands/sur-ron/' },
  },
  {
    slug: 'talaria-x3-pro-review',
    metaTitle: 'Talaria X3 Pro Review 2026',
    title: 'Talaria X3 Pro Review: The Lighter, Modern Talaria Chassis',
    date: '2026-08-25',
    primaryKw: 'talaria x3 pro top speed',
    metaDesc: 'Talaria X3 Pro review: the lighter, more modern Talaria chassis with a frame-distributed battery. Top speed, range and how it differs from the Sting.',
    excerpt: 'The X3 Pro is a different bike from the Sting — a lighter, more modern chassis with the battery spread through the frame. Our review.',
    intro: [
      'The [Talaria X3 Pro](/product/talaria-x3-pro/) confuses a lot of shoppers because Talaria sells it alongside the Sting range, and the two look similar in photos. They are not the same bike. The X3 is a newer, lighter chassis with the battery distributed through the frame rather than sitting in a single box, and it rides noticeably differently from a Sting.',
      'Here is what the X3 Pro is, how it performs, and whether it or a [Sting MX5 Pro](/product/talaria-sting-mx5-pro/) is the better buy. The full lineup is on the [Talaria brand page](/brands/talaria/).',
    ],
    sections: [
      { h2: 'What makes the X3 different from the Sting', paras: [
        'The Sting uses a conventional layout with the battery in a central box. The X3 spreads a 40Ah pack through the frame, which lowers and centralises the mass and drops overall weight. The result is a bike that turns in faster and feels lighter on its feet than a Sting of similar spec, at the cost of a slightly less straightforward battery-swap process.',
        'The "Pro" designation brings the higher-spec motor tune, upgraded brakes and suspension over the standard [X3](/product/talaria-x3/). Both are lightweight trail bikes, not motocross machines.',
      ] },
      { h2: 'Talaria X3 Pro top speed and range', paras: [
        'The X3 Pro tops out in the low-to-mid 50s mph in its highest ride mode, with lower modes that cap speed for newer riders. Range depends heavily on terrain and rider weight, but expect something in the 40-55 mile band at trail pace from the 40Ah pack.',
        'As with every off-road bike we sell, treat performance figures as indicative — model year, tune and configuration all move them. The X3 Pro is off-road and OHV use only; it is not street legal without specific state certification, and California riders follow Vehicle Code Section 436.1.',
      ] },
      { h2: 'X3 Pro vs Sting MX5 Pro', paras: [
        'The MX5 Pro has the 72V Samsung 50S battery and a more traditional feel — planted, predictable, easy to live with. The X3 Pro trades some of that stability for lower weight and quicker handling, and it is the more engaging bike on tight, twisty terrain.',
        'If you ride flowing trails and value composure, the MX5 Pro is the pick. If you ride technical single-track and want the bike to feel alive underneath you, the X3 Pro rewards that. Prices are close, so this is a riding-style choice rather than a budget one.',
      ] },
      { h2: 'Who should buy the X3 Pro', paras: [
        'The X3 Pro suits riders who want the newest Talaria chassis, prioritise handling and low weight, and ride technical terrain. It is a good fit for lighter adults and confident teens.',
        'If frequent battery swaps matter to you — because you carry a spare and ride long days — the Sting’s simpler battery box is more convenient. Contact us to confirm current US spec and stock on the X3 Pro before ordering.',
      ] },
    ],
    faqs: [
      { q: 'How fast does the Talaria X3 Pro go?', a: 'The X3 Pro tops out in the low-to-mid 50s mph in its highest ride mode. Lower ride modes cap the speed for newer or lighter riders, so the bike can grow with the rider.' },
      { q: 'Is the Talaria X3 Pro the same as the Sting?', a: 'No. The X3 is a newer, lighter chassis with the battery distributed through the frame rather than in a central box. It turns in faster and feels lighter than a Sting of similar spec.' },
      { q: 'Is the Talaria X3 Pro street legal?', a: 'No. The X3 and X3 Pro are sold for off-road, private-land and OHV use only and are not street legal without specific state certification. California riders follow green-sticker / OHV rules under Vehicle Code Section 436.1.' },
    ],
    cta: { text: 'See the Talaria X3 Pro', href: '/product/talaria-x3-pro/' },
  },
  {
    slug: 'sur-ron-hyper-bee-top-speed',
    metaTitle: 'Sur-Ron Hyper Bee Top Speed: ~50 mph by Mode',
    title: 'How Fast Does the Sur-Ron Hyper Bee Go?',
    date: '2026-08-28',
    primaryKw: 'surron hyper bee top speed',
    metaDesc: 'Sur-Ron Hyper Bee top speed is around 50 mph (8kW motor, 58V battery). See speed in each ride mode, what changes it, and how it compares to rivals.',
    excerpt: 'The short answer: around 50 mph. The longer answer covers ride modes, rider weight, and how the lightest Sur-Ron stacks up on speed.',
    intro: [
      'The [Sur-Ron Hyper Bee](/product/sur-ron-hyper-bee/) tops out at around 50 mph in its highest ride mode. For the lightest bike in the [Sur-Ron range](/brands/sur-ron/) at just 86 lb, that is quick — quicker than the Light Bee X, in fact — and it is one of the reasons the Hyper Bee has become such a popular first "real" electric dirt bike.',
      'Here is the full picture: speed by ride mode, what changes it, and how the Hyper Bee compares to the bikes around it on price.',
    ],
    sections: [
      { h2: 'Top speed by ride mode', paras: [
        'The Hyper Bee has four selectable ride modes. The lowest is a genuine beginner setting that caps speed well below 20 mph for a first-time rider; the middle modes step up progressively; and the highest unlocks the full roughly 50 mph. This is what lets one bike stay useful as a rider’s skill grows over a season or two rather than being outgrown in a month.',
        'A parent setting up the bike for a younger or lighter rider can lock it to a lower mode and open it up later. That progression is a core part of why we recommend the Hyper Bee for riders moving up from a first bike.',
      ] },
      { h2: 'What actually affects the top speed', paras: [
        'Rider weight is the biggest variable — a lighter rider will see the full 50 mph more easily than a heavier one. Terrain matters too: 50 mph is a flat, hard-packed figure, and you will see less uphill or in soft sand. Battery charge level has a smaller effect, with the bike pulling slightly harder on a full pack.',
        'Tyre choice and pressure, and whether the bike is geared stock, also move the number. None of this is unique to the Hyper Bee — it applies to every electric dirt bike — but it is why a real-world top speed can sit a few mph either side of the quoted figure.',
      ] },
      { h2: 'How the Hyper Bee compares on speed', paras: [
        'At around 50 mph the Hyper Bee is actually a touch faster than the [Light Bee X](/product/sur-ron-light-bee-x/) at 47 mph, despite costing $1,300 less and weighing 24 lb less. The [Ultra Bee HP](/product/sur-ron-ultra-bee-hp/) pulls clear at 56 mph, and the full-size [Storm Bee](/product/sur-ron-storm-bee/) reaches around 68 mph.',
        'For most trail riding, 50 mph is more than enough — the Hyper Bee’s low weight makes it feel faster than the number suggests, and it is far easier to place precisely on tight terrain than a heavier, faster bike.',
      ] },
      { h2: 'Is 50 mph enough?', paras: [
        'For single-track, trails, pit riding and skill-building, yes — comfortably. Riders who genuinely need more speed are usually riding open desert or a motocross track, and those riders should look at the Ultra Bee HP or Storm Bee instead.',
        'The Hyper Bee is sold for off-road and OHV use only and is not street legal. California riders should follow green-sticker / OHV rules under Vehicle Code Section 436.1. Whatever you ride, wear a helmet and full protection.',
      ] },
    ],
    faqs: [
      { q: 'How fast does the Sur-Ron Hyper Bee go?', a: 'The Sur-Ron Hyper Bee has a top speed of around 50 mph in its highest ride mode. Lower ride modes cap the speed for newer or lighter riders, so the bike can grow with the rider as their confidence increases.' },
      { q: 'Is the Hyper Bee faster than the Light Bee X?', a: 'Slightly, yes — around 50 mph versus 47 mph for the Light Bee X. The Hyper Bee is also 24 lb lighter and about $1,300 cheaper, though the Light Bee has the deeper aftermarket.' },
      { q: 'Can you make the Hyper Bee faster?', a: 'Gearing and battery changes can raise top speed, but the Hyper Bee’s appeal is its low weight and manageable power. Riders who need significantly more speed are usually better served by the Ultra Bee HP or Storm Bee.' },
    ],
    cta: { text: 'See the Sur-Ron Hyper Bee', href: '/product/sur-ron-hyper-bee/' },
  },
  {
    slug: 'altis-sigma-mx-review',
    metaTitle: 'Altis Sigma MX Review 2026',
    title: 'Altis Sigma MX Review: The 98V Electric Dirt Bike Explained',
    date: '2026-09-01',
    primaryKw: 'altis sigma top speed',
    metaDesc: 'Altis Sigma MX review: a 98V Samsung 50S pack, 22–25kW and genuine 70–80+ mph for a price that undercuts the big names. Who it is really for.',
    excerpt: 'Altis runs one of the highest-voltage systems in the lightweight class. The Sigma MX is fast and cheap on paper — here is the honest picture.',
    intro: [
      'The [Altis Sigma](/product/altis-sigma/) is one of the most interesting value plays in the lightweight electric dirt bike class. It runs a 98V Samsung 50S battery — higher voltage than a Sur-Ron Ultra Bee or a Talaria — with 22–25 kW on tap, for a genuine 70–80+ mph top speed at a price that undercuts the established names.',
      'That combination sounds too good, so here is the honest picture: what the Sigma MX delivers, what you give up versus a Sur-Ron, and who should actually buy one. The full range is on the [Altis brand page](/brands/altis/).',
    ],
    sections: [
      { h2: 'Altis Sigma MX specs and price', paras: [
        'The Sigma runs a 98V/35Ah Samsung 50S pack and a 22–25 kW motor, for a top speed of 70–80+ mph depending on variant, gearing and rider weight. It is offered in a Standard 19"/19" setup and the MX with 19"/16" wheels. US pricing starts around $3,999 as an estimate, subject to import tariff conditions.',
        'The higher system voltage is the headline: more volts means the motor can make power more efficiently at speed, which is how a lightweight bike hits 70+ mph. The Sigma is off-road and OHV use only — not street legal — and California riders follow Vehicle Code Section 436.1.',
      ] },
      { h2: 'What you give up versus a Sur-Ron', paras: [
        'The Sigma’s weak points are the ones you would expect from a newer brand: a much thinner aftermarket, fewer dealers who know the bike, and softer resale value. If something breaks, parts are harder to source than for a Sur-Ron, where almost every component has an OEM and an aftermarket option.',
        'It is also a genuinely fast bike, which makes it an experienced-rider machine. The 70–80+ mph potential is not something a beginner should be near, and the ride modes that tame it are less refined than Sur-Ron’s.',
      ] },
      { h2: 'Sigma MX vs Sur-Ron Ultra Bee HP', paras: [
        'On paper the Sigma is faster than the 74V [Ultra Bee HP](/product/sur-ron-ultra-bee-hp/) and costs less. The Ultra Bee counters with the deepest aftermarket in the class, wide dealer support, stronger resale and more polished electronics.',
        'Choose the Sigma for outright performance per dollar if you are an experienced rider comfortable with a smaller support ecosystem. Choose the Ultra Bee if you want the bike you can get parts and help for anywhere, and plan to keep or upgrade it for years.',
      ] },
      { h2: 'Who should buy the Sigma MX', paras: [
        'The Sigma MX suits experienced adult riders who want maximum speed and power for the money, ride private land or open OHV areas, and are comfortable being an early adopter on a less-established platform.',
        'If you want your first electric dirt bike, or you value a proven aftermarket and resale, a Sur-Ron or Talaria is the safer choice. Contact us to confirm current US Sigma stock, variant availability and lead time before ordering.',
      ] },
    ],
    faqs: [
      { q: 'How fast does the Altis Sigma go?', a: 'The Altis Sigma reaches 70–80+ mph depending on variant, gearing and rider weight, driven by a 98V/35Ah Samsung 50S pack and 22–25 kW output. That makes it one of the fastest bikes in its price class and firmly an experienced-rider machine.' },
      { q: 'Is the Altis Sigma reliable?', a: 'The hardware — Samsung cells, a high-voltage system — is capable, but Altis has a much thinner aftermarket and dealer network than Sur-Ron or Talaria, so parts and support are harder to source if something goes wrong.' },
      { q: 'Altis Sigma or Sur-Ron Ultra Bee?', a: 'The Sigma is faster on paper and cheaper; the Ultra Bee has the far deeper aftermarket, wider support and stronger resale. Choose the Sigma for performance per dollar, the Ultra Bee for the ecosystem.' },
    ],
    cta: { text: 'See the Altis Sigma', href: '/product/altis-sigma/' },
  },
  {
    slug: 'can-you-build-electric-dirt-bike-1000',
    metaTitle: 'Build an Electric Dirt Bike for $1,000?',
    title: 'Can You Build an Electric Dirt Bike for $1,000?',
    date: '2026-09-03',
    primaryKw: 'can you build an electric dirt bike with 1k',
    metaDesc: 'Can you build an electric dirt bike for $1,000? The honest answer, what a DIY build actually costs and risks, and the cheaper safe alternatives.',
    excerpt: 'The idea is everywhere on YouTube. Here is what a $1,000 DIY electric dirt bike build actually involves — and why most people should not.',
    intro: [
      'Search "cheap electric dirt bike build" and you will find dozens of videos promising a Sur-Ron-style machine for a fraction of the price. The question we get asked is whether it is real: can you genuinely build a capable electric dirt bike for around $1,000?',
      'The honest answer is "sort of, and probably not the way you are imagining." Here is what a budget build actually costs, what it involves, and the cheaper off-the-shelf options if you want a bike rather than a project. If price is the priority, start with our [cheap electric dirt bikes](/shop/cheap-electric-dirt-bikes/) category.',
    ],
    sections: [
      { h2: 'What a $1,000 build really costs', paras: [
        'A basic build starts with a donor frame or a hardtail mountain-bike-style chassis, a mid-drive motor kit, a controller, a throttle and a battery. The motor and controller can be had for a few hundred dollars; the battery is where budgets break. A pack with enough capacity and current delivery to feel like a dirt bike rather than an e-bike is rarely under $600–$900 on its own.',
        'By the time you have added brakes worth trusting, tyres, a seat, wiring and the inevitable replacement parts for things that break during assembly, most "$1,000" builds land closer to $1,500–$2,500 — and that is before your time.',
      ] },
      { h2: 'The parts that matter — and the ones that bite', paras: [
        'The battery and the brakes are not places to save money. A cheap pack can sag under load, overheat, or in the worst case fail unsafely; cheap brakes on a bike that does 40 mph are a genuine hazard. These are the components where a budget build most often goes wrong.',
        'Frame strength is the other one. A bicycle frame is not designed for the sustained torque and jump loads of a dirt bike, and DIY builds on light frames crack. A purpose-built electric dirt bike has a frame engineered for the job.',
      ] },
      { h2: 'When a build makes sense', paras: [
        'A DIY build makes sense if the building is the point — if you enjoy the fabrication and wiring, you have the tools and the space, and you are treating it as a hobby project rather than a cost-saving exercise. Plenty of people build excellent bikes this way.',
        'It does not make sense as a way to get a reliable, safe bike cheaply. The time, the risk and the true parts cost usually add up to more than a used entry bike, with none of the warranty or support.',
      ] },
      { h2: 'The cheaper off-the-shelf alternatives', paras: [
        'If your budget is genuinely around $1,000, the honest options are a used lightweight bike, or a new sealed-lead-acid bike like a [Razor MX650](/product/razor-mx650/) or [MX350](/product/razor-mx350/) — simple, safe, and covered by a warranty, though modest on speed and run time.',
        'Stretch to $3,000–$3,700 and you are into a new [Talaria Sting MX3](/product/talaria-sting-mx3/) or [Sur-Ron Hyper Bee](/product/sur-ron-hyper-bee/) — real lithium performance bikes with a warranty, parts availability and no assembly risk. That is where most first-time buyers should be looking.',
      ] },
    ],
    faqs: [
      { q: 'Can you really build an electric dirt bike for $1,000?', a: 'A very basic build is possible, but most "$1,000" builds end up nearer $1,500–$2,500 once you include a battery capable of real dirt-bike performance, trustworthy brakes and replacement parts — and that is before your time.' },
      { q: 'Is a DIY electric dirt bike safe?', a: 'It can be if the battery, brakes and frame are chosen carefully, but these are exactly the components budget builds compromise on. A purpose-built bike has an engineered frame and matched components with a warranty behind them.' },
      { q: 'What is the cheapest new electric dirt bike worth buying?', a: 'For very low budgets, a Razor Dirt Rocket from $229 is simple and safe if modest. For a real lithium performance bike, the Talaria Sting MX3 and Sur-Ron Hyper Bee start around $3,390–$3,699 with a warranty and parts support.' },
    ],
    cta: { text: 'Shop cheap electric dirt bikes', href: '/shop/cheap-electric-dirt-bikes/' },
  },
  {
    slug: 'pink-electric-dirt-bike',
    metaTitle: 'Pink Electric Dirt Bike: Best Options 2026',
    title: 'Pink Electric Dirt Bike: Best Options for Girls in 2026',
    date: '2026-09-05',
    primaryKw: 'pink electric dirt bike',
    metaDesc: 'Looking for a pink electric dirt bike? The best options by age from STACYC and Razor, plus how to add pink graphics to any bike. 2026 guide.',
    excerpt: 'Pink electric dirt bikes for kids and teens — the models that come in pink, and how to make any bike pink with a graphics kit.',
    intro: [
      'A pink electric dirt bike is one of the most common requests we get from parents shopping for a daughter who wants to ride. The good news is there are genuine factory options, and for any bike that does not come in pink, a graphics kit turns it into one for well under $200.',
      'Here are the best pink or pink-available electric dirt bikes by age, plus the graphics route for everything else. For the full kids lineup, see the [youth & kids category](/shop/youth-electric-dirt-bikes/).',
    ],
    sections: [
      { h2: 'Pink bikes for the youngest riders (ages 3–7)', paras: [
        'STACYC electric balance bikes are the standard first bike for ages 3–7, and pink and purple colourways come and go through the range. A [STACYC 16eDRIVE](/product/stacyc-16e-drive/) suits roughly ages 4–7 with a brushless motor and three power modes, and it is the bike we most often recommend as a first ride.',
        'Availability of specific colours changes by model year and batch, so contact us to check what pink or purple stock we can source before you order.',
      ] },
      { h2: 'Pink bikes for older kids (ages 7–13)', paras: [
        'The Razor Dirt Rocket range is the affordable step up, and Razor has offered pink versions of several models over the years. The [Razor MX350](/product/razor-mx350/) suits roughly ages 10–13 at around 14 mph, and the smaller [MX125](/product/razor-mx125/) fits ages 7–10. These are simple sealed-lead-acid bikes — modest speeds and run times, but a safe and inexpensive way to start.',
        'For a rider ready for a lithium bike, the performance models mostly ship in black or brand colours, which is where a graphics kit comes in.',
      ] },
      { h2: 'Make any bike pink with a graphics kit', paras: [
        'Every performance bike we sell — Sur-Ron, Talaria, KTM youth models — can be personalised with a stick-on graphics kit, and pink is one of the most popular finishes. A full kit runs roughly $100–$180, goes on in an afternoon, and is fully removable if resale matters later.',
        'Browse the [graphics kits](/parts-accessories/graphics-kits/) range for options that fit specific models. This is the route we recommend for any rider who wants both real performance and a pink bike.',
      ] },
      { h2: 'Choosing on fit, not just colour', paras: [
        'Colour is the fun part, but the bike still has to fit. Match the model to the rider’s age, height and confidence — a bike they can flat-foot at a stop and control at low speed — rather than buying up a size for them to "grow into." Our [best electric dirt bikes for kids guide](/guides/best-electric-dirt-bikes-for-kids/) walks through sizing by age.',
        'Whatever the bike, a properly fitted helmet and full protective gear are non-negotiable for a young rider. All of these bikes are off-road use only.',
      ] },
    ],
    faqs: [
      { q: 'Do electric dirt bikes come in pink?', a: 'Some do from the factory — STACYC and Razor have offered pink and purple colourways on several models, though availability changes by batch. Any other bike can be made pink with a removable graphics kit for roughly $100–$180.' },
      { q: 'What is the best pink electric dirt bike for a young child?', a: 'A STACYC electric balance bike (roughly ages 3–7) is the standard first bike, with pink and purple colourways appearing through the range. The 16eDRIVE suits ages 4–7 with three power modes.' },
      { q: 'Can you put a pink graphics kit on a Sur-Ron or Talaria?', a: 'Yes. Stick-on graphics kits are available for every performance bike we sell, cost around $100–$180, go on in an afternoon and are fully removable. It is the usual way to get a pink lithium performance bike.' },
    ],
    cta: { text: 'Shop youth & kids electric dirt bikes', href: '/shop/youth-electric-dirt-bikes/' },
  },
  {
    slug: 'sur-ron-light-bee-x-mods',
    metaTitle: 'Sur-Ron Light Bee X Mods & Upgrades',
    title: 'Sur-Ron Mods: The Best Upgrades for the Light Bee X',
    date: '2026-09-07',
    primaryKw: 'surron mods',
    metaDesc: 'The best Sur-Ron Light Bee X mods and upgrades, in the order that makes sense: suspension, brakes, battery, controller and ergonomics.',
    excerpt: 'The Light Bee X has the deepest aftermarket of any electric dirt bike. Here are the upgrades worth doing, in the order to do them.',
    intro: [
      'The [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) is bought as much for what it can become as for what it is out of the crate. Its aftermarket is deeper than any other electric dirt bike, and a well-chosen set of upgrades transforms it — but the order you do them in matters, and some popular mods should wait.',
      'Here is our recommended upgrade path, from the changes that improve every ride to the big-ticket performance parts. For parts that fit, see [parts & upgrades](/parts-accessories/parts-upgrades/) and [batteries & chargers](/parts-accessories/batteries-chargers/).',
    ],
    sections: [
      { h2: 'First: suspension and brakes', paras: [
        'The stock Light Bee suspension and brakes are the components most riders outgrow first, and they are the upgrades that make the bike safer and more enjoyable immediately. Better fork internals or a full aftermarket fork, a rear shock with proper adjustment, and upgraded brake pads or a larger rotor are the changes we recommend before anything else.',
        'These are not glamorous mods, but they are the ones that pay back every single ride and let you use the power the bike already has.',
      ] },
      { h2: 'Second: ergonomics and contact points', paras: [
        'Bar risers, a taller or firmer seat, wider footpegs and better grips cost relatively little and dramatically change how the bike fits — especially for taller adults, since the stock Light Bee is compact. Getting the riding position right also reduces fatigue on longer rides.',
        'Tyres are part of this too: a proper dirt tyre in the right compound for your terrain transforms grip and confidence far more cheaply than any electronic upgrade.',
      ] },
      { h2: 'Third: battery', paras: [
        'A bigger or higher-output battery is the upgrade that adds both range and, on many packs, more sustained power. Options from Chi Battery Systems, eWatt and EBMX range from a straight capacity increase to a full high-voltage conversion. The [batteries & chargers](/parts-accessories/batteries-chargers/) range covers what fits the Light Bee X.',
        'Do this after suspension and brakes — a faster bike on stock suspension is less fun and less safe than a stock-power bike that handles well.',
      ] },
      { h2: 'Fourth: controller and motor', paras: [
        'An aftermarket controller (and, at the top end, a motor swap) unlocks the biggest power gains, and it is where the Light Bee starts to genuinely outrun an [Ultra Bee HP](/product/sur-ron-ultra-bee-hp/). This is also where you take on the most risk: more power stresses every other component, warranties are affected, and setup matters.',
        'Save this for last, do it when the rest of the bike is ready for it, and be honest about whether you have outgrown the platform — at some point a bigger bike is the better answer than a heavily modded small one.',
      ] },
    ],
    faqs: [
      { q: 'What is the first Sur-Ron mod I should do?', a: 'Suspension and brakes. The stock Light Bee X components are what most riders outgrow first, and upgrading them makes the bike safer and better on every ride before you add any power.' },
      { q: 'Does modding a Sur-Ron void the warranty?', a: 'Performance modifications — especially controller, motor and battery changes — can affect warranty coverage on the affected components. Check with us before major electrical upgrades so you understand what stays covered.' },
      { q: 'Should I mod a Light Bee X or buy an Ultra Bee?', a: 'If you want more suspension travel, range and a full-size feel, the Ultra Bee HP is the cleaner answer than heavily modding a Light Bee. Mod the Light Bee if you value its low weight and want to keep it nimble.' },
    ],
    cta: { text: 'Shop Sur-Ron parts & upgrades', href: '/parts-accessories/parts-upgrades/' },
  },
  {
    slug: 'gasgas-mc-e5-vs-ktm-sx-e5',
    metaTitle: 'GasGas MC-E 5 vs KTM SX-E 5',
    title: 'GasGas MC-E 5 vs KTM SX-E 5: Which Kids MX Bike Wins?',
    date: '2026-09-08',
    primaryKw: 'gasgas electric bike',
    metaDesc: 'GasGas MC-E 5 vs KTM SX-E 5 compared: same Austrian group, same 5kW platform, same price. What actually differs and how to choose.',
    excerpt: 'They share an engine, a frame and a price. Here is what genuinely separates the GasGas MC-E 5 and the KTM SX-E 5 for a young racer.',
    intro: [
      'The [GasGas MC-E 5](/product/gasgas-mc-e-5/) and the [KTM SX-E 5](/product/ktm-sx-e-5/) are the two serious youth electric motocross bikes for riders roughly aged 4–12, and they come from the same Austrian group. They share the core 5 kW water-cooled platform, the frame generation and, typically, the price. So what actually separates them?',
      'Here is the honest comparison for a parent choosing between them. Both are in the [youth & kids category](/shop/youth-electric-dirt-bikes/).',
    ],
    sections: [
      { h2: 'What they share', paras: [
        'Both bikes use the same 5 kW water-cooled motor, the same 2025-generation frame, adjustable seat height and selectable ride modes, and both suit riders roughly 4–12 who are already confident on a smaller machine. On the track, a rider would be hard-pressed to tell them apart blindfolded.',
        'Pricing is essentially identical — both land around $5,449 as an estimate, subject to import tariff conditions. These are genuine competition-capable youth MX bikes, not toys, and both are off-road use only.',
      ] },
      { h2: 'What actually differs', paras: [
        'The meaningful differences are bodywork, graphics and colour. KTM runs its familiar orange; GasGas runs red with its own plastics profile. Some riders and families have a strong brand preference — a young racer who idolises a particular factory rider will care which badge is on the tank.',
        'Dealer support and parts availability can vary by region, so in practice the tie-breaker is often which brand your local track and riding community leans toward, and which one we can get to you fastest.',
      ] },
      { h2: 'How to choose', paras: [
        'Buy whichever has better availability when you order, whichever your rider prefers the look of, and whichever fits your local support network best. There is no performance reason to pick one over the other.',
        'If your rider is younger or newer, the smaller [KTM SX-E 3](/product/ktm-sx-e-3/) or [GasGas MC-E 2](/product/gasgas-mc-e-2/) may be the better fit — going up a size too early makes a bike harder to learn on. Our [best electric dirt bikes for kids guide](/guides/best-electric-dirt-bikes-for-kids/) covers sizing by age.',
      ] },
      { h2: 'Where these sit against STACYC and Razor', paras: [
        'The MC-E 5 and SX-E 5 are a big step up in price and capability from a [STACYC](/brands/stacyc/) balance bike or a Razor Dirt Rocket. They are for kids who are already riding confidently and want to race or ride a real MX track.',
        'A child still learning balance and throttle control is better served — and safer — on a STACYC or an entry Razor first, then moving up to one of these when the skills are there.',
      ] },
    ],
    faqs: [
      { q: 'Is the GasGas MC-E 5 the same as the KTM SX-E 5?', a: 'Very nearly. They share the 5 kW water-cooled motor, the frame generation, adjustable settings and the price. The meaningful differences are bodywork, graphics and colour — orange for KTM, red for GasGas.' },
      { q: 'What age is the MC-E 5 / SX-E 5 for?', a: 'Both suit riders roughly 4 to 12, thanks to adjustable seat height and selectable ride modes. They are competition-capable youth motocross bikes, best for a rider already confident on a smaller machine.' },
      { q: 'GasGas or KTM — which should I buy?', a: 'There is no performance difference. Choose on availability, which colour your rider prefers, and which brand your local track and dealer network supports better.' },
    ],
    cta: { text: 'Shop youth electric motocross bikes', href: '/shop/youth-electric-dirt-bikes/' },
  },
  {
    slug: 'talaria-mx3-vs-sur-ron-light-bee-x',
    title: 'Talaria MX3 vs Sur-Ron Light Bee X: Budget Showdown',
    metaTitle: 'Talaria MX3 vs Sur-Ron Light Bee X',
    date: '2026-12-25',
    primaryKw: 'talaria mx3',
    metaDesc: 'Talaria MX3 vs Sur-Ron Light Bee X compared by a dealer that sells both. Price, specs, aftermarket and which is the smarter buy for the money.',
    excerpt: 'The Talaria MX3 undercuts the Sur-Ron Light Bee X by over a thousand dollars. Here is what that price difference buys — and what it does not.',
    intro: [
      'The [Talaria Sting MX3](/brands/talaria/) is the cheapest way into the lightweight electric dirt bike class from a major brand, undercutting the [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) by well over $1,000. At that gap, the question is not whether the MX3 is good — it is — but whether the Sur-Ron justifies the premium.',
      'We sell both brands and have no reason to push you toward either. This is the honest comparison by price, specs, aftermarket and real-world riding.',
    ],
    sections: [
      { h2: 'Price and what you get', paras: [
        'The Talaria MX3 enters the class at roughly $3,390 — the lowest price from either brand for a full-size electric dirt bike. For that money you get a 60V system, around 6 kW peak, and a top speed in the mid-40s. The Sur-Ron Light Bee X runs $4,999 and delivers 10 kW peak, 72V/35Ah and 47 mph.',
        'On sticker price alone, the Talaria wins easily. But the Sur-Ron packs a bigger battery and more power for the premium, and both bikes are still off-road / OHV use only. Prices are estimates and may change due to import tariff conditions.',
      ] },
      { h2: 'Aftermarket and upgrades', paras: [
        'This is where the gap is real. The [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) sits at the centre of the deepest parts ecosystem in the electric dirt bike world — batteries from Chi, eWatt and DHS, EBMX controllers, aftermarket suspension, plastics, wheels and more. If you plan to modify, that depth is worth real money.',
        'The Talaria MX3 has a growing but smaller aftermarket. It is a better ride-it-as-it-comes machine than a project platform. If you just want a fun, capable trail bike and do not plan to swap batteries or controllers, that is not a problem.',
      ] },
      { h2: 'Ride feel and who each suits', paras: [
        'The MX3 is slightly lighter and simpler, which newer riders appreciate. The Light Bee X has the more refined suspension and motor tune, which experienced riders notice on longer or harder rides.',
        'If this is your first electric dirt bike and budget matters, the Talaria gets you riding for less. If you have ridden before and care about the deeper ownership experience, the Sur-Ron\'s premium makes sense. Both are strong choices in a class that did not exist five years ago.',
      ] },
      { h2: 'Resale value', paras: [
        'The Sur-Ron Light Bee X holds its value better than any bike in the class, thanks to deep demand and that aftermarket. A used MX3 sells for less, but it also costs less new — the percentage loss can be similar. Factor in what you plan to do in two or three years when you compare the prices.',
      ] },
    ],
    faqs: [
      { q: 'Is the Talaria MX3 as good as a Sur-Ron?', a: 'It is a capable bike that gets you riding for considerably less money. The Sur-Ron Light Bee X is more refined, more powerful and has a far deeper aftermarket, but the MX3 is not trying to be the same bike — it is the budget entry and does that well.' },
      { q: 'How fast is the Talaria MX3?', a: 'Around 45 mph from its 60V system and roughly 6 kW peak motor. That is a few mph under the Sur-Ron Light Bee X in stock form, but fast enough for most trail riding.' },
      { q: 'Can you upgrade the Talaria MX3?', a: 'The aftermarket is growing, but the selection of batteries, controllers and bolt-on parts is much smaller than the Sur-Ron\'s. Buy the MX3 for what it does out of the box, not as a project platform.' },
    ],
    cta: { text: 'Compare Talaria bikes', href: '/brands/talaria/' },
  },
  {
    slug: 'e-ride-pro-mini-review',
    title: 'E-Ride Pro Mini Review: The Best Electric Pit Bike in 2026?',
    metaTitle: 'E-Ride Pro Mini Review 2026',
    date: '2026-12-25',
    primaryKw: 'e ride pro mini',
    metaDesc: 'E-Ride Pro Mini review — specs, price, ride feel and who it suits. An honest look at the compact electric pit bike from a US dealer that stocks it.',
    excerpt: 'The E-Ride Pro Mini packs surprising power into a compact frame. Here is our honest review from a dealer that sells the full E-Ride Pro range.',
    intro: [
      'The E-Ride Pro Mini is one of the more interesting bikes in the electric pit bike class — compact, lightweight, and priced to get riders on the dirt without a four-figure stretch. It sits below the full-size [E-Ride Pro SS](/product/e-ride-pro-ss/) and [E-Ride Pro SR](/product/e-ride-pro-sr/) in the range, targeting a different rider entirely.',
      'We stock the full [E-Ride Pro](/brands/e-ride-pro/) range. This is an honest look at what the Mini does, who it suits, and where it falls short.',
    ],
    sections: [
      { h2: 'Specs and what they mean in practice', paras: [
        'The Mini runs a smaller motor and battery than its full-size siblings, keeping weight down and price accessible. That trade-off is deliberate — this is a pit bike, not a trail bike. It is built for short, fun sessions on a track or in a yard, not 20-mile trail runs.',
        'Top speed sits in the mid-30s, which is plenty for the compact wheelbase. Riders who want 50+ mph need the full-size [E-Ride Pro SS](/product/e-ride-pro-ss/) or the flagship [E-Ride Pro SR](/product/e-ride-pro-sr/).',
      ] },
      { h2: 'Who the Mini is for', paras: [
        'Teenagers stepping up from a Razor, adults who want a fun pit bike for the paddock or compound, and riders who need something small enough to toss in a truck bed. It is not a first bike for a small child — the [STACYC](/brands/stacyc/) range or [Razor MX350](/product/razor-mx350/) serve that audience better.',
        'If you ride mainly on a small private track or use a pit bike around an event paddock, the Mini is easy to recommend. If you need range, top speed or full-size ergonomics, look at the rest of the [E-Ride Pro](/brands/e-ride-pro/) lineup instead.',
      ] },
      { h2: 'Build quality and ride feel', paras: [
        'The frame is solid, the suspension is basic but adequate for pit-bike duty, and the brakes stop it cleanly. It is not trying to compete with the [Altis Delta](/product/altis-delta/) on power or spec, but it feels planted and fun at the speed it is designed for.',
        'Electric pit bikes reward short, intense sessions — no warm-up, no noise, no fumes. That changes how and where you ride, and the Mini makes the most of it.',
      ] },
      { h2: 'Value compared to alternatives', paras: [
        'Against the [Altis Delta](/product/altis-delta/) at $2,799 and the [Sur-Ron Hyper Bee](/product/sur-ron-hyper-bee/) at $3,699, the Mini sits at a lower price point targeting a less performance-focused rider. If raw speed matters, those bikes win. If a compact, affordable pit bike that just works is the goal, the Mini earns its place in the range. All bikes are off-road / OHV use only. Prices are estimates and may change due to import tariff conditions.',
      ] },
    ],
    faqs: [
      { q: 'How fast is the E-Ride Pro Mini?', a: 'Mid-30s mph, which is appropriate for a compact pit bike. If you need more speed, the full-size E-Ride Pro SS delivers 60 mph.' },
      { q: 'Is the E-Ride Pro Mini good for kids?', a: 'It suits teenagers and smaller adults, but younger children are better served by a STACYC balance bike or a Razor Dirt Rocket, which are designed for lower speeds and lighter riders.' },
      { q: 'What is the range of the E-Ride Pro Mini?', a: 'Enough for typical pit-bike sessions of 30-60 minutes of riding. It is designed for short, fun bursts, not extended trail runs.' },
    ],
    cta: { text: 'Shop the E-Ride Pro range', href: '/brands/e-ride-pro/' },
  },
  {
    slug: 'sur-ron-battery-upgrade-guide',
    title: 'Sur-Ron Battery Upgrade Guide: 60V vs 72V Explained',
    metaTitle: 'Sur-Ron Battery Upgrade: 60V vs 72V',
    date: '2026-12-25',
    primaryKw: 'surron battery',
    metaDesc: 'Sur-Ron battery upgrade guide — 60V vs 72V packs explained with range, speed, cost and compatibility. Honest advice from an authorized US dealer.',
    excerpt: 'Upgrading the Sur-Ron battery is the single biggest performance change you can make. Here is what to know before you spend.',
    intro: [
      'The battery is the heart of any [Sur-Ron](/brands/sur-ron/), and upgrading it is the single biggest performance change you can make — more range, more speed, and often better power delivery. But the choice between 60V and 72V packs is not as simple as "more volts is better."',
      'This guide covers what each voltage means in practice, the brands worth looking at, compatibility with your bike, and the realistic costs — from a dealer that sells both Sur-Ron bikes and aftermarket upgrade packs. For OEM replacement batteries, see our [batteries & chargers](/parts-accessories/batteries-chargers/) range.',
    ],
    sections: [
      { h2: 'Stock battery: what you are starting with', paras: [
        'The [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) ships with a 72V/35Ah pack. The older Light Bee S shipped with a 60V/32Ah pack. The [Ultra Bee HP](/product/sur-ron-ultra-bee-hp/) carries a 74V/60Ah pack that is larger and not interchangeable with Light Bee packs without modification.',
        'If you have a Light Bee X, your stock battery is already 72V. The common upgrade path is a higher-capacity 72V pack — more amp-hours for more range and sustained power — rather than changing voltage.',
      ] },
      { h2: '60V vs 72V: what changes', paras: [
        'Higher voltage means more potential speed and snappier throttle response. A 72V pack on a bike originally specced for 60V can add 5-10 mph of top speed and noticeably sharper acceleration, depending on the controller.',
        'The trade-off: a 72V pack on a 60V-specced controller works, but only some of the extra voltage reaches the motor. To unlock the full benefit, riders often pair a 72V battery with an aftermarket controller — which adds cost and complexity. If you just want more range at the same voltage, a higher amp-hour 60V pack is simpler and cheaper.',
      ] },
      { h2: 'Brands to consider', paras: [
        'Chi Battery Systems, eWatt and DHS are the names you will see most. Chi packs are popular for their balance of capacity, weight and build quality. EBMX pairs controllers with matching batteries for riders chasing maximum performance. Each brand has a different approach to cell selection, BMS and warranty.',
        'Buy from a known brand with a proper BMS and warranty rather than the cheapest cells you can find. A battery failure at 50 mph is not the place to discover you saved $200.',
      ] },
      { h2: 'What it costs', paras: [
        'A quality 72V upgrade pack for the Light Bee X typically runs $1,200–$2,500 depending on capacity and brand. A matching aftermarket controller adds $400–$1,000. The total for a full battery-and-controller upgrade can approach $3,000, which is a significant investment on a $4,999 bike.',
        'For riders who want more range without the expense and complexity of a full upgrade, a second stock battery is a practical option — swap it trailside and double your ride time. We stock OEM packs in our [batteries & chargers](/parts-accessories/batteries-chargers/) section.',
      ] },
      { h2: 'Compatibility and fitment', paras: [
        'Light Bee X packs are not interchangeable with Ultra Bee packs without modification. Before ordering, confirm that the upgrade pack fits your model and year, that the connector matches or an adapter is included, and that your charger is rated for the new voltage.',
        'If you are unsure, [contact us](/contact/) and tell us your bike model and year. We will point you at the right options rather than guessing. All Sur-Ron bikes are off-road / OHV use only. Prices are estimates and may change due to import tariff conditions.',
      ] },
    ],
    faqs: [
      { q: 'Can I put a 72V battery in a 60V Sur-Ron?', a: 'Physically, yes — most 72V packs fit the Light Bee frame. The stock 60V controller will accept it but will not use the full voltage. For the full speed and power benefit, pair the 72V pack with an aftermarket controller.' },
      { q: 'How much range does a battery upgrade add?', a: 'It depends on the pack capacity, but a jump from a stock 35Ah to a 50Ah or 60Ah pack can add 30-50% more range in real-world riding. Higher capacity means more riding time before the power curve drops off.' },
      { q: 'Is a Sur-Ron battery upgrade worth it?', a: 'For riders who want meaningfully more range or more speed, yes — it is the single most impactful upgrade. For riders happy with stock performance, the money may be better spent on suspension, tyres or just more riding.' },
    ],
    cta: { text: 'Shop batteries & chargers', href: '/parts-accessories/batteries-chargers/' },
  },
  {
    slug: 'fastest-electric-dirt-bikes-2026',
    title: 'The Fastest Electric Dirt Bikes You Can Buy in 2026',
    metaTitle: 'Fastest Electric Dirt Bikes 2026',
    date: '2026-12-25',
    primaryKw: 'fastest electric dirt bikes',
    metaDesc: 'The fastest electric dirt bikes in 2026 ranked by real-world top speed — from 50mph trail bikes to 85mph full-size machines. Honest specs from a US dealer.',
    excerpt: 'From 50 mph trail bikes to 85 mph full-size machines, here are the fastest electric dirt bikes you can actually buy in 2026.',
    intro: [
      'Speed sells, but on dirt what matters is usable power — not just a number on a spec sheet. The fastest electric dirt bikes in 2026 range from lightweight 50 mph trail bikes to full-size machines that push past 80 mph, and the right one depends entirely on where and how you ride.',
      'This is our honest ranking of the fastest electric dirt bikes we sell, with real-world context for each. Prices are estimates and may change due to import tariff conditions.',
    ],
    sections: [
      { h2: 'Talaria Dragon — 70 mph', paras: [
        'The [Talaria Dragon](/product/talaria-dragon/) is the top of the Talaria range: 88V, 28 kW peak, 70 mph and an estimated 93 miles of range from a massive 58.5 Ah battery. At roughly $7,649 it offers the best range-to-speed ratio in the class. It is a full-size machine at around 220 lb, so this is not a lightweight trail bike — it is built for fast open terrain.',
      ] },
      { h2: 'Sur-Ron Storm Bee — 68 mph', paras: [
        'The [Sur-Ron Storm Bee](/product/sur-ron-storm-bee/) is a full-size electric motocross bike: 84V, 22.5 kW peak and 68 mph. At 265 lb and $8,499, it is built for closed-course racing rather than trail riding. The 55 Ah battery delivers around 75 miles of range, which is competitive for the class.',
      ] },
      { h2: 'E-Ride Pro SR — 62-70 mph', paras: [
        'The [E-Ride Pro SR](/product/e-ride-pro-sr/) is E-Ride Pro\'s flagship: 72V, 25 kW peak, and a claimed top speed of 62-70 mph depending on rider weight and mode. At $4,799 it is significantly cheaper than the Storm Bee or Dragon, with an estimated 100 miles of range from a 50 Ah battery. For the speed-per-dollar buyer, this is hard to beat.',
      ] },
      { h2: 'Talaria Sting XXX — 60 mph', paras: [
        'The [Talaria Sting XXX](/product/talaria-sting-xxx/) pushes 60 mph from a 10.5 kW motor and unique frame-spine 60V battery. At 132 lb and $6,649, it is lighter than the full-size machines above and aimed at aggressive closed-course riders who want speed without bulk.',
      ] },
      { h2: 'Segway Xaber 300 — 60 mph', paras: [
        'The [Segway Xaber 300](/product/segway-xaber-300/) is Segway\'s entry into serious electric dirt biking: 72V, 21 kW, 60 mph and Samsung 50S cells. At $5,299 and around 240 lb it is a full-size machine with the backing of Segway\'s engineering and warranty. Range sits at 62 miles.',
      ] },
      { h2: 'Sur-Ron Ultra Bee HP — 56 mph', paras: [
        'The [Sur-Ron Ultra Bee HP](/product/sur-ron-ultra-bee-hp/) runs a 21 kW HairPin motor, 74V/60Ah battery and hits 56 mph. At $6,499 and 187 lb it splits the difference between lightweight trail bike and full-size machine. The [Ultra Bee MX](/product/sur-ron-ultra-bee-mx/) variant is built for closed-course motocross.',
      ] },
      { h2: 'Full-size machines: Zero FX — 85 mph', paras: [
        'The [Zero FX](/product/zero-fx/) is in a different weight and price class at 298 lb, $12,495 and roughly 85 mph. It is a dual-sport with a 7.2 kWh battery and around 91 miles of city range. If street legality and highway-capable speed matter, it is the only option here — but it is not really a dirt bike in the traditional sense.',
      ] },
      { h2: 'Speed is not everything', paras: [
        'The bikes above are ranked by top speed, but on dirt, usable power matters more than peak mph. A 110 lb [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) at 47 mph will leave a 265 lb Storm Bee behind in tight single-track. Buy for how you ride, not just how fast you can go in a straight line.',
        'All bikes listed are off-road / OHV use only unless a street-legal path is noted on the product page. California Vehicle Code Section 436.1 applies to OHV registration in California.',
      ] },
    ],
    faqs: [
      { q: 'What is the fastest electric dirt bike?', a: 'The Zero FX reaches roughly 85 mph, but it is a 298 lb dual-sport. For a traditional dirt bike, the Talaria Dragon at 70 mph and the Sur-Ron Storm Bee at 68 mph are the fastest models in 2026.' },
      { q: 'Is a faster electric dirt bike better?', a: 'Not necessarily. On dirt, weight and handling often matter more than top speed. A lighter bike like the Sur-Ron Light Bee X at 47 mph can be more fun and more capable on tight trails than a heavier, faster machine.' },
      { q: 'How fast is a Sur-Ron Light Bee X?', a: 'Around 47 mph in stock form. It is not the fastest in the class, but its 110 lb weight makes it one of the most agile.' },
    ],
    cta: { text: 'Shop adult electric dirt bikes', href: '/shop/adult-electric-dirt-bikes/' },
  },
  {
    slug: 'mini-electric-dirt-bike-guide',
    title: 'Mini Electric Dirt Bike Buyer\'s Guide: Everything You Need to Know',
    metaTitle: 'Mini Electric Dirt Bike Guide 2026',
    date: '2026-12-25',
    primaryKw: 'mini electric dirt bike',
    metaDesc: 'Mini electric dirt bike buyer\'s guide — the best small electric dirt bikes for kids, teens and adults in 2026. Sizing, speed and honest recommendations.',
    excerpt: 'Mini electric dirt bikes range from $229 starter bikes to $3,699 high-performance machines. Here is how to pick the right one.',
    intro: [
      'Mini electric dirt bikes cover a huge range — from the [Razor MX125](/product/razor-mx125/) at $229 and 8 mph to the [Sur-Ron Hyper Bee](/product/sur-ron-hyper-bee/) at $3,699 and 50 mph. The word "mini" means different things depending on who is riding and where.',
      'This guide breaks down the mini electric dirt bike class by rider age, intended use and budget, with honest recommendations from a dealer that stocks every option listed.',
    ],
    sections: [
      { h2: 'What counts as a mini electric dirt bike?', paras: [
        'Generally, a mini is any electric dirt bike with a compact frame — either sized for kids or built as a smaller-format bike for adults. That includes kid-specific bikes like the Razor range, youth motocross bikes like the [KTM SX-E 3](/product/ktm-sx-e-3/), and compact adult bikes like the [Altis Delta](/product/altis-delta/) and [Sur-Ron Hyper Bee](/product/sur-ron-hyper-bee/).',
        'The common thread is a smaller wheelbase and lower seat height than a full-size machine, making them easier to handle at lower speeds and in tighter spaces.',
      ] },
      { h2: 'Best minis for kids under 10', paras: [
        'For younger kids, the [Razor MX125](/product/razor-mx125/) at $229 and 8 mph is the simplest entry point. It is a training-wheel-level bike that teaches throttle control safely. The [Razor MX350](/product/razor-mx350/) steps up to 14 mph for $389 and suits 10-13 year olds who have outgrown the MX125.',
        'For serious young riders, the [GasGas MC-E 2](/product/gasgas-mc-e-2/) at $2,249 and the [KTM SX-E 3](/product/ktm-sx-e-3/) at $3,649 are real motocross bikes scaled for kids. They cost more, but the build quality and adjustable modes mean a child grows with the bike. See our [best electric dirt bikes for kids guide](/guides/best-electric-dirt-bikes-for-kids/) for sizing by age.',
      ] },
      { h2: 'Best minis for teens', paras: [
        'Teenagers typically outgrow kids\' bikes quickly. The [Razor MX500](/product/razor-mx500/) at $459 is a budget option at 15 mph, but most teens are better served by a [Sur-Ron Hyper Bee](/product/sur-ron-hyper-bee/) at $3,699 or a [Talaria Sting R MX4](/product/talaria-sting-r-mx4/) at $3,735 — real trail bikes that happen to be compact and lightweight.',
        'Our [best electric dirt bikes for teens guide](/guides/best-electric-dirt-bikes-for-teens/) covers more options by age and skill level.',
      ] },
      { h2: 'Best minis for adults', paras: [
        'Adults looking for a compact electric dirt bike typically want either a pit bike or a lightweight trail bike. The [Altis Delta](/product/altis-delta/) at $2,799 delivers 62 mph and 13 kW in a pit-bike form factor. The [Sur-Ron Hyper Bee](/product/sur-ron-hyper-bee/) at 86 lb and 50 mph is the lightest Sur-Ron made — a true mini trail bike.',
        'If you want something between a pit bike and a full-size machine, the [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) at 110 lb sits in the sweet spot. It is compact enough to toss in a truck bed but fast enough at 47 mph for real trail riding.',
      ] },
      { h2: 'What to check before buying', paras: [
        'Match the bike to the rider, not the other way around. Check seat height against the rider\'s inseam, weight capacity against the rider\'s weight, and top speed against the rider\'s experience. A bike that is too fast is dangerous; a bike that is too slow gets outgrown in months.',
        'All bikes listed are off-road / OHV use only. Prices are estimates and may change due to import tariff conditions.',
      ] },
    ],
    faqs: [
      { q: 'What is the best mini electric dirt bike for a 10 year old?', a: 'The Razor MX350 at $389 is the most popular entry. For a child who is already riding confidently, the GasGas MC-E 2 or KTM SX-E 3 are real motocross bikes scaled for young riders.' },
      { q: 'How fast do mini electric dirt bikes go?', a: 'From 8 mph for a Razor MX125 to 62 mph for the Altis Delta. Speed depends on the class — kids\' bikes are intentionally limited, while adult minis can be as fast as a full-size machine.' },
      { q: 'Are mini electric dirt bikes street legal?', a: 'No. Mini electric dirt bikes are sold for off-road, private-land or OHV use only. None of the models in this guide have a street-legal path.' },
    ],
    cta: { text: 'Shop all electric dirt bikes', href: '/shop/' },
  },
  {
    slug: 'how-much-do-electric-dirt-bikes-cost',
    title: 'How Much Do Electric Dirt Bikes Cost? Full 2026 Price Guide',
    metaTitle: 'Electric Dirt Bike Prices 2026',
    date: '2026-12-25',
    primaryKw: 'how much are electric dirt bikes',
    metaDesc: 'How much do electric dirt bikes cost in 2026? From $229 kids\' bikes to $12,495 dual-sports — a full price breakdown by category from a US dealer.',
    excerpt: 'Electric dirt bike prices range from $229 to $12,495. Here is what every price bracket buys you in 2026.',
    intro: [
      'Electric dirt bike prices run from a [Razor MX125](/product/razor-mx125/) at $229 to a [Zero FX](/product/zero-fx/) at $12,495. That is a huge range, and the right budget depends on who is riding, where, and how seriously. This guide breaks the market down by price bracket so you know exactly what your money buys.',
      'All prices are estimates and may change due to import tariff conditions. We list what we actually sell — no imaginary bikes or best-case discounts.',
    ],
    sections: [
      { h2: 'Under $500: kids\' starter bikes', paras: [
        'The [Razor MX125](/product/razor-mx125/) at $229 and [Razor MX350](/product/razor-mx350/) at $389 are the entry point. These are kids\' bikes with 8-14 mph top speeds and lead-acid batteries that give 30-40 minutes of riding. They are toys in the best sense — simple, fun, and disposable when outgrown.',
        'The [Razor MX500](/product/razor-mx500/) at $459 is the top of the Razor range at 15 mph and 36V. Good for older kids who are not ready for a real motocross bike.',
      ] },
      { h2: '$2,000–$4,000: serious youth and entry adult', paras: [
        'This bracket is where real performance starts. The [GasGas MC-E 2](/product/gasgas-mc-e-2/) at $2,249 and [Altis Delta](/product/altis-delta/) at $2,799 open the range. The [Talaria Sting R MX4](/product/talaria-sting-r-mx4/) at $3,735, the [Sur-Ron Hyper Bee](/product/sur-ron-hyper-bee/) at $3,699 and the [KTM SX-E 3](/product/ktm-sx-e-3/) at $3,649 all sit here.',
        'At this price you get lithium batteries, real suspension, 40-55 mph top speeds on the adult bikes, and build quality that lasts years rather than months. For most riders, this bracket represents the best value in electric dirt biking.',
      ] },
      { h2: '$4,000–$7,000: mid-range adult', paras: [
        'The core of the adult market. The [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) at $4,999 is the benchmark, with the [Talaria Sting MX5 Pro](/product/talaria-sting-mx5-pro/) at $4,800 and [Segway Xaber 300](/product/segway-xaber-300/) at $5,299 competing for the same buyer. The [Sur-Ron Ultra Bee HP](/product/sur-ron-ultra-bee-hp/) at $6,499 and [Talaria Sting XXX](/product/talaria-sting-xxx/) at $6,649 top this bracket.',
        'These bikes offer 47-60 mph, 40-62 miles of range, and the choice between lightweight agility and full-size power.',
      ] },
      { h2: '$7,000–$12,500: performance and premium', paras: [
        'The [Talaria Dragon](/product/talaria-dragon/) at $7,649, [Sur-Ron Storm Bee](/product/sur-ron-storm-bee/) at $8,499, [Stark Varg MX](/product/stark-varg-mx/) starting at $10,490 and [Zero FX](/product/zero-fx/) at $12,495 occupy this space. These are full-size machines with 68-85 mph top speeds and serious range.',
        'At this price you are comparing with used gas motocross bikes, and the electric argument shifts from novelty to genuine capability.',
      ] },
      { h2: 'What is the best value?', paras: [
        'For kids, the [Razor MX350](/product/razor-mx350/) at $389 is unbeatable. For adults, the $3,500-$5,000 bracket — the Talaria MX4, Sur-Ron Light Bee X and E-Ride Pro SS — offers the most riding per dollar. Beyond $7,000 you are paying for race-spec performance that most trail riders will never use.',
        'Most bikes in every bracket are off-road / OHV use only. Visit our [cheap electric dirt bikes](/shop/cheap-electric-dirt-bikes/) category for every model under $3,000.',
      ] },
    ],
    faqs: [
      { q: 'What is the cheapest electric dirt bike?', a: 'The Razor MX125 at $229. For an adult bike, the Altis Delta at $2,799 and Talaria MX3 are the cheapest options with real performance.' },
      { q: 'Are electric dirt bikes more expensive than gas?', a: 'Up front, often yes — especially in the $5,000-$10,000 adult class. But running costs are far lower: no fuel, no oil changes, and minimal maintenance. Over a few years the total cost of ownership narrows significantly.' },
      { q: 'Do electric dirt bikes hold their value?', a: 'The strongest brands do. Sur-Ron resale is particularly strong thanks to deep demand and the aftermarket. Razor bikes depreciate fast — they are outgrown rather than worn out.' },
    ],
    cta: { text: 'Shop all electric dirt bikes', href: '/shop/' },
  },
  {
    slug: 'talaria-xxx-review',
    title: 'Talaria XXX Review: Triple-X Performance Explained',
    metaTitle: 'Talaria XXX Review 2026',
    date: '2026-12-25',
    primaryKw: 'talaria xxx top speed',
    metaDesc: 'Talaria XXX review — 60 mph, 10.5 kW and a unique frame-spine battery at 132 lb. Honest specs, ride feel and who this aggressive Talaria suits.',
    excerpt: 'The Talaria Sting XXX is Talaria at its most aggressive. 60 mph, 10.5 kW and 132 lb — here is the full review.',
    intro: [
      'The [Talaria Sting XXX](/product/talaria-sting-xxx/) is not trying to be an all-rounder. It is the most aggressive bike in the [Talaria](/brands/talaria/) range — 60 mph, 10.5 kW peak, and a unique frame-spine 60V battery that keeps the weight at just 132 lb. At $6,649 it sits between the mid-range Sting models and the full-size Dragon.',
      'We sell the full Talaria range. This is our honest take on what the XXX does, who it suits, and where the limits are.',
    ],
    sections: [
      { h2: 'The frame-spine battery', paras: [
        'The defining feature of the XXX is its battery placement. Instead of a conventional box, the 60V pack runs through the frame spine, lowering the centre of gravity and improving balance. The result is a bike that feels lighter and more planted than the number on the scales suggests.',
        'The trade-off is that the battery is not easily swappable. You cannot trailside-swap packs the way you can on a [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/). Plan your rides around the range, which sits at a claimed 55 miles.',
      ] },
      { h2: 'Speed and power delivery', paras: [
        'The 10.5 kW peak motor pushes the XXX to 60 mph — faster than the [Talaria Sting R MX4](/product/talaria-sting-r-mx4/) at 53 mph and within striking distance of the [Talaria Dragon](/product/talaria-dragon/) at 70 mph. Power delivery is sharp and direct, which suits experienced riders on fast terrain.',
        'Four ride modes let you dial it back for tighter trails. In the lower modes it is manageable, but this is not a beginner\'s bike — the power comes on fast and the compact frame demands confidence.',
      ] },
      { h2: 'Who the XXX suits', paras: [
        'Aggressive riders who want speed and agility in a lightweight package. If you ride closed-course or fast open terrain and want more than a Light Bee X but do not want the weight of a Storm Bee or Dragon, the XXX fills that gap precisely.',
        'If you ride primarily tight single-track, the [Talaria Sting MX5 Pro](/product/talaria-sting-mx5-pro/) at $4,800 and 55 mph may be the smarter buy — similar performance for less money, without the aggressive edge.',
      ] },
      { h2: 'XXX vs Sur-Ron Ultra Bee', paras: [
        'The [Sur-Ron Ultra Bee HP](/product/sur-ron-ultra-bee-hp/) at $6,499 is the nearest competitor. It is heavier at 187 lb but carries a larger 74V/60Ah battery with more range. The XXX is 55 lb lighter and 4 mph faster. Choose the XXX for speed and agility, the Ultra Bee for range and the Sur-Ron aftermarket.',
        'Both are off-road / OHV use only. Prices are estimates and may change due to import tariff conditions.',
      ] },
    ],
    faqs: [
      { q: 'How fast is the Talaria XXX?', a: 'Around 60 mph from its 10.5 kW peak motor. That makes it the fastest Sting model, behind only the full-size Talaria Dragon at 70 mph.' },
      { q: 'What is the Talaria XXX battery?', a: 'A unique 60V frame-spine design that integrates the battery into the frame itself. It lowers the centre of gravity but means the battery is not easily swapped trailside.' },
      { q: 'Is the Talaria XXX good for beginners?', a: 'No. The power delivery is sharp and the compact frame demands confidence. Beginners are better served by the Talaria MX3 or MX4, which offer more forgiving power in the lower modes.' },
    ],
    cta: { text: 'Shop the Talaria XXX', href: '/product/talaria-sting-xxx/' },
  },
  {
    slug: 'how-long-does-electric-dirt-bike-battery-last',
    title: 'How Long Does an Electric Dirt Bike Battery Last?',
    metaTitle: 'Electric Dirt Bike Battery Life',
    date: '2026-12-25',
    primaryKw: 'electric dirt bike battery',
    metaDesc: 'How long does an electric dirt bike battery last? Real-world range per charge and total lifespan explained — with tips to make yours last longer.',
    excerpt: 'Electric dirt bike batteries last 1-3 hours per charge and 3-5 years total. Here is what affects both numbers and how to get the most from yours.',
    intro: [
      '"How long does the battery last?" is the first question every buyer asks, and the answer is two numbers: how long per charge (range), and how many years before you need a new pack (lifespan). Both depend on the bike, the rider, and the care.',
      'This guide covers realistic range expectations, what affects total lifespan, and the charging habits that make the biggest difference. For battery maintenance basics, see our [maintenance and battery care guide](/blog/electric-dirt-bike-maintenance-and-battery-care/).',
    ],
    sections: [
      { h2: 'Range per charge: what to expect', paras: [
        'Manufacturers quote range in ideal conditions — flat terrain, moderate speed, light rider. Real-world range is typically 60-80% of the claimed figure. A [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) claiming 40 miles will give most riders 25-35 miles of mixed trail riding.',
        'Heavier riders, steep hills, aggressive throttle use and cold weather all reduce range. The biggest factor is riding style — a rider who stays in the lower modes and rolls the throttle gently will get significantly more miles than one who rides wide open in the top mode.',
      ] },
      { h2: 'Range by bike class', paras: [
        'Kids\' bikes like the [Razor MX350](/product/razor-mx350/) give 30-40 minutes of continuous riding — enough for a backyard session. Youth motocross bikes like the [KTM SX-E 3](/product/ktm-sx-e-3/) manage about 2 hours of track riding.',
        'Adult lightweight bikes — the [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/), [Talaria Sting R MX4](/product/talaria-sting-r-mx4/) — deliver 25-50 miles depending on terrain. Full-size machines like the [Talaria Dragon](/product/talaria-dragon/) and [Zero FX](/product/zero-fx/) push 70-90+ miles in the right conditions.',
      ] },
      { h2: 'Total battery lifespan', paras: [
        'A lithium battery pack in an electric dirt bike typically lasts 500-1,000 charge cycles before capacity drops noticeably — roughly 3-5 years for a rider who charges once or twice a week. After that the pack still works, but range may be 70-80% of what it was when new.',
        'Lead-acid batteries in budget bikes like the Razor range last 1-2 years and around 200-300 cycles. They are cheaper to replace but need replacing more often.',
      ] },
      { h2: 'What shortens battery life', paras: [
        'The habits that age a pack fastest: leaving it on the charger for days, storing it fully drained or fully charged for long periods, charging immediately after a hot ride, and using a charger not rated for the pack. Avoid these and your battery will outlast the average.',
        'Heat is the silent killer. Charging or storing a pack in a hot garage during summer degrades cells faster than you would expect. A cool, dry indoor space makes a real difference over a few years.',
      ] },
      { h2: 'When to replace or upgrade', paras: [
        'If your range has dropped noticeably — say 30% or more from new — the pack is reaching end of life. At that point you can replace it with an OEM pack to restore original performance, or upgrade to a higher-capacity aftermarket pack for even more range.',
        'See our [batteries & chargers](/parts-accessories/batteries-chargers/) range for replacement and upgrade options across all brands.',
      ] },
    ],
    faqs: [
      { q: 'How far can an electric dirt bike go on one charge?', a: 'It depends on the bike. Kids\' bikes run 30-40 minutes. Adult lightweight bikes like the Sur-Ron Light Bee X manage 25-40 miles. Full-size machines can exceed 70 miles in the right conditions.' },
      { q: 'How many years does an electric dirt bike battery last?', a: 'Lithium packs typically last 3-5 years or 500-1,000 charge cycles for a regular rider. Lead-acid batteries in budget bikes last 1-2 years.' },
      { q: 'Can I replace the battery on an electric dirt bike?', a: 'Yes. Most models have replaceable battery packs. Some, like the Sur-Ron Light Bee X, also have aftermarket upgrade packs available for more range and power.' },
    ],
    cta: { text: 'Shop batteries & chargers', href: '/parts-accessories/batteries-chargers/' },
  },
  {
    slug: 'ktm-freeride-exc-review',
    title: 'KTM Freeride E-XC Review: The Full-Size Electric Trail Bike',
    metaTitle: 'KTM Freeride E-XC Review 2026',
    date: '2026-12-25',
    primaryKw: 'ktm freeride e-xc',
    metaDesc: 'KTM Freeride E-XC review — 19.2 kW, 5.5 kWh battery and WP suspension at $11,499. Honest specs and ride assessment from a US dealer.',
    excerpt: 'The KTM Freeride E-XC is a full-size electric trail bike with KTM\'s factory suspension and build quality. Here is our honest review.',
    intro: [
      'The [KTM Freeride E-XC](/product/ktm-freeride-exc/) is what happens when a major motocross manufacturer builds an electric trail bike without compromise. At $11,499 it is expensive, but it comes with 19.2 kW of power, a 5.5 kWh battery, WP XPLOR suspension and the build quality [KTM](/brands/ktm/) is known for.',
      'This is not a lightweight e-bike pretending to be a dirt bike. It is a 247 lb full-size trail machine that happens to be electric. Here is our honest assessment.',
    ],
    sections: [
      { h2: 'Power and performance', paras: [
        'The 19.2 kW motor delivers smooth, strong power that feels natural to anyone who has ridden a gas KTM. Top speed sits around 50 mph, which sounds modest next to the numbers some lighter bikes claim, but the power delivery is refined in a way that raw specs do not capture.',
        'Three ride modes let you dial the power from gentle to aggressive. In the lowest mode it is surprisingly manageable for a bike with this much motor, which makes it more versatile than the peak numbers suggest.',
      ] },
      { h2: 'Battery and range', paras: [
        'The 5.5 kWh battery delivers 2-3 hours of trail riding depending on terrain and throttle use. That is genuine usable range for a day\'s riding in most trail scenarios. The pack charges from empty in about 80 minutes on the included charger.',
        'For comparison, the [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) carries roughly a 2.5 kWh pack and the [Talaria Dragon](/product/talaria-dragon/) around 5.1 kWh. The KTM\'s battery sits at the top of the class.',
      ] },
      { h2: 'Suspension and build quality', paras: [
        'WP XPLOR 48 mm forks and a WP XPLOR PDS rear shock — the same suspension family KTM fits to its gas enduro bikes. This is not cost-engineered afterthought suspension. It handles rocks, roots and jumps the way a $11,000+ bike should.',
        'The frame, brakes and finishing are KTM-quality throughout. If you have ridden a gas KTM EXC, the Freeride feels like the same bike without the engine noise.',
      ] },
      { h2: 'Who it suits', paras: [
        'Experienced trail riders who want a factory-quality electric option without compromise. Riders stepping up from a Sur-Ron or Talaria who want a bigger, more capable machine for serious trail riding. And riders who value KTM\'s dealer network and factory support.',
        'It is not for budget-conscious buyers — the [Sur-Ron Ultra Bee HP](/product/sur-ron-ultra-bee-hp/) at $6,499 and the [Talaria Dragon](/product/talaria-dragon/) at $7,649 offer strong performance for half the price, albeit without the KTM badge and suspension.',
      ] },
      { h2: 'The price question', paras: [
        'At $11,499 the Freeride is a premium product. What you are paying for is factory WP suspension, KTM build quality, a large 5.5 kWh battery, and the support network of a major manufacturer. Whether that justifies nearly double the price of a Talaria Dragon is a personal question.',
        'If factory quality and suspension matter to you — and on rough trails they genuinely do — the Freeride earns its price. If you are primarily riding smooth trails and want value, the lighter, cheaper options in the class are hard to argue against. All bikes are off-road / OHV use only. Prices are estimates and may change due to import tariff conditions.',
      ] },
    ],
    faqs: [
      { q: 'How fast is the KTM Freeride E-XC?', a: 'Around 50 mph. The focus is on trail-riding capability rather than top speed — the power delivery and suspension are what set it apart, not the peak number.' },
      { q: 'How long does the KTM Freeride battery last?', a: 'The 5.5 kWh pack delivers 2-3 hours of trail riding. Full charge takes about 80 minutes on the included charger.' },
      { q: 'Is the KTM Freeride E-XC street legal?', a: 'No. The Freeride E-XC is an off-road / OHV bike. KTM does not currently offer a street-legal electric model in the US.' },
    ],
    cta: { text: 'Shop KTM electric dirt bikes', href: '/brands/ktm/' },
  },
  {
    slug: 'sur-ron-upgrades-complete-guide',
    title: 'Sur-Ron Upgrades: Complete Mod Guide for Light Bee X and Ultra Bee',
    metaTitle: 'Sur-Ron Upgrades & Mods Guide',
    date: '2026-12-25',
    primaryKw: 'surron upgrades',
    metaDesc: 'Complete Sur-Ron upgrade guide for the Light Bee X and Ultra Bee — batteries, controllers, suspension, tyres and more. What to buy first and what to skip.',
    excerpt: 'The Sur-Ron has the deepest aftermarket in electric dirt biking. Here is what to upgrade first, what to skip, and where the money is best spent.',
    intro: [
      'The [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) has the deepest aftermarket of any electric dirt bike. Batteries, controllers, suspension, wheels, brakes, plastics — the ecosystem rivals gas bikes that have been around for decades. The [Ultra Bee HP](/product/sur-ron-ultra-bee-hp/) is catching up. This guide covers what to upgrade first, what to skip, and where your money goes furthest.',
      'We sell both bikes and stock parts across our [parts & accessories](/parts-accessories/) range. This is the upgrade path we recommend based on what actually improves the riding experience.',
    ],
    sections: [
      { h2: 'Upgrade order: what to buy first', paras: [
        'The order matters more than the parts themselves. We recommend: tyres first, then suspension, then battery, then controller. The logic is simple — tyres and suspension improve every single ride immediately, while a battery and controller add speed and range that you need the grip and handling to use safely.',
        'Riders who jump straight to a 72V battery and EBMX controller without upgrading the suspension and tyres end up with a bike that is too fast for its chassis. Spend the first $500-$800 on rubber and damping, then chase power.',
      ] },
      { h2: 'Tyres', paras: [
        'The stock tyres on the Light Bee X are adequate, but a set of proper knobby off-road tyres transforms the bike on loose terrain. Expect to spend $80-$150 for a pair. This is the cheapest and most impactful single upgrade you can make.',
        'Match the tyre compound to your terrain — softer for hard-pack and rocks, harder for mud and sand. See our [tyres & wheels](/parts-accessories/tyres-wheels/) section for options that fit.',
      ] },
      { h2: 'Suspension', paras: [
        'The stock forks and rear shock are fine for light trail riding, but stiffer riders or more aggressive riding quickly exposes their limits. Aftermarket forks and a rear shock from a Sur-Ron specialist, or repurposed from a small motocross bike, dramatically improve confidence at speed.',
        'Budget $400-$1,200 for a meaningful suspension upgrade. This is where the riding experience jumps from "fun toy" to "genuine trail bike."',
      ] },
      { h2: 'Battery upgrades', paras: [
        'The stock 72V/35Ah pack in the Light Bee X is good for 25-35 miles. A higher-capacity pack from Chi Battery Systems, eWatt or DHS can push that to 40-60 miles and deliver more sustained power. See our [Sur-Ron battery upgrade guide](/blog/sur-ron-battery-upgrade-guide/) for the full breakdown.',
        'A second stock battery for trailside swaps is the simplest range solution if you do not want to change the electrical system. We stock replacement packs in our [batteries & chargers](/parts-accessories/batteries-chargers/) range.',
      ] },
      { h2: 'Controllers', paras: [
        'An aftermarket controller — EBMX is the most common — unlocks higher peak power, better throttle mapping and more configurable modes. Paired with a higher-capacity battery, it can push the Light Bee X well past 60 mph.',
        'This is the last upgrade in our recommended order because it only makes sense once the suspension and tyres can handle the extra speed. Budget $400-$1,000 depending on the controller.',
      ] },
      { h2: 'What to skip', paras: [
        'Aesthetic mods like custom plastics and graphics look good but add nothing to performance. Cheap eBay controllers with no brand backing are a risk at speed. And full custom builds that exceed $3,000 in parts can approach the cost of a new, faster bike — at which point stepping up to an [Ultra Bee HP](/product/sur-ron-ultra-bee-hp/) or [Talaria Dragon](/product/talaria-dragon/) makes more sense.',
        'Upgrade the bike you have until the upgrades cost more than the jump to the next bike. That is the practical ceiling for modding. Prices are estimates and may change due to import tariff conditions.',
      ] },
    ],
    faqs: [
      { q: 'What is the best first upgrade for a Sur-Ron?', a: 'Tyres. A set of proper off-road knobby tyres costs $80-$150 and transforms grip and confidence on every ride. Suspension is next.' },
      { q: 'How much does it cost to fully upgrade a Sur-Ron?', a: 'A full upgrade path — tyres, suspension, battery and controller — typically runs $2,000-$4,000 depending on brands and spec. Beyond that, stepping up to a more capable bike becomes the smarter move.' },
      { q: 'Can you upgrade a Sur-Ron Ultra Bee?', a: 'Yes. The Ultra Bee aftermarket is growing, with battery, suspension and controller options available. It is not as deep as the Light Bee X ecosystem yet, but the most impactful upgrades — tyres and suspension — are well supported.' },
    ],
    cta: { text: 'Shop Sur-Ron parts & accessories', href: '/parts-accessories/' },
  },
  {
    slug: 'how-fast-does-talaria-x3-go',
    title: 'How Fast Does the Talaria X3 Go? All Variants Tested',
    metaTitle: 'Talaria X3 Top Speed Explained',
    date: '2026-12-25',
    primaryKw: 'how fast does a talaria x3 go',
    metaDesc: 'How fast does the Talaria X3 go? Around 53 mph stock. Full breakdown of top speed, ride modes and what affects real-world speed.',
    excerpt: 'The Talaria X3 hits around 53 mph in stock form. Here is what that means in practice and what affects the number.',
    intro: [
      'The [Talaria X3](/product/talaria-x3/) is one of the most popular electric dirt bikes in the mid-range, and "how fast does it go?" is the first question every buyer asks. The short answer is around 53 mph stock. The longer answer depends on rider weight, terrain, battery charge and ride mode.',
      'Here is the full breakdown from a dealer that sells the bike and has seen real-world numbers across different conditions.',
    ],
    sections: [
      { h2: 'Stock top speed', paras: [
        'The Talaria X3 is rated at approximately 53 mph from its 8 kW peak motor and 40 Ah frame-distributed battery. That figure assumes a rider of average weight on flat ground with a full charge in the top ride mode.',
        'Heavier riders, uphill grades and low battery will reduce that number. A 200+ lb rider on mixed terrain will typically see 45-48 mph at peak. This is normal for any electric dirt bike — quoted top speeds are best-case numbers.',
      ] },
      { h2: 'Ride modes and how they affect speed', paras: [
        'The X3 has four ride modes that limit power output. The lowest mode caps the bike at walking pace — useful for loading on a truck or for a newer rider building confidence. Each step up adds more speed and throttle response.',
        'In the top mode you get the full 53 mph and all 8 kW of peak power. Most riders spend their time in mode 3 for trail riding and switch to mode 4 on open terrain where the extra speed is usable.',
      ] },
      { h2: 'X3 vs other Talaria models', paras: [
        'The [Talaria Sting R MX4](/product/talaria-sting-r-mx4/) also hits 53 mph with 8 kW, but the X3 is lighter at around 121 lb. The [Talaria Sting MX5 Pro](/product/talaria-sting-mx5-pro/) pushes to 55 mph with its 72V battery. The [Talaria Sting XXX](/product/talaria-sting-xxx/) reaches 60 mph from 10.5 kW.',
        'If 53 mph feels like it is not enough, the MX5 Pro is the natural step up in the [Talaria](/brands/talaria/) range. If 53 mph is plenty — and for most trail riding it is — the X3 offers that speed at a lighter weight.',
      ] },
      { h2: 'Can you make it faster?', paras: [
        'The aftermarket for the Talaria X3 is growing but not as deep as the [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) ecosystem. A controller swap or battery upgrade can add speed, but the gains are more modest than what a Sur-Ron achieves with the same investment.',
        'Our honest advice: buy the X3 for what it does stock, not as a project platform. If you want 60+ mph, the [Talaria XXX](/product/talaria-sting-xxx/) at $6,649 delivers that from the factory. Both are off-road / OHV use only. Prices are estimates and may change due to import tariff conditions.',
      ] },
    ],
    faqs: [
      { q: 'How fast is the Talaria X3?', a: 'Around 53 mph in stock form in the top ride mode with a full charge. Real-world speed depends on rider weight, terrain and battery level.' },
      { q: 'Is the Talaria X3 fast enough for trails?', a: 'Yes. 53 mph is more than enough for the vast majority of trail riding. Most riders spend most of their time below 40 mph on trails, where the X3\'s low weight and handling matter more than top speed.' },
      { q: 'Is the Talaria X3 street legal?', a: 'No. The Talaria X3 is sold for off-road, private-land or OHV use only. It has no lights, mirrors or street-legal certification.' },
    ],
    cta: { text: 'Shop the Talaria X3', href: '/product/talaria-x3/' },
  },
  {
    slug: 'cheapest-sur-ron',
    title: 'What Is the Cheapest Sur-Ron? Every Model Compared by Price',
    metaTitle: 'Cheapest Sur-Ron Models 2026',
    date: '2026-12-25',
    primaryKw: 'what is the cheapest surron',
    metaDesc: 'What is the cheapest Sur-Ron? The Hyper Bee starts at $3,699. Full price comparison of every Sur-Ron model in 2026 from an authorized US dealer.',
    excerpt: 'The cheapest Sur-Ron is the Hyper Bee at $3,699. Here is every model ranked by price with honest buying advice.',
    intro: [
      'Sur-Ron is the most recognized name in electric dirt bikes, but the range spans $3,699 to $8,499. If you want to ride a [Sur-Ron](/brands/sur-ron/) without spending Light Bee X money, here is every model ranked by price with honest advice on which is worth the entry.',
      'All prices are estimates and may change due to import tariff conditions. We are an authorized Sur-Ron dealer and stock every model listed.',
    ],
    sections: [
      { h2: 'Sur-Ron Hyper Bee — $3,699 (cheapest)', paras: [
        'The [Sur-Ron Hyper Bee](/product/sur-ron-hyper-bee/) is the lightest and cheapest Sur-Ron: 86 lb, 8 kW peak, 50 mph and a 58V/22.5 Ah battery. At $3,699 it undercuts the Light Bee X by $1,300 while actually hitting a higher top speed.',
        'The trade-off is a smaller battery (less range per charge) and a compact frame that suits lighter or smaller riders best. For teenagers, smaller adults or anyone who values the lightest possible weight, the Hyper Bee is a genuine bargain and not a lesser product.',
      ] },
      { h2: 'Sur-Ron Light Bee L1e — $4,500', paras: [
        'The [Sur-Ron Light Bee L1e](/product/sur-ron-light-bee-l1e/) is the only Sur-Ron with a potential street-legal path. It is an L1e-homologated Light Bee with lights, mirrors and a 28 mph limit. At $4,500 it is priced between the Hyper Bee and the Light Bee X.',
        'State rules on L1e registration vary widely. This is not "street legal everywhere" — check your state\'s specific requirements before buying for road use. California Vehicle Code Section 436.1 applies to OHV use.',
      ] },
      { h2: 'Sur-Ron Light Bee X — $4,999', paras: [
        'The [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) is the benchmark: 110 lb, 10 kW, 72V/35Ah, 47 mph and the deepest aftermarket in the class. At $4,999 it is not the cheapest, but it is the most popular for a reason — the combination of weight, power, upgradability and resale makes it the best all-round buy in the range.',
      ] },
      { h2: 'Sur-Ron Ultra Bee HP — $6,499', paras: [
        'The [Sur-Ron Ultra Bee HP](/product/sur-ron-ultra-bee-hp/) is a step up: 187 lb, 21 kW HairPin motor, 74V/60Ah, 56 mph. Full-size ergonomics and more range make it the choice for bigger riders and open terrain.',
      ] },
      { h2: 'Sur-Ron Ultra Bee MX — $6,799', paras: [
        'The [Sur-Ron Ultra Bee MX](/product/sur-ron-ultra-bee-mx/) is the closed-course motocross variant of the Ultra Bee at $6,799 — stiffer suspension and no compromise for trail comfort.',
      ] },
      { h2: 'Sur-Ron Storm Bee — $8,499 (most expensive)', paras: [
        'The [Sur-Ron Storm Bee](/product/sur-ron-storm-bee/) is the full-size flagship: 265 lb, 22.5 kW, 84V/55Ah, 68 mph. At $8,499 it competes with used gas MX bikes. It is a serious machine for closed-course racing, not a trail toy.',
      ] },
      { h2: 'Which to buy on a budget', paras: [
        'If budget is the priority, the [Hyper Bee](/product/sur-ron-hyper-bee/) at $3,699 is the entry point and genuinely fun to ride. If you can stretch to $4,999, the Light Bee X\'s deeper aftermarket and stronger resale make it the better long-term buy. The $1,300 gap narrows over time thanks to the Light Bee X holding its value better.',
        'If even the Hyper Bee is too much, consider the [Talaria Sting R MX4](/product/talaria-sting-r-mx4/) at $3,735 — not a Sur-Ron, but competitive performance at a similar price from a brand we also carry.',
      ] },
    ],
    faqs: [
      { q: 'What is the cheapest Sur-Ron?', a: 'The Sur-Ron Hyper Bee at $3,699. It is 86 lb, 50 mph and the lightest Sur-Ron made.' },
      { q: 'Is the Sur-Ron Hyper Bee worth buying?', a: 'Yes. It is a genuinely good bike, not a cut-price compromise. For lighter riders and those who value low weight above all, it may actually be the best Sur-Ron in the range.' },
      { q: 'Sur-Ron Hyper Bee vs Light Bee X — which is better?', a: 'The Light Bee X has a bigger battery, more range and a deeper aftermarket. The Hyper Bee is lighter, faster and $1,300 cheaper. If you plan to modify heavily, the Light Bee X. If you want the lightest ride for the least money, the Hyper Bee.' },
    ],
    cta: { text: 'Shop Sur-Ron bikes', href: '/brands/sur-ron/' },
  },
  {
    slug: 'is-talaria-x3-street-legal',
    title: 'Is the Talaria X3 Street Legal? The Honest Answer',
    metaTitle: 'Is the Talaria X3 Street Legal?',
    date: '2026-12-25',
    primaryKw: 'is the talaria x3 street legal',
    metaDesc: 'Is the Talaria X3 street legal? No — it is sold for off-road and OHV use only. Here is what that means and what your options are.',
    excerpt: 'The Talaria X3 is not street legal. Here is the honest explanation and what riders need to know about riding one legally.',
    intro: [
      'The short answer: no. The [Talaria X3](/product/talaria-x3/) is sold for off-road, private-land and OHV use only. It has no DOT lights, no mirrors, no VIN plate and no federal certification for road use. Riding one on public roads is illegal in every US state without specific certification that the X3 does not carry.',
      'This is not a loophole situation — this is a bike designed for trails, tracks and private property. Here is what that means in practice and what your options are if street legality matters to you.',
    ],
    sections: [
      { h2: 'Why the X3 is not street legal', paras: [
        'Street-legal motorcycles and mopeds in the US must meet federal motor vehicle safety standards (FMVSS) covering headlights, tail lights, turn signals, mirrors, brakes, tyres, reflectors and a VIN. The Talaria X3 meets none of these requirements.',
        'Some sellers advertise "street-legal kits" — bolt-on lights and mirrors. Adding these does not make the X3 street legal. The bike itself lacks the federal certification, and lights alone do not create it. We will not sell a customer something they cannot legally use as advertised.',
      ] },
      { h2: 'Where you can legally ride the X3', paras: [
        'Private land with the owner\'s permission, OHV-designated trails and areas with appropriate registration, and closed-course tracks. Many states offer OHV registration for off-road-only vehicles — check your state\'s specific process.',
        'In California, California Vehicle Code Section 436.1 defines the OHV registration path. Other states have their own frameworks. We are happy to point you at the right resource for your state if you [contact us](/contact/).',
      ] },
      { h2: 'What if street legality matters?', paras: [
        'If you need to ride on public roads, the [Sur-Ron Light Bee L1e](/product/sur-ron-light-bee-l1e/) at $4,500 offers an L1e-homologation path with factory lights, mirrors and a 28 mph speed limit. State acceptance of L1e varies, so check your state\'s rules.',
        'For a fully street-legal electric option, the [Zero FX](/product/zero-fx/) at $12,495 is a dual-sport with full DOT certification. It is a different class of bike at a different price, but it is the only electric dirt bike in our range with a straightforward street-legal path.',
      ] },
      { h2: 'The honest bottom line', paras: [
        'The Talaria X3 is a fantastic trail bike. It is not a street bike, and no amount of bolt-on accessories changes that. If you buy it knowing it is off-road only and ride it on trails, private land or OHV areas, it is one of the best values in the class. If you need to ride on public roads, it is the wrong bike.',
        'We would rather lose a sale than sell you something that gets you a ticket. See our [street-legal electric bikes](/shop/street-legal-electric-bikes/) category for models that offer a road-use path. Prices are estimates and may change due to import tariff conditions.',
      ] },
    ],
    faqs: [
      { q: 'Can you make a Talaria X3 street legal?', a: 'No. Adding lights and mirrors does not create the federal certification required for road use. The X3 is designed and sold for off-road use only.' },
      { q: 'Can I ride a Talaria X3 on OHV trails?', a: 'Yes, with appropriate OHV registration in your state. Many states offer a registration path for off-road-only vehicles. Check your state\'s specific requirements.' },
      { q: 'What is the cheapest street-legal electric dirt bike?', a: 'The Sur-Ron Light Bee L1e at $4,500 offers an L1e-homologation path, though state acceptance varies. The Zero FX at $12,495 has full DOT street-legal certification.' },
    ],
    cta: { text: 'Shop street-legal electric bikes', href: '/shop/street-legal-electric-bikes/' },
  },
  {
    slug: 'electric-dirt-bike-battery-life-tips',
    title: 'How to Make Your Electric Dirt Bike Battery Last Longer',
    metaTitle: 'Electric Dirt Bike Battery Tips',
    date: '2026-12-25',
    primaryKw: 'electric dirt bike battery',
    metaDesc: 'Make your electric dirt bike battery last longer — charging habits, storage tips and mistakes that kill packs early. Practical advice from a dealer.',
    excerpt: 'The right charging and storage habits can double the useful life of your electric dirt bike battery. Here are the ones that actually matter.',
    intro: [
      'Your battery is the most expensive single component on your electric dirt bike, and how you charge and store it has more impact on its lifespan than how hard you ride. The difference between good habits and bad ones can be two or three extra years of strong performance.',
      'This guide covers the practical habits that actually matter — not lab-perfect theory, but what works for riders who keep their bikes in a garage and ride on weekends. For the full maintenance picture, see our [maintenance and battery care guide](/blog/electric-dirt-bike-maintenance-and-battery-care/).',
    ],
    sections: [
      { h2: 'Charge to 80%, not 100%', paras: [
        'Lithium cells last longest when they spend most of their life between 20% and 80% charge. Charging to 100% before every ride is not harmful in the short term, but doing it routinely ages the cells faster than stopping at 80%. If your charger does not have an 80% setting, unplug when the charge indicator shows near-full.',
        'The exception: charge to 100% before a long ride where you need every mile. Occasional full charges are fine. The habit that hurts is leaving it at 100% for days between rides.',
      ] },
      { h2: 'Do not store it empty', paras: [
        'A lithium battery left fully discharged for weeks can suffer permanent capacity loss. If you are not riding for a while, store the pack at 40-60% charge and check it every few weeks. Top up if it has drifted below 30%.',
        'This is the single most common mistake we see. Riders finish a season, park the bike with a dead battery, and come back in spring to a pack that holds 20% less charge than it did. Prevention is free.',
      ] },
      { h2: 'Let it cool before charging', paras: [
        'After a hard ride, the battery is warm. Charging a hot pack degrades cells faster than charging a cool one. Wait 15-30 minutes after riding before plugging in — long enough for the pack to cool to roughly room temperature.',
        'The same applies to charging in a hot space. A garage in summer heat is not ideal. If you can charge indoors in a cool, ventilated room, the cells will thank you over the years.',
      ] },
      { h2: 'Use the right charger', paras: [
        'Always use the charger that came with the bike, or one rated for the same voltage and chemistry. A charger meant for a different voltage or cell type can overcharge individual cells, which is both a performance and a safety issue.',
        'If you need a replacement or faster charger, see our [batteries & chargers](/parts-accessories/batteries-chargers/) range for options matched to your bike.',
      ] },
      { h2: 'Avoid extremes of temperature', paras: [
        'Lithium cells degrade faster in sustained heat and lose temporary capacity in cold. Store the bike and battery in a temperature-stable space — a cool, dry garage or indoors. Avoid leaving it in direct sun or in a freezing shed over winter.',
        'If you ride in cold weather, expect 10-20% less range per charge. That range comes back when the pack warms up — it is a temporary effect, not damage.',
      ] },
    ],
    faqs: [
      { q: 'Should I charge my electric dirt bike after every ride?', a: 'Yes, unless the battery is still above 60%. Letting it sit at low charge ages the cells. Charge after riding, but let the pack cool first and try to stop at 80% for daily use.' },
      { q: 'Does cold weather damage electric dirt bike batteries?', a: 'Cold reduces temporary range but does not cause permanent damage during riding. The real risk is storing a battery in freezing temperatures for weeks — store it indoors if possible.' },
      { q: 'How often should I fully charge the battery?', a: 'Only when you need the full range for a long ride. For daily use, charging to 80% and riding down to 20% is gentler on the cells and extends the pack\'s useful life by years.' },
    ],
    cta: { text: 'Shop batteries & chargers', href: '/parts-accessories/batteries-chargers/' },
  },
  {
    slug: 'best-fast-chargers-surron-talaria',
    title: 'Best Fast Chargers for Sur-Ron and Talaria Electric Bikes',
    metaTitle: 'Best Sur-Ron & Talaria Chargers',
    date: '2026-12-25',
    primaryKw: 'surron charger',
    metaDesc: 'Best fast chargers for Sur-Ron and Talaria electric dirt bikes — charge times, compatibility and which charger fits your bike. From a US dealer.',
    excerpt: 'The stock charger takes 4-6 hours. A fast charger cuts that to 1-2 hours. Here is what to buy and what to watch for.',
    intro: [
      'The stock charger that ships with most [Sur-Ron](/brands/sur-ron/) and [Talaria](/brands/talaria/) bikes is a slow charger by design — it takes 4-6 hours to fill the pack from empty. That is fine for overnight charging, but if you ride multiple sessions in a day or want to top up between laps, a fast charger makes a real difference.',
      'This guide covers what to look for in a fast charger, charge times by bike, and compatibility — so you buy the right charger the first time. Browse our [batteries & chargers](/parts-accessories/batteries-chargers/) range for options.',
    ],
    sections: [
      { h2: 'Stock charger vs fast charger', paras: [
        'Stock chargers typically charge at 3-5 amps. A fast charger pushes 10-20 amps, cutting charge time from 4-6 hours to 1-2 hours. The trade-off is heat — faster charging generates more heat in the cells, which is why most riders use a fast charger for top-ups and the stock charger for overnight fills.',
        'A fast charger does not damage the battery when used correctly. Modern lithium packs with a proper BMS handle fast charging safely. The concern is sustained heat over many cycles, which is why alternating between fast and slow charging is the balanced approach.',
      ] },
      { h2: 'Charge times by bike', paras: [
        'The [Sur-Ron Light Bee X](/product/sur-ron-light-bee-x/) with its 72V/35Ah pack: stock charger around 4-5 hours, fast charger (15A) around 2 hours. The [Sur-Ron Ultra Bee HP](/product/sur-ron-ultra-bee-hp/) with its 74V/60Ah pack: stock charger around 6 hours, fast charger around 3 hours.',
        'The [Talaria Sting R MX4](/product/talaria-sting-r-mx4/) with its 60V/45Ah pack: stock charger around 5 hours, fast charger around 2.5 hours. Larger packs like the [Talaria Dragon](/product/talaria-dragon/) at 88V/58.5Ah take proportionally longer.',
      ] },
      { h2: 'What to look for', paras: [
        'Match the charger voltage to your battery voltage exactly — a 72V charger on a 60V pack is dangerous. Check the connector type matches your bike or that an adapter is included. And buy from a reputable brand with overcurrent and overvoltage protection built in.',
        'Cheap chargers without proper protection are not worth the savings. A BMS protects the battery from the worst-case scenario, but a good charger prevents the BMS from ever needing to intervene.',
      ] },
      { h2: 'Our recommendations', paras: [
        'For Sur-Ron Light Bee X owners, a 72V/10A charger is the practical sweet spot — fast enough to be useful, not so fast that heat becomes a concern for the stock pack. For riders with aftermarket high-capacity packs, a 72V/15A or 72V/20A charger is appropriate.',
        'For Talaria owners, match the charger to your specific battery voltage and check compatibility before ordering. If you are unsure which charger fits your bike, [contact us](/contact/) and we will match it for you.',
      ] },
    ],
    faqs: [
      { q: 'Will a fast charger damage my Sur-Ron battery?', a: 'No, when used correctly. Modern lithium packs with a proper BMS handle fast charging safely. For best battery longevity, alternate between fast charging for top-ups and the stock charger for overnight fills.' },
      { q: 'How fast can I charge a Sur-Ron Light Bee X?', a: 'With a 15A fast charger, about 2 hours from empty. The stock charger takes 4-5 hours. A 10A charger splits the difference at about 3 hours.' },
      { q: 'Can I use a Sur-Ron charger on a Talaria?', a: 'Only if the voltage matches exactly. A 72V Sur-Ron charger works on a 72V Talaria pack, but a 60V Talaria needs a 60V charger. Never use a charger rated for a different voltage than your battery.' },
    ],
    cta: { text: 'Shop batteries & chargers', href: '/parts-accessories/batteries-chargers/' },
  },
]

// ----------------------------------------------------------------------------
// FAQS (homepage + FAQ page; direct-answer 40-60 word format)
// ----------------------------------------------------------------------------
export const FAQS = [
  {
    q: 'What is VoltTrack?',
    a: 'VoltTrack is a US-based authorized dealer for the world’s leading electric dirt bike brands, including Sur-Ron, Stark Future, Talaria, STACYC, KTM and Razor. Founded by US off-road riders, VoltTrack offers honest expert advice, fast shipping to the Lower 48, financing and real post-purchase support.',
  },
  {
    q: 'Are electric dirt bikes street legal?',
    a: 'Most electric dirt bikes are sold for off-road, private-land or OHV use and are not street legal without specific federal and state certification. Some models offer a street-legal path. Every VoltTrack listing states this clearly, and we never oversell a bike’s street legality.',
  },
  {
    q: 'Do you ship across the United States?',
    a: 'Yes. VoltTrack offers fast US shipping to the Lower 48 states. Delivery timing depends on the model and your location. Contact us for shipping estimates on specific bikes or bulk orders.',
  },
  {
    q: 'Do you offer financing?',
    a: 'Yes. VoltTrack offers flexible financing including Pay-in-4 options on eligible orders, so you can spread the cost of your electric dirt bike. Financing availability depends on the product and approval.',
  },
  {
    q: 'What payment methods do you accept?',
    a: `VoltTrack accepts ${paymentMethodSentence()}. Pay-in-4 financing is available on top of any of these payment methods on eligible bikes. Pay with crypto to save 10%.`,
  },
  {
    q: 'Which electric dirt bike is right for my rider?',
    a: 'It depends on age, weight, experience and where you ride. Kids start on STACYC or Razor; teens step up to youth Talaria or KTM; adults choose Sur-Ron, Talaria, Stark or KTM by terrain and skill. Ask us and we’ll recommend honestly.',
  },
]

// ----------------------------------------------------------------------------
// GUIDES (evergreen buying guides)
// ----------------------------------------------------------------------------
// GUIDES (evergreen buying guides)
// Slugs are fixed by the keyword map — never invent or rename one.
// `keyword`: primary KW. `schema`: 'Article' (default) or 'HowTo'.
// ----------------------------------------------------------------------------
export const GUIDES = [
  {
    slug: 'best-electric-dirt-bikes-for-beginners',
    title: 'Best Electric Dirt Bikes for Beginners',
    keyword: 'electric dirt bike for beginners',
    metaDesc:
      'The best electric dirt bikes for beginners in 2026, from the 86lb Sur-Ron Hyper Bee to the value Talaria MX3. Honest advice from riders, not salespeople.',
    excerpt: 'New to electric dirt bikes? Here is how to pick a first bike that builds skill without overwhelming you.',
    body: [
      'The best beginner electric dirt bike is one you can control at low speed and grow into as your skill improves. That means three things: manageable weight, selectable ride modes that genuinely limit power, and a seat height you can flat-foot when you stop. Everything else is secondary.',
      'Weight matters more than most buyers expect. A bike you can pick up after a fall is a bike you will keep riding. The Sur-Ron Hyper Bee at 86 lb and the Talaria Sting MX3 at 110 lb are both far more forgiving than a 200 lb full-size machine, and both cap out around 47–50 mph — plenty to learn on.',
      'Ride modes are what let a first bike last. A bike locked at one power level is either too slow within a month or too fast on day one. Anything with three or four selectable modes lets you start conservative and open it up over a season, which is why we steer beginners away from single-speed bikes.',
      'Be honest about where you will ride. Almost every bike here is off-road, private-land and OHV use only, and is not street legal without specific state certification. California riders should understand green-sticker and OHV rules under Vehicle Code Section 436.1 before buying anything.',
      'Skip the full-size motocross machines entirely for now. A Stark Varg or Sur-Ron Storm Bee is a superb bike and a terrible first one. Buy the bike that matches your current skill, ride it hard for a season, and step up when the bike is genuinely holding you back.',
    ],
    related: ['sur-ron-hyper-bee', 'talaria-sting-mx3', 'e-ride-pro-mini'],
  },
  {
    slug: 'best-electric-dirt-bikes-for-adults',
    title: 'Best Electric Dirt Bikes for Adults',
    keyword: 'best electric dirt bike for adults',
    metaDesc:
      'The best electric dirt bikes for adults in 2026 by budget — Sur-Ron, Talaria, E-Ride Pro, Altis and Stark. Real recommendations from an authorized US dealer.',
    excerpt: 'From value trail bikes to race-spec motocross, here are the best adult electric dirt bikes by budget.',
    body: [
      'Adult electric dirt bikes span an enormous range, from $2,499 pit bikes to $13,900 race machines. The useful way to narrow it down is by budget band, because within each band the bikes are genuinely competitive and the choice comes down to fit and priorities rather than raw quality.',
      'Under $4,000, the E-Ride Pro SS at $3,799 and the Sur-Ron Hyper Bee at $3,699 are the standouts. The E-Ride Pro gives you more bike on paper — 72V, 12 kW and 60 mph — while the Hyper Bee gives you 86 lb of agility and Sur-Ron’s aftermarket. The Talaria Sting MX3 at $3,390 undercuts both.',
      'Between $4,000 and $7,000 the choice widens considerably. The Sur-Ron Light Bee X ($4,999) remains the reference lightweight, the Altis Sigma ($3,999) offers 98V and 70–80+ mph for less, the Segway Xaber 300 ($5,299) brings Samsung cells and Marzocchi suspension, and the Talaria Komodo ($5,999) is a genuine 96V enduro machine.',
      'Above $8,000 you are buying full-size machines. The Sur-Ron Storm Bee ($8,499) is 22.5 kW of electric motocross, the KTM Freeride E-XC ($11,499) brings KTM chassis quality and 2–3 hours of trail riding, and the Stark Varg range ($10,490 and up) is the fastest thing here with configurable output to 80 HP.',
      'All of these are off-road / OHV use only unless a street-legal path is stated on the individual listing — the Stark Varg EX and SM and the Sur-Ron Light Bee L1e are the exceptions, and even they depend on your state’s registration rules.',
    ],
    related: ['sur-ron-light-bee-x', 'talaria-komodo', 'e-ride-pro-ss', 'stark-varg-mx'],
  },
  {
    slug: 'best-electric-dirt-bikes-for-kids',
    title: 'Best Electric Dirt Bikes for Kids',
    keyword: 'best kids electric dirt bike',
    metaDesc:
      'The best kids electric dirt bikes by age — STACYC, Razor, KTM SX-E and GasGas MC-E from $229 to $5,449. Age-matched advice from an authorized US dealer.',
    excerpt: 'The right kids electric dirt bike depends on age, size and confidence. Here is a simple age-based guide.',
    body: [
      'Buy for your child’s size and confidence, not their age on the box. A cautious nine-year-old on a bike sized for twelve-year-olds will stop riding; a confident seven-year-old on a bike that is too slow will be bored in a fortnight. Age ranges are a starting point, not a rule.',
      'Ages 3 to 5: a STACYC 12eDRIVE at $649 is the standard answer. At 17 lb with three power modes it teaches balance and throttle control at once. For a child who wants a motocross bike specifically, the KTM SX-E 2 and GasGas MC-E 2 at $2,249 are real machines with adjustable seat heights.',
      'Ages 5 to 8: the STACYC 16eDRIVE ($899) and 18eDRIVE ($1,049) step up in wheel size and speed. This is also where the Razor MX125 at $229 makes sense as a low-cost way to find out whether your child actually takes to riding before you spend real money.',
      'Ages 8 to 13: the Razor MX350 ($389) is the volume seller for a reason, and the STACYC 20eDRIVE ($1,199) tops out at 17 mph. If your child is racing or serious, the KTM SX-E 5 and GasGas MC-E 5 at $5,449 are competition-capable with six ride modes and water-cooled motors.',
      'Whatever you buy, insist on a full-face helmet, goggles, gloves and knee protection from the first ride, and supervise on private land or designated off-road areas. None of these bikes is street legal, and adult supervision is not optional at any of these ages.',
    ],
    related: ['stacyc-12e-drive', 'stacyc-16e-drive', 'razor-mx350', 'ktm-sx-e-5'],
  },
  {
    slug: 'best-electric-dirt-bikes-under-2000',
    title: 'Best Electric Dirt Bikes Under $2,000 in 2026',
    keyword: 'electric dirt bike under $2000',
    metaDesc:
      'The best electric dirt bikes under $2,000 in 2026 — Razor Dirt Rocket from $229 and STACYC from $649. What you actually get at this price, honestly assessed.',
    excerpt: 'What you can genuinely buy under $2,000 — and what you cannot.',
    body: [
      'Let us be straight about what $2,000 buys. It does not buy a full-size adult electric dirt bike. Every genuine adult machine — Sur-Ron, Talaria, E-Ride Pro, Altis — starts above $2,400, and anything advertised as a full-size adult bike for under $2,000 is almost certainly a low-quality import with no parts support.',
      'What $2,000 does buy is an excellent kids or youth bike. The Razor Dirt Rocket range runs from the MX125 at $229 through the MX350 at $389, the MX500 at $459 and the MX650 at $599. These use sealed lead-acid batteries and single-speed motors, so expect 30–40 minutes of ride time and modest speeds — but at these prices that is an honest trade.',
      'Step up to the STACYC range and you get lithium batteries and three genuine power modes. The 12eDRIVE at $649, 16eDRIVE at $899, 18eDRIVE at $1,049 and 20eDRIVE at $1,199 all sit comfortably under budget, and the quick-swap battery system means a spare pack doubles your child’s ride time.',
      'The honest advice for an adult on a $2,000 budget: save a little longer. The gap between a $2,000 compromise and the $2,499 E-Ride Pro Mini or $2,799 Altis Delta is small in money and enormous in capability, warranty and parts availability. Buying twice costs more than buying once.',
      'Whatever you buy at this price, put $150–$250 aside for a helmet and protection. That is not an upsell — it is the single highest-value spend in this entire budget, and it matters far more than an extra 2 mph.',
    ],
    related: ['razor-mx350', 'razor-mx125', 'stacyc-12e-drive', 'razor-mx650'],
  },
  {
    slug: 'electric-vs-gas-dirt-bike',
    title: 'Electric vs Gas Dirt Bike: An Honest Comparison',
    keyword: 'electric vs gas dirt bike',
    metaDesc:
      'Electric vs gas dirt bikes compared honestly — running costs, maintenance, range, noise and resale. Where electric genuinely wins and where gas still does.',
    excerpt: 'Where electric genuinely beats gas, and where gas still wins.',
    body: [
      'Electric dirt bikes win decisively on running costs and maintenance. There are no pistons, valves, spark plugs, air filters or oil changes. You maintain tyres, brakes, suspension and the chain, and you charge for pennies. Over a season of regular riding the saving against premium fuel and premix oil is substantial and entirely real.',
      'They also win on noise and access. A near-silent bike can be ridden on land where a two-stroke would draw complaints, and it opens up early mornings and properties where gas bikes are simply not welcome. For a lot of riders this access advantage matters more than any spec on the page.',
      'Gas still wins on refuelling and long days. A five-minute fuel stop beats any charging solution, and if you are riding all day in the backcountry with no power, a gas bike is the practical choice. Electric range has improved enormously — the Talaria Dragon claims 93 miles — but a jerry can is still faster than a charger.',
      'Gas also currently wins on used-market depth and independent repair. Any small-engine shop can service a four-stroke; far fewer are comfortable with a 72V battery system. This is changing quickly, but if you live somewhere remote it is worth weighing honestly.',
      'On price, electric usually costs more up front and less to run. Note that electric dirt bike pricing moves with import tariff conditions, so quoted prices are estimates. Over a typical five-year hold, lower running and maintenance costs generally make electric competitive or cheaper overall — and quieter and easier to ride the whole way.',
    ],
    related: ['sur-ron-light-bee-x', 'talaria-komodo', 'ktm-freeride-exc'],
  },
  {
    slug: 'how-fast-do-electric-dirt-bikes-go',
    title: 'How Fast Do Electric Dirt Bikes Go?',
    keyword: 'fastest electric dirt bikes',
    metaDesc:
      'The fastest electric dirt bikes in 2026, ranked — from the 70mph Talaria Dragon and 68mph Sur-Ron Storm Bee to 8mph kids bikes. Real speeds, no marketing.',
    excerpt: 'Real top speeds across the range, from 8 mph kids bikes to 80 mph machines.',
    body: [
      'Top speed on an electric dirt bike depends on voltage, motor output, gearing and rider weight, so treat every published figure as a best case on flat ground. The numbers below are what these bikes realistically do, and they range across an entire order of magnitude.',
      'The fastest bikes we sell: the Stark Varg SM at around 80 mph and the Altis Sigma MX at 70–80+ mph lead, followed by the Talaria Dragon at 70 mph, the Sur-Ron Storm Bee at 68 mph and the Talaria Komodo at 66 mph. The E-Ride Pro SR reaches 62–70 mph for $4,799, which is remarkable value at this end.',
      'The mainstream 50–60 mph band is where most riders actually want to be: the E-Ride Pro SS and Segway Xaber 300 at 60 mph, the Sur-Ron Ultra Bee HP at 56 mph, the Talaria Sting MX5 Pro at 55 mph, the Sur-Ron Hyper Bee at 50 mph and the Light Bee X at 47 mph. These are fast enough to be genuinely exciting off-road.',
      'Youth and kids bikes are deliberately much slower, and that is the point: the STACYC range runs 7.5 to 17 mph, and Razor Dirt Rockets from 8 mph (MX125) to 17 mph (MX650). On dirt, 14 mph feels quick to a ten-year-old — do not buy speed a child has not earned.',
      'Speed is the least important number when choosing. Weight, ride modes, seat height and where you can legally ride all matter more day to day. Every bike above is off-road / OHV only unless its listing states a street-legal path, and none of these speeds are legal on a public road without proper certification and registration.',
    ],
    related: ['talaria-dragon', 'sur-ron-storm-bee', 'altis-sigma', 'e-ride-pro-sr'],
  },
  {
    slug: 'best-electric-dirt-bikes-10-year-old',
    title: 'Best Electric Dirt Bikes for 10 Year Olds (2026)',
    keyword: 'electric dirt bike for 10 year old',
    metaDesc:
      'The best electric dirt bikes for 10 year olds in 2026 — Razor MX350, STACYC 20eDRIVE and KTM SX-E 5. Sized and speed-matched advice from a US dealer.',
    excerpt: 'Ten is the age where the choice really opens up. Here is how to narrow it.',
    body: [
      'Ten is the age where a child can genuinely handle a real bike, and where the choice gets confusing. The right answer depends almost entirely on whether your rider is a casual weekend rider or already talking about racing — those two children need very different machines.',
      'For casual riding, the Razor MX350 at $389 is the obvious starting point. It tops out at 14 mph, runs about 30 minutes on a charge, and is sized for roughly ages 10–13. It is the most popular kids electric dirt bike sold, and for a first real off-road bike at this age it is very hard to argue against.',
      'For a rider who wants more, the STACYC 20eDRIVE at $1,199 reaches 17 mph with three power modes and a quick-swap lithium battery — a meaningful step up in build quality and ride time over the Razor. It suits ages 6–10, so a ten-year-old is at the top of its range.',
      'For a serious or racing rider, the KTM SX-E 5 and GasGas MC-E 5 at $5,449 are competition-capable youth motocross bikes with 5 kW water-cooled motors, adjustable seat heights and six ride modes. These are real race bikes, and they hold value far better than the budget options.',
      'Whichever you choose, size the bike so your rider can touch the ground comfortably, start in the lowest power mode, and insist on full protective gear. Ride on private land or designated OHV areas only — none of these bikes is street legal.',
    ],
    related: ['razor-mx350', 'stacyc-20e-drive', 'ktm-sx-e-5', 'gasgas-mc-e-5'],
  },
  {
    slug: 'best-electric-dirt-bikes-12-year-olds',
    title: 'Best Electric Dirt Bikes for 12 Year Olds (2026)',
    keyword: 'electric dirt bike for 12 year old',
    metaDesc:
      'The best electric dirt bikes for 12 year olds in 2026 — Razor MX500, Sur-Ron Hyper Bee and KTM SX-E 5. Honest sizing advice from an authorized US dealer.',
    excerpt: 'Twelve-year-olds are ready for real bikes — with real limits.',
    body: [
      'At twelve, most riders are physically capable of handling a proper dirt bike, and the limiting factor becomes judgement rather than strength. That makes selectable ride modes the single most important feature on the spec sheet: you want a bike that can be turned down now and opened up over the next two years.',
      'The Razor MX500 at $459 is the sensible budget answer, with dual suspension and 15 mph for ages 13–16 — a twelve-year-old sits just under that range but the dual suspension makes it far more capable on rough ground than the MX350. The MX650 at $599 is faster at 17 mph but is really a 16+ bike.',
      'The Sur-Ron Hyper Bee at $3,699 is the serious option. At 86 lb it is the lightest Sur-Ron, rated 12+, and its ride modes cap the speed well below the 50 mph top figure for early riding. It is a genuine adult-quality machine that a twelve-year-old can grow into for years rather than outgrow in one season.',
      'For a racing rider, the KTM SX-E 5 at $5,449 covers ages 4–12, so a twelve-year-old is at the very top of its range and may be better served by stepping up. Talk to us about sizing before committing at this age — the wrong call here is expensive.',
      'Be realistic about the 50 mph capability of a bike like the Hyper Bee. Start in the lowest mode, keep it there longer than your rider would like, and only open it up once you have watched them handle rough terrain confidently. Off-road and private land only.',
    ],
    related: ['sur-ron-hyper-bee', 'razor-mx500', 'ktm-sx-e-5'],
  },
  {
    slug: 'best-electric-dirt-bikes-13-year-olds',
    title: 'Best Electric Dirt Bikes for 13 Year Olds (2026)',
    keyword: 'electric dirt bikes for 13 year olds',
    metaDesc:
      'The best electric dirt bikes for 13 year olds in 2026 — Razor MX500, Sur-Ron Hyper Bee and Talaria Sting MX3. Sizing and safety advice from a US dealer.',
    excerpt: 'Thirteen is where youth bikes end and adult machines begin.',
    body: [
      'Thirteen is the awkward age in electric dirt bikes: most riders have outgrown the youth range entirely but are not yet adult sized. The mistake to avoid is buying another kids bike that will be outgrown in a season — at this age it is usually worth moving to a lightweight adult machine with strong ride-mode limiting.',
      'The Razor MX500 at $459 is the last of the budget bikes that genuinely fits, rated for ages 13–16 with dual suspension and 15 mph. If your rider is casual about it and you are not sure the interest will last, this is the low-risk option and it fits properly.',
      'The Sur-Ron Hyper Bee at $3,699 is the bike we most often recommend at this age. 86 lb is light enough for a thirteen-year-old to pick up and manage, the ride modes let you cap it far below 50 mph, and it will still be the right bike when they are seventeen. That longevity is what makes the price make sense.',
      'The Talaria Sting MX3 at $3,390 is the value alternative — 110 lb, 47 mph and four ride modes. It is slightly heavier than the Hyper Bee but cheaper, and for a rider who is already tall for their age it can actually fit better.',
      'Whatever you buy, the ride modes are the safety system. A thirteen-year-old on a bike locked in its highest mode is a bad outcome waiting to happen. Start low, progress slowly, insist on full gear, and stay on private land or OHV areas — none of these is street legal.',
    ],
    related: ['sur-ron-hyper-bee', 'talaria-sting-mx3', 'razor-mx500'],
  },
  {
    slug: 'best-electric-dirt-bikes-14-year-olds',
    title: 'Best Electric Dirt Bikes for 14 Year Olds (2026)',
    keyword: 'electric dirt bikes for 14 year olds',
    metaDesc:
      'The best electric dirt bikes for 14 year olds in 2026 — Talaria Sting MX3, E-Ride Pro Mini and Sur-Ron Hyper Bee. Real sizing advice from a US dealer.',
    excerpt: 'At fourteen, most riders are ready for a proper adult-class bike.',
    body: [
      'By fourteen, most riders are close enough to adult size that the youth range is genuinely behind them. The bikes below are all rated 14+ and are full members of the adult lightweight class — which means they need respect, full protective gear and sensible use of their ride modes.',
      'The Talaria Sting MX3 at $3,390 is the value pick: 6 kW, 60V, 47 mph and four ride modes at 110 lb. It is a real adult bike at a price that does not hurt if your rider’s interest fades, and its lower ride modes make the early months manageable.',
      'The E-Ride Pro Mini at $2,499 is the cheapest way into a capable machine. At around 30 mph and roughly 110 lb it is deliberately less intimidating than a full 50 mph bike, which for a fourteen-year-old who is still building confidence is a feature rather than a limitation.',
      'The Sur-Ron Hyper Bee at $3,699 remains the strongest all-round recommendation. 86 lb, 50 mph in the top mode, and Sur-Ron’s aftermarket depth mean it grows with the rider and holds its value. If the budget stretches, it is the bike least likely to be replaced in two years.',
      'Fourteen is old enough to understand the rules and young enough to need them enforced. These bikes are off-road, private-land and OHV use only, and are not street legal without specific state certification. California riders should follow Vehicle Code Section 436.1.',
    ],
    related: ['talaria-sting-mx3', 'e-ride-pro-mini', 'sur-ron-hyper-bee'],
  },
  {
    slug: 'best-electric-dirt-bikes-for-teens',
    title: 'Best Electric Dirt Bikes for Teens',
    keyword: 'electric dirt bikes for teens',
    metaDesc:
      'The best electric dirt bikes for teens in 2026 — Sur-Ron Hyper Bee, Talaria MX3, E-Ride Pro Mini and more, matched by age and size. Authorized US dealer.',
    excerpt: 'Teens are ready for more, but not full adult power. Here is how to choose.',
    body: [
      'Teenagers need real performance with real limits, and the good news is that the modern lightweight class delivers exactly that. Almost every bike here has three or four selectable ride modes, so a single bike can be appropriate at thirteen and still exciting at seventeen.',
      'For younger teens (13–15), the Sur-Ron Hyper Bee at $3,699 and the Talaria Sting MX3 at $3,390 are the strongest options. Both are light enough to manage — 86 lb and 110 lb respectively — and both cap out around 47–50 mph in their highest mode, which is fast but not absurd.',
      'For older or larger teens (16+), the step up is significant: the Sur-Ron Light Bee X at $4,999, the E-Ride Pro SS at $3,799 with 60 mph, or the Segway Xaber 300 at $5,299. At this point you are buying full adult machines and the rider needs the experience to match.',
      'Fit is more important than the badge on the tank. A teen should be able to touch the ground comfortably and pick the bike up unassisted after a fall. If they cannot do both, the bike is too big regardless of how well the specs read.',
      'Keep riding off-road and gear up fully — helmet, goggles, gloves, knee and elbow protection at minimum. None of these bikes is street legal without specific state certification, and a teenager riding one on a public road is a serious legal problem as well as a safety one.',
    ],
    related: ['sur-ron-hyper-bee', 'talaria-sting-mx3', 'e-ride-pro-ss', 'e-ride-pro-mini'],
  },
  {
    slug: 'are-electric-dirt-bikes-street-legal',
    title: 'Are Electric Dirt Bikes Street Legal in the USA? Complete 2026 Guide',
    metaTitle: 'Are Electric Dirt Bikes Street Legal?',
    keyword: 'street legal electric dirt bike',
    metaDesc:
      'Are electric dirt bikes street legal in the USA? Which models have a real registration path, which never will, and what your state requires. 2026 guide.',
    excerpt: 'Street legal, off-road only, OHV registration — a plain-English guide to US electric dirt bike law.',
    intro: [
      'Are electric dirt bikes street legal? For most models the honest answer is no — and no dealer can make one legal simply by saying so. Street legality is a function of federal certification, state registration and equipment, not of how a bike looks or how fast it goes.',
      'Here is the plain-English guide, including the models with a genuine path, all of which live in our [street-legal category](/shop/street-legal-electric-bikes/). If you just want a state-by-state answer, try our [free street-legal checker](/electric-dirt-bike-street-legal-by-state/).',
    ],
    sections: [
      { h2: 'Most electric dirt bikes are off-road only', paras: [
        'The majority of what we and everyone else sells is off-road, private-land and OHV use only. That includes the Sur-Ron Light Bee, Ultra Bee and Storm Bee, the Talaria Sting and X3 ranges, the E-Ride Pro line and the Segway Xaber 300. These are legal on private land and on OHV routes with the correct registration, and nowhere else.',
      ] },
      { h2: 'The models with a street-legal path', paras: [
        'A small number of models are built for road use. The [Stark Varg EX](/product/stark-varg-ex/) enduro and [Stark Varg SM](/product/stark-varg-sm/) supermoto ship with lights and mirrors and a street-legal path, and the [Sur-Ron Light Bee L1e](/product/sur-ron-light-bee-l1e/) is prepared for L1e-category homologation. Even for these, road legality depends on final certification and your specific state’s rules.',
      ] },
      { h2: 'California and Section 436.1', paras: [
        'California riders have an extra layer. Vehicle Code Section 436.1 governs green-sticker and OHV registration for off-highway electric dirt bikes. It applies regardless of a bike’s performance — a 17 mph kids bike and a 68 mph Storm Bee are both off-highway vehicles under these rules.',
      ] },
      { h2: 'What makes a bike street legal?', paras: [
        'Street legality is not one thing but a checklist. A road-legal motorcycle generally needs a compliant VIN, DOT-approved lights front and rear, indicators or the correct signalling, mirrors, a horn, and DOT-rated tyres — plus federal certification and then state registration and insurance. An off-road bike is missing several of these by design, which is why you cannot simply "register" a dirt bike for the road.',
        'This is why the models with a genuine path — the Varg EX, Varg SM and Light Bee L1e — are built from the ground up with that equipment. Bolting lights onto an off-road bike does not make it legal, and shops that imply otherwise are not doing you a favour.',
      ] },
      { h2: 'OHV registration and where you can ride', paras: [
        'Even off-road, most states expect some form of registration for use on public OHV land. California’s green-sticker scheme is the best-known, but many states have their own OHV or trail-permit systems. On genuinely private land with the owner’s permission, those requirements typically do not apply, but public trails almost always do. Our [state-by-state checker](/electric-dirt-bike-street-legal-by-state/) covers the specifics for your state.',
        'The practical takeaway: decide where you actually want to ride before you buy. If it is private land and OHV parks, almost any bike we sell works with the right registration. If it is public roads, you need one of the small number of street-legal-path models, and you need to confirm your state’s specific rules.',
      ] },
      { h2: 'Why "street legal" claims are often misleading', paras: [
        'You will see plenty of listings and forum posts claiming a given bike is "street legal." Treat those claims with caution. Very often they mean the bike is street legal in one specific state under narrow conditions, or that a previous owner managed to register it through a loophole that has since closed. What is legal in one state may be impounded in the next, and enforcement varies even between counties.',
        'This is why we never use a blanket "street legal" label. A bike either has a genuine, built-in path to registration — the right equipment and certification — or it does not, and even then the final answer depends on your state. Anyone promising a dirt bike is "street legal everywhere" is either mistaken or selling you something.',
      ] },
      { h2: 'How to ride legally wherever you are', paras: [
        'The safe approach is simple. Decide where you want to ride, then confirm the rules for that place before you buy — your state DMV for road use, and your state OHV or parks authority for trail use. For private land with the owner’s permission, you have the most freedom. For public roads, you need a model with a real street-legal path and the correct registration and insurance.',
        'If any of that is unclear, ask us first. We would rather tell you honestly that a bike will not do what you want than sell you one that ends up parked because you cannot ride it legally where you live.',
      ] },
      { h2: 'The bottom line', paras: [
        'This is general information, not legal advice — your state DMV is the authority, and rules and enforcement vary. What we can promise is that every VoltTrack listing states plainly whether a bike is off-road only or has a street-legal path. We will never tell you a bike is street legal everywhere, because no electric dirt bike is. If you are unsure, [contact us](/contact/) before buying and we will talk you through it honestly.',
      ] },
    ],
    faqs: [
      { q: 'Are electric dirt bikes street legal?', a: 'Most are not — they are off-road / OHV use only. A few models like the Stark Varg EX, Varg SM and Sur-Ron Light Bee L1e have a street-legal path, but road legality still depends on final certification and your state’s registration rules.' },
      { q: 'What equipment does a street-legal dirt bike need?', a: 'Generally a compliant VIN, DOT lights, indicators, mirrors, a horn and DOT-rated tyres, plus federal certification and state registration and insurance. Off-road bikes lack several of these by design, which is why they cannot simply be registered for the road.' },
      { q: 'Is a Sur-Ron street legal?', a: 'Most Sur-Ron models are off-road only. The exception is the Light Bee L1e, built for an L1e homologation path, but road legality still depends on your state. The Light Bee X, Ultra Bee and Storm Bee are not street legal.' },
      { q: 'Can you register an electric dirt bike for the road?', a: 'Only models built with the correct equipment and certification, and only where your state allows it. For OHV use, most states require green-sticker or OHV registration. Check your state DMV before riding anywhere but private land.' },
    ],
    related: ['stark-varg-ex', 'stark-varg-sm', 'sur-ron-light-bee-l1e'],
  },
  {
    slug: 'electric-dirt-bikes-california-legal-guide',
    title: 'California Section 436.1 Legal Guide',
    keyword: 'california section 436.1',
    metaDesc:
      'California Section 436.1 explained for electric dirt bike riders — green sticker, OHV registration and what you can legally ride. Plain-English 2026 guide.',
    excerpt: 'What California’s Section 436.1 means for electric dirt bike owners, in plain English.',
    body: [
      'California Vehicle Code Section 436.1 matters to anyone riding an off-highway electric dirt bike in the state. It clarifies how these vehicles are treated for registration and use on public OHV land, and it is the reason California riders need to think harder about paperwork than riders in most other states.',
      'In practical terms: an electric dirt bike sold for off-road use is not street legal in California and must be operated on private land, or on OHV routes with the correct green-sticker registration. Buying the bike is the easy part; registering it correctly for where you intend to ride is the part people skip and later regret.',
      'This applies regardless of the bike’s performance. A 17 mph Razor and a 68 mph Sur-Ron Storm Bee are both off-highway vehicles under these rules. Speed does not determine legality — certification and registration do, and no amount of capability turns an off-road bike into a road-legal one.',
      'If road use genuinely matters to you in California, look at the models with an actual street-legal path — the Stark Varg EX and SM, or the Sur-Ron Light Bee L1e — and confirm the specific registration requirements with the DMV before you buy, not after. We will happily walk you through what we know first.',
      'This is general information and not legal advice. Rules change and enforcement varies by county, so always check current California DMV and State Parks OHV guidance. If you are a California rider and unsure, contact us before buying and we will give you an honest answer, including telling you when a bike is not right for your situation.',
    ],
    related: ['stark-varg-ex', 'sur-ron-light-bee-l1e'],
  },
  {
    slug: 'sur-ron-light-bee-vs-ultra-bee',
    title: 'Sur-Ron Light Bee X vs Ultra Bee HP',
    keyword: 'sur-ron light bee vs ultra bee',
    metaDesc:
      'Sur-Ron Light Bee X vs Ultra Bee HP compared — 110lb and 47mph against 187lb and 56mph. Which Sur-Ron suits your terrain and skill, honestly assessed.',
    excerpt: 'Two Sur-Rons, two very different bikes. Here is how the Light Bee X and Ultra Bee HP compare.',
    body: [
      'The Sur-Ron Light Bee X is the lightweight icon: around 110 lb, 10 kW, 47 mph and endlessly upgradeable. The Ultra Bee HP is a full-size machine at 187 lb with a 21 kW HairPin motor, 74V/60Ah battery, 56 mph and considerably more suspension travel. They share a badge and very little else.',
      'Choose the Light Bee X if you ride tight trails and single-track, need to lift the bike into a truck alone, or want the deepest aftermarket in electric dirt biking. Its low weight forgives mistakes in a way a full-size bike simply does not, which matters more than peak power for most riders.',
      'Choose the Ultra Bee HP if you ride open terrain, want a bike that handles aggressive enduro without feeling out of its depth, or you are a larger rider who finds the Light Bee cramped. The extra $1,500 buys real capability, not just numbers.',
      'On running costs they are close, but the Ultra Bee’s larger 74V/60Ah pack costs more to replace — around $1,799 against roughly $1,499 for the Light Bee X pack. Factor that in if you are buying used or planning a long ownership.',
      'Both are off-road / OHV use only unless certified street-legal in your state. If you are genuinely torn, think about where you ride most rather than what you might ride someday — tight trails reward the Light Bee, open ground rewards the Ultra Bee.',
    ],
    related: ['sur-ron-light-bee-x', 'sur-ron-ultra-bee-hp'],
  },
  // Rich guides kept in their own file (guides-extra.js) to keep this one navigable.
  ...GUIDES_EXTRA,
]

// ----------------------------------------------------------------------------
// COMPARISON PAGES (/compare/<slug>/) — head-to-head buying decisions.
// Separate route from GUIDES because the keyword map assigns them separate URLs.
// ----------------------------------------------------------------------------
export const COMPARISONS = [
  {
    slug: 'sur-ron-vs-talaria',
    title: 'Sur-Ron vs Talaria: Which to Buy?',
    keyword: 'surron vs talaria',
    metaDesc:
      'Sur-Ron vs Talaria compared honestly — price, weight, aftermarket, resale and which brand suits your riding. From a US dealer that sells both.',
    excerpt: 'The two biggest names in lightweight electric dirt bikes, compared honestly by a dealer that sells both.',
    body: [
      'Sur-Ron and Talaria dominate the lightweight electric dirt bike class, and we sell both, so we have no reason to push you toward either. The honest summary: Talaria usually gives you more bike for the money as it comes; Sur-Ron gives you a better ecosystem to own it in.',
      'On price and stock spec, Talaria wins. The Sting MX3 at $3,390 undercuts the Sur-Ron Light Bee X at $4,999 substantially, and the Sting R MX4 at $3,735 delivers 8 kW and 53 mph for well under Sur-Ron money. Talaria ergonomics are also slightly roomier out of the box, which taller riders notice immediately.',
      'On aftermarket and resale, Sur-Ron wins clearly. The parts ecosystem around the Light Bee X — batteries from Chi, eWatt and DHS, EBMX controllers, suspension, wheels, plastics — is deeper than anything else in the class. If you plan to modify heavily, that depth is worth real money, and Sur-Rons hold their value better when you sell.',
      'On the higher end the comparison shifts. Talaria’s Komodo at $5,999 and Dragon at $7,649 offer 96V and 88V systems with 66–70 mph and 70–93 miles of range, which is more outright performance per dollar than Sur-Ron’s Ultra Bee HP at $6,499. If range and speed are your priority rather than modding, Talaria makes a strong case.',
      'Our practical advice: if this is your first electric dirt bike and you want to keep it simple, buy on fit and price — that often means Talaria. If you already know you will be upgrading batteries and controllers within a year, buy Sur-Ron and save yourself the parts hunt. Both are off-road / OHV use only.',
    ],
    related: ['sur-ron-light-bee-x', 'talaria-sting-r-mx4', 'talaria-komodo', 'sur-ron-ultra-bee-hp'],
  },
]

export const comparisonBySlug = (slug) => COMPARISONS.find((c) => c.slug === slug)

// ----------------------------------------------------------------------------

export const guideBySlug = (slug) => GUIDES.find((g) => g.slug === slug)

// Site-wide price disclaimer — required below every displayed price.
export const PRICE_DISCLAIMER =
  'Prices are estimates and subject to change due to import tariff conditions. Contact us to confirm current pricing before ordering.'

// Convenience lookups
export const productBySlug = (slug) => PRODUCTS.find((p) => p.slug === slug)
export const discontinuedBySlug = (slug) => DISCONTINUED.find((d) => d.slug === slug)
export const accessoryCatBySlug = (slug) => ACCESSORY_CATEGORIES.find((a) => a.slug === slug)
export const partBySlug = (slug) => PARTS.find((p) => p.slug === slug)
export const partsInCategory = (cat) => PARTS.filter((p) => p.category === cat)
// Display helper: "$1,499" or "$160–$200" for ranged parts.
export const partPriceLabel = (p) =>
  p.priceMax
    ? `$${p.price.toLocaleString('en-US')}–$${p.priceMax.toLocaleString('en-US')}`
    : `$${p.price.toLocaleString('en-US')}`
// Default (primary) variant of a product — always the first listed.
export const defaultVariant = (p) => (p.variants && p.variants.length ? p.variants[0] : null)
export const categoryBySlug = (slug) => CATEGORIES.find((c) => c.slug === slug)
export const brandBySlug = (slug) => BRANDS.find((b) => b.slug === slug)
export const postBySlug = (slug) => POSTS.find((p) => p.slug === slug)
export const productsInCategory = (slug) =>
  PRODUCTS.filter((p) => p.category === slug || (p.tags || []).includes(slug))
export const productsForBrand = (slug) => PRODUCTS.filter((p) => p.brand === slug)
export const brandName = (slug) => (brandBySlug(slug) || {}).name || slug
export const priceRange = (list) => {
  // Enquiry-only products have no price and must not drag a range down to $0.
  const prices = list.filter((p) => !p.enquire).map((p) => p.price)
  if (!prices.length) return null
  return { low: Math.min(...prices), high: Math.max(...prices) }
}
