# CONVERSION MEASUREMENT – Kiinteistö-Expertti Masa Oy

Nothing is tracked in the demo: no analytics, pixels or cookies. The code already calls the
starter's `track()` (a safe no-op until a consent-based provider is activated in production).

## Primary metric

**Qualified quote requests per month** – form submissions (`form_submit_success`) plus calls that
lead to a quote, confirmed by the company. Form starts and clicks are micro-conversions only.

## Events already wired in the code

| Event | Where | Parameters (no personal data) |
|---|---|---|
| `cta_click` | Every "Pyydä tarjous" button | `location`, `label` |
| `phone_click` | Header, hero, call bar, contact cards, footer, form note | `location` |
| `email_click` | Contact cards, mobile menu, footer, form note | `location` |
| `service_interest` | Service selector tab selected | `service` |
| `form_start` / `form_validation_error` / `form_submit_success` | Quote form | `form`, error count |
| `page_view` | Every page (PageViewTracker) | – |

## Distinguish

Micro-conversions (clicks, form starts) → qualified inquiries (form/call with a real property) →
signed maintenance contracts (company CRM) → revenue. Only the company can confirm the last two.

## Implementation requirements (production)

- Consent banner + GA4 (or a privacy-friendly alternative) via `integrations.analytics`, `ANALYTICS_ID`.
- Phone calls: ask new customers "mistä löysitte meidät?" or use a call-tracking number (optional).
- Privacy notice updated automatically by the starter when analytics is active.

## Baseline

No website exists, so there is no web baseline. No lab speed baseline was measured for the demo
(speed is covered by the starter's built-in rules and `npm run check`). Before launch, ask the company
how many quote requests per month currently arrive by phone/email, to compare after 3–6 months.

## Future optimisation opportunities

- Hero headline and CTA wording (Pyydä tarjous vs. Kysy tarjousta).
- Form completion rate per field; whether property type should be optional.
- Share of mobile calls vs. forms.
- Whether the Taloyhtiöille page leads to quote requests.
