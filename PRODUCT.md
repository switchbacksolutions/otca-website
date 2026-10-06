# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: Meadow Vista, CA residents who already know the Bear River Canal and
Simpson Ranch trails. They arrive to learn current trail status, read the latest
update, and find the next action: subscribe to the email list, donate, or share
on Facebook.

Secondary: donors outside the immediate neighborhood (friends, family, regional
trail users). They need the full story and proof of progress before giving, so the
donate page must stand on its own without prior local knowledge.

Also present but not primary: landowners and Placer County officials evaluating
OTCA's credibility and track record.

## Product Purpose

The public website of the Open Trails Community Alliance (OTCA), a volunteer-led
organization founded in fall 2020. Mission, in the user's words (2026-10-06):
preserve and expand Meadow Vista's trail network. OTCA does that by working with
property owners to obtain easements for public access. Easements cost money:
fences, privacy hedges, surveyors, and legal review. The site exists to tell that
mission and fund it.

The site publishes trail-status updates, tells the story of the current campaign,
and routes visitors to three actions: email subscription (Mailchimp), one-time
donation (Stripe, on-site at /donate), and the OTCA Facebook page.

Success over the next year: donations toward the fencing goal and email-list
growth, weighted equally. Neither conversion is subordinate to the other on the
home page.

## Positioning

OTCA preserves and expands the trail network through negotiated, permanent
legal easements with private landowners, not through litigation or protest.
Donations buy what landowners need before granting access (fences, privacy
hedges), the surveyors who define each easement, and the legal review that
records it. Its claim is a track record of
cooperation producing real results: one landowner removed gates and reopened a
trail section, and a second agreement secured a three-quarter-mile corridor from
Meadow Gate Road to Placer Hills Road. OTCA committed to fund fencing along that
corridor as the final step to opening it, which is the reason for the current
donation campaign.

## Operating Context

- Meadow Vista is a foothills community in Placer County, CA. The Bear River Canal
  trail system has been in community use since the 1940s and runs from Crother Road
  to Placer Hills Road.
- Trail closures come from private gate installations and land sales. The Simpson
  Ranch trails closed in late 2022 after the United Auburn Indian Community (UAIC)
  purchased the property.
- OTCA holds biweekly meetings, meets with landowners and county officials, and
  coordinates with local organizations including the Meadow Vista Trails
  Association (MVTA) and utility companies.
- Editors manage content through CloudCannon CMS. The campaign goal and raised
  figures are hand-edited in `src/features/donations/campaign.json`.
- Hosted on Netlify as a static Astro site with two serverless functions for Stripe
  checkout and the Stripe webhook that opts donors into Mailchimp.

## Capabilities and Constraints

- Static output with zero client JavaScript by default. Only the dark-mode toggle
  and the donation form ship JS. Do not add client-side frameworks.
- Tailwind CSS utility styling with class-strategy dark mode.
- Blog posts are Markdown or MDX in a validated content collection, listed at
  /blog, with RSS at /rss.xml and an auto-generated sitemap.
- Donations are one-time only. Monthly giving is intentionally disabled.
- Donation uses, in the user's words: fences, privacy hedges, surveyors, legal
  review. The older site copy also lists county recording and permit fees.
- A strict Content-Security-Policy in `netlify.toml` must be updated before any
  third-party script or embed is added.
- Nav labels: Home, About Us, Updates. The blog is called "Updates" to visitors.
- Undecided: whether OTCA is a registered nonprofit and whether gifts are
  tax-deductible. Do not state either on the site until confirmed.
- Undecided: whether an email address or phone number may be published. Today the
  only contact channel on the site is the Facebook page.

## Brand Commitments

- Name: Open Trails Community Alliance, abbreviated OTCA.
- Voice: neighborly, factual, and cooperative. Credits landowners for engaging in
  good faith. Avoids adversarial framing toward property owners, the county, or
  the UAIC.
- Visual register (user feedback 2026-10-06): the engineering-sheet world built
  for the home page read as "far too modern" for OTCA. Future directions should
  feel like a neighborhood organization, not a studio or a drafting office. The
  stationed canal line was called interesting but unfinished.
- Logo: `public/images/otca-logo.png` (light) and `public/images/otca-logo-dark.png`
  (dark). Treat as the binding mark.
- Site URL: https://opentrailsca.org
- External accounts: Mailchimp list signup and Facebook page at
  facebook.com/opentrailsca.

## Evidence on Hand

- Two real published updates: "September 2021 Update" and "Update on the Simpson
  Ranch Trails" (January 2024) in `src/content/blog/`.
- Real campaign figures in `src/features/donations/campaign.json`: $52,000 goal,
  $17,030 raised, 155 donations, last updated 2026-10-05.
- Two documented outcomes usable as proof: gates removed on one parcel, and the
  three-quarter-mile Meadow Gate Road to Placer Hills Road agreement.
- Photography: `public/images/canal-trail.jpg` and `public/images/trail-nature.jpg`.
  OTCA will supply more photos and assets later. Do not generate or fabricate
  imagery presented as real trail photography.
- Existing site copy, predating the 2026 redesign, states that hundreds of
  residents use the Bear River Canal trail every week and that property owners
  installed two sets of gates on the Meadow Gate Road to Placer Hills Road
  stretch. Both claims are OTCA's own and may be repeated.
- No testimonials, press coverage, membership counts, or partner logos exist in
  the repo. Do not invent them.

## Product Principles

1. Mission first. A visitor should understand within seconds that OTCA preserves
   and expands the trail network by securing easements with property owners, and
   that easements cost money.
2. Proof over promises. Lead with the two documented outcomes and the real
   campaign numbers, never with aspirational claims.
3. Two equal doors. Subscribe and donate are peers. Every surface routes to both
   without burying either.
4. Cooperation is the brand. Copy and tone must keep landowners, the county, and
   the UAIC as partners, not opponents.
5. Volunteer-maintainable. Editors update content through the CMS and one JSON
   file. Design choices must not require a developer for routine updates.

## Accessibility & Inclusion

Audience skews toward long-time residents, including older adults. Honor the
existing dark-mode support and keep text sizes, contrast, and tap targets
generous. No formal standard has been established.
