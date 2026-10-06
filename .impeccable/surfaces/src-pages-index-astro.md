---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/components/Header.astro","src/components/Footer.astro","src/components/CanalProfile.astro","src/components/StationMark.astro"]
---

# Home page surface brief

Scope: `/` (src/pages/index.astro) plus the shared Header and Footer shell, restyled in the same world. Visitor mode: Persuade.

Audience and job: Meadow Vista residents first, outside donors second. They arrive to see the place, learn what is open and closed, and take one of two equal actions: subscribe by email or donate. Proof on hand: two documented outcomes, real campaign figures in campaign.json, two published updates, two photos. Constraints: static Astro, no client frameworks, class-strategy dark mode kept working, cooperative voice, no nonprofit or tax claims, no invented status.

Confirmed answers (2026-10-06): first viewport proves the place itself. Nothing in the old look is protected. Wrong notes: too slick or corporate, too activist, too rustic or kitsch, too quiet. Build now with the two existing photos; more arrive later.

Unresolved: current Simpson Ranch status (last stated in the January 2024 update); where exactly the gates-removed section sits on the canal.

## Direction contract

THESIS: The home page is one longitudinal profile of the Bear River Canal trail, drawn end to end across the place at full bleed. Status, proof, and the ask are all read straight off the line. It refuses the photo-beside-headline hero with three equal cards under it.

OWN-WORLD: Drafting-film white ground (#f4f5f2), ink #10201f, canal teal #176b78 as the committed field color carrying the profile band and the campaign section, flagging orange #f26b1d for gates and the two actions, dry-grass gold #d9b24a for the agreement segment. Square corners, 1.5px ink rules, no drop shadows. Display and labels in Routed Gothic (single-stroke engineering lettering; Wide for headlines, Narrow for station labels). Body in Atkinson Hyperlegible. Title-block fields, stationed ticks, leader-line annotations, hatch and ghost-dash states. Dark mode is the night sheet: ink ground, teal line, same rules.

STORY: The visitor sees the canal, reads the line, and understands in seconds which stretch is gated, that an agreement already covers it, and that fencing is the last step. They subscribe or donate from fields that sit in the sheet itself.

FIRST VIEWPORT: Desktop 1440 wide. Header is a thin ruled strip: logo left, three nav labels, Subscribe (teal field) and Donate (orange field) as equal title-block cells, theme toggle. Below it the canal photo fills the viewport. Top left over the photo sits the title block: headline "Meadow Vista's trails, kept open by neighbors." at 3.6rem on desktop (cited adaptation: 4.5rem in Routed Gothic Wide wrapped to five lines at 1440; three lines is the sheet's title-block proportion), three short lines of subcopy at 1440 (cited adaptation from "one line": the sentence carries the mechanism and is not cut), and a row of three title-block cells: org, place, and the campaign.json updated date. On phones the org cell is dropped and a Subscribe and Donate pair sits directly under the cells. Across the bottom third runs the profile band on drafting white: the stationed line from Crother Road to Placer Hills Road, the Crother-to-Meadow-Gate stretch solid teal and labeled open, the Meadow-Gate-to-Placer-Hills stretch ghosted with two orange gate ticks and a gold agreement bracket labeled "3/4 mile, agreement signed, opens when fencing is built", and a gold leader line rising from the bracket to a two-line note: "3/4 mile · agreement signed" and "Opens when fenced · $34,970 to go", the figure computed from campaign.json. The primary actions are the header fields and a repeat pair at the band's right end (640px and up).

FORM: The canal longitudinal profile sheet, position 7 of 7 on the ordered grounded list. Seed key 4526a1f9. Raises kept from declined challengers: full-bleed scale; updates keep the state they replaced (optional statusBefore and statusAfter frontmatter, rendered as Was · Now on the revisions table); one station grid governs every section (a StationMark thumbnail of the line pins each status row, outcome, and revision to its stretch, or reads Off sheet); closed stretches are ghosted never omitted; every claim pins to a station with a leader line (the bracket's leader in the band; station marks below).

Signature interaction: the profile line draws itself once on load with an exponential ease-out and respects reduced motion. Each station and bracket is a link to its section below. Motion grammar: ink draws, nothing slides.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
