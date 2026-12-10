---
name: verify.drugoi.dev
description: Centre-Rail Reference Setting edition for Kazakhstan and CIS developer account verification — iron-black ink, rubric vermilion keys, unbleached bone paper, and a live 1px SVG ruling engine.
world: "rw-centre-rail-reference-setting"
colors:
  rubric: "#C23A2A"
  rubric-dark: "#9E2B1E"
  rubric-tint: "#F3E2DC"
  bone: "#F3EEE3"
  bone-deep: "#EAE3D4"
  bone-sheet: "#F8F5EE"
  ink: "#1A1A1A"
  ink-slate: "#52504B"
  rule-ash: "#C2BCB0"
typography:
  display:
    fontFamily: "Onest, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "3.05rem"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Onest, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.95rem"
    fontWeight: 700
    lineHeight: 1.16
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Onest, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.26
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Golos Text, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.08em"
    fontFeature: "\"tnum\" 1"
rounded:
  none: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  base: "16px"
  lg: "20px"
  xl: "24px"
  2xl: "32px"
  section: "56px"
components:
  button-rubric:
    backgroundColor: "{colors.rubric}"
    textColor: "{colors.bone-sheet}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.2rem"
  button-rubric-hover:
    backgroundColor: "{colors.rubric-dark}"
    textColor: "{colors.bone-sheet}"
  button-ink:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.15rem"
  button-ink-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
  filter-chip:
    backgroundColor: "{colors.bone-sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "6px 10px"
  filter-chip-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
  ref-plate:
    backgroundColor: "{colors.bone-sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "20px"
  ref-plate-double:
    backgroundColor: "{colors.bone-sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "32px"
  input-field:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
  input-field-focus:
    backgroundColor: "{colors.bone-sheet}"
    textColor: "{colors.ink}"
  masthead:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    height: "52px"
    padding: "0 32px"
---

# Design System: verify.drugoi.dev

## Overview

**Creative North Star: "The Centre-Rail Reference Edition"**

`verify.drugoi.dev` is set as a precision printed reference edition drawn by a live 1px SVG ruling engine rather than a generic software documentation site. Every surface rests on warm unbleached bone paper inked in iron-black and rubric vermilion, organized around a keyed vertical ruling rail (`A1`–`H1`) and wide right-margin apparatus notes so a developer blocked on Google Play Console verification can scan options, jump to a bank workflow, and verify exact field alignment without visual noise.

The visual system rejects rounded SaaS cards, pastel status pills, drop shadows, emoji icons, and promotional clutter. Its authority comes from editorial precision: bold `Onest` neo-grotesque display headings (`700`) paired with calm `Golos Text` body prose and tabular `JetBrains Mono` apparatus keys, sharp 90-degree corners, and hairline rules punctuated by registration ticks and square detents. Compared with the initial direction notes, the shipped build darkened the recessed paper step (`#EAE3D4`), tightened secondary slate ink (`#52504B`), and lightened secondary ash hairlines (`#C2BCB0`) to maximize reading contrast across long technical guides.

**Key Characteristics:**
- Strict three-ink palette (unbleached bone paper, iron-black/slate ink, and rubric vermilion) with zero secondary chromatic accents.
- Live 1px SVG ruling engine tracking scroll progress, section keys (`A1`–`H1`), horizontal leader ticks, and clickable square detents (`□`/`■`).
- Strictly flat, zero-radius geometry (`0px` everywhere) with overshooting 1px corner registration ticks and double-ruled editorial plates.
- Developer-forward Cyrillic-native type hierarchy pairing bold `Onest` headings (`700`), calm `Golos Text` reading prose (`64ch`–`66ch`), and tabular `JetBrains Mono` apparatus labels.
- Restrained, single-axis state transitions (`150ms`–`200ms`) with complete `prefers-reduced-motion` clamping and zero hover lift or bounce.

## Colors

A strict printed-reference palette built from three tonal bone papers, iron-black/slate inks, and a single rubric vermilion accent family.

### Primary
- **Rubric Vermilion** (`#C23A2A`): Primary action fills, active SVG ruling-axis progress stroke, active `9×9px` square detents and `15×15px` focus brackets, inline section key prefixes (`A1`–`H1`), centered `+` rubric divider, numbered callout keys, critical warning borders, text selection fill, focus outlines, and input caret color.
- **Deep Rubric** (`#9E2B1E`): Primary button hover fill and accessible high-contrast small uppercase labels on bone or tint paper (edition stamp `Ред. XII·2026`, plate numbers `ТАБЛ. I`, matrix method codes `A1.1`, active margin headings, and warning headers).
- **Rubric Paper Tint** (`#F3E2DC`): Subtle vermilion wash for specimen callout boxes, in-flow critical PDF-editing warnings, 2027 global timeline highlight, checker mismatch alerts, and method caveat plates (at 55% opacity).

### Neutral
- **Unbleached Bone** (`#F3EEE3`): Primary page ground, specimen stage background, resting detent fill, inset form fields, code blocks, and opaque SVG masks behind rail keys so the vertical axis never strikes through text.
- **Recessed Bone** (`#EAE3D4`): Secondary paper surface for plate and table header strips, active left-navigation row fill, mobile horizontal jump strip, colophon footer ground, scrollbar track, and secondary hover tint.
- **Crisp Sheet Bone** (`#F8F5EE`): Elevated foreground sheet for reference plates, double-ruled colophon support panel, active CIS tab fill, focused inputs, and high-contrast text on rubric or iron-black fills.
- **Iron-Black Ink** (`#1A1A1A`): Primary body and display ink, 1px hairline plate perimeters and overshooting corner ticks, major `2px` section rules, secondary button strokes and hover fill, medium-reliability badges, and resting detent borders.
- **Muted Slate Ink** (`#52504B`): Secondary explanatory prose, metadata values, table column headers, figure captions, inactive navigation items, and margin note body text.
- **Warm Ash Rule** (`#C2BCB0`): Secondary 1px hairlines for track borders, table row dividers, default input borders, resting vertical SVG ruling axis, inactive right-margin brackets, progress bar track, and metadata tag outlines.

### Named Rules
**The Three-Ink Discipline Rule.** Restrict every surface, divider, and status indicator to bone paper, iron-black/slate ink, and rubric vermilion — never introduce secondary semantic greens, blues, or pastel status pills.

**The Accessible Rubric Text Rule.** Reserve Rubric Vermilion (`#C23A2A`) for fills, 1px hairlines, and large keys; always step down to Deep Rubric (`#9E2B1E`) for small uppercase apparatus text on bone or rubric-tint backgrounds.

## Typography

**Display Font:** `Onest` (with `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` fallback)
**Body Font:** `Golos Text` (with `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` fallback)
**Label/Mono Font:** `JetBrains Mono` (with `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` fallback)

**Character:** A modern Cyrillic-first developer reference pairing — `Onest` at bold weight (`700`) with tight display tracking gives section titles contemporary technical punch without losing Cyrillic legibility, `Golos Text` keeps dense banking instructions calm and readable, and `JetBrains Mono` anchors codes, fees, dates, and apparatus on rigid tabular tracks.

### Hierarchy
- **Display** (`700`, `clamp(1.95rem, 1.35rem + 2.15vw, 3.05rem)`, line-height `1.06`, tracking `-0.03em`): Page `h1` thesis headline only, constrained to `21ch` with `text-wrap: balance`.
- **Headline** (`700`, `clamp(1.25rem, 1.15rem + 1.05vw, 1.95rem)`, line-height `1.16`, tracking `-0.025em`): Major `h2` section titles (`A2`–`H1`), always preceded inline by a bold `0.875rem` `JetBrains Mono` rubric section key.
- **Title** (`700`, `1.25rem` / `1.5rem` on method entries, line-height `1.26`, tracking `-0.015em`): `h3` method entries, rejection plates, checker blocks, and country panels, preceded inline by a bold monospace sub-key (`A1.1`, `B1.1`, `C1.1`, `[RU]`). Bank operator scripts use upright `Onest` semibold (`600`) at `15px` (`0.9375rem`).
- **Body** (`400` with `500`–`600` emphasis, `16px` lead / `15px` standard steps / `12px`–`14px` compact notes and tables, line-height `1.62`, `text-wrap: pretty`): Primary reading prose capped at `64ch`–`66ch` measure.
- **Label** (`600`–`700`, `0.6875rem` / `11px`, tracking `0.05em`–`0.12em`, uppercase): Buttons, masthead stamps, navigation keys, table headers, badges, margin-note titles, and specimen plate headers. Tabular figures (`font-variant-numeric: tabular-nums`) apply to all numeric metadata, prices, day limits, and folios.

### Named Rules
**The Tight-Tracked Bold Neo-Grotesque Rule.** Set all `Onest` display, headline, and title elements at bold weight (`700`) with tight negative tracking (`-0.03em` to `-0.015em`) and inline monospace keys (`A1`, `B1`, `A1.1`) rather than stacked uppercase eyebrow lines above headings; never apply synthetic `italic` to upright-only `Onest`.

**The Tabular Ledger Rule.** Apply tabular numerals (`tabular-nums`) in `JetBrains Mono` to every price, day count, section folio, method code, and checklist counter so vertical columns align cleanly without digit jitter.

## Layout

The page is framed inside a `1440px` maximum-width container (`16px` mobile, `24px` sm, `32px` lg horizontal padding) beneath a sticky `52px` running masthead and above a colophon footer on Recessed Bone (`#EAE3D4`). On wide desktop (`xl: 1280px+`), the body splits into a four-track Centre-Rail Reference Grid: a `216px` sticky left keyed navigation rail (`border-r` in Warm Ash), a `48px` live 1px SVG ruling engine channel, a flexible `minmax(0, 1fr)` calm reading column (`64ch`–`66ch` prose measure), and a `272px` sticky right annotation margin (`border-l` in Warm Ash).

Between `1024px` and `1279px` (`lg`), the grid drops Track 4 to a three-track layout (`216px` / `48px` / `minmax(0, 1fr)`) and surfaces critical warning notes in-flow beneath the first-viewport summary table. Below `1024px`, the layout collapses to a single reading column and activates a sticky horizontal scrollable keyed jump strip (`A`–`H`) docked beneath the masthead with automatic horizontal centering on scroll. Major sections (`B1`–`H1`) separate with `56px` (`3.5rem`) top margin, a `2px` Iron-Black top rule (`1px` on Sources `H1`), and `32px` top padding. Internal spacing follows a tight `4px / 8px / 12px / 16px / 20px / 24px / 32px` scale.

### Named Rules
**The Centre-Rail Alignment Rule.** Anchor every top-level section (`A1`–`H1`) to the live 1px vertical ruling axis at crisp half-pixel alignment (`x = 24.5` inside the `48px` track) with an optically centered square detent and horizontal leader tick; always place an opaque Unbleached Bone (`#F3EEE3`) mask behind rail labels and active focus brackets so the axis never bisects text.

## Elevation & Depth

This system is strictly flat: `box-shadow` is never used anywhere in the build. Spatial depth and foreground separation are established exclusively through a three-step bone paper ramp — Recessed Bone (`#EAE3D4`) for structural headers, chrome strips, and footers; Unbleached Bone (`#F3EEE3`) for the page canvas and inset specimen stages; and Crisp Sheet Bone (`#F8F5EE`) for foreground plates and focused inputs — paired with crisp 1px Iron-Black (`#1A1A1A`) and Warm Ash (`#C2BCB0`) hairlines.

The sticky `52px` running masthead is the sole translucent surface (`#F3EEE3` at 95% opacity with a subtle `backdrop-blur-xs`) so scrolling text softens cleanly beneath its 1px iron-black bottom border without introducing a drop shadow.

### Named Rules
**The Zero-Shadow Paper Rule.** Never apply drop shadows, ambient glows, or hover elevation transforms; convey surface hierarchy solely through the three-step bone paper ramp and 1px hairline rules.

## Shapes

Every element in the system enforces sharp 90-degree corners (`border-radius: 0px` globally via base reset). Form language relies on technical print-registration geometry rather than curved silhouettes:

- **Overshooting Plate Ticks:** Primary reference plates carry 1px Iron-Black perimeters with `7px` overshooting corner ticks offset `-4px` outward on all four corners.
- **Button & Input Registration Ticks:** Primary and secondary actions carry `5px` L-shaped corner ticks offset `-3px` outward; input frames carry `4px` ticks offset `-2px` outward.
- **Double-Ruled Hairlines:** High-ceremony elements — primary rubric buttons (`-4px` translucent bone inner outline) and the colophon donation plate (`-5px` iron-black inner outline) — use a second parallel 1px rule inside the perimeter.
- **Square Detents & Crosshairs:** State indicators use `9×9px` square detents (`□` at rest, `■` active in rubric), `16×16px` square detent checkboxes (filled rubric with a `3px` inset sheet-bone square when checked), `16×16px` circular registration crosshairs bracketing the masthead and footer, a centered `14×14px` `+` crosshair splitting the hero rubric divider, and non-scaling 1px SVG left-edge brackets (`vector-effect="non-scaling-stroke"`) on right-margin notes.

### Named Rules
**The Full-Perimeter Rule.** Enclose every plate, callout box, and warning slip in a full four-sided 1px hairline border; never use rounded corners, pill shapes, or one-sided thick left accent stripes.

## Components

Controls feel like inked typographic stamps and drafting switches — taut, crisp, and immediate, with color-only transitions (`150ms`–`200ms`) and zero vertical lift. All transitions clamp to `0.01ms` under `prefers-reduced-motion: reduce`.

### Buttons
Inked printed stamps with outer corner registration ticks and tabular uppercase monospace labels.
- **Shape:** Strictly square (`0px` radius) with `5px` outer L-shaped corner ticks (`-3px` inset).
- **Primary (Rubric):** Filled Rubric Vermilion (`#C23A2A`) with Crisp Sheet Bone (`#F8F5EE`) text, 1px vermilion border, inner double-rule outline (`rgba(248, 245, 238, 0.55)` at `-4px`), `0.7rem 1.2rem` padding, `0.72rem` `JetBrains Mono` weight `600` (`0.08em` tracking, uppercase).
- **Hover / Focus:** Primary shifts smoothly (`180ms cubic-bezier(0.22, 1, 0.36, 1)`) to Deep Rubric (`#9E2B1E`); `:focus-visible` draws a 1px Iron-Black outline at `2px` offset (global focus ring is 1px Rubric Vermilion at `2px` offset).
- **Secondary (Ink):** Transparent fill, 1px Iron-Black border and text (`0.7rem 1.15rem` padding), `5px` iron-black corner ticks; inverts on hover to Iron-Black fill with Unbleached Bone (`#F3EEE3`) text.
- **Compact Utility / Copy Buttons:** 1px Iron-Black border on Unbleached Bone (`6px 10px` or `4px 10px` padding, `10px` uppercase mono), inverting to iron-black fill on hover; clipboard feedback swaps label inline to `Скопировано [OK]` for `1800ms`.

### Chips
Sharp rectangular filter switches and status stamps using square detents instead of rounded pills.
- **Filter Switches:** 1px Iron-Black border, `6px 10px` padding, `10px` uppercase `JetBrains Mono`, leading `9×9px` `.detent-sq`. Resting state sits on Crisp Sheet Bone (`#F8F5EE`) with hollow bone detent and Recessed Bone (`#EAE3D4`) hover; active state inverts to Iron-Black fill with Unbleached Bone text and solid Rubric Vermilion detent.
- **Reliability & Metadata Tags:** Sharp `0px` rectangular stamps (`6px–8px` horizontal, `2px` vertical padding, `10px` bold uppercase mono). High reliability uses Rubric Vermilion fill (`#C23A2A`), Medium uses Iron-Black (`#1A1A1A`), Fallback uses Unbleached Bone (`#F3EEE3`) with Warm Ash border (`#C2BCB0`).

### Cards / Containers
Flat archival plates framed by hairline rules and registration ticks rather than shadows.
- **Corner Style:** `0px` square corners throughout.
- **Reference Plate:** Crisp Sheet Bone (`#F8F5EE`) fill, 1px Iron-Black border, `7px` overshooting corner ticks, `16px`–`24px` internal padding. Used for the summary matrix, specimen exhibits, address checker, rejection cases, CIS panel, and reading-position widget.
- **Double-Ruled Colophon Plate:** Same Crisp Sheet Bone fill and 1px Iron-Black perimeter plus a second parallel 1px inner outline at `-5px` offset, `24px`–`32px` padding. Reserved for the full voluntary donation section (`G1`).
- **Specimen Exhibit Plate:** Reference Plate topped by a Recessed Bone (`#EAE3D4`) header strip carrying Roman numeral plate index (`ТАБЛ. I`–`IX`) in Deep Rubric, over an Unbleached Bone (`#F3EEE3`) stage housing annotated document schemas with numbered `18×18px` rubric `.callout-key` badges and a Warm Ash-ruled caption bar.
- **Caveat & Warning Slips:** Full four-sided 1px Rubric Vermilion border over Rubric Paper Tint (`#F3E2DC` at 100% for critical warnings, 55% for method caveats), `14px`–`16px` padding.

### Inputs / Fields
Drafting-sheet fields wrapped in subtle corner registration ticks for the client-side Payments Profile comparator.
- **Style:** 1px Warm Ash (`#C2BCB0`) border on Unbleached Bone (`#F3EEE3`) fill, `0px` radius, `8px 12px` padding, `12px` `JetBrains Mono` text with Muted Slate (`#52504B`) placeholders, wrapped inside a registration frame with `4px` iron-black outer corner ticks (`-2px` offset).
- **Focus:** Border shifts to 1px Rubric Vermilion (`#C23A2A`), background lightens to Crisp Sheet Bone (`#F8F5EE`), default browser outline suppressed in favor of the border shift.
- **Detent Checkbox:** Custom `16×16px` square checkbox (`appearance: none`), 1px Iron-Black border on Crisp Sheet Bone at rest; checked state fills Rubric Vermilion with a `3px` inset 1px Crisp Sheet Bone inner square.

### Navigation
Multi-track keyed wayfinding synchronized across desktop rails, mobile jump strip, and regional tabs.
- **Running Masthead:** Sticky `52px` bar on 95% Unbleached Bone with 1px Iron-Black bottom rule, bracketed by symmetric `16×16px` circular registration crosshairs on `sm+`, displaying domain title, `Ред. XII·2026` edition stamp on `xl`, and hairline `Поддержать +` action.
- **Left Keyed Rail (`lg+`):** Sticky `216px` index (`A`–`H`) with `9×9px` square detents and `2px` left indicator border; active link highlights with Rubric Vermilion left border, filled rubric detent, and Recessed Bone (`#EAE3D4`) row fill, anchored at the bottom by a live `Текущее положение` Reference Plate with a `2px` rubric progress bar (`150ms` width transition) and tabular `РАЗД. X / 8` folio.
- **Mobile Jump Strip (`<1024px`):** Horizontal scrollable strip on Recessed Bone (`#EAE3D4`) with `1px` Warm Ash top rule and `2px` Rubric Vermilion active bottom border, auto-centering the active section horizontally without vertical scroll side effects.
- **CIS Country Tabs:** Two-column grid on mobile (last tab spanning 2 columns to avoid clipping) expanding to a wrapping horizontal bar on `sm+` over Recessed Bone (`#EAE3D4`); active tab rises to Crisp Sheet Bone (`#F8F5EE`) with a `2px` Rubric Vermilion bottom border and filled rubric detent.

### Live 1px SVG Ruling Engine & Right Annotation Margin
The signature spatial apparatus connecting navigation, reading position, and contextual warnings.
- **SVG Ruling Rail (`48px`, `lg+`):** Dynamically measures each `[data-rail-section]` heading on load, scroll (`requestAnimationFrame`), resize (`ResizeObserver`), and filter/tab refresh (`ruling:refresh`), drawing a continuous 1px Warm Ash (`#C2BCB0`) axis at `x = 24.5`, overlaying an active Rubric Vermilion progress stroke down to the current detent, masking the axis in Unbleached Bone (`#F3EEE3`) behind `9.5px` monospace keys (`A1`–`H1`) and the `15×15px` active focus bracket, and extending 1px horizontal leader ticks into the reading column. Clicking any detent group smoothly scrolls to its section.
- **Right Annotation Margin (`272px`, `xl+`):** Five sticky contextual notes framed on the left by full-height 1px non-scaling SVG brackets (`vector-effect="non-scaling-stroke"`). All notes remain at full `100%` opacity for legibility; when the reader enters a note's mapped section(s), its bracket shifts (`200ms`) from Warm Ash to Rubric Vermilion and its heading shifts from Iron-Black to Deep Rubric.

## Do's and Don'ts

### Do:
- **Do** enforce `border-radius: 0px` globally and pair primary plates and actions with 1px overshooting corner registration ticks (`7px` on plates, `5px` on buttons, `4px` on inputs).
- **Do** restrict all UI colors to the nine bone, iron-black/slate, and rubric vermilion tokens, stepping small uppercase rubric labels down to Deep Rubric (`#9E2B1E`) for contrast.
- **Do** set `Onest` display, section, and plate headings at bold weight (`700`) with tight negative tracking and inline `JetBrains Mono` rubric keys (`A1`, `B1`, `A1.1`).
- **Do** apply `tabular-nums` in `JetBrains Mono` to all fees, day limits, folios, method codes, and checklist counters.
- **Do** mask the 1px vertical SVG ruling axis with Unbleached Bone (`#F3EEE3`) behind every rail label and active focus bracket, and dispatch `ruling:refresh` whenever interactive filters or tabs change document height.
- **Do** preserve full `100%` opacity on all right-margin notes and convey section relevance exclusively through bracket (`#C2BCB0` → `#C23A2A`) and heading (`#1A1A1A` → `#9E2B1E`) ink shifts.

### Don't:
- **Don't** introduce rounded corners, pill-shaped badges, or circular icon buttons anywhere in the interface.
- **Don't** add `box-shadow`, ambient glow rings, or `translateY` hover-lift animations; keep every surface strictly flat on the three-step bone paper ramp.
- **Don't** add secondary chromatic accent colors (such as semantic green checkmarks, blue links, or amber banners) or one-sided thick left border stripes on warning callouts.
- **Don't** stack uppercase category eyebrow kickers above `h1`, `h2`, or `h3` headings; use inline monospace section keys instead.
- **Don't** use emoji glyphs as UI icons, fabricate unverified screenshots or pass-rate statistics, or add paywall/upsell visual urgency to voluntary donation plates.
