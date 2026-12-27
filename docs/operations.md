# Booking operations

The public site links to three indexable tour pages. Each tour loads its individual Bókun calendar and falls back to the same hosted calendar if the embed fails. Prices, availability, participant limits, pickup, guide languages and booking conditions come from Bókun. Product List 115653 remains an account-side catalogue and can be verified at its Bókun URL.

| Tour | Bókun product | Product code | Booking page |
| --- | --- | --- | --- |
| Small group | 1333724 | 5490558P1 | `/experiences/sintra-coast/` |
| Private | 1333723 | 5490558P4 | `/experiences/private-sintra/` |
| Walking | 1333725 | 5490558P5 | `/experiences/sintra-walk/` |

The Spanish and Portuguese equivalents use the same IDs and pass `lang=es` or `lang=pt` to Bókun. Guide languages are a separate product configuration.

## Bókun verification

- The public catalogue contained the three mapped products on 17 December 2026. Individual calendar checks reached the date and participant selectors. Sample dates for P1 and P4 worked without selecting a time. P5 exposed 09:30 and required two guests on a tested date, while the initial selector displayed one.
- The previous private-tour notice said it was closed from 17 February to 18 March 2027. The public calendar allowed checkout to proceed for four guests on 20 February 2027 and disabled it for three. Confirm the intended closures and capacity with Rita before changing availability in Bókun.
- Check current pricing tiers, group minimums and maximums, guide languages, meeting and pickup information, inclusions, and cancellation terms in the booking channel. Review the checkout questions and remove unnecessary identity fields there.
- Configure [Google Things to do](https://docs.bokun.io/en/articles/350-how-to-connect-with-google-things-to-do?q=domains) using the existing unique tour URLs. Check the three product mappings and payment channel in the dashboard.
- The site tracks page views, tour selection, calendar readiness and fallback handoff under the applicable consent. Confirm purchase and checkout tracking in Bókun and the analytics accounts. Keep purchase events tied to confirmed Bókun bookings. Check the booking channel for duplicate Google Analytics, GTM or Meta integrations. On the site, Google and Meta load only after their respective opt-ins. The Bókun widget loads as part of booking and can make its own requests.

## Historical Stripe operations

- Production returns HTTP 410 for new direct Stripe bookings. `LEGACY_CHECKOUT_ENABLED=true` is for controlled migration testing.
- Existing payment confirmation, signed webhook handling and booking lookup remain available for historical bookings. Checkout creation uses Stripe idempotency keys, and webhook retries skip payment confirmations already marked sent. Concurrent deliveries across workers, and mail delivery followed by a failed Stripe metadata update, can still duplicate a confirmation email.
- The test checkout endpoint requires Stripe test keys. Administrative availability reads and writes require the private access key. Historical date blocks do not affect Bókun.

## Release verification

Run `npm run build` and check all three languages, use the public Bókun calendars up to date and participant selection, test an unavailable widget, and verify consent accepted, rejected and withdrawn. Use a vendor sandbox or recorded event to validate a confirmed purchase. The production domain is served over HTTPS with HSTS by Vercel. Review production build status, headers, analytics and the three calendars following a release.

The original video was located in Git and encoded from the supplied HD source. The [asset credits](../site/images/ATTRIBUTION.md) record the source and Pexels license. Wikimedia photo credits remain visible for the two licensed images.

## Visitor layout follow-up

The three localized homepages now link to the tour details before the calendar; Bókun IDs and fallback URLs are unchanged. The larger historical hero is restored; its exact resolution/codec and visual crop still require a device/media inspection. Private capacity and seasonal dates are intentionally not hardcoded because earlier copy and live calendar results conflict. Verify these in Bókun. WhatsApp uses the previously published direct number, without embedding a third-party widget, on public marketing, guide and legal pages.

## Automatic Bókun catalogue (opt-in)

Create a read-only API key in Settings > Connections > API Keys for the existing website booking channel. Store BOKUN_ACCESS_KEY and BOKUN_SECRET_KEY as sensitive Production environment variables. Redeploy, check `/api/bokun-catalogue?lang=en` in all three languages against Bókun, then set BOKUN_SYNC_ENABLED=true and redeploy. Without activation, static home and tour pages are kept intact. When enabled, own activated experiences are intersected with sellable IDs, and product details are fetched per language; the existing three canonical URLs stay unchanged, other products receive stable `/experiences/tour-ID/` URLs. The sitemap follows the catalogue. Removed products return 404. Catalogue cache lasts 60 seconds; temporary API errors return 503 rather than showing false availability. Bókun calendars still handle checkout/prices/availability; the API only reads public product content. Verify activation, edits, photos, translations and deletion in the vendor sandbox before enabling production.

When the authenticated catalogue contains more than one city, the website groups tours by the city provided by Bókun (unassigned locations are grouped separately). Rita controls the location on each product. A single destination remains a simple grid. Confirm actual city values and image rights during live validation. Do not copy API credentials into source code or commit them; use newly rotated sensitive Production variables in Vercel.

Catalogue layout: up to three products share one responsive grid, regardless of destination. Larger mixed catalogues group by city automatically. Homepage cards use Bókun titles, destination, duration and first image; long sales copy stays on tour pages. Tour galleries show three photos initially, with remaining Bókun images in an expandable section. Bókun remains the source of truth: on 17 Dec 2026 the shared tour description incorrectly describes private transport and hotel pickup, and private duration text conflicts with the configured duration; Rita must correct the source content in Bókun. No commercial conditions or translations are invented by the site.

Visitor cleanup: private and shared Sintra tours display the confirmed six hours while Bókun reports 330 minutes; update both source durations to 360. Shared tour contradictory private transportation and hotel pickup wording is replaced with neutral presentation until source is corrected. Known requirement codes are translated; unknown machine enums are omitted from visitor text. Full itinerary details and travel requirements remain expandable. Cancellation conditions are shown during checkout, not inferred from the internal Viator policy label. Bókun remains authoritative for bookings and product edits.
