---
name: Open Trails Community Alliance
description: The Bear River Canal trail drawn as a stationed profile sheet; status, proof, and the ask read straight off the line.
colors:
  sheet: "#f4f5f2"
  sheet-2: "#e6e9e3"
  ink: "#10201f"
  ink-2: "#44524f"
  canal: "#176b78"
  canal-deep: "#0f4f59"
  canal-tint: "#d6e8ea"
  on-canal: "#ffffff"
  flag: "#f26b1d"
  flag-deep: "#c9520f"
  flag-text: "#9a3d06"
  grass: "#d9b24a"
  grass-text: "#6f5a17"
  night-sheet: "#0c1a1b"
  night-sheet-2: "#13282a"
  night-ink: "#e8ece9"
  night-ink-2: "#a9b7b4"
  night-canal: "#3fa3b0"
  night-canal-deep: "#6cc3ce"
  night-canal-tint: "#123a3f"
  night-flag-text: "#f58a4a"
  night-grass-text: "#e2c25f"
typography:
  display:
    fontFamily: "Routed Gothic Wide, Routed Gothic, sans-serif"
    fontSize: "clamp(2.3rem, 2.3rem + 1.3 * (100vw - 40rem) / 24, 3.6rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Routed Gothic Wide, Routed Gothic, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: "Routed Gothic Wide, Routed Gothic, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.25
  draft:
    fontFamily: "Routed Gothic, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-lead:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.375
  label:
    fontFamily: "Routed Gothic Narrow, Routed Gothic, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.1em"
  cell-label:
    fontFamily: "Routed Gothic Narrow, Routed Gothic, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.16em"
  note:
    fontFamily: "Routed Gothic Narrow, Routed Gothic, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.1em"
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "40px"
  section: "56px"
  section-lg: "80px"
components:
  field:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  field-teal:
    backgroundColor: "{colors.canal}"
    textColor: "{colors.on-canal}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  field-teal-hover:
    backgroundColor: "{colors.canal-deep}"
    textColor: "{colors.on-canal}"
  field-flag:
    backgroundColor: "{colors.flag}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  field-flag-hover:
    backgroundColor: "{colors.flag-deep}"
    textColor: "{colors.ink}"
  field-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  field-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  field-on-teal:
    backgroundColor: "transparent"
    textColor: "{colors.on-canal}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  field-on-teal-hover:
    backgroundColor: "{colors.on-canal}"
    textColor: "{colors.canal}"
  icon-field:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "44px"
  icon-field-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "2px 0 0 0"
  title-block:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "24px"
  title-block-cell:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.draft}"
    padding: "12px 16px"
  committed-field:
    backgroundColor: "{colors.canal}"
    textColor: "{colors.on-canal}"
    padding: "56px 16px"
  tag-pill:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.cell-label}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
---

# Design System: Open Trails Community Alliance

## Overview

**Creative North Star: "The Canal Profile Sheet"**

The site is an engineering profile sheet of the Bear River Canal trail. The ground is drafting-film white, the drawing is ink, and the trail is a single stationed line that runs end to end across the page. Everything a visitor needs to know reads off that line: which stretch is open, where the gates stand, which stretch an agreement already covers, and what the fencing still costs. Controls are title-block fields, not buttons: square, ruled, lettered in single-stroke engineering type. Type is set in Routed Gothic for anything the drafter would letter (headlines, station labels, cell values, numerals) and in Atkinson Hyperlegible for anything a neighbor reads at length.

Density is that of a sheet, not a dashboard: generous margins (56px to 80px section padding), one 1400px drawing boundary, and rows separated by 1.5px ink rules instead of boxes. Color is committed sparingly. Teal is the trail where it is open and the one solid field on the page (the fencing section). Orange is a flag, used only for gate ticks, the active nav mark, the caret, focus, and the Donate action. Gold is the agreement bracket and nothing else. There are no drop shadows, no rounded corners, no gradients other than the dashed ghost line. Dark mode is the same sheet at night: ink ground, teal line, same rules, same geometry.

Confirmed rejections from the direction contract: too slick or corporate, too activist, too rustic or kitsch, too quiet. The photo-beside-headline hero with three equal cards under it is refused on the home page.

**Key Characteristics:**
- One drawing boundary (1400px) and one station grid (0 to 1 fractions along the line) govern every section
- Square corners everywhere; 1.5px ink rules do the work of borders, dividers, and card edges
- Flat: no shadows, depth is tonal (sheet, sheet-2, teal field)
- Routed Gothic Wide / regular / Narrow for display, draft values, and labels; Atkinson Hyperlegible for body
- Teal is the committed field, orange is the flag, gold is the agreement; each has exactly one job
- Motion is ink drawing itself: the line scales in, labels fade in; nothing slides
- Closed stretches are ghosted (dashed ink), never omitted

## Colors

A drafting palette: a cool white film, a near-black teal-tinted ink, one committed field color, and two flag colors that each mark one condition on the sheet.

### Primary
- **Canal Teal** (#176b78): the open stretch of the trail line, the solid "committed" field behind the fencing section, link color, text selection, the Subscribe field, and the scrollbar thumb. Swaps to a lighter night teal in dark mode.
- **Canal Deep** (#0f4f59): hover state of teal fields and prose links. Note that in dark mode this token is lighter than canal, not darker; the role is "the stronger teal", not "the darker teal".
- **Canal Tint** (#d6e8ea): defined and swapped for dark mode; reserved for a light teal wash. Not yet used on the home page or shell.
- **On Canal** (#ffffff): text and rules laid on the teal field. White on the day sheet, night-sheet on the night sheet.

### Secondary
- **Flagging Orange** (#f26b1d): gate ticks on the profile, the Donate field, the 2px active-nav mark, the text caret, and the focus outline. It means "attention here" and is never a background larger than a field.
- **Flag Deep** (#c9520f): hover on the Donate field.
- **Flag Text** (#9a3d06): the legible "Gate" label color beside an orange tick, swapped to a lighter orange in dark mode. Orange at full value is not used for text.

### Tertiary
- **Dry-Grass Gold** (#d9b24a): the agreement bracket and its leader line on the profile, and on every StationMark that pins a row to the agreement stretch. Used as a 2px stroke only.
- **Grass Text** (#6f5a17): the legible gold label beside the bracket, swapped to a pale gold in dark mode.

### Neutral
- **Sheet** (#f4f5f2): the drafting-film ground; page background, header, footer, title block, and profile band.
- **Sheet 2** (#e6e9e3): one tone down; alternate section ground (General notes) and the active or hovered mobile nav row.
- **Ink** (#10201f): text, every rule, station ticks, the ghost-dash gated line, and the hover fill of ghost fields.
- **Ink 2** (#44524f): secondary text, cell labels, notes on the profile, table dates, list numerals, the StationMark baseline (at 40% opacity).
- **Night sheet set** (#0c1a1b, #13282a, #e8ece9, #a9b7b4, #3fa3b0, #6cc3ce, #123a3f): the values the `--sheet`, `--ink`, and `--canal` custom properties take under `.dark`. Orange and gold do not swap; only their text variants do.

### Named Rules
**The One Field Rule.** Canal teal is the only color allowed to fill a section. On a given page at most one section sits on the teal field; everything else is sheet or sheet-2.

**The Flag Is A Tick Rule.** Orange appears as a tick, a mark, an outline, or a field no taller than 44px. It never fills a panel, a card, a hero, or a heading.

**The Gold Is The Agreement Rule.** Gold means "agreement signed" and nothing else. It is drawn as a 2px bracket or leader, never as a fill or as body text.

**The Night Sheet Rule.** Dark mode swaps the sheet, ink, and canal custom properties and nothing else. Geometry, rules, and the orange and gold strokes stay identical.

## Typography

**Display Font:** Routed Gothic Wide (with Routed Gothic, sans-serif)
**Draft Font:** Routed Gothic (with sans-serif)
**Label Font:** Routed Gothic Narrow (with Routed Gothic, sans-serif)
**Body Font:** Atkinson Hyperlegible (with system-ui, sans-serif)

All four are self-hosted from `/public/fonts/` as woff2 under the OFL; the CSP allows `font-src 'self'` only. Routed Gothic ships one weight (400). Atkinson ships Regular, Italic, and Bold.

**Character:** Routed Gothic is a single-stroke engineering lettering face, the kind cut by a Leroy set. Every heading, label, numeral, and cell value is lettered in it, always uppercase, always weight 400. Atkinson Hyperlegible carries the reading text; it was chosen for an audience that skews toward older residents and it is never uppercased. The pairing reads as a drawn sheet with typed notes.

### Hierarchy
- **Display** (400, 2.3rem base / 3rem at 640px / 3.6rem at 1024px, line-height 0.95, tracking -0.025em, uppercase): the home title-block headline only. Wraps to three lines at 1440px.
- **Headline** (400, 1.875rem base / 2.25rem at 1024px, line-height 1, uppercase): section h2s. The fencing section steps up to 3rem at 1024px because it sits on the committed field.
- **Subhead** (400, 1.5rem, line-height 1.25, uppercase): h3 on the home page (outcomes, "Revisions").
- **Title** (400, 1.25rem, line-height 1.25, uppercase): the stretch name inside a status row; also the h3 default in global base styles.
- **Row title link** (400, 1.125rem, line-height 1.25, uppercase, Routed Gothic Wide): update titles in the Revisions table; no underline at rest, underline on hover.
- **Draft value** (400, 0.875rem to 1.25rem, line-height 1, uppercase, Routed Gothic): title-block cell values, the fencing table, table dates, list numerals. Tables use tabular numerals.
- **Body** (400, 1rem, line-height 1.5, Atkinson): reading text, capped at 30rem to 42rem measure depending on column.
- **Body lead** (400, 1.125rem, line-height 1.375): the title-block subcopy and the fencing section lead.
- **Label** (400, 0.95rem, tracking 0.1em, uppercase, Routed Gothic Narrow): field text (tracking 0.08em in fields), nav links, footer links (0.9rem), the Profile band heading (1.125rem), status-row terms (1rem), station labels on the profile (1rem for stretches, 0.9rem for stations and the bracket), the percent-funded line.
- **Cell label** (400, 0.72rem, tracking 0.16em, uppercase, ink-2): the `dt` inside a title-block cell, figure captions, table captions, and table column headers.
- **Note** (400, 0.8rem, tracking 0.1em, uppercase, ink-2): the secondary line under a station or stretch label on the profile; gate labels at 0.78rem.

### Named Rules
**The Letterer's Rule.** Anything the drafter would hand-letter is Routed Gothic, uppercase, weight 400: headings, labels, numerals, cell values, captions. Anything a neighbor reads as prose is Atkinson Hyperlegible, sentence case. There is no bold heading and no uppercase paragraph.

**The Cell Label Rule.** The 0.72rem tracked cell label is a `dt`, a caption, or a column header. It sits inside a ruled cell or under a figure. It is never placed above a heading as a kicker.

**The Balanced Heading Rule.** Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.

## Layout

One drawing boundary: content is centered in a 1400px maximum width with 16px gutters, 24px from 640px up. Sections are separated by a 1.5px top rule, not by background changes, except the one teal field and the one sheet-2 section. Section padding is 56px vertical, 80px from 1024px.

Inside a section the model is a 12-column grid at 1024px with 32px column gaps and 40px row gaps: a four-column heading column on the left and an eight-column reading column on the right (status), or six and five with a one-column gutter (fencing). Status rows are their own two-column grid at 640px (9rem term column, fluid definition column) with 24px vertical padding and a top rule per row. Outcome and notes rows use a 3rem numeral column.

The profile band is a three-column grid at 1024px (15rem heading, fluid line, auto actions). The band sits on the sheet below the photo on phones and tablets, and becomes absolutely positioned over the bottom of the photo at 1024px, where the hero reserves 260px of bottom padding for it.

The profile line itself is governed by fractions 0 to 1 along the trail, Crother Road at 0. It is horizontal at 640px and up (176px tall track, line at 104px from the top) and vertical below 640px (560px tall track, line 64px from the left). Positions are not surveyed distances and the sheet says so ("Not to scale"). Every StationMark thumbnail (4rem by 14px) uses the same fractions, so every row on the page pins to the same grid.

Breakpoints as used: 640px (profile orientation, header action fields appear, status rows go two-column), 768px (desktop nav, three-way help strip, two-column outcomes), 1024px (12-column grids, band overlays photo, display size peaks). Spacing steps observed: 8, 12, 16, 24, 32, 40, 56, 80px.

## Elevation & Depth

No shadows. The system is flat by construction: every edge is a 1.5px ink rule and every surface is one of three tones (sheet, sheet-2, canal). The header is sticky with a bottom rule and the same sheet color as the page, so it reads as the top border of the sheet rather than a floating bar. The title block sits over the photo as a ruled sheet panel with no shadow; the rule and the opaque fill are all that separate it. Layering under the photo on desktop is done by the profile band's opaque sheet fill, again with a top rule.

### Named Rules
**The No Shadow Rule.** `box-shadow` is not part of this world, including on hover, on sticky elements, and on panels over photography. Depth is a rule plus an opaque fill.

**The Three Tones Rule.** Depth within a page is conveyed by stepping between sheet, sheet-2, and the teal field. There is no fourth surface tone.

## Shapes

Square. Every corner on the home page and shell is 0px: fields, cells, the title block, the toggle, the progress bar, the image frame. The only radius anywhere in the stylesheet is on `code` in the prose plugin config, which is legacy and not part of this world.

Lines carry meaning by weight and pattern, not by color alone:
- **Rule** (1.5px solid ink): borders, dividers, field outlines, image frames, section tops.
- **Trail line** (6px): solid teal where open; a repeating ink dash (10px on, 8px off) where gated.
- **Station tick** (2px by 22px ink): a named road on the line.
- **Gate tick** (4px by 24px orange): a gate set, drawn across the line.
- **Agreement bracket** (2px gold, open toward the line): drawn above the gated stretch with a 2px gold leader rising 40px to its note.
- **Ghost line** (2px dashed ink-2 at 50% opacity): a StationMark for a subject not yet drawn on the sheet.
- **Nav active mark** (2px orange bottom border on desktop; a 2px by 32px orange dash on the mobile row).
- **Progress bar** (12px tall, 1.5px on-canal rule, on-canal fill).

Photos are framed with a 1.5px ink rule when they sit on the sheet; the full-bleed hero photo has none.

## Components

Controls feel like title-block fields on a drawing: square, ruled, lettered, 44px tall, and immediate. Hover is a fill change over 150ms; focus is a 2px orange outline offset 2px; nothing lifts or slides.

### Fields (buttons)
- **Shape:** square (0px), 44px tall, 16px horizontal padding, 1.5px rule, Routed Gothic Narrow 0.95rem uppercase at 0.08em tracking, 8px gap for any inline icon. Rendered as `<a>` or `<button>` with `.field`.
- **Teal (Subscribe):** canal fill, on-canal text, canal rule; hover canal-deep.
- **Flag (Donate):** orange fill, ink text (always the day ink, even at night), orange rule; hover flag-deep.
- **Ghost (All updates, Facebook):** transparent, ink rule and text; hover inverts to ink fill with sheet text.
- **On teal (secondary action on the committed field):** transparent, on-canal rule and text; hover inverts to on-canal fill with canal text.
- **Icon field (theme toggle, menu toggle):** 44px square, ink rule, 20px inline SVG at 1.5px stroke; hover inverts like ghost.
- **Pairing:** Subscribe and Donate always appear together, equal size, 8px apart, teal then orange, in the header, the title block on phones, the band's right end, and the help strip. Legacy `.btn-primary` maps to flag and `.btn-secondary` to ghost.

### Title block
- **Shape:** a ruled sheet panel (1.5px ink rule, sheet fill, 0px radius), 56rem maximum width, 24px padding stepping to 32px and 40px.
- **Cells:** a `dl` row under a top rule; each cell is 12px by 16px (24px horizontal at 640px), separated by 1.5px left rules, holding a cell label `dt` over a draft-value `dd`. Three cells at 640px (Org, Place, As of); the Org cell is dropped on phones and a Subscribe and Donate pair takes a ruled row beneath.

### Status rows and data tables
- **Status row:** top rule, 24px vertical padding, a label term (Routed Gothic Narrow 1rem uppercase) with a StationMark above it, and a definition holding a title (Routed Gothic Wide 1.25rem uppercase) and body text capped at 42rem.
- **Fencing table:** on the committed field, wrapped in a 1.5px on-canal rule, rows separated by on-canal top rules, Routed Gothic 1.125rem uppercase, numerals right-aligned, caption as a cell label at 80% opacity. Followed by the 12px progress bar and a label-sized percent line.
- **Revisions table:** top rule, column headers as cell labels, dates in draft type (ink-2), station column holds a StationMark or the words "Off sheet", update title as the row link, and a Was · Now column where the former status is struck through in ink-2 and the current status is in ink.

### Navigation
- **Header:** sticky, 64px tall, sheet fill, 1.5px bottom rule. Logo left (36px tall, light and dark raster variants), three nav labels (Routed Gothic Narrow 0.95rem uppercase 0.1em, ink), the Subscribe and Donate fields, the toggle. Active link carries a 2px orange bottom border; hover draws a 2px ink bottom border; no underline.
- **Mobile menu:** ruled rows (1.5px bottom rule each), 1.125rem labels, 16px by 16px padding, active row on sheet-2 with a 2px by 32px orange dash; a field pair below the rows.
- **Footer:** top rule, sheet fill, org name in Routed Gothic Wide 1.125rem uppercase, link row in Routed Gothic Narrow 0.9rem uppercase (underline on hover), then a ruled copyright strip in 0.75rem ink-2.

### Tag pill (legacy surfaces)
- Square, 1.5px ink rule, 2px by 8px padding, Routed Gothic Narrow 0.75rem uppercase at 0.12em. Styled in this world but only rendered on pages pending migration.

### Canal profile (signature)
The stationed profile line. A `.track` positions every element from `--a` and `--b` fractions: stretches (`.seg`, 6px line, solid teal when open, ink ghost dash when gated), stations (2px ink ticks with a label and optional note), gates (4px orange ticks labeled "Gate" in flag-text), and the agreement (a 2px gold bracket with a leader rising to a two-line gold note). Labels are Routed Gothic Narrow uppercase at 0.1em tracking. Every stretch, station, and bracket is a link to its section; hover and focus underline its label at 1.5px with a 4px offset. The track is 176px tall and horizontal at 640px, 560px tall and vertical below, with the line down a 64px left margin so gate labels fit to its left. On load each stretch draws itself (scaleX from the left on desktop, scaleY from the top on phones) over 1100ms with `cubic-bezier(0.16, 1, 0.3, 1)`, staggered 260ms per stretch; labels fade in over 600ms after 700ms and the bracket after 900ms. All of it is removed under `prefers-reduced-motion: reduce`.

### Station mark (signature)
A 4rem by 14px thumbnail of the line: a 2px ink-2 baseline at 40% opacity with the subject's stretch drawn on it in the same vocabulary as the profile (6px teal when open, 4-on 3-off ink dash when gated, a 2px gold open bracket when agreement). A subject not drawn on the sheet shows a 2px dashed ghost line with sr-only "Off sheet" text, or the visible words "Off sheet" in cell-label type where the row is a table cell.

## Do's and Don'ts

### Do:
- **Do** draw every edge as a 1.5px ink rule (`border-rule border-ink`, or `.rule-t` / `.rule-b` / `.rule-l` / `.rule-r`) and leave every corner at 0px.
- **Do** present Subscribe and Donate as an equal pair, teal then orange, 44px tall, 8px apart, whenever either appears.
- **Do** pin any claim about a stretch of trail to the station grid with a StationMark, or mark it "Off sheet"; ghost a closed stretch with the ink dash rather than leaving it out.
- **Do** letter headings, labels, cell values, and numerals in Routed Gothic uppercase at weight 400, and set reading text in Atkinson Hyperlegible at 1rem with a 30rem to 42rem measure.
- **Do** use the `--sheet`, `--ink`, and `--canal` custom properties (or their Tailwind aliases) for every color that must survive the night sheet; use orange and gold as strokes and ticks with their `-text` variants for adjacent labels.
- **Do** keep the one teal field per page as the place the ask lives, with on-canal text, rules, and the on-teal ghost field for the secondary action.
- **Do** animate only as ink drawing in (scale along the line, opacity on labels) with the exponential ease-out, and remove it under reduced motion.

### Don't:
- **Don't** add `box-shadow`, `border-radius`, or gradients other than the dashed ghost line, including on hover, sticky elements, or panels over photographs.
- **Don't** fill a panel, card, hero, or heading with orange, and don't set text in full-value orange; orange is a tick, a mark, a focus ring, a caret, or a 44px field.
- **Don't** use gold for anything but the signed agreement, and never as a fill.
- **Don't** place a cell label, eyebrow, or kicker above a heading; the cell label lives inside a ruled cell, under a figure, or as a table header.
- **Don't** bold a heading or uppercase a paragraph; Routed Gothic has one weight and Atkinson is never uppercased.
- **Don't** reach for the legacy `brand-*` orange ramp or rounded `card` styling from the pre-sheet pages; those are pending migration, not part of this world.
- **Don't** introduce a fourth surface tone or a second filled section color; sheet, sheet-2, and canal are the only grounds.
