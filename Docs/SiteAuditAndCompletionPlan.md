# Incogent Site Completion Plan

Last updated: 2026-12-27

## Rainbow Lagoon browser playtest (2026-12-27)

- [x] Prepared the Rainbow Lagoon 0.12.288 release under `rainbowlagoon/` from game commit `ee40373`. The single-threaded WebAssembly build downloads about 72 MiB at startup, down from about 141 MiB. Later campaign map artwork and backdrops download from `content/<version>/` as needed.
- [x] Checked both the opening level and a later chapter in headless Chrome. The level checkpoint and lesson state survived reload. A temporary HTTP 503 for the Mango Grove art recovered on retry. The web footer omits the Defold link and the bundle retains the license and the in-game Credits entry.
- [x] Site generation, policy, localization, site, documentation, pricing, and redirect checks passed. The Blackbird EULA matches the authoritative source byte for byte.
- [x] Published to `main` in `b37b1bb` with owner authorization. The [site validation run](https://github.com/Incogent/incogent.github.io/actions/runs/52227348974) and [GitHub Pages deployment](https://github.com/Incogent/incogent.github.io/actions/runs/52227347274) passed. The [short URL](https://incogent.io/rainbowlagoon/) resolves to the canonical site.
- [x] Verified the live 0.12.288 build in Chrome. Level 1 opened and its checkpoint survived reload. Mango Grove and its crossing downloaded on demand. All 21 artwork pack URLs returned successfully, and the served HTML, WASM, archive manifest, and sampled pack matched the published files byte for byte.

Build with `python tools/build.py html5` in the game checkout. Copy the complete `dist/html5/RainbowLagoon/` output into the site's `rainbowlagoon/` folder, including its versioned content, archive, runtime, and notices.

## Language-aware contact shortcut (2026-12-23)

- [x] Build-managed `/contact/` forwards to the localized homepage's `#contact`
  section. A same-site localized referrer takes precedence over supported browser
  languages, with the configured default as fallback. English is the only active
  locale today. Each enabled `/{locale}/contact/` alias preserves its explicit locale.
- [x] No-JavaScript refresh and a visible contact link provide a default-language
  fallback. Aliases are noindex and canonicalize to the actual contact section;
  generated-site validation checks their targets and anchors.
- Validation: contact redirect routing/fallback tests, policy, localization, build,
  generated-site and documentation checks pass. Existing pricing tests pass.
- [x] Published to production main in `25d8afa` with explicit owner authorization,
  preserving newer site changes and the purchase pause. GitHub validation
  `51440125755` passed. Live `/contact/` and `/en/contact/` return HTTP 200 with
  the localized redirect and no-JavaScript fallback; `/en/` contains `#contact`.
  GitHub Pages deployment `51440121037` succeeded. A fresh headless Edge probe
  returned no DOM in this environment; routing is covered by isolated script
  execution and the production HTML/anchor checks above.

## macOS download UX — published for review (2026-10-25)

- [x] Added a shared Windows/macOS download presentation to both product-page
  download sections and the informational purchase-confirmation page. Windows
  retains the existing first-party EXE/MSI URLs and installer-choice guidance.
- [x] Displayed macOS as **Not yet available**, with no link, disabled button,
  placeholder URL or download handler. Planned delivery is a DMG for macOS 15+
  on Apple silicon (M1 or newer), confirmed against Blackbird's current
  `Docs/CrossPlatformPortabilityPlan.md`, `Docs/MacDevelopment.md` and
  `Docs/MacPackaging.md`. These are planned requirements, not a published release
  or a signing/notarization claim. No release date, version or file size is invented.
- [x] Replaced the Windows-only practical-information heading with platform and
  requirements copy distinguishing the available Windows build from the planned
  Mac target. Intel Macs and Linux remain outside the current release target.
- [x] Kept download copy in the English localization CSV and one shared build
  partial (`templates/blackbird-downloads.tpl`); desktop panels stack on narrow
  screens without JavaScript. Bumped the stylesheet cache version and regenerated
  all pages. Site validation rejects interactive pending-Mac controls and Mac
  download/DMG URLs, and requires the pending panel at each download location.
- Validation: policy, localization, generation, site and documentation checks pass
  (69 pages, 64 sitemap URLs, 57 guides), as do all seven pricing tests. Source and
  website EULA Markdown remain byte-for-byte identical. Edge/Playwright passes
  56 route/layout checks across product/confirmation pages at 320/390/640/641/768/
  900/1440px, light/dark themes and JavaScript enabled/disabled. No page or panel
  overflow; Windows URLs, keyboard order and the purchase pause remain correct.
  Desktop/mobile screenshots reviewed. Negative probes reject an interactive Mac
  placeholder, a Mac resolver URL, an external DMG link and a missing pending panel;
  original generated HTML is restored and validation passes. External browser
  requests were blocked; no downloads, payments or tracking events were sent.
- [ ] Mac launch follow-up: verify the published distributable, final requirements,
  compatible Actions, installation/update instructions, public release notes and
  package metadata before enabling a download. The companion Cloudflare repository
  owns any future download resolver and download reporting changes; no Mac endpoint
  is configured by this UX draft.
- [x] User authorized website publication on 2026-10-25 for live UX review.
  Applied the Mac-only changes to current `origin/main` in the isolated
  `codex/blackbird-macos-downloads` release checkout, preserving the newer header
  region menu, automatic detection, natural currency formatting and completed
  licensing evidence. Purchasing remains paused; app-package publication, Mac
  download activation and Stripe activation remain separate follow-up.
- [x] Published in `4c8edf9` on 2026-10-25. GitHub validation
  `40234682171` and Pages deployment `40234681822` succeeded. Live product,
  confirmation and retained shop HTML plus cache-versioned CSS/JS return HTTP 200
  and match release content after line-ending normalization. Mac status and
  requirements are present with no Mac download link. The new download partial
  and pricing catalog remain excluded from Pages (HTTP 404). Both Windows
  installer HEAD checks return HTTP 302 without downloading installer bodies.
  No payments, app/feed publication, backend deployment or tracking writes occurred.

## Managed Payments and best-effort region policy (2026-10-24)

- [x] User accepts customers choosing another regional offer. Keep automatic region
  detection, saved manual overrides and internal tax-inclusive DEFAULT USD fallback.
  Do not add billing-country/offer enforcement, server-created Checkout sessions or
  extra backend services for this pricing policy. The earlier enforcement launch
  blocker is withdrawn; no enforcement was implemented.
- [x] Retain the prepared Stripe Managed Payments Payment Links, approved product
  classification and explicit Price tax behavior. The website chooses an offer;
  Stripe's hosted checkout uses customer billing information to calculate tax.
  Inclusive offers contain applicable tax within the listed total; accepting a
  different offer can reduce seller proceeds without making the sale tax-free.
  Region hints and manual preferences are not evidence of tax compliance.
- Stripe guidance reviewed: eligible products and Managed Payments-enabled links
  are required. Let Managed Payments control tax calculation, withholding and
  invoicing; do not add manual tax rates, website tax charges or separate tax/invoice
  controls. Stripe handles indirect-tax compliance in its covered countries;
  coverage is not worldwide. Before sales launch, confirm intended selling-country
  coverage and resolve obligations for destinations Stripe does not cover. This
  review does not authorize a paid service, registration or checkout redesign.
  Sources: [Managed Payments links](https://docs.stripe.com/payments/managed-payments/use-payment-links)
  and [tax coverage and remaining seller obligations](https://docs.stripe.com/payments/managed-payments/tax-compliance).
- [x] Reconciled newer licensing evidence: Blackbird's authoritative
  `Docs/CommerceFulfillmentPlan.md`, Phase 5, records all 18 hosted offers checked
  at one/two seats with representative billing addresses. US/CA add tax once;
  EUROZONE/GB/AU/DEFAULT retain the listed inclusive total. These checks are complete,
  superseding the earlier inactive-link testing blocker. Licensing records confirm
  the temporarily previewed new links/products are inactive again.
- Validation: reviewed current Stripe guidance and authoritative handoff/Phase 5;
  documentation diff/whitespace checks pass. Documentation-only decision update:
  published presentation and existing Worker version are unchanged; no new runtime
  tests or deployments are required. Preserve prior browser and fulfillment evidence.
- [ ] Launch still requires compatible signed app releases, final licensing review,
  selling-country tax-coverage review and separate sales authorization. Public
  purchasing remains paused; new Stripe products/links stay inactive. No Stripe
  settings, links or products were changed in this task.

## Automatic region selection and header menu (2026-10-24)

- [x] Moved country/region selection from pricing into a compact header menu on
  every page. The header shows the selected currency with the full region name in
  its accessible label and dropdown. Supports keyboard selection, Escape/outside
  dismissal and mutually exclusive mobile navigation; narrow layouts retain the
  brand, navigation, region menu and theme control without overflow.
- [x] A saved manual region takes priority and suppresses detection. Otherwise the
  website requests the existing first-party `/api/currency` hint, which now returns
  an explicit region plus the backwards-compatible currency. US and DEFAULT USD
  remain distinct. Only Cloudflare's trusted country metadata supplies this hint;
  no external geolocation service, country/IP storage or browser location prompt.
  Only manual overrides are persisted. Detect automatically removes the override.
- [x] Missing/unsupported/malformed/legacy hints, network/HTTP errors, a 2.5-second
  timeout and no JavaScript retain tax-inclusive DEFAULT USD. Manual selection
  wins over a late response; detection/retry cancellation cannot overwrite it.
  With storage blocked, detection and manual selection still work for that page.
- [x] DEFAULT is an internal fallback, never an option in the manual region list.
  Previously saved DEFAULT overrides are ignored and detection is retried. The
  fallback's price/tax data is separate from the select options. Return to automatic
  detection remains available, including for visitors outside the five named markets.
- [x] Preserved all approved amounts, local currency symbols, six-region tax copy,
  eligibility, permanent use and future updates. Purchasing remains paused, with
  no exposed checkout URLs/buttons and no Stripe mutations. No website tax charge.
  Both CSS/JS asset cache versions advanced; locale-aware header copy added.
- Backend dependency: all 120 checks pass; deployed edge version
  `5596e5a0-f542-44a1-870f-8ac571a234aa` with existing settings/secrets/bindings
  retained. Live region GET/HEAD and write guards pass; contact/marketing GET stay
  HTTP 405 and recommended installer HEAD stays HTTP 302. Companion record:
  `incogent-cloudflare/Docs/RegionalPricingDeployment.md`.
- Website validation: seven pricing checks and policy/localization/build/site/
  documentation checks pass (69 pages, 64 sitemap URLs, 57 guides). EULA source
  bytes match Blackbird. Browser checks cover six automatic regions, five manual
  choices (no DEFAULT option), 320/390/900/1440px light/dark layouts, dropdown bounds,
  keyboard/Escape/outside dismissal, mobile-nav exclusion, manual/no-request priority,
  automatic reset, late-response races, invalid/blocked storage, legacy/malformed/
  HTTP/timeout failures and no JavaScript. Screenshots reviewed.
  This supersedes the earlier manual-only/no-region-hint decision below
  without reopening completed evidence. Final licensing review remains outstanding.
- [x] Published in `c88db0f`; GitHub validation `40110631919` and Pages deployment
  `40110632280` succeeded. Live product/shop/support/home and CSS/JS return HTTP 200
  and match the release content. Production Edge verifies auto-detected US/USD from
  the test location, all five manual options, automatic reset, no DEFAULT option,
  header-only controls, inclusive USD HTTP-error/no-JavaScript fallback and no
  overflow at 320/390/1440px in light/dark themes. Browser writes and external/Stripe
  requests were blocked. Purchasing stays paused; Stripe remains untouched.
- [x] Resolved tax-review decision: the user accepts cross-region purchases and
  does not require billing-country/offer enforcement. The earlier enforcement launch
  blocker is withdrawn by the best-effort policy above. Hidden options, IP hints and
  local preferences remain presentation controls; Managed Payments owns checkout tax.

## Natural currency formatting (2026-10-24)

- [x] Replaced code-prefixed price labels such as `USD 59` with regional currency
  formatting through `Intl.NumberFormat`: US/DEFAULT `$59 / $249 / $499`, Canada
  `$79 / $349 / $699`, euro area `€59 / €249 / €499`, UK `£49 / £199 / £399`, and
  Australia `$99 / $399 / $799`. Whole-dollar amounts do not add redundant decimals.
  USD/CAD/EUR/GBP/AUD remain explicit beside the selected country/region, so the
  dollar-symbol currencies stay identifiable. The English site uses regional
  English formatting; both pricing pages and the no-JavaScript fallback share it.
- Approved numeric amounts, 18 live URL mappings, tax behavior, eligibility and
  permanent license entitlements are preserved. Purchasing remains paused; no
  Stripe products/links are changed or activated. Final licensing review remains;
  hosted-total checks are now complete as recorded in the decision above.
- Validation: all seven pricing tests and policy/localization/build/site/documentation
  checks pass (69 pages, 64 sitemap URLs, 57 guides). Source EULA bytes match Blackbird.
  Edge checks all six regions on both pages at 320/390/900/1440px in light/dark themes,
  including saved/invalid/blocked storage, no JavaScript and the local enabled-link
  preview. Exact symbols, approved amounts and tax wording pass; no horizontal
  overflow or exposed checkout URLs. Screenshots reviewed. The preview now declares
  UTF-8 explicitly to verify euro/pound characters correctly.
- [x] Published in `dbc43f7`; GitHub validation `40108948409` and Pages deployment
  `40108948029` succeeded. Live product/shop pages match the corrected output.
  Production Edge checks all six regions at 390/1440px in light/dark themes and
  no-JavaScript fallback, with correct symbols, tax wording, no overflow and no
  public Stripe URLs. Purchasing remains unavailable; no Stripe changes made.

## Regional checkout integration — published, purchasing paused (2026-10-24)

- [x] Implemented all six regional presentations and all 18 exact prepared LIVE
  purchase URLs from Blackbird's `Docs/LicenseOperations.md` (Paid license offers),
  `LicenseServer/blackbird-license-api/COMMERCE.md` (Production preparation and website
  handoff) and `Docs/CommerceFulfillmentPlan.md` Phase 5. Catalog and live link data
  reside in `scripts/blackbird-pricing.mjs`; product/shop pages share one renderer.

  | Region | Currency | Indie | Studio | Enterprise | Tax wording |
  | --- | --- | ---: | ---: | ---: | --- |
  | US | USD | 59 | 249 | 499 | Applicable sales tax added at checkout |
  | CA | CAD | 79 | 349 | 699 | Applicable tax added at checkout |
  | EUROZONE | EUR | 59 | 249 | 499 | Includes applicable VAT |
  | GB | GBP | 49 | 199 | 399 | Includes applicable VAT |
  | AU | AUD | 99 | 399 | 799 | Includes applicable GST |
  | DEFAULT | USD | 59 | 249 | 499 | Includes applicable tax |

- [x] Replaced currency-only selection with an explicit country/region selector.
  Its saved region updates all three prices and tax wording together; the prepared
  enabled path also updates all three matching live URLs. US and DEFAULT remain
  separate USD offers. The existing currency-only hint cannot distinguish them,
  so the site makes no geolocation request and ignores old currency preferences.
  Unset/invalid preferences, unavailable storage and no JavaScript use DEFAULT USD
  with tax included. The no-JavaScript page explicitly identifies this fallback.
- [x] Preserved permanent use, identical features, all future updates, no annual
  options/subscriptions and eligibility under $200K / $200K–$5M inclusive / over
  $5M based on annual gross revenue plus cumulative funding in USD. Removed blanket
  tax-added copy. No website tax charge or estimate is calculated.
- [x] Confirmation/support and retained purchase wording explicitly describe emailed
  redemption codes (one per seat) and activation in the app, without downloadable
  license-file claims. Earlier user-confirmed delivery/activation evidence is
  retained; this change does not repeat or replace those end-to-end observations.
- [x] `BLACKBIRD_PURCHASING_ENABLED` remains false. Prepared normal output contains
  no checkout URLs/buttons. Configuration/render sources remain excluded by the
  existing Pages configuration. Validation rejects sandbox URLs anywhere in generated
  HTML and any exposed Stripe checkout URL while paused. CSS/JS cache versions bumped.
- Validation: seven pricing tests pass, including exact catalog/handoff comparisons,
  USD tax separation, missing/duplicate/sandbox rejection and both paused/enabled
  render paths. Policy, localization, generation, site and documentation checks pass
  (69 pages, 64 sitemap URLs, 57 guides); EULA bytes match the authoritative source.
  Edge/Playwright checks both pricing routes in all six regions at 320/390/900/1440px
  in light/dark themes, with correct explicit currency, tax wording, thresholds and
  no overflow. Representative screenshots reviewed. Local-only enabled preview
  verifies all 18 link selections; keyboard, reload, old currency preferences,
  invalid values, blocked storage, URL parameters and no-JavaScript fallback pass.
  Confirmation/support code wording passes. External browser requests are blocked;
  no payment, email, license issuance or Stripe activation is performed.
- [x] Hosted totals for all 18 live offers at one/two seats with representative
  addresses are verified in Blackbird's authoritative Phase 5. US/CA add tax once;
  EUROZONE/GB/AU/DEFAULT USD keep applicable VAT/GST within the listed total.
  New products/links are inactive again after separately authorized previews.
- [ ] Final licensing review: verify final URLs, quantity 1–10, terms/confirmation
  redirect and redemption-code delivery/support against compatible signed app
  releases, retaining completed delivery and hosted-total evidence above.
- User authorized merging and publishing the regional presentation on 2026-10-24,
  explicitly keeping purchasing paused and new Stripe products/links inactive.
  Merged `80c1b00` from `codex/blackbird-regional-checkout` into `main` by fast-forward
  in an isolated checkout to preserve unrelated working edits. Published in `c887604`;
  GitHub validation `40064572694` and Pages deployment `40064572468` succeeded.
  Live product/shop/overview/support/confirmation pages and CSS/JS return HTTP 200
  and match the release content after line-ending normalization. Catalog source
  returns HTTP 404. Live Edge checks verify all six regions on both pricing pages
  at 390/1440px in light/dark themes, correct tax/currency, inclusive no-JavaScript
  DEFAULT, purchase-unavailable message, no checkout URLs and no horizontal overflow.
  Representative live screenshots reviewed; browser writes/external requests blocked.
  The false sales gate is retained. No Stripe mutations, backend deployment or app
  publication are performed. New Stripe products/links remain inactive as handed off;
  hosted-total checks were blocked at publication and subsequently completed by
  the separately authorized licensing review, as recorded above.
- [ ] Stripe activation and retiring old Alpha links still require separate launch
  authorization. Compatible-release and tax-coverage review remain pending above.

## Permanent pricing publication (2026-10-23)

- [x] Prepared the approved one-time USD per-seat catalog from Blackbird's
  `Docs/LicenseOperations.md`: Indie $59 (under $200K), Studio $249 ($200K–$5M,
  inclusive), Enterprise $499 (over $5M). Eligibility remains annual gross revenue
  plus cumulative funding. All tiers include permanent use, identical features and
  all future updates, with no expiration, update deadline or version cap.
- [x] Removed the one-year option and previous lifetime prices from the shared
  product/shop template. Updated the active English localization, shop metadata,
  purchase overview and license-delivery wording; removed unused regional price
  translations. Additional locales remain user-deferred. These decisions supersede
  the October 9 two-option pricing and earlier regional offers below; completed
  historical purchase/activation evidence remains completed.
- [x] Preserved the purchase-unavailable message and empty checkout configuration.
  Added site validation rejecting sandbox Stripe Payment Link and Checkout URLs.
- Validation: policy, localization, generation, site and documentation checks pass
  (69 pages, 64 sitemap URLs, 57 guides). Website EULA bytes match the authoritative
  Blackbird source; no legal changes. Edge/Playwright verifies both pricing pages
  at 390/1440px in light/dark themes: exact prices and eligibility thresholds,
  one permanent offer per tier, future-update wording, purchase-unavailable message,
  no checkout links/data attributes and no horizontal overflow. Desktop/mobile
  pricing screenshots reviewed. Injected sandbox Payment Link and Checkout URLs
  both fail site validation; generated files were restored after each probe.
- [x] Published the user-authorized pricing release in `fee5c81` on 2026-10-23.
  GitHub validation `40013292926` and Pages deployment `40013292879` succeeded.
  Production product, retained Blackbird shop and shop overview all return HTTP 200
  and match the prepared content after normalizing line endings. Live pricing pages
  show $59 / $249 / $499, permanent licenses, all future updates and the purchase
  pause, with no Stripe checkout URLs or previous update options.
- [ ] Purchase buttons remain deferred until final
  live Stripe links are supplied and verified against each tier. Never publish
  sandbox links or reuse older live offers. Production commerce rollout/readiness
  is tracked in Blackbird's operations documents; this website publication does
  not deploy or modify Stripe, fulfillment, issuer keys or customer licenses.

## Daily downloads and marketing funnel (2026-10-10)

- Implemented daily retained GitHub snapshots and observed installer/update-package increases in the companion backend. Missing dates, changed asset sets and counter resets remain gaps; lifetime counters cannot backfill historical daily activity.
- Added aggregate product-page views, download clicks and checkout clicks, grouped into direct/search/social/email/paid/other. No stored visitor identity, URL or raw campaign label; honors DNT/GPC, bounded to 5,000 events/day with 90-day retention. Published privacy disclosure updated; purchase pause remains in effect.
- Protected funnel combines these counts with independently measured app-days, orders/seats and redemptions. Website CTR uses product-page clicks/views; no installation or cohort-conversion claim. Selected channel applies to downloads/app reports; commerce and website counts cover all channels.
- Daily charts use line graphs with labeled scales, averages and optional configurable daily targets. Default scales auto-fit low counts. Target settings persist in filter URLs.
- Validation: all 92 backend checks, including 5 focused funnel/history tests, pass; affected-route checks and 390/1440px browser layouts pass. Website policy, localization, build, site and all 57 guide checks pass; EULA bytes match.
- Analytics 21acba35-6ccb-49f1-8019-5652c9b9b9bf and edge 93f68d99-5449-4d41-8c80-052eda18dfc1 are deployed; migrations 0004/0005 and a real current GitHub observation are verified. Access redirects and no-write event/privacy probes pass. Published in 6431f2b; Pages 38073324519 and validation 38073324703 succeeded. Live HTTP 200 verifies the cache-versioned tracking script, updated policy and preserved purchase pause. The first observed download interval is unavailable because asset sets changed; current baseline is retained. Backend evidence: incogent-cloudflare/Docs/MarketingFunnel.md. Remaining: authenticated owner visual verification and natural scheduled observations/cleanup.

## Pricing threshold captions (2026-10-10)

- Moved the financial definition directly beneath each tier's threshold, shortened to
  "Annual gross revenue + cumulative funding". Removed the separate note under the cards.
- Shared product/shop template updated; purchasing remains paused. CSS cache version bumped.
- Policy, localization, build, site and documentation checks pass; authoritative EULA bytes
  match. Browser checks at 390/1440px confirm all three captions and no page overflow.

## USD pricing tiers (2026-10-09)

- Replaced the single regional offer with Indie ($59 / $179), Studio ($149 / $449),
  and Enterprise ($399 / $1,199), for one year / lifetime updates respectively.
  Thresholds are under $200K, $200K–$5M, and over $5M, based on annual gross revenue
  plus cumulative funding. All prices USD per seat; perpetual use and identical features.
- Product and retained shop pages share one pricing template. Related purchase copy
  now describes both update options. The alternating section background is preserved.
- Purchasing remains paused. Stripe offers and license issuance were not changed;
  aligning those systems with the new tiers is required before reopening purchases.
- Policy, localization, build, site and all 57 documentation-guide checks pass; EULA
  bytes match the authoritative source. Layouts verified at 390/1440px in light/dark
  themes, with three cards, no checkout link and no horizontal page overflow.
  Published in 5315de9; validation 38021931307 and Pages 38021931168 succeeded.
  Live product page returns 200 with the new pricing and purchasing still paused.

## Blackbird 0.8.4-alpha.1 documentation (2026-10-08)

- Updated published guide content for schema-2 definitions, editable bundles, per-component
  version operations, direct CLI commands, engine filters, Queue behavior, Discord notifications,
  Intermediate cleanup, and itch.io upload setup. The user specified this release label without
  an upcoming-feature notice.
- Replaced the downloadable schema-1 tutorial with two schema-2 Actions and their shared
  definition library; rebuilt the ZIP and updated example validation.
- Localization, site build, all 57 guide checks, internal links/assets, and policy checks pass.
  Both read-only scripts pass with an isolated PowerShell context; ZIP contents match all three
  package folders, and the EULA remains byte-identical to its authoritative copy.
  Real screenshots and vendor tool-version/live-upload certification remain outstanding.
- Existing purchase pause, unrelated working changes, and product/backend behavior are unchanged.

## Temporary purchase pause (2026-10-05)

- User requested pausing new purchases while license setup is revised. Website checkout
  control is disabled on the product and retained shop pages, with a temporary-unavailable
  message. Generated pages also omit regional checkout URLs. Existing fulfillment, refunds,
  recovery, downloads and trial use remain operational.
- Policy, localization, build, site and documentation checks pass. Authoritative EULA is
  byte-identical. Published in aaf3f27; Pages run 37350022504 and validation run
  37350023912 succeeded. Live product and retained shop pages return HTTP 200,
  show the unavailable message and contain no Stripe checkout URLs.
- Stripe-side pause is NOT confirmed: no callable Stripe account tools are available in this
  session, even after the user signed in and the plugin was confirmed installed. All active
  live Blackbird Payment Links, including older links, must be deactivated
  in Stripe. Previously opened Checkout Sessions may also need expiration. Do not describe
  purchasing as fully disabled until the provider-side pause is verified.

## Purchase announcements and analytics (2026-10-01)

- Completed: confirmed live purchases announce seat quantity to the supplied Discord channel.
  Credential is a Worker secret; no customer, license, payment identifier or financial amount
  is posted. Duplicate callbacks reuse notification state. Rate limits retry; ambiguous outcomes
  enter review and are covered by existing daily failure alerts. Sandbox is excluded.
- Completed: Purchases page and JSON endpoint on the existing Access-protected analytics backend.
  Orders, seats, paid totals/tax and recorded refunds are separated by currency, with daily totals,
  latest 50 purchases and delivery/notification state. Uses the existing private reader; no public
  ingestion or customer data disclosure. No new paid service, signing change or app release.
- 85 licensing and 87 analytics checks pass; mobile/desktop layout checks pass. Migration 0009
  and both commerce deployments complete. Discord setup test confirmed; live Access redirects and
  unsigned webhook rejection verified. Production currently contains no confirmed orders.
- Reader 26710a3f-d075-4df6-832a-69dcebb8288a; analytics 5623060c-a0d3-4a25-a0c3-b2f025dcc0d9;
  commerce e00c5aa1-0b15-4973-82ad-b7e82b96e7eb. Signed-in live page was not verified because the
  agent has no owner Access session. Details: incogent-cloudflare/Docs/PurchaseReporting.md.
  On-demand signing remains under design. Public website files were not changed in this task.

## Purchase section background (2026-09-30)

- Applied the existing highlight-band treatment to product pricing so its background
  contrasts with Before you buy, matching the page's alternating sections in both themes.
- Policy, localization, build, site and documentation checks passed; EULA hashes match.
  Browser checks confirm the same highlight background as existing bands in light/dark mode.
  Published in 584412d; Pages deployment 36778544642 succeeded.

## Purchase information and workflow examples (2026-09-30)

- Added three concrete workflows with guide links: Unreal packaging, Android deployment,
  and collecting logs. Existing product demo video remains in place.
- Added Before you buy: unrestricted 14-day free trial, no account/payment details,
  one-person seats usable on a reasonable number of personal machines, 12 months of
  preview/stable updates from purchase, perpetual use of covered versions, alpha expectations,
  Windows support and required external tools. User confirmed trial and OS policy:
  Windows 11 officially supported; Windows 10 expected to work but unsupported. Current
  release is x64. Seat wording agrees with the authoritative EULA; no legal edits needed.
- Real product screenshots remain outstanding: no suitable captures were available in
  either repository. Do not substitute invented UI images. Use the existing demo meanwhile.
- Policy/i18n/build/site/documentation checks pass and authoritative EULA bytes match.
  Browser checks at 390/1440px verify all six purchase facts, three workflow examples,
  responsive layout and the existing currency selector. Published in 27bc41a; validation
  36742883149 and Pages deployment 36742880459 succeeded. Real screenshots remain outstanding.

## Product pricing, site icon and public copy (2026-09-30)

- Pricing is integrated into the Blackbird product page at #pricing, retaining the
  approved regional prices, country hint, currency selector and matching checkout links.
  Existing shop pages remain accessible but are unlisted in navigation and the sitemap;
  the site's purchase links now point directly to product pricing.
- Added the existing app Incogent icon verbatim as favicon.ico and PNG/touch icon.
- Replaced all 57 public media-production briefs with short image descriptions and
  removed the public brief inventory. Removed internal review/test-status wording from
  provider guides, simplified awkward reference copy, and replaced unfinished About/home
  copy with factual customer-facing text. Technical Action-authoring instructions remain.
  The footer no longer advertises unfinished website work. Actual images remain to be added.
- Policy, localization, build, site and documentation checks passed; EULA hashes match.
  Browser checks at 390/1440px passed for regional pricing, manual currency/checkout,
  navigation, concise captions, favicon links and retained shop pages. Published in ccf5d78
  and 9f0d7e6; final validation 36739075148 and Pages deployment 36739074965 succeeded.
  Live checks verified product pricing, absence of shop links, icon assets, cleaned guide
  content and both retained shop URLs (HTTP 200).

## Regional currency display (2026-09-30)

- Completed: country-based currency hint from existing incogent-edge GET /api/currency,
  with USD fallback and manual USD/CAD/EUR/GBP/AUD selector. Only the explicit preference
  is saved locally. No location permission, external geolocation service or location storage.
- One price at a time: US$149 / C$219 / EUR159 / GBP139 / A$239. USD/CAD tax-exclusive;
  EUR/GBP/AUD tax-inclusive. Manual selection wins over a late country response.
- Five fixed-currency Managed Payments links use the existing approved Price, license
  metadata, quantity selection, terms consent and confirmation redirect. The old general
  link remains valid; website uses the currency-specific links. Existing fulfillment accepts
  these currencies and the same price ID without licensing changes.
- Edge deployed as 1579b4ea-45a3-4d21-913f-1f3c3a4722cb; all 84 backend tests pass.
  Website policy/i18n/build/site/documentation checks pass and authoritative EULA hashes match.
  Browser checks passed at 390/1440px, all five currency/price/link/tax combinations,
  stored preference, late-response race, failure/unknown fallback and JavaScript disabled.
  All five live checkouts show the corresponding approved amounts. No payment was made.
- Published in eb79d95; validation 36665117189 and Pages 36665117262 succeeded.
  Live mobile browser verified the selector, C$219 price and matching CAD checkout.
  Live currency endpoint returned HTTP 200/private/no-store; contact remains 405 on GET
  and Windows download remains 302. No additional user setup required.

## Purchase page simplification (2026-09-30)

- User requested simpler marketing presentation. Show one prominent US$149 per-seat price,
  one-time purchase/tax qualifier, buy button and a short license-terms link in one centered card.
- Removed the country list, quantity limits, delivery/recovery instructions and detailed terms prose
  from this page. Recovery remains on support/confirmation pages. Regional checkout pricing is unchanged.
- CSS cache version bumped. Policy, i18n, build, site and documentation checks pass; EULA hashes match.
  Browser checks at 390/1440px show no overflow, a single USD price and the correct live checkout link.
  Published in b03bbed; GitHub validation 36664230591 and Pages deployment 36664229661 succeeded.
  Live HTTP checks confirm the simplified card, correct checkout link and removal of the country/quantity copy.

## Production purchasing rollout (2026-09-30 UTC)

- User-confirmed activation remains complete; no repeat is required without a material activation change.
  User verified the refunded purchase's resend enters review/payment_blocked without an email.
- Production backend enabled as 77dfda7a-a772-47f9-a20a-8abc1552e8cb. All three runtime secrets
  are installed. Live Stripe account authentication and Resend acceptance passed using its simulated
  delivery address; no real payment or license issuance was performed during this check.
- Private D1 backup and isolated restore passed integrity checks: 612 licenses, including 600 dated
  commercial seats (20 per UTC purchase date September 30 through October 29). Migrations through
  0008 and 12 existing token fingerprints are complete. Replenishment remains an offline operation.
- Branded refund confirmations and daily failure/inventory alerts are deployed; 80 backend checks pass.
  The existing activation system is unchanged. The desktop updater gate is implemented but unpublished.
- Live Managed Payments link plink_1ULDqjL5NhSelnQXa2o77QV9 uses all five approved regional prices,
  1–10 seats, mandatory published terms consent, and the existing confirmation-page redirect.
- Website purchase copy/control is ready. Policy, i18n, build, site and documentation checks pass;
  authoritative EULA bytes match. Browser checks at 390/1440px show no overflow and the correct link.
  Hosted live checkout displays Blackbird Alpha, $149/seat, quantity selection and terms/privacy links.
- Published in a6a63d7. GitHub validation 36663440477 and Pages deployment 36663440247 succeeded.
  Public shop returns HTTP 200 with the active live link and all five prices; confirmation and policy
  routes return 200. Production has no failed work or orders from deployment checks. Checkout uses
  Incogent logo/green background are now verified live; coral accent is saved, while the Link payment button remains green.
- Operational instructions and deployment evidence: Blackbird/LicenseServer/blackbird-license-api/COMMERCE.md.

## Mobile theme control (2026-09-29)

- Moved the theme toggle after Menu in the shared header, matching desktop order and keyboard navigation. Kept the compact dropdown and left-aligned labels.
- Policy, localization, generated-site and documentation checks pass; authoritative EULA bytes match. Published as e3996da; Pages 36647202834 and validation 36647203725 succeeded. Live support page confirms Menu precedes the theme toggle.

## Support layout refinement (2026-09-29)

- Moved missing-license reassurance above the contact button so the action ends the section.
- Removed Discord buttons from both Blackbird download action groups. Discord remains
  prominent on the support page and homepage contact section. User reviewed the right-aligned dropdown and requested restoring left-aligned text.
  Left alignment restored. Reduced dropdown minimum width from 13rem to 9rem, with
  content-sized width and a viewport cap; retained 1rem padding. CSS cache version bumped.
- Policy, localization, build, site and documentation validation pass (69 pages); EULA hashes
  match. Included in the ongoing authorized website publication.

## App wordmark synchronization (2026-09-29)

- Copied the current app's Incogent_Wordmark.png and Incogent_Wordmark_Dark.png verbatim
  into website assets. Both are 314 x 80 pixels, suitable for 157 x 40 display at 2x density.
  Header switches between dark artwork for light mode and white artwork for dark mode,
  including automatic OS theme; CSS cache version bumped. All localized pages rebuilt.
- Email template uses the new white wordmark at 157 x 40. Local email preview uses the
  local asset until publication. Website publication is authorized and release validation passes. Deploy the revised
  email Worker only after verifying the published asset URL.
- Policy, localization, build and site validation pass (69 pages); authoritative EULA
  hashes match. All 52 backend checks pass. No higher-resolution source is needed for
  current placements; a 628 x 160 export would support larger 314 x 80 displays at 2x.

## Complete

- [x] Static GitHub Pages site with generated English pages, locale-aware templates, canonical URLs, sitemap, redirects, and automated validation.
- [x] Incogent branding and responsive layout; wide homepage video with narrow text columns; narrow section introductions with wider contact and feature grids.
- [x] Blackbird-first navigation: Shop goes directly to the Blackbird shop and the footer links directly to Blackbird.
- [x] YouTube embeds on the homepage and below the Blackbird downloads, with muted autoplay, looping, and native controls.
- [x] Public Privacy Policy and authoritative Blackbird EULA rendered with working URL/email links and legal-page switch buttons. EULA synchronization instructions recorded in AGENTS.md.
- [x] Public shop published with approved regional pricing, entitlement details and live Stripe purchase link.
- [x] Developer documentation and build sources excluded from Pages deployment while retained in Git.
- [x] Deployed EXE/MSI downloads, contact delivery, mobile navigation, legal links, and deployment exclusions verified. Completion is based on the user's confirmation on 2026-09-09; do not reopen these as unverified because older audits say otherwise.
- [x] Practical Blackbird website copy drafted in BlackbirdPracticalInfoDraft.md.
- [x] Marketing clip suggestions prepared in MarketingClipBrief.md.

## Next: practical product information

- [ ] Review and publish the practical copy draft: installation, prerequisites, updates, release notes, alpha expectations, and support.
- [ ] Confirm minimum Windows version, supported CPU architectures, and meaningful hardware/storage requirements before publishing specific numbers.
- [ ] Confirm draft behavior against the publicly distributed build; source-repo features can precede a release.
- [ ] Link release notes from authoritative published release data; never publish ReleaseNotes/draft.md.
- [x] Link documentation beside the download controls at the top and bottom of the Blackbird product page. The documentation agent owns full documentation and worked examples.

## Blackbird purchasing setup (2026-09-29)

- User confirmed the resend arrived with identical codes, then completed the two-seat sandbox
  refund. Both assigned codes are held and their deployed update-eligibility checks return false;
  the earlier single-seat purchase remains eligible. The test exposed an incorrect livemode
  requirement on Stripe Refund objects. Fixed the handler and test fixtures; all 76 backend
  checks pass. Sandbox Worker 2fbe9c2c-a3ee-4bd4-9730-de3aba4aee9e deployed. The user completed the new resend check: review/payment_blocked with no email. Existing activation is user-verified; current production status is recorded above.

- [x] Backend-owned immediate manual resends deployed to sandbox Worker
  acad7ffd-fb4e-4b63-b337-e16e6f7e7370 after private backup and migration 0007. The existing
  support tool persists the job, then uses a short-lived single-use trigger; scheduled recovery
  remains the fallback. All 73 backend checks pass. Live authorization/replay checks passed
  without sending email or changing the original purchases. No website UI change or new paid
  service. Action-only handoff is in Blackbird Docs/CommerceRecoveryActionHandoff.md; the other
  agent owns only the private Blackbird Action. Production commerce remains disabled.

- [x] Private verified-purchase resends preserve assigned codes and delivery history; original
  Stripe event reconciliation preserves purchase dates. Refund/dispute restrictions now cover
  recovery, redemption and the new built-in updater download gate. Sandbox Worker
  5ec1f010-de8c-4222-8cf5-280b237980e9 deployed after backup and migration 0006; 24 token
  fingerprints populated. All 64 backend checks pass. Desktop Debug/Release builds and focused
  updater/licensing/trial/redemption tests pass; the app is not published. Deployed endpoint
  accepts a known assigned license and rejects malformed/unknown requests. Existing two sent
  orders are intact. Owner alerts and live purchase setup are now completed as recorded above; historical sandbox evidence remains valid. Operational commands live in Blackbird's COMMERCE.md.

- Email palette aligned with website CSS and deployed to sandbox: #2F665E to #7EB8AE
  header gradient, #B9564C primary action, matching website neutral/text colors. All 52
  backend tests pass; two-code desktop/mobile layout previews reviewed. User confirmed near-immediate inbox delivery on September 29. Multi-code contents
  and the new-logo email remain supplemental checks.

- [x] User-approved multiple-code purchases: sandbox quantity selector enabled for 1–10
  seats with quantity-aware validation, complete atomic allocation, one email with all
  codes, stable retries and full-order refund holds. Migration 0005 and Worker deployed;
  52 tests pass and existing purchase preserved. Next user test is two seats.
- [x] Refined sandbox Stripe product name and entitlement description. Managed Payments
  rejects custom checkout text. Logo/colors require a Dashboard step because the connector
  does not expose account branding; hosted visual confirmation remains pending.

- [x] Stripe plugin installed and MCP OAuth verified for Incogent sandbox and live.
  Stripe's implementation planner accepted Managed Payments Payment Links for the
  initial one-time hosted checkout.
- [x] Configured and read back the sandbox alpha offering: $149 USD per seat,
  one-time, with 12 months of updates and perpetual use of covered versions.
  Sandbox Payment Link confirms Managed Payments enabled and Stripe-issued invoices.
  Applicable tax is added; one seat per purchase initially. No public purchase CTA.
- [x] User selected continued offline signing. Blackbird's commerce/licensing plans
  now record Stripe and purchase-date-specific license batches. The update cutoff
  must be based on purchase, not generation/redemption time. Online signing is deferred.
- [x] Implement and deploy isolated sandbox webhook, dated existing-license allocation,
  retryable Resend delivery and refund/dispute holds in the Blackbird license Worker.
  API signature smoke checks pass; automated D1 tests cover duplicates, concurrency,
  missing stock, email failures and refund blocking. Production licensing is unchanged.
- [x] Configure runtime credentials and signed sandbox inventory; verify a sandbox payment,
  license assignment and inbox delivery (user confirmed September 29).
- [x] Deploy branded HTML/plain-text email and immediate post-persistence fulfillment,
  retaining five-minute recovery. All 48 backend tests pass; desktop and 390px mobile
  previews reviewed. Next purchase checks the new inbox appearance and delivery timing.
  Email refined with a shorter friendly welcome, documentation button, existing app Discord
  support link and gradient header. No sandbox banner in the body. 48 tests and refreshed
  desktop/mobile previews pass. Missing-email support/resend remains launch follow-up;
  self-service recovery is proposed, not implemented.
- [ ] Complete activation, updater revocation and generated purchase/success pages.
  Final tax presentation, production eligibility and purchase-to-redemption validation remain outstanding.
- [x] Sandbox Stripe runtime key configured as an encrypted Worker secret; verified
  expected account and sandbox price access. Resend secret and sender/recipient settings
  are now saved and their binding types/formats verified. Dated sandbox inventory for
  September 29/30 is imported and read back; payment/email validation is complete.
- [x] Live catalog product and $149 USD one-time price created and verified after
  an empty live catalog check. Managed Payments onboarding remains in progress;
  no live purchase link or website sales enabled. Stripe IDs are in the integration record.
- [x] User approved regional pricing: US $149 USD before applicable sales tax;
  Canada C$219 before applicable tax; euro area EUR 159, UK GBP 139 and Australia
  AUD 239 inclusive of applicable VAT/GST. Entitlements are unchanged.
- [x] Configured regional currency options on the existing sandbox and live prices.
  Independent API readback confirms USD 149 / CAD 219 exclusive and EUR 159 /
  GBP 139 / AUD 239 inclusive, active one-time prices, and no recurring interval.
  Stripe access is working; existing product/price IDs and metadata are preserved.
- [ ] Validate hosted currency selection and tax presentation, including European
  buyers paying in USD. Update website prices and purchase flow once Stripe checkout
  and fulfillment work, as requested by the user. Public shop remains coming soon.
  Account defaults were not changed. Documentation whitespace checks passed;
  no live purchase link or production fulfillment enabled.
- Incogent Resend sender is configured on updates.incogent.io; inbox delivery is verified.
- Purchasing work is authorized; the public shop remains coming soon until
  fulfillment is verified. Sandbox Worker deployment and operations evidence are in
  `E:/GitHub/Blackbird/LicenseServer/blackbird-license-api/COMMERCE.md`.
  See [StripeCheckoutIntegration.md](StripeCheckoutIntegration.md) for the draft
  design, Stripe object IDs, planner evidence and remaining sequence. Documentation
  whitespace checks passed; no desktop runtime changes or production licenses.

## Missing-license help (2026-09-29)

- Added a generated support page with a Didn't receive your license? section, private
  contact instructions and existing documentation/Discord links. Support is linked from
  the shared footer and both Blackbird download sections.
- Added an informational purchase confirmation page with the missing-license link.
  It neither verifies payment nor issues licenses; webhook fulfillment remains authoritative.
- Policy, localization, generation and site validation pass (69 pages, 66 sitemap URLs).
  Authoritative EULA and website copy hashes match. These pages are included in the authorized website release;
  connect the Stripe redirect only after verifying publication. Authenticated resend tooling and
  self-service recovery are still unimplemented.
- Cost constraint: retain existing Worker/D1/Resend services and free-plan compatibility;
  no paid upgrade, queue service or always-running server authorized. Faster sending uses
  the existing webhook invocation with waitUntil and the existing five-minute recovery cron.

## Discord support visibility (2026-09-29)

- Added Get support on Discord buttons beside documentation at both Blackbird download
  sections, using the configured invite confirmed by the user (`AxxpQ8h`). Updated the
  homepage Discord card to explicitly offer direct Blackbird support.
- Generated pages included in the authorized GitHub Pages release. Policy, localization,
  build and site checks pass (67 pages). Source and website EULA hashes match.
- Email uses the same confirmed invite and is deployed to the sandbox Worker. Email design
  and missing-email recovery status are recorded in the Blackbird commerce operations guide.

## Deferred by user

- [ ] Final About, Services, homepage About/contact copy, and company proof. Still to come; do not invent experience or shipped work.
- [ ] User records short marketing clips and supplies approved assets. Use MarketingClipBrief.md as options, not a required production checklist.
- [ ] Replace the long YouTube video with those curated assets when supplied. Keep hosting essentially free and avoid services with automatic usage overages. GitHub Pages is the agreed direction for small self-hosted assets.
- [ ] Additional locales after English content and product vocabulary settle.

## Later quality improvements

- [ ] Add automated browser/accessibility regression coverage and performance budgets as the site stabilizes. This is additional automation, not a claim that the verified user journeys are broken.
- [ ] Add product social-sharing imagery and accurate SoftwareApplication metadata.
- [ ] Revisit production monitoring/security headers with the companion Cloudflare project where useful.

## Boundaries and maintenance

The Cloudflare repository owns contact, downloads, and analytics infrastructure. Do not infer its current deployment status from the September 3 audit. Analytics activation and operational details belong in that repository's current plans.

For each substantive website change, update this plan's date and affected status, validation evidence, remaining work, or decisions in the same change. Distinguish implemented, verified, drafted, and deferred work. User-confirmed verification is valid evidence and should be labeled as such.

## Companion developer portal update — 2026-09-09

2026-09-10 publication dates: Published (UTC) column deployed in analytics using
GitHub release publication time. Snapshot refreshed; 24 targeted tests and
desktop/mobile layout checks passed. Backend deployment record contains version
ID; authenticated owner visual verification remains outstanding. No public-site change.

2026-09-10 collector repair: removed redundant GitHub calls (normally one request
per collection), added safe scheduled-failure categories and a later same-day
retry that skips successful days. Cloudflare scheduled-handler test saved fresh
production counts; next natural cron remains to be observed. Deployment/test
evidence is maintained in the backend Docs/GitHubDownloadReporting.md. No public
website build, app collection changes, or paid-service upgrades are involved.

App-version reporting update: backend accepts the new rolling 2.1.0 contract;
the revised privacy policy is published (b4f45da, live content verified), and old
2.0.0 reports remain compatible. Production Worker version is
6e73920f-7c56-4ea5-86a2-8a9abc99fd60; 77 tests and staging acceptance/retry checks pass.
Daily v1 UI/ingestion is retired without deleting historical data. Version counts
are sealing-date reporting app-days, not unique installations. App integration
and revised consent are required; handoff and deployment evidence belong in
incogent-cloudflare/Docs/UsageAnalyticsAppVersionHandoff.md. Policy rendering,
i18n and site validation passed; authoritative EULA and website copy match.

License dashboard improvements are deployed to production in incogent-cloudflare: recent allocation references, compact UTC expirations, and short redemption-code lookup. Deployed 2026-09-09 after 74 tests passed. Standing backend deployment authorization is recorded in AGENTS.md. Track implementation and validation in that repository’s Docs/DeveloperPortalLicensingPlan.md; this does not change the public shop or enable purchases.


## Blackbird documentation draft (2026-09-22)

- Completed the authorized full writing pass: 57 guides plus a neutral contents page at
  `/en/products/blackbird/docs/`, covering everyday use, setup, common tasks, providers,
  packages, authoring, troubleshooting, and reference.
- Canonical prose is `i18n/docs/en.json`, rendered through the existing site build and theme;
  CSV retains page metadata. Navigation, full-text search, section anchors and related guides
  work across the complete draft. The home-page design remains open for user review.
- Every guide has a specific media brief; the overview has a filterable production inventory.
  No screenshots or videos were produced. Two read-only shared-setting example packages are
  downloadable source, with installation and testing instructions in the authoring sequence.
- Validation: localization and generated-site validation pass (67 pages); focused documentation
  validation checks all articles, media briefs, links, JSON examples and sample consistency.
  Both downloadable scripts passed in Windows PowerShell with an isolated context; ZIP contents
  match the source downloads. The overview passed 1440px/390px overflow and anchor checks in
  both themes. Search and media filtering passed an isolated DOM harness; the test browser blocks
  page JavaScript, so ordinary browser interaction and full-page visual review remain supplemental checks.
- Publication authorized by the user on 2026-09-22. Documentation links are present at the top and
  bottom of the product page; all 58 documentation routes are indexable and included in the sitemap.
  Development-version notices remain visible. At the user's explicit request, image/video briefs
  and the overview media inventory remain visible for later replacement. Release-build review, media production and vendor tool-version/live-upload
  verification remain follow-up; no certified minimum versions are claimed.
- Publication validation: policy, i18n, build, site and documentation checks pass (67 pages,
  65 sitemap URLs). Authoritative EULA SHA-256 matches the website copy. Edge/Playwright checks
  at 1440px and 390px passed for the product page, documentation overview and installation guide
  without horizontal overflow; screenshots reviewed, both product links present, and live local
  search returned 13 guides for "shared settings". Documentation checks now run in CI and guard
  discoverability and retention of media placeholders.
- Published in commit `62ab1f3`; GitHub validation run `35792263362` and Pages deployment
  `35792262732` both succeeded. Production HTTP 200 checks passed for the documentation overview,
  installation guide, product page, search index, documentation script, example ZIP and sitemap.
  Live product links and the installation guide's media placeholder were confirmed.
- Maintain the content using [BlackbirdDocumentationMaintenance.md](BlackbirdDocumentationMaintenance.md).

## Mobile documentation navigation (2026-09-22)

- Collapsed the mobile sidebar into a sticky Browse guides control with search and section groups.
  On this page opens beside it; only one panel stays open. Panels scroll within the viewport,
  close on selection, outside click or Escape, and preserve keyboard focus for section links.
  The desktop sidebar remains expanded. Native disclosure controls also work without JavaScript.
- Kept all image/video placeholders and the media inventory. Bumped CSS and documentation script
  cache versions. No article wording or release-version claims changed.
- Validation: policy, localization, build, site and all 57 guide checks passed; source EULA hashes
  match. Edge/Playwright checked 320, 390, 720, 900 and 1440px widths without horizontal overflow.
  Mobile article titles appear near the top (198px); search, panel switching, anchor clearance,
  Escape, desktop resize and no-JavaScript browsing passed. Light/dark screenshots reviewed.
- Published in `bb14201`; Pages run `35816312463` and validation run `35816313854` succeeded.
  A production mobile browser confirmed the collapsed sidebar, working search (13 results for
  "shared settings"), and preserved media placeholder. Release-build review and media production
  remain outstanding as above.

## Website publication (2026-09-29)

- User authorized publication. Policy, localization, build, site and documentation checks pass
  (69 pages, 66 sitemap URLs); EULA hashes match. Desktop/mobile layouts checked without
  horizontal overflow. Automated browser did not load image assets; copied logo bytes match
  the app source. Public asset verification follows deployment.
- Release includes app wordmarks, theme-aware header, Discord/support links, missing-license
  help and informational confirmation page. Public purchases remain disabled. Unrelated
  AGENTS.md and draft-document changes are excluded from the release commit.
- User reports sandbox email arrived nearly immediately; this is confirmed inbox evidence.

### Publication result

Published in ef14af1. GitHub validation 36644462706 and Pages deployment 36644462345
succeeded. Production product/support/confirmation pages return HTTP 200 with new logo
markup; both public wordmark files match repository/app bytes. Live mobile light/dark
checks select the correct logo and show no overflow. The automated browser blocks image
loading even after its temporary profile setting was changed; visual image loading remains
a browser limitation, not verified by that check. Asset HTTP/content checks passed.
Sandbox Worker 675bbb9b-e812-4b17-a6a5-5ca45adf3502 now uses the published wordmark;
sandbox Payment Link redirects to the verified public confirmation page. D1 confirms
one sent single-seat order and one sent two-seat order, with three assigned codes.
User confirms near-immediate inbox delivery. Live purchases remain disabled.
