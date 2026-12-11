# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary users:** Independent mobile developers and small dev teams in Kazakhstan (primary focus) and CIS countries (Russia, Belarus, Uzbekistan, Georgia, Armenia) who are preparing to register a developer account or are currently blocked during identity/address verification (especially Proof of Address in Google Play Console).
- **Job to be done:** Find a legitimate, currently working document and exact step-by-step path for their country, bank, and account type (personal vs organization), verify that their payment profile matches character-for-character before submitting, recover from rejections/SMS/deadlock loops, and publish without risking an account ban.

## Product Purpose

`verify.drugoi.dev` exists to eliminate weeks of trial-and-error and contradictory forum advice around developer account verification in regions where standard national IDs lack residential addresses and local banks omit addresses from default mobile statements.

Success means a developer lands on the site while stuck on verification, immediately identifies a working, up-to-date path for their situation, passes verification cleanly on the first valid submission, and optionally thanks the author with a voluntary donation.

## Positioning

An honest, developer-to-developer practical verification reference written specifically for Kazakhstan and CIS realities — pairing official platform rules with verified, dated local workflows (exact bank branch requests, mobile app toggles, operator-specific SMS tips, and support escalation scripts) rather than generic translated help articles or paid agency funnels.

Starting with **Google Play Console** (personal, organization/D-U-N-S, and 2026 Android Developer Verification), with planned future expansion into adjacent developer verification bottlenecks such as **App Store Connect**, **D-U-N-S**, and **AdMob**.

## Operating Context

- Developers typically visit under time pressure or stress after an unexpected rejection (for example, passport rejected for missing address, eGov screenshot rejected, or exhausted verification attempts).
- Real-world artifacts involved: physical government IDs, bank statements/certificates (Halyk Bank, Freedom SuperApp, Kaspi.kz, Altyn Bank, SWIFT requisites, CIS regional banks), insurance policies, utility/ISP invoices, eGov Mobile PDFs, Google Payments Profile, Play Console web/Android app, and D-U-N-S records (Interfax-Kazakhstan / Interfax-D&B).
- Deployed manually to `https://verify.drugoi.dev` on Cloudflare Workers Static Assets from a private GitHub repository (`drugoi/verify.drugoi.dev`); no automatic CI deployment pipeline.

## Capabilities and Constraints

- **Current capabilities:**
  - Step-by-step Kazakhstan Proof of Address guide (7 ranked methods with filterable view and annotated UI screen mockups).
  - Client-side Google Payments Profile ↔ Document name/address matcher (100% in-browser; user personal data never leaves the device) and pre-flight submission checklist.
  - Rejection troubleshooting, Kazakhstan/CIS SMS/device verification guidance, and copy-ready English appeal template for Verification Deadlock.
  - CIS country guides (Russia, Belarus, Uzbekistan, Georgia, Armenia), Personal vs Organization (TOO/OOO/IP + free D-U-N-S) guide, and 2026 Android Developer Verification (sideloading) overview.
  - Voluntary donation blocks (Kaspi.kz for Kazakhstan + Buy Me a Coffee / Telegram Tribute internationally) and community case submission link.
- **Hard constraints:**
  - **100% legitimate methods only:** Never recommend, demonstrate, or encourage editing PDFs, fabricating addresses, or bypassing KYC fraudulently; explicitly warn about permanent account/app bans.
  - **Free forever, no paywalls:** All verification guides, checklists, templates, and tools remain permanently free and open; monetization is strictly voluntary donations.
  - **Privacy-first tools:** Any name/address comparison or document helper must run strictly client-side with zero server transmission of personal identity data.
  - **Manual deployment and private source:** Repository stays private on GitHub; production deploys happen manually via `pnpm deploy`.
- **Open / undecided product facts:**
  - Exact rollout order and scope for future App Store Connect / AdMob verification sections.
  - Whether an English localization will be added later.

## Brand Commitments

- **Domain & identity:** `verify.drugoi.dev`, authored by Nikita (`@drugoi`, `drugoi.dev`).
- **Voice:** Developer-to-developer — direct, practical, honest about edge cases and failure rates, zero fluff, zero infobiz or upsell pressure.
- **Independence:** Independent developer handbook; explicitly not affiliated with Google LLC, Apple Inc., or any listed bank.
- **Visual standard:** Clean light developer documentation at Stripe Docs craft level — crisp white ground (`#FFFFFF`), soft slate surfaces (`#F8FAFC`), subtle `#E2E8F0` borders, deep slate ink (`#0F172A`), single cobalt-blue (`#2563EB`) primary interactive accent, generous vertical air, and a single-column guided reading layout free of competing sidebars or boxy apparatus codes.

## Evidence on Hand

- **Verified research & structured content (as of December 2026):** `src/data/verification.ts` (official Google Play Console country requirements, Freedom Bank Oct 2026 knowledge base, Android Developer Verification 2026 docs, verified developer reports across KZ/CIS).
- **Verified real screenshots + annotated fallback schematics:** 6 real redacted screenshots (`public/screenshots/*.webp` + `*-preview.webp` for Halyk Bank, Kaspi.kz, Alatau City Bank SWIFT details, Alseco utility invoice, eGov Form-2 PDF, and Google Play Console D-U-N-S confirmation) with source attribution, plus 3 clean fallback UI schematics (Freedom SuperApp address toggle, Insurance policy, Payments Profile pencil) in `src/components/ScreenVisual.astro` and `src/config/screenshots.ts`.
- **Explicit absences (must not be fabricated):**
  - 3 remaining slots (`freedom-superapp`, `insurance-policy`, `payments-profile-pencil`) do not yet have verified real screenshots and keep schematic diagrams.
  - Final production Kaspi QR image (`qrImagePath: null` in `src/config/site.ts`).
  - User testimonials, verified pass-rate percentages, or donation counts do not exist and must not be invented.

## Product Principles

1. **Truth over optimism:** State real caveats, rejection risks, and outdated workarounds plainly — a developer's verification attempts are scarce and a ban is irreversible.
2. **Exactness at the friction point:** Give the exact menu path, branch request phrasing, and profile-sync action so the reader can execute immediately without guessing.
3. **Zero paywalls, zero dark patterns:** Earn support strictly through usefulness; donations stay respectful and unobtrusive.
4. **Local reality first:** Prioritize how documents, banks, eGov, and telecom carriers actually behave in Kazakhstan and CIS rather than parroting US-centric help docs.
5. **Stay dated and verifiable:** Keep explicit verification dates and links to primary official sources so readers know what still works right now.
