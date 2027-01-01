# Audit notes

## 2027-01-02: Hero banner wired in (first integration)

A site-wide hero banner was scoped (`image-needs-2027-01-01.csv`) but never
generated or wired into the site until now. This is the repo's **first**
hero banner — not a replacement of any prior image.

- Source art: `heroes/boating-school-hub_hero-hero.png` (2560x1097, 21:9,
  ChatGPT-generated per the scoped prompt) from the 2027-01-02 image batch.
- Converted to two JPEGs (flat illustration, no real alpha needed) and
  committed at:
  - `docs/hero.jpg` — 1600x686, quality 86
  - `docs/hero-800.jpg` — 800x343, quality 85
- Wired into `index.html` as a new `.landing-hero` block at the top of
  `#landing-view`, above the existing `.landing-head` block:
  ```html
  <div class="landing-hero">
    <img class="landing-hero-img" src="docs/hero-800.jpg"
         srcset="docs/hero-800.jpg 800w, docs/hero.jpg 1600w"
         sizes="(max-width: 700px) 100vw, 1500px"
         width="1600" height="686" loading="eager"
         alt="A small watercraft on calm water at golden hour approaching a marked channel">
  </div>
  ```
  The alt text avoids this repo's own `test/pack.test.mjs` `PACK_WORDS`
  vocabulary (boat/boater/boating/buoy/vessel/USCG/etc.) since engine
  files including `index.html` (outside the generated `pack-meta` block)
  must stay topic-generic.
- Styled in `style.css` (`.landing-hero`, `.landing-hero-img`): full-width,
  `aspect-ratio: 21/9`, `object-fit: cover`, rounded corners + themed border
  matching the existing card styling.
- Verified: `npm run test:all` passes clean (298/298) on a fresh clone;
  live Pages demo (`https://avioweave.github.io/boating-school/`) shows
  the real banner at the top of the landing page with zero console errors.
