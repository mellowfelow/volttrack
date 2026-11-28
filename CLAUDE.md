# VoltTrack — project instructions

VoltTrack is a US electric dirt bike store. Stack: React + Next.js (App Router). Deploy target: **Vercel** (GitHub → auto-deploy). Built with WebForge.

## Non-negotiable: legality language
- Never oversell street legality. Most bikes are **off-road / private-land / OHV use only** unless a specific street-legal path is stated on the listing.
- Always keep the California Vehicle Code **Section 436.1** OHV note where legality is discussed.
- State that **prices are estimates** and may change due to import tariff conditions.
- Never claim a bike is "street legal everywhere", "guaranteed street legal", or "no registration needed".
- If a request would require breaking any of the above, stop and say so rather than complying.

## Architecture
`src/config/site.js` is the single source of truth. Adding one entry to PRODUCTS / CATEGORIES /
BRANDS / POSTS / GUIDES generates the page, route, meta, JSON-LD, sitemap entry and nav links.
Never hand-write pages. Never hand-edit generated files (public/robots.txt, public/llms.txt,
public/auth.md, public/.well-known/*, public/js/webmcp.js, public/og/default.png,
public/images/logo.png, vercel.json) — edit the config and let `prebuild` regenerate them
(`scripts/gen-og.mjs` then `scripts/gen-agent-files.mjs`).

Sitemap: bike-specific `/parts/[slug]/` pages (non-empty `compat[]`) ARE in `src/app/sitemap.js` (changed 2026-11-11 —
GSC showed 55 parts URLs stuck at "Discovered – currently not indexed" while parts pages earn top clicks). Generic parts with
no fitment are `noindex` and stay out. Submit to Bing/Yandex after deploys with `npm run indexnow`.
Images: `npm run images` emits `<slug>.{webp,avif}` (1600px) + `<slug>-sm.{webp,avif}` (800px);
`SmartImage` builds a `<picture>` srcset from both. `next/image` is NOT used (Vercel's optimiser
is a paid add-on — `/_next/image` returns 402), so `next.config.mjs` keeps `images:{unoptimized:true}`.

The domain lives ONLY in `SITE.domain`. To connect/change a domain: edit that one line, rebuild, push.

Removing or merging a page? Add a 301 to `REDIRECTS` in `src/config/site.js` (generated into
`vercel.json` by the same script) — never leave a dead URL that used to be indexed.

## Payments + reply portal (rebuilt 2026-11-28)
`PAYMENT_METHODS` in `site.js` is the ONLY list of payment methods — checkout, the admin composer, every
email, the customer pay page and site copy (`paymentMethodSentence()`) read it. Add/remove a method there
only; each enabled one needs `hint`, `opening`, `closing` and `fields` (crosscheck enforces this). Never
let an unknown method fall back to a real one (`OTHER_METHOD` covers it). Pay-in-4 orders request the first
instalment (`orderDueNow`). Freight orders never get the free-shipping line (`isFreightOrder`).
All customer emails are pure builders in `src/lib/customerEmails.js`; the admin previews render the same
builder the API sends — keep every editable value an argument of both. The preview is docked BELOW
the editor on every screen size (client request) and the composer has a "Paste details" tab
(`parsePastedDetails` — must never drop pasted text). The global `overflow-x:hidden` on `body` breaks
`position:sticky`, so `admin.css` overrides it for the portal. Order statuses:
Orders + enquiries are de-duplicated twice (2026-11-28 fix: repeat taps sent every email again): the
submit button locks in the browser and `src/lib/dedupe.js` claims the submission server-side (fails open).
Order statuses: `pending → payment-sent → payment-confirmed (screenshot) → verified`.

## Electric quads (added 2026-11-11)
`src/config/quads-data.js` holds the quad categories/brands/products (hub `electric-quad-bikes` + `adult-electric-quads`
+ `kids-electric-quads`). Quads carry `vehicle:'quad'` + `freight:true`: heavy freight items — never show the free-shipping
line or a 30-day free-return schema for them. Specs/prices come from the maker's own US page (estimates). Only list youth
quads that are sold as children's ride-ons, or whose maker is on the CPSC ATV Action Plan List
(https://www.cpsc.gov/Business--Manufacturing/Business-Education/Business-Guidance/ATV/ATV-Action-Plan-List) AND the product is
current and not recalled. Checked 2026-11-11: Bombardier Recreational Products (Can-Am) and L & R Racing, Inc. d/b/a DRR are
listed; Denago, MotoTec, Razor (ride-ons, not ATVs) are not — so no Denago/MotoTec youth ATVs. Re-check before adding any ATV.

## Rules
- `npm run build && npm run crosscheck` must pass before every push.
- One `<h1>` per page. Meta descriptions ≤158 chars (`buildMetadata` word-boundary-clamps). Titles ≤60.
- Product images: WebP/AVIF, white 4:3 frame, via `npm run images` (also emits the 800px `-sm` variant).
- Emails entity-encoded where output as data; never plaintext in JSON-LD. Phone may be a `tel:` link.
- Never commit node_modules/, .next/, out/. `_source/` is content-only and gitignored — never deploy it.
- Line endings: LF, enforced by `.gitattributes`. Don't let an editor flip `site.js` to CRLF.

## Blog
POSTS entries: `{slug, title, metaTitle (≤48, gets "| VoltTrack"), date (ISO), primaryKw, metaDesc
(~150), excerpt, intro[], sections[{h2, paras[]}], faqs[{q,a}], cta{text,href}}`. Paragraphs take
inline `[text](/internal-link)` markup — link 2-3 products/categories + 1 related post per article,
and verify every href resolves. Backlog + rules: `docs/VOLTTRACK-BLOG-CONTENT-TRACKER.md` +
`blog-post-seo-ruleset.md`. Homepage shows 6 newest; `/blog/` shows all newest-first.

## Live placeholders (what breaks while unset)
- Forms provider is **`smtp`** (`FORMS.provider`) — forms POST to our own `/api/contact` route,
  which saves orders/enquiries to the Upstash Redis reply-portal store and sends branded emails
  via nodemailer. Needs `SMTP_*`/`EMAIL_*`, `ADMIN_PASSCODE` and the Upstash vars set in Vercel;
  without them submissions are accepted but not emailed/stored. The `web3forms` branch in
  `WebForm.jsx`/`CheckoutClient.jsx` and `FORMS.web3formsKey` are an inert fallback; `/api/submit`
  (Resend) is dead code unless `FORMS.provider` is switched.
- GSC + Yandex verification and the Tawk chat widget are all live (real values set) — nothing
  pending there.
- `SITE.sameAs` is still `[]` — **open item.** Add real social/GBP URLs the moment the client
  supplies them and wire into the Organization schema. Note (2026-11-02): GSC now shows 88
  external links / Semrush 336 referring domains, but they are low-quality spam-network links
  (exact-match anchors, generic `.us`/`.xyz` domains) — NOT earned authority. Real, relevant
  links (dealer locators, GBP, social, niche forums) are still needed. See PROJECT.md.
- Crypto checkout: the receiving wallets live ONLY in `CRYPTO_WALLETS` (`src/config/site.js`) —
  BTC + USDT on TRC-20 / ERC-20 / Solana. Crypto orders see the wallets + QR on `/thank-you-order/`
  and in the confirmation email at once (deliberate exception to "payment details come later" —
  wallets are static, other methods still go through the admin composer). Crosscheck verifies each
  address's checksum. Never change an address without the client confirming it in writing.
- `SITE.catalogUpdated` feeds sitemap `<lastmod>` for undated pages — bump it when catalog/page
  copy changes. Never set it to the build date.
- `robots.txt` sets `Content-Signal: ai-train=yes` — confirm the client actually consents to
  AI-training use (search/citation is separate, via `ai-input=yes`). Change in `gen-agent-files.mjs`.
- Guides have no `datePublished` — the `Article` schema supports `g.date`/`g.updated`; add real
  dates when known, never invent them.

## Brand facts (only these are true — never invent more)
- US-based authorized dealer, founded 2025, ships Lower 48.
- Authorized brands: Sur-Ron, Stark Future, Talaria, STACYC, KTM (and carries Razor, Segway, Zero, Altis, E-Ride Pro), plus Can-Am and DRR USA for electric quads — never call those authorized).
- Financing: Pay-in-4. Payment: bank transfer, crypto (BTC/USDT), financing.
- No invented statistics, awards, press, named clients, or partnerships. Ever.
