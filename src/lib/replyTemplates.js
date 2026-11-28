// Quick-start replies for the enquiry composer. They follow the site's rules:
// never oversell street legality, always keep the CVC 436.1 note where legality
// comes up, and say prices are estimates. Only state facts the site states.
import { SITE, paymentMethodSentence } from '@/config/site'

export function replyTemplates() {
  return [
    {
      id: 'thanks',
      label: 'Thanks, checking',
      body: "Thank you for reaching out — it's great to hear from you. We're checking the details for you and will follow up as soon as we have them.",
    },
    {
      id: 'questions',
      label: 'Help me choose',
      body: "Happy to help you find the right fit. Could you tell us a little more?\n\n- Who will be riding (age, height and weight)\n- Where you plan to ride\n- Your experience level\n- Your rough budget",
    },
    {
      id: 'pricing',
      label: 'Pricing',
      body: 'Here are the pricing details you asked about:\n\n[add model and price]\n\nPlease note that prices are estimates and may change due to import tariff conditions. We confirm final pricing before you pay.',
    },
    {
      id: 'legal',
      label: 'Street legality',
      body: 'Most of our bikes are for off-road, private-land or OHV use only, and are not street legal unless a specific street-legal path is stated on the listing. In California, OHV registration is required under Vehicle Code Section 436.1. Rules differ by state and change over time, so please check with your local DMV before riding anywhere public.',
    },
    {
      id: 'payment',
      label: 'Payment options',
      body: `You can pay by ${paymentMethodSentence('or', 'crypto (BTC / USDT, which saves 10%)')}. Pay-in-4 is available on eligible orders.\n\nPlace your order on the website and we'll email the details for the method you choose.`,
    },
    {
      id: 'shipping',
      label: 'Shipping',
      body: `We ship to the Lower 48. ${SITE.freeShippingText} applies to our dirt bikes; full-size electric quads, UTVs and other heavy items ship by freight, with delivery quoted before you pay.`,
    },
  ]
}
