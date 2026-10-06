---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/components/Header.astro","src/components/Footer.astro","src/components/CanalProfile.astro"]
---

# Home page surface brief

Scope: `/` (src/pages/index.astro) plus the shared Header and Footer shell, restyled in the same world. Visitor mode: Persuade. Round 2 replaced the Canal Profile Sheet world with the Western Magazine Spread; the earlier contract is superseded.

Audience and job: Meadow Vista residents first, outside donors second. They arrive to see the place, learn what is open and closed, and take one of two equal actions: subscribe by email or donate. Proof on hand: two documented outcomes, real campaign figures in campaign.json, two published updates, two photos. Constraints: static Astro, no client frameworks, class-strategy dark mode kept working, cooperative voice, no nonprofit or tax claims, no invented status.

Confirmed answers (2026-10-06): first viewport proves the place itself. Nothing in the old look is protected. Wrong notes: too slick or corporate, too activist, too rustic or kitsch, too quiet. Build now with the two existing photos; more arrive later.

Round 2 (2026-10-06, after reviewing the built Canal Profile Sheet): the user rejected the world as "far too modern". What read as modern: the uppercase engineering lettering, the hard rules and square cells, and the status-instrument framing. The canal line idea was called interesting but unfinished. The user re-rolled in the safer register. The first viewport now leads with the mission in one line over the place: preserve and expand Meadow Vista's trail network, with the means (easements with property owners) and the ask directly below. Donations buy fences, privacy hedges, surveyors, and legal review.

Unresolved: current Simpson Ranch status (last stated in the January 2024 update); where exactly the gates-removed section sits on the canal.

## Direction contract

THESIS: The home page is a feature spread about Meadow Vista's trails in the regional outdoors magazine households here kept on the coffee table: one big photograph, a warm serif headline that states the mission, a standfirst that names the means, and boxed sidebars that say exactly how to help. It refuses the instrument framing of the previous round and the generic photo-hero-plus-three-cards nonprofit page.

OWN-WORLD: Coated white magazine stock (#fdfcfa) with ink #1f2a33; slate blue #2f4f6f as the committed field color carrying the sidebar, the fencing section, and the footer; sage #6f8463 for subordinate boxes and the trail figure; the logo's orange #e8792b reserved for Donate. Headlines and pull quotes in Vollkorn (warm transitional serif, 600 to 800), decks and body in Source Sans 3 (cited: Atkinson Hyperlegible's slashed zero read as instrument lettering in every figure, the note the user rejected). Hairline rules (1px, ink at 20%), 4px corners on boxes and buttons, soft 2px-offset shadows only on floating sidebar boxes. Magazine grammar: standfirst, drop cap on the opening paragraph, captions under every photo, pull quote, numbered how-to box, boxed sidebars with a solid field and reversed type, folio-style small caps for dates. No eyebrow labels above headings. Dark mode is the evening edition: slate-dark page #14212b, same fields.

STORY: A first-time visitor reads the mission in one line, learns that OTCA does it by securing easements with property owners, sees that easements cost fences, privacy hedges, surveyors, and legal review, and gives or subscribes from the sidebar without scrolling.

FIRST VIEWPORT: Desktop 1440 wide. A slim masthead: logo left, nav in small caps, Subscribe (slate) and Donate (orange) buttons, theme toggle. The canal photo runs as the opening spread image to 82vh (cited: 85vh pushed the floating email box past the photo's bottom edge at 1280). Over its lower-left half a white headline panel with a 4px radius: the mission in Vollkorn at 3.6rem (cited: 3.75rem wrapped the line to four rows inside the 44rem panel at 1440), "Preserving and expanding Meadow Vista's trail network." with a standfirst, "We work with property owners to secure easements for public access. Easements cost money: fences, privacy hedges, surveyors, legal review. Neighbors pay for them." A slate sidebar box floats at the right edge over the photo: "What your gift pays for" as a four-item list with Donate in orange, and under it a small white box for the email list with Subscribe. Caption under the photo in small italic: "The Bear River Canal trail, Meadow Vista."

FORM: The regional outdoors magazine spread, position 4 of 7 on the ordered grounded list, chosen by the user from the safer hand. Seed key 4526a1f9, re-roll 1, safer register. Kept from the previous round: the canal profile survives only as a mid-page magazine figure in sage with serif labels, captioned, never the lead. The replaced-state frontmatter on posts stays and feeds the updates list.

Signature interaction: the how-to box ("How an easement happens", five numbered steps) reveals each step's cost line on hover or focus, and the sidebar's Donate button carries the live remaining figure. Motion grammar: pages settle, nothing draws; one fade-and-rise on the headline panel at load, respecting reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
