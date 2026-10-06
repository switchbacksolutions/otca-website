---
name: Open Trails Community Alliance
description: A regional outdoors magazine spread on coated white stock; slate fields, sage figures, and one orange door marked Donate.
colors:
  page: "#fdfcfa"
  page-2: "#f3f1ec"
  ink: "#1f2a33"
  ink-2: "#4b5560"
  hair: "rgba(31, 42, 51, 0.2)"
  slate: "#2f4f6f"
  slate-deep: "#243d56"
  on-slate: "#ffffff"
  sage: "#6f8463"
  orange: "#e8792b"
  orange-deep: "#c9621c"
typography:
  display:
    fontFamily: "Vollkorn, Georgia, serif"
    fontSize: "2.25rem (sm 2.9rem, lg 3.6rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "normal"
  headline:
    fontFamily: "Vollkorn, Georgia, serif"
    fontSize: "1.875rem (lg 2.25rem)"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "Vollkorn, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
  pull:
    fontFamily: "Vollkorn, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 700
    fontStyle: italic
    lineHeight: 1.375
  standfirst:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.125rem (sm 1.25rem)"
    fontWeight: 400
    lineHeight: 1.375
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  small:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  caption:
    fontFamily: "Vollkorn, Georgia, serif"
    fontSize: "0.95rem"
    fontWeight: 400
    fontStyle: italic
    lineHeight: 1.375
  folio:
    fontFamily: "Vollkorn, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.04em"
    fontVariant: small-caps
  button:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.5
  dropcap:
    fontFamily: "Vollkorn, Georgia, serif"
    fontSize: "3.6rem"
    fontWeight: 700
    lineHeight: 0.8
rounded:
  hair: "2px"
  box: "4px"
  pill: "9999px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "40px"
  3xl: "48px"
  section: "56px"
  section-lg: "80px"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.box}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.orange-deep}"
  button-secondary:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.on-slate}"
    typography: "{typography.button}"
    rounded: "{rounded.box}"
    padding: "0 20px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.slate-deep}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.box}"
    padding: "0 20px"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
  button-on-slate:
    backgroundColor: "transparent"
    textColor: "{colors.on-slate}"
    typography: "{typography.button}"
    rounded: "{rounded.box}"
    padding: "0 20px"
    height: "44px"
  button-on-slate-hover:
    backgroundColor: "{colors.on-slate}"
    textColor: "{colors.slate}"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "44px"
  icon-button-hover:
    backgroundColor: "{colors.page-2}"
  box-slate:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.on-slate}"
    rounded: "{rounded.box}"
    padding: "24px"
  box-tint:
    backgroundColor: "{colors.page-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.box}"
    padding: "24px (lg 40px)"
  headline-panel:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    rounded: "{rounded.box}"
    padding: "24px (sm 32px, lg 40px)"
    width: "max 44rem"
  card:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    rounded: "{rounded.box}"
    padding: "20px to 24px"
  figure-frame:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    rounded: "{rounded.box}"
    padding: "20px (sm 32px)"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.folio}"
  nav-link-hover:
    textColor: "{colors.slate}"
  nav-link-active:
    textColor: "{colors.ink}"
---

# Design System: Open Trails Community Alliance

## Overview

**Creative North Star: "The Western Magazine Spread"**

The site reads as a feature spread in the regional outdoors magazine that households in Meadow Vista keep on the coffee table. The page is coated white stock printed in a cool ink. A warm transitional serif carries every headline, pull line, caption, and small-caps folio; a plain humanist sans carries the standfirst and the running text. Content sits inside editorial furniture: a standfirst under the headline, a drop cap on the opening paragraph, a caption under every photograph, a pull quote in the margin, a numbered how-to box, and boxed sidebars with a solid field and reversed type.

Color is committed rather than sprayed. Slate blue is the field color and appears as three solid blocks on the home page: the floating sidebar, the fencing section, and the footer. Sage is subordinate: the numerals in the how-to box and the open stretch of the trail figure. The logo's orange is spoken for; it is the Donate button, the funding progress fill, the active tick in the nav, and the gate marks on the figure, and it appears nowhere else. Rules are hairlines, corners are 4px, and the only shadow is a soft two-layer lift under the boxes that float over the opening photograph.

The system rejects the previous engineering-sheet world (instrument lettering, stationed drafting marks, a slashed-zero face) as too modern for a neighborhood organization, and it rejects the generic nonprofit photo-hero-plus-three-cards page. Dark mode is the evening edition: the same fields on a slate-dark page, not an inverted theme. Pages settle; nothing draws.

**Key Characteristics:**
- Coated white page with cool blue-black ink; the page and ink swap to an evening edition under `.dark`
- Vollkorn for anything that carries weight or voice; Source Sans 3 for anything that carries information
- Slate blue as solid fields with reversed white type, never as a tint wash
- Orange reserved for Donate and the marks that say "here" (active nav, progress fill, gates)
- Hairline rules at 20% ink, 4px corners, shadow only on floating boxes
- Magazine furniture: standfirst, drop cap, captions, pull quote, folios in small caps, numbered how-to box
- One load animation (the headline panel settles), one hover reveal (a step's cost line); both honor reduced motion

## Colors

A two-field palette on white stock: cool ink and slate blue do the work, sage sits behind them, and orange is a single door.

### Primary
- **Slate Blue** (`slate`): The committed field color. It is the background of the sidebar box, the fencing section, and the footer, always with white reversed type. It is also the link color, the focus ring, the text selection color, the caret, the scrollbar thumb, and the agreement bracket on the trail figure. Under `.dark` it lifts to a lighter slate so the fields still separate from the evening page.
- **Slate Deep** (`slate-deep`): Hover state for the slate button and for links inside long-form prose. Not a field color.

### Secondary
- **Logo Orange** (`orange`): The Donate button face, the funding progress fill, the 2px underline on the active masthead link, the active bar in the mobile menu, and the gate marks on the trail figure. Text on orange is ink, never white. The hex is fixed (no dark swap) because it matches the logo.
- **Orange Deep** (`orange-deep`): Donate button hover only.

### Tertiary
- **Sage** (`sage`): The subordinate accent. Colors the large step numerals in the how-to box and the open stretch of the trail figure. It is never a field behind text and never a button.

### Neutral
- **Page** (`page`): Coated white stock. Body background, the headline panel, the email box, the figure frame, the masthead (at 95% with a backdrop blur). Under `.dark` it becomes the evening page.
- **Page 2** (`page-2`): A warm grey tint one step down from the page. The how-to box, the three-ways-to-help box, the status section band, icon-button hover, the active row in the mobile menu, and inline code in prose. Under `.dark` it is one step lighter than the evening page.
- **Ink** (`ink`): Cool blue-black for all running text, headlines, and the outline button's border. Also the station ticks on the figure. Under `.dark` it becomes a soft off-white.
- **Ink 2** (`ink-2`): Secondary text: captions, folios, descriptions under titles, the small explanatory line in boxes, and the dashed gated stretch on the figure.
- **Hair** (`hair`): Ink at 20% alpha. Every rule, box border, row divider, the masthead's bottom edge, and the cost-line outline at rest. Under `.dark` it is the evening ink at 22%.
- **On Slate** (`on-slate`): Pure white for type and rules on slate fields. Secondary type on slate uses it at 85% or 80%; dividers on slate use it at 25%; the outlined on-slate button border uses it at 70%; the progress track uses it at 25%.

### Named Rules
**The Orange Is Spoken For Rule.** Orange appears only as the Donate button, the funding progress fill, the active nav tick, and the gate marks on the trail figure. It never colors a heading, a link, a field, or a second button on the same surface.

**The Slate Field Rule.** Slate blue is a solid field with white reversed type (sidebar box, fencing section, footer) or a line color (links, focus, agreement bracket). It is never a translucent wash or a tinted background behind ink text.

**The Evening Edition Rule.** Dark mode swaps the page, ink, hair, slate, and sage variables in `.dark` and nothing else. Orange, on-slate white, and the lift shadow stay fixed. New surfaces must use the variable-backed color aliases so the swap is automatic.

## Typography

**Display Font:** Vollkorn (variable 400 to 900, upright and italic, self-hosted; fallback Georgia, serif)
**Body Font:** Source Sans 3 (variable 200 to 900, upright and italic, self-hosted; fallback system-ui, sans-serif)

**Character:** A warm transitional serif set bold for everything that speaks, paired with a plain, slightly narrow humanist sans for everything that informs. The serif is also the voice of the small furniture (captions in italic, folios in small caps), so the page reads as typeset, not templated. Both faces ship as self-hosted variable woff2 files under a strict `font-src 'self'` CSP.

### Hierarchy
- **Display** (700, 2.25rem rising to 2.9rem at sm and 3.6rem at lg, line-height 1.05): The one headline in the opening panel. Balanced wrapping.
- **Headline** (700, 1.875rem rising to 2.25rem at lg, line-height 1.25): Section headings on the home page. The fencing section pushes to 3rem at lg because it sits reversed on slate.
- **Title** (700, 1.5rem, line-height 1.25): Box headings, result headings, the "Recent updates" head, the sidebar's heading on slate.
- **Pull** (700 italic, 1.5rem, line-height 1.375): The pull quote in the right column of the story, set in ink.
- **Standfirst** (400, 1.125rem rising to 1.25rem at sm, line-height 1.375): The deck under a headline. One per headline, max width 34 to 38rem.
- **Body** (400, 1.125rem, line-height 1.625): Running text, max width 34 to 40rem. Paragraphs use `text-wrap: pretty`.
- **Small** (400, 0.875rem): Supporting lines inside boxes, step details, table captions, the funded percentage.
- **Caption** (400 italic, 0.95rem, line-height 1.375, ink-2): Under every photograph and figure.
- **Folio** (400, 1rem, small caps, letter-spacing 0.04em, ink-2): Dates in the updates list. The masthead nav uses it at 1.125rem in ink, the mobile menu at 1.25rem, the footer nav at 1.125rem in white.
- **Button** (700, 1rem, sans): All four button variants and the cost line in the how-to box.
- **Drop cap** (700, 3.6rem, line-height 0.8): The first letter of the opening story paragraph, floated left with an 8px right margin.
- **Figure labels** (Vollkorn 700, 1.05rem for stations and stretches, 1rem for the agreement; Source Sans 3 400, 0.85rem for notes): Labels on the trail figure.
- **Long-form prose** (Source Sans 3, 1.0625rem, line-height 1.65): The typography plugin's base for blog posts, with Vollkorn 700 headings and an italic Vollkorn blockquote on a 1px hair left rule.

### Named Rules
**The Serif Speaks Rule.** Anything bold is Vollkorn: headings, list leads, result names, step names, table values, the organization name. Source Sans 3 is bold only on buttons and the cost line.

**The No Eyebrow Rule.** There are no uppercase tracked labels above headings. The only caps treatment is the small-caps folio, and it marks dates and section navigation only.

**The Caption Under Everything Rule.** Every photograph and every figure carries a caption in italic serif directly beneath it, with the figure's "Not to scale" and status date included.

## Layout

The page is a single column of 1200px max width, centered, with 16px gutters rising to 24px at sm. Sections stack with 56px of vertical padding, 80px at lg, and the last section carries 64px / 96px bottom padding so the page ends on the help box rather than on a tight footer.

At lg (1024px) and above, each section becomes a 12-column grid with 48px column gap and 40px row gap. The recurring splits are 7 + 4 with the right column starting at 9 (story and pull quote; results and photograph), 4 + 8 (status text and the figure), and 6 + 5 starting at 8 (fencing text and the fund table). Below lg the grid collapses to one column.

The opening spread is a full-bleed photograph at 42vh (min 300px) on phones and 82vh (min 600px) at lg. On phones the headline panel overlaps the photo's bottom edge by 64px and the sidebar follows in flow; at lg the panel is absolutely positioned 48px from the bottom at the container's left gutter, and the sidebar (22rem wide) floats at the top right, aligned to the 1200px container from xl.

The masthead is sticky, 64px tall, with the logo at 36px high, nav links at a 24px gap, two buttons at an 8px gap, and 44px round icon buttons. The nav moves into a mobile menu below md; the buttons leave the bar below sm and reappear as a two-column row inside the mobile menu.

Inside boxes, padding is 24px (40px at lg for the how-to and help boxes; 24px / 32px / 40px for the headline panel; 20px for the email box). Vertical rhythm inside a column: 16px after a heading, 24px before a button group or a drop-cap paragraph, 32px before a result list, 56px before the how-to box, 64px before the updates list. Lists of items use 12px between rows with a hairline on top of each row.

Breakpoints are Tailwind's: sm 640px, md 768px, lg 1024px, xl 1280px. The trail figure switches from a vertical track (560px tall) to a horizontal track (180px tall) at sm.

## Elevation & Depth

Depth is tonal and ruled, not shadowed. Sections separate by field color (page, page-2, slate) and by a hairline on top. Boxes in flow are either a tint (`page-2`) with no border or a page-colored panel with a hairline border. The single shadow in the system exists so that boxes authored to sit over the opening photograph read as paper laid on paper.

### Shadow Vocabulary
- **Lift** (`box-shadow: 0 2px 6px rgba(31, 42, 51, 0.12), 0 12px 32px rgba(31, 42, 51, 0.16)`): A soft, two-layer shadow in ink at low alpha. Applied to the headline panel, the slate sidebar box, and the email box. These keep the shadow when they stack in flow below lg. The shadow value does not change in dark mode.

### Named Rules
**The Floating Paper Rule.** Lift belongs only to boxes that are authored to float over the photograph: the headline panel, the sidebar, and the email box. The figure frame, how-to box, help box, cards, and tables never carry a shadow; they use a hairline or a tint instead.

**The Hairline Rule.** Every rule in the system is 1px of ink at 20%. On slate fields it is white at 25%. There are no 2px dividers; the only 2px strokes are the active nav underline (orange), the focus ring (slate), and the agreement bracket on the figure (slate).

## Shapes

Corners are a quiet 4px (`rounded`) on every box, button, panel, image, table frame, progress bar, and the headline panel. Tiny marks on the figure (station and gate ticks) and the focus ring use 2px. The only full-round shapes are the two 44px icon buttons in the masthead (theme and menu). There are no pills on text, no chamfers, and no clipped or angled silhouettes.

Borders are hairlines (1px, `hair`) and appear on page-colored boxes, on the figure frame, on the fund table, and as row dividers. Buttons are borderless when filled and 1px when outlined. The agreement bracket on the figure is a 2px slate stroke open on one side with 4px corners on the closed corners.

## Components

Furniture is plain and sturdy: filled rectangles with 4px corners, hairline rules, generous 44px hit targets, and no decoration beyond color and type.

### Buttons
- **Shape:** Quiet corners (4px), 44px tall, 20px horizontal padding, inline-flex with an 8px gap, bold 1rem Source Sans 3, never underlined.
- **Primary (Donate):** Orange field with ink text. Hover deepens to orange-deep. Used for Donate only; on the home page it also carries the live remaining figure ("Donate · $34,970 to go"). The one orange element on any surface.
- **Secondary (Subscribe):** Slate field with white text. Hover deepens to slate-deep. The second door, always a peer of Donate.
- **Outline:** Transparent with a 1px ink border and ink text; hover fills with ink and sets page-colored text. Used for third actions (All updates, Facebook).
- **On-slate:** The outline variant for slate fields: a white border at 70% and white text; hover fills white and sets slate text.
- **Focus:** Every focusable element gets a 2px slate outline at 3px offset with a 2px corner (global `:focus-visible`).
- **Transition:** Color only, 150ms.

### Icon Buttons
- **Style:** 44px circle, 1px hair border, ink stroke icon at 20px, transparent at rest; hover tints to page-2. Used for the theme toggle and the mobile menu toggle. Icons are inline 1.5px-stroke SVG paths, not an icon font.

### Cards / Containers
- **Slate box (`box-slate`):** The boxed sidebar: slate field, white text, 4px corners, 24px padding, lift shadow. Inside: a title, a list with 25%-white hairlines on top of each row (serif bold lead, small 85%-white detail), a full-width Donate button, a small 85%-white status line.
- **Tint box (`box-tint`):** Page-2 field, 4px corners, 24px padding (40px at lg), no border, no shadow. Holds the how-to box and the three-ways-to-help box.
- **Page box (`card`):** Page field, 1px hair border, 4px corners, 24px padding, no shadow. The email box is this pattern at 20px padding with the lift shadow because it floats over the photograph.
- **Headline panel:** Page field, 4px corners, 24px / 32px / 40px padding, 44rem max width, lift shadow, settles into place at load.
- **Figure frame:** Page box at 20px / 32px padding wrapping the trail figure, with a caption under it.
- **Fund table:** A 1px white-at-40% frame with 4px corners on slate; a small caption row, then serif 1.125rem rows divided by 25%-white hairlines, labels regular, values bold and right-aligned, tabular numerals. Below it a 12px progress track (white at 25%) with an orange fill and a small percentage line.

### Numbered How-to Box
Five steps in a tint box, one column, two at md, five at lg. Each step has a hairline on top, 16px top padding, a sage serif numeral at 1.875rem, a serif bold step name at 1.125rem, a small ink-2 detail, and a cost line: small bold sans in slate, 12px / 8px padding, 4px corners, a 1px hair outline at rest. On hover or focus of the step the cost line fills with page and its outline turns slate (200ms ease-out). Steps are focusable (`tabindex="0"`) and show a 2px slate focus ring at 4px offset.

### Trail Figure (CanalProfile)
A stationed line of the Bear River Canal, positioned by fractions from `src/features/trails/canal.ts` and marked not to scale. The open stretch is a 6px sage bar with 3px corners; the gated stretch is a dashed ink-2 line (10px dash, 8px gap). Stations are 2px ink ticks with serif bold labels and small sans notes. Gates are 4px orange ticks with a small bold "Gate" label in a darker orange for legibility on page (and a lighter orange in dark mode). The agreement is a 2px slate bracket with a slate serif label and note. Every stretch, station, and bracket is a link to a home-page section; hover underlines its label at a 4px offset. Horizontal at sm and up (180px track), vertical below (560px track with labels to the right).

### Navigation
- **Masthead:** Sticky, 64px, page at 95% with backdrop blur, hairline bottom. Logo left (light and dark marks swap under `.dark`); nav links in folio small caps at 1.125rem in ink, hover slate, 24px apart; the active link carries a 2px orange bottom border. Subscribe (secondary) and Donate (primary) sit right with the theme toggle.
- **Mobile menu:** Below md, a hairline-divided list of folio links at 1.25rem with 16px padding; the active row is page-2 with a 32px orange bar at the right. Below sm, a two-column Subscribe / Donate row sits under the list.
- **Footer:** Slate field, white type. Organization name in serif bold 1.5rem with a small 80%-white line, folio links at 1.125rem in white (hover underline), then a 25%-white hairline and a small 80%-white copyright row.

### Text Furniture
- **Standfirst:** The deck under a headline; in the fencing section it is forced to white.
- **Drop cap:** On the opening story paragraph only.
- **Caption:** Italic serif under every image and figure.
- **Folio:** Small-caps serif for dates in the updates list and for section navigation.
- **Hairline:** A 1px top rule, used as the row divider in the updates list and the help box.
- **Updates list:** Hairline-divided rows, 20px vertical padding, a 10rem date column at md; title in serif bold 1.25rem ink (underline on hover), description in ink-2, optional "Now:" status line in small with a serif bold lead.

## Do's and Don'ts

### Do:
- **Do** set every heading, list lead, and bold word in Vollkorn 700 and every paragraph in Source Sans 3 400 at 1.125rem.
- **Do** put a standfirst under a headline and a caption in italic serif under every photograph or figure.
- **Do** use slate as a solid field with white type for sidebars, the fencing ask, and the footer; use 25%-white hairlines inside those fields.
- **Do** reserve orange for the Donate button, the funding progress fill, the active nav tick, and the gate marks; put ink text on orange, never white.
- **Do** use `page-2` tint boxes with no border for in-flow boxes, and page boxes with a 1px hair border where a tint would be too soft.
- **Do** keep buttons at 44px tall, 4px corners, bold 1rem sans, with Subscribe (slate) and Donate (orange) as peers on every surface.
- **Do** use the variable-backed color aliases (`page`, `ink`, `hair`, `slate`, `sage`) so the evening edition swaps automatically.
- **Do** honor `prefers-reduced-motion` on any new transition; the only motions in the system are the 700ms panel settle and the 200ms cost-line reveal.

### Don't:
- **Don't** add eyebrow or kicker labels above headings, and don't set uppercase tracked text anywhere; small-caps folios are the only caps treatment.
- **Don't** put a shadow on an in-flow box, card, table, or figure; lift belongs only to boxes that float over the opening photograph.
- **Don't** use orange on a heading, a link, a second button, or as a field color.
- **Don't** use slate or sage as a translucent wash or a tinted background behind ink text.
- **Don't** use corner radii other than 4px on boxes and buttons, 2px on ticks and focus rings, and full-round on the two masthead icon buttons.
- **Don't** reintroduce the engineering-sheet grammar: instrument lettering, drafting marks, mono numerals, slashed zeros, or stationed labels outside the trail figure.
- **Don't** use system display faces or a third typeface; both families are self-hosted and the CSP allows no external fonts.
- **Don't** carry the legacy `brand-*` orange ramp, `.card`/`.tag-pill` compositions, or grey form styling from the about, blog, blog post, donate, and donate/success pages into new surfaces; those pages are pending migration to this system.
