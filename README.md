# Darius Tatum — Studio Site

The studio site of Darius Tatum, an independent software studio of one,
maker of Urge Walk. This repo is the site. It is a
plain static GitHub Pages site with no build step. Pushing to `main`
redeploys https://dariustatum.com/.

**Current (Dec 26, 2026): the homepage is The Crossing** (`index.html`,
`crossing.css`, `assets/crossing/`), one scene per app. The photographs are at
`photographs/index.html`. `docs/product/DESIGN-PRINCIPLES.md` is the source of
truth; the notes below are history.

**Nov 30, 2026: The Paperback Colophon went live.** Darius chose
it on Nov 29 ("01 - Paperback Colophon is the best out of the three. It's
enough.") and it shipped to `main` that night. Later on Nov 30 he asked
to take the AI Studio polish notes and put them live. Read
`docs/product/DESIGN-PRINCIPLES.md` first; it is the source of truth.

It is one literary sheet, about 39rem / 62ch wide, on warm rag paper by
day (`#f4efe4`) and charcoal by evening (`#171512`). Type is Iowan Old
Style / Palatino with self-hosted Geist and Geist Mono. The page lists the
instruments, a short colophon, a verse and the footer. A Stock control
switches the Urge Walk plates between day and evening for the current tab
only (`sessionStorage`), and the plates also follow the system dark mode
when nothing has been chosen. Search indexing is on. The public contact is
`mailto:dariusdtatum@gmail.com`.

Long Exposure (the Nov 9 misty-sea homepage) is archived at
`archive/long-exposure-2026-11/`. The Oct 22 lighthouse/compass notes
further down this file are history.

## Run it

No build step. Any static file server works:

```bash
python3 -m http.server
```

Open `http://localhost:8000`. Opening `index.html` directly also works; the
service worker just won't register from `file://`. Never use ports `8799` or
`8811` (other local projects use them).

Before a change that touches the site files, from the repo root:

```bash
npm install   # first time only
npm run check
```

`./tools/check.sh` does the same. It must PASS before pushing `main`.

## Files

| File | What it is |
|---|---|
| `index.html` | Studio home: the Colophon sheet |
| `style.css` | Shared design tokens and layout for index, privacy and 404 |
| `sw.js` | Service worker, cache-first. Current cache is `dariustatum-v75`, which evicts the v74 cache. Bump `dariustatum-vNN` only when a deploy changes cached site files |
| `privacy.html` | Privacy page for this site only; Urge Walk has its own |
| `404.html` | Standalone not-found page (kept `noindex, nofollow`) |
| `assets/fonts/` | Self-hosted Geist and Geist Mono used by the live site, plus older faces kept from earlier directions |
| `assets/plates/` | Urge Walk day and evening iPhone plates and icons |
| `favicon.svg`, `apple-touch-icon.png`, `og-image.png`, `icons/`, `manifest.webmanifest` | Favicon, touch icon, link-preview image, PWA icons |
| `CNAME` | `dariustatum.com` |
| `robots.txt` | `Allow: /` |
| `sitemap.xml` | `/` and `/privacy.html` |
| `tools/` | Local quality check (`check.sh`, `check.mjs`). Not part of the live site |
| `docs/` | Working documents. `docs/product/DESIGN-PRINCIPLES.md` is the source of truth |
| `archive/long-exposure-2026-11/` | The Nov 9 Long Exposure homepage and its `assets/long-exposure/` footage, archived Nov 29, 2026 |
| `archive/legacy-site/` | The pre-voyage multi-page site, archived 2026-10-20 |
| `prototypes/` | Earlier prototypes (Long Exposure, The Rebuild), not the live site |
| `previews/` | Screenshots from earlier work |

## Live site, as shipped Nov 30, 2026

- **Contact:** `mailto:dariusdtatum@gmail.com` on the home and privacy
  footers. `tools/check.mjs` allows only that exact address. Any other
  Google mail address in tracked files still fails the check.
- **Indexing:** the `noindex, nofollow` meta tags are removed from
  `index.html` and `privacy.html`. `robots.txt` is `Allow: /`. `404.html`
  stays `noindex, nofollow`.
- **Status lines on the page, which must stay true:**
  - Urge Walk: iPhone · In development
  - Untitled strength instrument: In planning · Early days
  - Untitled interactive world: In planning · Early days
- The Colophon & Practice paragraph ends “pricing is plain and upfront.”
  It does not name a Premium price or say TBD.
- Terracotta (`#863620` / `#e0856d`) is reserved for Urge Walk links.
- `prefers-reduced-motion` is honoured. Tap targets are at least 44px.
- Every visible control does something: Stock, Inspect iPhone plates
  (`<details>`), Visit urgewalk.app, Contact, Privacy, Home.
- The Nov 30 AI Studio polish: 01 aligns with the Urge Walk icon; the
  Stock control has a sun/moon cue; 02 and 03 use lighter title weight;
  the manifest uses `display: browser` so the studio homepage does not
  prompt browser installation; the fleuron meets WCAG AA contrast.

## Quality check

`npm run check` fails on any of these:

- axe violations at 390px or 1440px
- Lighthouse mobile accessibility under 95
- a broken internal link or asset
- a console error
- horizontal overflow at 390px
- a Google mail address other than `dariusdtatum@gmail.com` in tracked files

Launch check, Nov 30, 2026, 12:05 AM ET, on commit `d95c01f`: PASS. axe 0
violations; Lighthouse mobile Performance 99, Accessibility 100, Best
Practices 100, SEO 100. Darius confirmed the live site looks right on his
iPhone the same night. Safari and VoiceOver were not checked in that run.

Do not add a GitHub Action for the check while the Actions minutes limit is
in effect.

## History

The notes below are kept for history. They do not describe the live site.

### Current as of Nov 9, 2026 (superseded Nov 29)

The homepage was Long Exposure: a misty sea in 4K motion (Pixabay footage,
self-hosted Geist fonts), live at dariustatum.com, still noindex. That page
and its footage now live in `archive/long-exposure-2026-11/`. Prototypes
(Long Exposure, The Rebuild) are on branch `design-direction-groundwork`;
the ten improvement rounds are in
`docs/audits/2026-11-09-improvement-rounds.md`.

### Direction update (Oct 22, 2026, Darius's call)

The site now carries his own name. Stills over motion — real photographs,
free to use, sourced from Pixabay; the header shape, the colours and the
rotating compass star stay; the voyage legs (Departure, The Open Sea,
Harbors, Arrival) are retired; the page no longer sells or invites an
experience — it records the work, at whose foundation is sophisticated
calm. The v43–v53 direction documented below is superseded by this note.
The custom domain, when bought, will be dariustatum.com (verified
unregistered Oct 22, 2026); the November checklist below applies to that
domain. The repo itself was renamed to `dariustatum` the same evening —
the old repo URL redirects to the new one — and the favicon and PWA icons
are now the still gold compass star on night blue.

**Photographs (provenance):** the hero is Pixabay photo
`lighthouse-3973197` (lighthouse in ice, lamp lit) and the second still is
`sea-4257204` (red sun, distant ship) — both free to use, including
commercially, under the Pixabay Content License; no attribution is
required (the footer credits the source as a courtesy). Two more chosen
stills are held in reserve: `sailboat-9597523` and `anchored-1850849`.

**Live preview, as of that note:** https://dariustatum.com/ (domain bought
Nov 9, 2026 on Cloudflare; still noindex at the time)
(GitHub Pages; pushing to `main` redeploys. Pre-launch, so it is not indexed.)

## Locked direction (approved Oct 22, 2026)

*Superseded the same evening by Darius's direction update at the top of
this file; kept here for history. The live site since Nov 30, 2026 is The
Paperback Colophon, not this layout.*

Keep this focus. Changes should refine within it, not redirect it.

- **Layout:** one stacked vertical column, max 1120px, one shared left edge.
  Never horizontal, and never widened on desktop. Wide screens keep calm,
  empty margins over the chart; there is no split heading/work layout.
- **Style language:** the shared language of the *Aliveness Playbook* and
  *Experience Study* documents:
  - section heads: a small terracotta letter-spaced label, an upright
    Cormorant Garamond serif title, a short summary line, and a 2px ink rule;
  - portfolio pieces as numbered warm-paper cards ("Portfolio 01" in italic
    terracotta serif), hairline border, 14px radius, soft shadow, with the
    status line in a tinted note;
  - sand callouts (Notices to Mariners, the captain's note) at 10px radius;
  - pill buttons and chips.
  Type: Cormorant Garamond + Plus Jakarta Sans on the 12/14/16/20/32/56 scale.
- **Surface:** Aged Heirloom Vellum Patina is the default
  (`data-patina="aged"`); the documents' paper tones are mixed into it, never
  replacing it. The nautical chart background stays, fixed and full width.
- **Colour:** terracotta (`--timber`) is the action colour.
- **Theme:** Auto by default (follows the system), with Daylight and Night Watch.
- **Sound:** Harbor Audio is off by default; a saved "On" choice is honoured.
- **Voyage log:** the chart room, opened from the Appearance menu: drag,
  zoom and islands, real app statuses, "Last updated" date, principles linked
  to their sources, a harbor with support, privacy and contact, and a text list.
- **Colophon:** restored under its compass star, on the hairline rules.

## Header and Appearance menu

*Describes the Oct 22 page, not the live Colophon. The live header is the
name, a hairline and the Stock control.*

The header holds the brand, four leg links and the Appearance button. Every
control in the menu does something visible:

| Control | What it does |
|---|---|
| Theme: Daylight / Night Watch / Auto | Switches the theme (shown on phones too) |
| Voyage log | Opens the chart room |
| Fair wind | Sails the page hands-free; any scroll takes the helm back |
| Light grade: Dawn / Noon / Dusk / Night | Holds that light over the chart while you scroll; tap it again to return to the scroll-driven day |
| Finish | Toggles Aged Vellum and Fresh Studio; the label names the current finish |
| Harbor Audio | Off / On |
| Workbenches (3) | Opens the workbench views |
| Download HTML | Downloads the page |

Retired on Oct 22, 2026 because their targets were gone: Route, Soundings,
Notes, View (Calm Horizon is the only view), Set sail. Don't bring back a
control unless its target is visible.

## Motion

- At most one living element at a time (two running animations at most, kept
  slow and quiet). No new animations without a reason.
- `prefers-reduced-motion` makes the page static: transitions and animations
  become instant or inert.

## Accessibility and QA bar

Every deploy is checked on the live site (loaded with `?r=random` to bypass
caches) at 390, 1024, 1280 and 1920px, light and dark:

- axe-core: 0 violations (including colour contrast);
- no horizontal overflow (`scrollWidth` ≤ viewport);
- CLS ≈ 0 (layout-shift observer);
- tap targets at least 44px;
- each Appearance control changes something; theme switching verified at 390;
- a fresh visit with no storage gives `data-patina="aged"`, audio off;
- simplicity limits: ≤ 8 font sizes, ≤ 10 spacing values, ≤ 6 background
  colours, ≤ 6 header controls, ≤ 20 visible buttons, ≤ 2 running animations.

The Playwright scripts live outside this repo; the list above is the bar.
`npm run check` in this repo is the gate that must PASS before `main`.

## Truthful claims

Copy states only what is true today. No invented numbers, users or dates.
See "Live site, as shipped Nov 30, 2026" for the status lines currently on
the page. Do not put a Premium price on the site until the page copy is
updated to match a price Darius has locked.

## Pre-launch state (closed Nov 30, 2026)

These were the pre-launch rules. They no longer apply, except that
`404.html` stays `noindex, nofollow`.

- `<meta name="robots" content="noindex, nofollow">` was on the pages.
- `robots.txt` said `Disallow: /`.
- The contact address was the placeholder `hello@example.com`.
- `CNAME` is `dariustatum.com` (connected Nov 9, 2026).
- `404.html` links use root paths (`/`, `/privacy.html`).
- The canonical, `og:url`, `og:image` and `twitter:image` tags use `https://dariustatum.com/`.

## November launch checklist

- [x] Restore the `CNAME` file (`dariustatum.com`) and set the custom domain in Pages.
- [x] Remove the `noindex, nofollow` meta tags from `index.html` and `privacy.html` (Nov 30, 2026). `404.html` stays noindex.
- [x] Change `robots.txt` to `Allow: /` (Nov 30, 2026). `sitemap.xml` lists `/` and `/privacy.html`.
- [x] Replace `hello@example.com` with the real contact, `mailto:dariusdtatum@gmail.com` (Nov 30, 2026).
- [x] 404 paths are root paths on the custom domain.
- [x] Description and link tags (canonical, og, twitter, sitemap) use dariustatum.com URLs.
- [x] Service worker bumped to `dariustatum-v73` and `npm run check` PASS before pushing `main` (Nov 30, 2026, Colophon launch).
- [x] AI Studio polish shipped; service worker bumped to `dariustatum-v75` and `npm run check` PASS before pushing `main` (Nov 30, 2026).
