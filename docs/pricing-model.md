# Historical Stripe catalogue — 20 October 2026

**Archived:** the prices below are from the retired direct Stripe booking flow, not current Bókun visitor prices.

EUR is the payment currency; the website also displays approximate USD prices using the ECB reference rate. Prices below are per person, with no added booking or Stripe surcharge. At the owner’s request, the website shows the existing 30% direct-booking discount against the catalogue reference rates of €98, €138 and €35 respectively. This is not a live comparison with third-party platform listings.

| Experience | Duration | Price | Participants per booking | Departure (Lisbon time) |
| --- | --- | --- | --- | --- |
| Sintra, Cabo da Roca & Cascais — shared | 6 h | €68.60 | 2–6 | 08:30, daily |
| Sintra, Cabo da Roca & Cascais — private | 6 h | €96.60 | 2–6 | 08:30, daily |
| Sintra walking tour with queijada and travesseiro | 2 h | €24.50 | 2–10 | 10:00, Monday–Friday |

Shared and private departures follow the same route. The private vehicle and guide are exclusive to the booking group. Shared participants meet in Lisbon; private customers can specify pickup accommodation; walking participants meet at Câmara Municipal de Sintra.

The operator confirmed that multiple vehicle tours may be organised per day and resources are coordinated operationally. There is no advertised fixed daily inventory. Booking limits apply to each purchase, and operator-blocked dates remain unavailable. A booking must not automatically block the whole date.

Server-side EUR cents determine the amount; browser-supplied price, currency and total are ignored. Tax registration/accounting treatment remains the operator's responsibility; no new tax rate or exemption has been invented.

## Bókun review — 28 December 2026

- Current pricing schedule: shared €89/person; walking €34.90/person; private €375/group except the two-person tier at €130/person (total €260), overriding the default tier of €187.50/person. The public website calendar on 4 January 2027 quoted €380.63 for one and €263.90 for two (1.5% added); it required at least three participants. No commercial settings were changed pending operator approval.
- Product 1396533 (Fátima, Batalha, Nazaré and Óbidos) is inactive/draft. Keep excluded from live catalogue and sitemap until photos, availability, capacity/exclusivity, and prices have been validated and approved.
- To display a customer-facing direct price after approval, edit APPROVED_DIRECT_PRICES in `lib/direct-prices.js`. Record gross EUR cents inclusive of mandatory fees/taxes, unit `person` or `group`, and `from` true only for variable starting prices. Confirm the price against the live website calendar for each relevant participant tier; remove any unverified/stale label rather than guessing. Checkout remains entirely in Bókun. The live catalogue renders these labels in EN/PT/ES; unapproved entries remain hidden.

## Confirmed direct pricing — 28 December 2026

The approved website rates are €90 per shared Sintra traveler (minimum €180 per booking, 1–6), €380 per private Sintra booking (1–6), €32 per walking traveler (minimum €64 per booking, 1–15), and €600 per private Fátima/Batalha/Nazaré/Óbidos booking (1–6). All are final customer prices verified against the live Bókun calendar; the operator absorbs the Bókun booking fee. The shared minimum means a solo traveler pays the price of two.
Fátima is activated with private Marketplace visibility and direct bookings only; its calendar has limited capacity and excludes 9 February–22 March 2027. The dynamic catalogue and sitemap include it only while Bókun reports it active and sellable. OTA rates are managed separately and must not be inferred from these direct labels.
