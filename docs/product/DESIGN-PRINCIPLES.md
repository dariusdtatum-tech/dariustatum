# Design principles: dariustatum.com

**Current, Dec 26, 2026: The Crossing is the homepage.** Darius asked for a
page "with the focus being on finished work and work being done", with "some
creativity and artistry", "it doesnt have to be extravagant". Of three drawn
directions he picked The Crossing ("This one"). The photographs moved whole to
`/photographs/`. The earlier homepage is tagged `design-prints-2026-12`.
Where older notes disagree with this section, this section wins.

- One full-width scene per app, each in that app's own look and its real art.
  Order: finished first, then closest to done. Files: `index.html`,
  `crossing.css`, `assets/crossing/`.
- Every scene says its true state: "Finished. On the App Store", "In review at
  Apple" or "Being built". Change it the day it changes. No prices, dates or
  user counts. A game gets a button when it has a page.
- The opening is his signature on deep sea green beside Malta's cliffs
  (Anna Holodna, Unsplash License, credited in the footer). Urge Walk's own
  place photographs are licensed for Urge Walk only: they appear here inside
  its screenshots, never alone.
- Movement is tied to the reader's scrolling, transform only, and never hides
  content. Reduce Motion, older browsers and no JavaScript get the still page.
- Old links such as `/#set-3` forward to `/photographs/`.

**Dec 11 to Dec 26, 2026: Prints was the live homepage** (D388, D389 in the
Urge Walk DECISIONS). Darius asked for "a cinematic photo still kind of,
minimalist vibe, with sophisticated typography over the photos", picked
"Prints grow", and dropped the calm, steady wording: "I don't want the calm,
steady words on it. I'd like a quote of the perseverance of man". The
Paperback Colophon (Nov 29 to Dec 11) is archived at
`archive/paperback-colophon-2026-11/`, and Long Exposure at
`archive/long-exposure-2026-11/`. Older notes below are history; where they
disagree with this section, this section wins.

## Earlier direction: Prints

- Five modern photographs of America (D393 to D395): the Grand Tetons,
  SpaceX Starbase, a Starship launch, a barge on the Mississippi at Baton
  Rouge, and a wind farm over harvested wheat. Together they show grit and
  perseverance across land, space, industry and farming. Each starts as a
  small print and grows to full screen as you scroll. All five are free
  under the Unsplash License and credited on the page: Brady Stoeltzing,
  Jay Wedgeworth, Forest Katsch, Vladimir Oprisko, Laura Ockel.
- They must look cinematic, like documentary 35mm film (D396). Free photos
  of modern subjects are digital, so all five share one film grade baked
  into the files (D397): a soft S-curve, lifted blacks, muted warm colour,
  fine midtone grain, faint halation on the brightest edges, a light
  vignette. Colour and texture only: nothing drawn in, no AI pixels. A new
  photo gets the same grade. If a Tesla is ever used, it is the Model Y
  Juniper (D396).
- His name sits top left with Urge Walk beside it. The page is dark
  (`#0f0e0d`) with paper-white type (`#f6f1e7`). No colour toggle.
- Type: self-hosted Cormorant Garamond (name, headings, the quote) and
  Geist (everything else). No outside font or image requests.
- Each photo carries its own quote on the perseverance of man (D391):
  1 Isaiah 40:31 KJV (D390), 2 Tennyson, Ulysses, 3 Hebrews 12:1 KJV,
  4 Faulkner, Nobel speech 1950, 5 Marcus Aurelius, Meditations 4.49.
- Each quote is set into its photo, differently every time (D392): in the
  dark meadow under the Tetons, lying flat on the Gulf beside Starbase,
  climbing the sky in steps beside the rocket, in dark capitals in the
  river haze under the bridge, and small and wide in the pale sky above
  the turbines. Nothing in the picture covers the words (D393). The words
  stay real text, scale with the print, and are pinned to the picture at
  every size. Never use "calm, steady" or
  "Calm, steady instruments for everyday life" anywhere on the site.
- Without JavaScript, or with Reduce Motion on, every photo is a plain
  full-screen still: nothing grows. The quote fades in but stays readable
  to screen readers; photo credit links are hidden until they show.
- Copy states only what is true today. Urge Walk is on the App Store for
  iPhone and Apple Watch. 02 Untitled strength instrument and 03 Untitled
  interactive world are In planning · Early days. No prices, dates or user
  counts. Never mention Darius's personal recovery.
- Public contact is `mailto:dariusdtatum@gmail.com`. Search indexing is on
  for `index.html` and `privacy.html`; archives and `404.html` are
  `noindex, nofollow`.
- Service worker cache is `dariustatum-v76`. Bump it only when a deploy
  changes cached files. `npm run check` must PASS before pushing `main`.
  Never use ports `8799` or `8811`.
- A new page, a design change or any spending needs Darius's OK. He merges.

Set by Darius on 2026-11-09, replacing the fixed creative direction used for the
first ten improvement rounds (PR #1).

## What stands

- **No copying.** References are studied for craft and translated, never reproduced.
- **No impersonation.** Nothing presents as another person, studio or brand.
- **Sophisticated elegance.** Calm, restrained, considered.
- **Creative.** The site is a piece of craft, not a container for one.
- **Anti-slop, no AI slop.** No generic template moves. AI slop is what looks or sounds like AI
  (Darius, 2026-11-09): AI work that respects the visuals and feels authentic is valued, not slop.
- **Give everything to the icons and the designs.** Every mark and drawing gets full care.
- **How can we evolve further?** (Darius, 2026-11-09.) Every time a direction works, ask
  what the next step in its evolution is, instead of polishing the current one. Motion is
  the first answer: a still that becomes a living scene, nature that moves (sea, grass,
  branches in the wind), always calm, never decoration.

## What is no longer fixed

- **The compass mark is not a rule.** It fit the earlier approach and the current one,
  but if a better focus appears, take it. Darius: "there seems to always be a better focus".
- Nothing from earlier versions is a standing design: not the lighthouse, the verse, the
  cartography language or the palette. The next direction may be completely new.

## The focus (Darius, 2026-11-09)

"Overcoming the hardest period of one's life and choosing a totally different career …
that kind of expression of being into a different zone and mentality, i want to see that."
Open questions he put on the table: larger than life or minimal, or both; something few
have done or something many have done; thinking outside the box; nothing like earlier
versions; completely anew.

## Standing project facts (Nov 9, 2026; partly superseded)

- Real photography; Pixabay is the house source; no people in visuals; commercially
  usable assets only; nothing from Adobe. The live Colophon does not use a
  Pixabay photograph. Its plates are the Urge Walk iPhone screens.
- Indexing and contact, as of Nov 30, 2026: search indexing is on;
  contact is `mailto:dariusdtatum@gmail.com`. The old `noindex, nofollow`
  and `hello@example.com` placeholder no longer apply, except that
  `404.html` stays noindex.

## How direction is chosen now

The ten open-ended rounds showed that "be creative" alone leads nowhere. Direction comes
first, then rounds against it:

1. Reference board: personal studio sites marked Keep / Not me
   (claude.ai artifact "Studio Reference Board", private to Darius).
   Batch 1 keeps: Bret Victor, Andy Matuschak, Hundred Rabbits, Olafur Eliasson,
   Rauno Freiberg, Hiroshi Sugimoto, Tyler Hobbs.
2. A one-page direction brief from the keeps, Urge Walk's language and his current focus.
3. Two or three directions designed as frames (Figma), compared, one chosen.
4. Build and rounds in code against the chosen design.

## Chosen path (2026-11-09; superseded Nov 29, 2026)

Two prototypes were built in `prototypes/`: Long Exposure (press and hold until a restless
photograph settles) and The Rebuild (24 numbered parts fit into place as you scroll).
Darius: "Both speak to me but Long Exposure is the better path." Long Exposure was the
direction from Nov 9 until Nov 29. The Rebuild stays as a reference. On Nov 29 Darius
chose The Paperback Colophon as the live site, and Long Exposure was archived at
`archive/long-exposure-2026-11/`.

## Premium, with the tools we have (Darius, 2026-11-09)

- No location shoot and no new paid library until the work earns money: stay on free sources
  and existing subscriptions (Pixabay, Unsplash+, ZapSplat).
- Reference for the feeling: Portal (free, yet premium through motion and smooth transitions).
- Stop designing around older phones. Motion and 4K are the default; 4K sources wherever
  Pixabay has them. Reduce Motion stays (an accessibility setting, not an old-phone fallback).
- The Urge Walk app's motion is built in the Expo app until the Mac mini arrives.
- Homepage: Long Exposure replaced the chart site (v70). The old page is in git history.
- Nov 30, 2026: The Paperback Colophon replaced Long Exposure on the live
  site (service worker `dariustatum-v73`). Later that day the AI Studio
  polish shipped (service worker `dariustatum-v75`). Long Exposure is in
  `archive/long-exposure-2026-11/` and in git history.

## Working agreement (Darius, 2026-11-09)

"Yeah merge any small verified site fixes then." Small, verified fixes to the websites are merged by
Claude without asking, then reported. Larger changes (a new direction, a new page) still wait for "merge".

## Pixabay licence, as read on 2026-11-09 (not legal advice)

Source: pixabay.com/service/terms (section 5) and pixabay.com/api/docs.
- Free for commercial and non-commercial use, worldwide, perpetual; credit not required.
- Modifying and combining into a new work is allowed.
- Not allowed: selling or giving away the content "on a Standalone basis" (as-is, or only
  filtered, cropped or resized), including wallpapers, prints and merchandise; using content
  showing trademarks, logos or brands commercially; implying endorsement; using it in a
  trademark or business name; claiming you made it.
- Pixabay does not warrant model or property releases ("We do not warrant that any consents
  or licenses have been obtained"); that risk stays with us. Hence: no people, no
  recognisable private buildings, no visible brands.
- Music and sound effects fall under the same licence.
- API: download images to our own server (no permanent hotlinking), cache requests 24 h,
  no systematic mass downloads, show the source when displaying search results.
- German law, Berlin jurisdiction.

## Tools

- Pixabay API key lives in `.env` (`PIXABAY_API_KEY`), which is git-ignored. Never commit it.
