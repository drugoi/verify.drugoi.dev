---
name: verify.drugoi.dev
description: Clean Documentation Standard light edition for Kazakhstan and CIS developer account verification — pure white ground, soft slate panels, deep slate ink, and a single cobalt-blue interactive accent.
colors:
  accent: "#2563EB"
  accent-hover: "#1D4ED8"
  accent-soft: "#EFF6FF"
  accent-border: "#BFDBFE"
  surface: "#FFFFFF"
  surface-subtle: "#F8FAFC"
  surface-muted: "#F1F5F9"
  border: "#E2E8F0"
  border-strong: "#CBD5E1"
  ink: "#0F172A"
  ink-secondary: "#475569"
  ink-muted: "#64748B"
  success: "#047857"
  success-soft: "#ECFDF5"
  success-border: "#A7F3D0"
  warning: "#B45309"
  warning-soft: "#FFFBEB"
  warning-border: "#FDE68A"
  danger: "#B91C1C"
  danger-soft: "#FEF2F2"
  danger-border: "#FECACA"
typography:
  display:
    fontFamily: "Onest, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 1.35rem + 2vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Onest, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(1.375rem, 1.1rem + 0.9vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.22
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Onest, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Golos Text, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.96875rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
  body-sm:
    fontFamily: "Golos Text, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Golos Text, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
  badge:
    fontFamily: "Golos Text, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0em"
    fontFeature: "\"tnum\" 1"
rounded:
  xs: "0.3rem"
  sm: "0.375rem"
  md: "0.5rem"
  lg: "0.75rem"
  full: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  base: "16px"
  lg: "20px"
  xl: "24px"
  2xl: "32px"
  section: "56px"
  section-gap: "80px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "0.625rem 1.125rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.surface}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "0.625rem 1.125rem"
  button-secondary-hover:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink}"
  filter-pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0.375rem 0.75rem"
  filter-pill-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
  doc-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px 24px"
  doc-card-subtle:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px 24px"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.md}"
    padding: "0.5rem 0.75rem"
  top-header:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    height: "64px"
    padding: "0 32px"
  method-drawer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px 24px"
  cis-tabs:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px 24px"
---

# Design System: verify.drugoi.dev

## Overview

**Creative North Star: "The Daylight Developer Handbook"**

`verify.drugoi.dev` follows the Clean Documentation Standard (`canon`, peer reference: Stripe Docs): a calm, daylight-first single-column technical handbook built for mobile developers working through Google Play Console verification under time pressure. Every surface rests on pure white ground separated by soft slate secondary panels, crisp hairline slate dividers, and generous vertical air so a reader can route straight to their bank, inspect a real redacted screenshot, and verify exact field matching without visual noise.

The visual system rejects cramped multi-column sidebars, decorative ruling rails, stacked uppercase eyebrow kickers, heavy drop shadows, emoji-as-icons, and promotional urgency. Authority comes from typographic clarity and interactive restraint: bold Cyrillic-native `Onest` headings paired with calm `Golos Text` prose capped at `65ch`, tabular `JetBrains Mono` strictly for document strings, prices, and codes, a single cobalt-blue interactive accent, and purposeful semantic pills reserved for pass likelihood and ban warnings.

**Key Characteristics:**
- Pure white daylight ground with a three-step slate surface ramp (`#FFFFFF` / `#F8FAFC` / `#F1F5F9`), crisp 1px `#E2E8F0` hairlines, and deep slate ink (`#0F172A`).
- Single cobalt-blue (`#2563EB`) interactive accent across CTAs, active filters, tab indicators, and focus states, paired with disciplined emerald, amber, and crimson semantic status badges.
- Single-column guided reading layout (`880px` reading container, `1120px` header/footer chrome, zero sidebars) with generous `56px–80px` section rhythm.
- Native disclosure accordions synchronized with the open-edge Kazakhstan comparison table, paired with a 100% client-side Payments Profile ↔ Document diff checker.
- Flat-by-default surfaces with `8px–12px` corners, micro-crisp `16px` stroke SVG icons, and restrained `150ms–180ms` color transitions clamped under `prefers-reduced-motion`.

## Colors

The palette pairs a pure daylight neutral slate foundation with one cobalt-blue interactive voice and strictly scoped semantic status tints for verification reliability and account-ban warnings.

### Primary
- **Cobalt Blue** (`#2563EB`, `accent`): Primary CTA fill, active filter pills, active CIS tab bottom rule, interactive links, checked checkboxes, and keyboard focus outlines.
- **Deep Cobalt** (`#1D4ED8`, `accent-hover`): Primary button hover state and accessible high-contrast foreground text on `accent-soft` pills, step circles, active tabs, and branch script callouts.
- **Cobalt Mist** (`#EFF6FF`, `accent-soft`): Soft highlight surface for the update date pill, active mobile nav link, numbered step circles, branch script callout box, and PoA tags.
- **Cobalt Hairline** (`#BFDBFE`, `accent-border`): Subtle accent border and link underline tint in support callouts.

### Neutral
- **Pure White** (`#FFFFFF`, `surface`): Root page canvas, primary documentation cards, open accordion drawers, form inputs, and secondary button fills.
- **Soft Slate** (`#F8FAFC`, `surface-subtle`): Recessed secondary cards (`.doc-card-subtle`), table header rows, figure backdrops (`ScreenVisual`), tab strip headers, mobile nav bar, and page footer.
- **Muted Slate** (`#F1F5F9`, `surface-muted`): Inline `<code>` chips, neutral backup-chance badges, schematic tags, and `ID` document tags.
- **Slate Hairline** (`#E2E8F0`, `border`): Universal 1px structural divider for cards, table rows, section top rules, header/footer boundaries, and accordion separators.
- **Strong Slate Border** (`#CBD5E1`, `border-strong`): Interactive control strokes on secondary buttons, text inputs, checkboxes, open accordion outlines, and hover-darkened filter borders.
- **Deep Slate Ink** (`#0F172A`, `ink`): Primary display headings, card titles, strong emphasis, form labels, tabular prices, and step instructions.
- **Slate Prose** (`#475569`, `ink-secondary`): Standard paragraph body copy, card descriptions, inactive navigation links, caveats, and figure captions.
- **Muted Slate Ink** (`#64748B`, `ink-muted`): Helper text, table column headers, timestamps, input placeholders, footer meta, and resting disclosure chevrons.

### Semantic Status
- **Emerald Pass** (`#047857`, `success` / `#ECFDF5`, `success-soft` / `#A7F3D0`, `success-border`): Reserved for high-pass reliability pills, positive address-checker verdicts, and organization production-access cells.
- **Amber Caution** (`#B45309`, `warning` / `#FFFBEB`, `warning-soft` / `#FDE68A`, `warning-border`): Reserved for medium-pass reliability pills on conditional verification methods.
- **Crimson Alert** (`#B91C1C`, `danger` / `#FEF2F2`, `danger-soft` / `#FECACA`, `danger-border`): Reserved strictly for the PDF-editing ban warning, rejection code badges, address-checker mismatch verdicts, and mandatory-testing caveats.

### Named Rules
**The Single Interactive Voice Rule.** Cobalt Blue (`#2563EB`) is the only interactive brand color; never introduce competing purples, teals, or decorative gradients on interactive controls.

**The Scoped Semantic Tint Rule.** Use Emerald, Amber, and Crimson strictly for factual verification outcomes (pass chance, diff results, ban warnings) — never as decorative card themes or marketing highlights.

**The Accessible Tint-Pair Rule.** Whenever rendering small text inside Cobalt Mist (`#EFF6FF`), always use Deep Cobalt (`#1D4ED8`) rather than base Cobalt Blue (`#2563EB`) to keep contrast crisp across small `11px–12px` labels.

## Typography

**Display Font:** `Onest` (with metric-adjusted `Onest Fallback` at `size-adjust: 105.2%`, system sans-serif fallback)
**Body Font:** `Golos Text` (with metric-adjusted `Golos Text Fallback` at `size-adjust: 104.5%`, system sans-serif fallback)
**Mono Font:** `JetBrains Mono` (with `JetBrains Mono Fallback` and system monospace fallback). The Kazakh locale uses `Noto Sans Mono` for full Kazakh Cyrillic and tenge sign coverage.

**Character:** Calm, Cyrillic-native technical clarity — geometric neo-grotesque `Onest` anchors headings with tight negative tracking, humanist `Golos Text` sustains comfortable long-form scanning in Russian and English, and tabular `JetBrains Mono` isolates prices, addresses, error codes, and UI paths from prose.

### Hierarchy
- **Display** (`700`, `clamp(2rem, 1.35rem + 2vw, 2.75rem)` / `32px–44px`, `1.1` line-height, `-0.03em` tracking): Page `<h1>` headline only, set with `text-wrap: balance` and capped at `22ch–24ch`.
- **Headline** (`700`, `clamp(1.375rem, 1.1rem + 0.9vw, 1.75rem)` / `22px–28px`, `1.22` line-height, `-0.02em` tracking): Major `<h2>` section headings across the home handbook and topic subpages.
- **Title** (`700`, `1.25rem` / `20px` down to `1rem` / `16px`, `1.3` line-height, `-0.015em` tracking): `<h3>` drawer headers, CIS country panel titles, donation headings, and rejection/FAQ card titles.
- **Body** (`400`, `0.96875rem` / `15.5px` token with `15px–16px` section leads, `1.7` line-height): Main handbook prose capped at `65ch` with `text-wrap: pretty`.
- **Body Small / UI** (`400–500`, `0.875rem` / `14px`, `1.6` line-height): Buttons (`.btn-primary`, `.btn-secondary`), top navigation links, step instructions, comparison tables, and card copy.
- **Label** (`500–600`, `0.75rem` / `12px`, `1.4` line-height): Form labels, table headers, filter pills, metadata strips, figure captions, and small uppercase list subheaders (`tracking-wider`).
- **Badge** (`600`, `0.6875rem` / `11px`, `1.3` line-height): Semantic reliability pills, rejection code chips, numbered step circles, schematic labels, and screenshot source attribution lines.
- **Mono** (`400–600`, `0.75rem` / `12px`, `1.5` line-height, `tabular-nums`): Bank prices, two-digit method indices, error codes, country codes, `<input>` / `<textarea>` address fields, copyable bank scripts, and `<pre>` appeal templates.

### Named Rules
**The Readable Measure Rule.** Cap all narrative paragraphs and section leads at `65ch` (`max-w-[65ch]`) and display headings at `22ch–24ch` with `text-wrap: balance` so long Cyrillic sentences stay effortless to scan.

**The Functional Monospace Rule.** Reserve the locale’s monospace font for data values (fees, indices, country codes, verification error labels, profile/document strings, and code/email templates) with `tabular-nums` on every numeric column. Use the sans-serif styles for narrative paragraphs and headings.

**The No-Eyebrow Rule.** Never stack decorative uppercase category kickers above `<h1>`, `<h2>`, or `<h3>` headings; place freshness metadata (such as the update date pill) below the page title.

## Layout

The site uses a single-column guided reading layout with zero left or right sidebars. Sticky header and footer chrome span a `1120px` container (`px-4 sm:px-6 lg:px-8`), while all handbook content sits inside a centered `880px` reading column (`px-4 pt-10 sm:px-6 sm:pt-14`) with generous vertical rhythm: `64px–80px` (`space-y-16 sm:space-y-20`) between major sections, each separated by a `1px solid #E2E8F0` top divider and `56px` (`pt-14`) top padding, plus `scroll-mt-24` (`96px`) anchor offset to clear the `64px` sticky header.

Structured multi-column grids appear only where side-by-side scanning directly helps decision-making: the 2×2 scenario router (`gap-3 sm:grid-cols-2`), 2-column rejection cards (`gap-4 sm:grid-cols-2`), 3-column 2026–2027 timeline (`gap-4 sm:grid-cols-3`), asymmetric drawer body (`lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] gap-8`), and Address Checker + Pre-flight Checklist split (`lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-8`). Comparison tables use open left/right edges framed solely by top and bottom `1px` borders (`border-y`), collapsing to compact stacked list rows below `640px` (`sm`).

### Named Rules
**The Single-Column Focus Rule.** Keep primary reading flows inside the centered `880px` column without persistent sidebars, floating TOCs, or competing margin rails.

**The Open-Edge Table Rule.** Frame comparison tables with top and bottom `1px` hairlines (`border-y`) and horizontal row dividers rather than wrapping tables inside nested bordered cards.

## Elevation & Depth

Surfaces are **flat by default**. Visual hierarchy is created through the three-step neutral surface ramp (`#FFFFFF` ground, `#F8FAFC` recessed panels, `#F1F5F9` micro-chips) and `1px solid #E2E8F0` / `#CBD5E1` borders rather than drop shadows. Hover states shift background or border color in `150ms–180ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) without `translateY` card-lift or bounce.

### Shadow Vocabulary
- **Document Frame Hairline Shadow** (`shadow-xs` / `0 1px 2px 0 rgba(15, 23, 42, 0.05)`): Used exclusively inside `ScreenVisual` on real redacted screenshot frames and fallback UI schematics so document artifacts separate gently from their `#F8FAFC` figure backdrop.
- **Jump Highlight Ring** (`box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.18)` fading to `0` over `1200ms`): Transient confirmation pulse applied to a bank accordion drawer when jumped to from the top comparison table.
- **Input Focus Ring** (`0 0 0 2px rgba(37, 99, 235, 0.25)`): Paired with a `#2563EB` border shift on focused `AddressChecker` inputs and textareas; all other interactive controls use the global `2px solid #2563EB` `:focus-visible` outline at `2px` offset.

### Named Rules
**The Flat-By-Default Rule.** Never add drop shadows or hover-lift transforms to cards, buttons, navigation bars, or drawers; restrict `shadow-xs` strictly to embedded document/screenshot frames inside `ScreenVisual`.

## Shapes

The form language pairs restrained, modern `8px–12px` corners with crisp `1px` borders and `16px` stroke SVG icons (`stroke-width: 1.8`, rounded caps and joins). Major cards, drawers, scenario routers, and standalone figures use `12px` (`0.75rem`) corners; buttons, filter pills, inputs, embedded figures, alert boxes, and `<pre>` templates use `8px` (`0.5rem`) corners; compact tags, brand marks, and subpage navigation pills use `6px` (`0.375rem`) corners; checkboxes use `0.3rem` (`~5px`) corners; and status badges, step counters, and scrollbar thumbs use full pills (`999px`).

### Named Rules
**The Nested Radius Step Rule.** Keep inner elements one radius step tighter than their parent container (`12px` outer card/drawer → `8px` inner callout, input, or embedded figure → `6px` nested tag or copy button) so concentric corners remain optically balanced.

## Components

Every component prioritizes scannability, tactile state clarity, and low visual weight.

### Buttons
- **Shape:** Gently rounded rectangle (`0.5rem` / `8px` radius), `0.625rem 1.125rem` padding, `0.875rem` medium (`500`) `Golos Text`, `8px` icon gap.
- **Primary (`.btn-primary`):** Cobalt Blue (`#2563EB`) fill and border, Pure White (`#FFFFFF`) text.
- **Hover / Focus:** Transitions over `180ms cubic-bezier(0.22, 1, 0.36, 1)` to Deep Cobalt (`#1D4ED8`); `2px solid #2563EB` focus-visible outline at `2px` offset.
- **Secondary (`.btn-secondary`):** Pure White (`#FFFFFF`) fill, `1px solid #CBD5E1` (`border-strong`) border, Deep Slate Ink (`#0F172A`) text; hovers to `#F8FAFC` fill and `#64748B` border. Compact action variants step down to `px-3 py-1.5 text-xs`.

### Chips & Status Badges
- **Filter Pills:** `8px` (`0.5rem`) radius, `6px 12px` padding, `12px` medium (`500`). Unselected uses `#FFFFFF` fill, `#E2E8F0` border, `#475569` text; selected flips to solid `#2563EB` fill and border with `#FFFFFF` text (`aria-pressed="true"`).
- **Status Badges:** Full pill (`999px` radius), `1px` semantic border, `11px` semibold (`600`), `2px 10px` padding — Emerald (`#ECFDF5` / `#047857` / `#A7F3D0`), Amber (`#FFFBEB` / `#B45309` / `#FDE68A`), or Neutral (`#F1F5F9` / `#475569` / `#E2E8F0`).
- **Tag Chips:** Borderless `#F8FAFC` or `#F1F5F9` fills with `6px` (`0.375rem`) radius and `#475569` `12px` text.

### Cards / Containers
- **Corner Style:** `12px` (`0.75rem`) radius (`.doc-card`, `.doc-card-subtle`).
- **Background:** Pure White (`#FFFFFF`) for primary interactive cards (rejections, checker, CIS tabs, FAQ cards); Soft Slate (`#F8FAFC`) for recessed secondary containers (checklist, appeal template, timeline milestones, donation block).
- **Shadow Strategy:** Strictly flat (`box-shadow: none`); relies on `1px solid #E2E8F0` perimeter borders and `contain: layout style`.
- **Internal Padding:** `20px` mobile / `24px` desktop (`p-5 sm:p-6`), expanding to `32px` (`p-8`) on the full donation block and 404 card.

### Inputs / Fields
- **Style:** Pure White (`#FFFFFF`) background, `1px solid #CBD5E1` (`border-strong`), `8px` (`0.5rem`) radius, `8px 12px` padding, `12px` `JetBrains Mono` text with `#64748B` placeholders and `12px` medium `#0F172A` labels above.
- **Focus:** Border shifts to Cobalt Blue (`#2563EB`) with a `2px` `rgba(37, 99, 235, 0.25)` focus ring (`outline: none`).
- **Checkboxes (`.doc-checkbox`):** Custom `18×18px` `0.3rem`-radius box with `1.5px solid #CBD5E1`, filling with `#2563EB` and a crisp white CSS checkmark when checked (`160ms` transition).

### Navigation
- **Sticky Top Header:** `64px` (`h-16`) translucent white bar (`rgba(255, 255, 255, 0.92)` + `backdrop-blur-sm`) over a `1px solid #E2E8F0` bottom rule; left lockup pairs a `28×28px` cobalt `6px`-radius check badge with bold `15px` `Onest` domain text; center horizontal links (`14px` `#475569`, active `#1D4ED8` semibold); right primary cobalt `Поддержать` CTA.
- **Mobile Treatment (`<768px`):** Secondary horizontally scrollable link strip below the main bar on `#F8FAFC` with a right-edge fade mask; active route receives `#EFF6FF` fill and `#1D4ED8` text.
- **Topic Subpage Navigation:** Breadcrumb trail (`Главная / ...`) and horizontal `border-y` route-pill bar inside `TopicPageShell`.

### Bank Method Accordion Drawer
- **Signature Disclosure (`MethodCard`):** Native `<details class="method-drawer">` with `12px` radius and `1px solid #E2E8F0` border darkening to `#CBD5E1` when open. The summary displays a tabular two-digit index (`01`), bold `Onest` title, semantic pass-chance pill, subtitle, mono fee/channel metadata, and a `32×32px` bordered chevron toggle button (`rotate(180deg)` in `150ms`). Clicking any row in the top Kazakhstan comparison table clears active filters, opens only the chosen bank drawer, and plays the `1200ms` cobalt `methodJumpFlash` pulse. Inside, a two-column split pairs numbered `#EFF6FF` step circles, a copyable branch-script box, and caveats with an embedded `ScreenVisual`.

### CIS Country Tabs
- **Accessible Tablist (`CisTabs`):** Contained inside `.doc-card` with a `#F8FAFC` tab strip (`overflow-x-auto` with mobile right-edge fade). Tabs pair muted mono country codes (`RU`, `BY`, `UZ`, `GE`, `AM`) with country names and switch via a `2px` bottom `#2563EB` underline, `#FFFFFF` background fill, and `#1D4ED8` active ink, supporting full `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation.

## Do's and Don'ts

### Do:
- **Do** keep the page ground Pure White (`#FFFFFF`) and separate secondary containers with Soft Slate (`#F8FAFC`) and `1px solid #E2E8F0` borders rather than drop shadows.
- **Do** reserve Cobalt Blue (`#2563EB`) as the single interactive brand color and step down to Deep Cobalt (`#1D4ED8`) for small text on Cobalt Mist (`#EFF6FF`) tints.
- **Do** cap body prose at `65ch` in `Golos Text`, use bold `Onest` (`700`) with tight negative tracking for headings, and restrict `JetBrains Mono` with `tabular-nums` to prices, indices, codes, and document fields.
- **Do** maintain the nested corner hierarchy (`12px` cards/drawers → `8px` buttons/inputs/embedded visuals → `6px` tags → `999px` status pills and step circles).
- **Do** use `16px` stroke SVG icons from `Icon.astro` and clamp all transitions/animations to `0.01ms` under `prefers-reduced-motion: reduce`.
- **Do** keep the local Payments Profile ↔ Document matcher strictly client-side and clearly label schematic fallback visuals (`Схема интерфейса`) whenever a real redacted screenshot is absent.

### Don't:
- **Don't** reintroduce multi-column sidebars, decorative SVG ruling rails, apparatus section codes, or nested card borders around open-edge comparison tables.
- **Don't** stack uppercase eyebrow kickers above `<h1>`, `<h2>`, or `<h3>` headings.
- **Don't** apply drop shadows or `translateY` hover-lift animations to cards, buttons, or drawers (`shadow-xs` belongs only on embedded document frames inside `ScreenVisual`).
- **Don't** use Emerald, Amber, or Crimson as decorative marketing accents outside factual pass-likelihood pills, diff verdicts, and PDF-editing ban warnings.
- **Don't** use emoji glyphs as UI icons, invent unverified pass-rate numbers or screenshots, or add paywall/upsell visual urgency to voluntary donation blocks.
