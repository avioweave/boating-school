# AvioWeave Boating School

<img src="icon.svg" width="72" height="72" alt="icon" align="right">


![AvioWeave Boating School social preview placeholder: no artwork exists yet, see "Artwork" below](docs/social-preview-640.jpg)

A boating-safety trainer that runs in your browser, built on the same drill engine as
[AvioWeave Ground School](https://github.com/avioweave/ground-school) (flight training). Each course drills one
piece of boater know-how until it sticks. All fifteen curriculum courses are complete, playable, and fact-checked
against primary sources: aids to navigation (buoys and daymarks), navigation rules (who gives way), required
safety equipment, VHF radio and the distress call, boat handling and knots, trailering, PWC rules, cold water
and hypothermia safety, fueling safety, weather and tides, invasive species prevention (Clean, Drain, Dry),
sailing basics, marine engine maintenance basics, boat ramp etiquette, and man overboard procedures.

Live: https://avioweave.github.io/boating-school/ (once Pages is enabled for this repo)

The site opens on a catalog of every course: released courses show a one-line description and how many items
you have mastered and open with a click. This is a study aid, not a NASBLA-approved boating safety course — see
[docs/SOURCES.md](docs/SOURCES.md), including Virginia's own boater-education requirement, which this site does
not satisfy.

## Why this repo exists

[Ground School](https://github.com/avioweave/ground-school) spent several releases pulling a generic "packs drive
the page" course engine out of its aviation-only code: a **training pack** now names everything topic-specific (the
title, colors, course catalog, courses and art), while the engine (the drill, rounds and breaks, spaced-repetition
scheduling, per-pack progress storage, the Progress view) knows no topic. This repo is the proof that the pattern
actually generalizes: a second, unrelated subject (recreational boating) built as a real pack, reusing the engine
as it stands today.

**This repo's `src/` and `vendor/` folders are a copy of Ground School's platform engine, not a shared dependency
yet.** Lewis's plan, in order: prove the platform works for a second subject first (this repo), then extract the
engine into its own package that both Ground School and this site depend on. Until that extraction happens, a fix
or feature added to one engine copy has to be ported to the other by hand. See "Files duplicated from Ground
School" below for exactly what that means in practice.

## Courses

1. **Aids to navigation (buoys and daymarks)** — the U.S. lateral buoyage system (IALA Region B), from 33 CFR
   Part 62 and the U.S. Coast Guard's public booklet "What You Need to Know About the Markers on the Water" (see
   [docs/SOURCES.md](docs/SOURCES.md)): green can/lighted marks on the port hand with odd numbers, red nun/lighted
   marks on the starboard hand with even numbers ("red, right, returning"), and preferred channel, safe water,
   isolated danger and special marks.
2. **Navigation rules: who gives way** — the U.S. Inland Navigation Rules (33 CFR Part 83): give-way and
   stand-on duties, meeting/crossing/overtaking, sound signals (1/2/3 short blasts, the 5-blast danger signal),
   fog signals in restricted visibility, the lookout and narrow-channel duties, and the lights a sailing or
   anchored vessel shows.
3. **Required safety equipment**  —  PFDs by type, fire extinguishers by boat length, visual distress signals,
   and navigation lights and sound signals by vessel size (33 CFR Part 175, 46 CFR Part 25, 33 CFR Part 83).
4. **VHF radio and the distress call**  —  Channel 16, 9 and 70, radio-check etiquette, hailing and working
   channels, the Mayday/Pan-Pan/Securite call formats, and digital selective calling (DSC) basics (47 CFR Part 80).
5. **Boat handling and knots** — the cleat hitch, bowline, clove hitch and round turn and two half hitches;
   docking and anchoring basics; the float plan; and basic weather judgment.
6. **Trailering** — matching tow vehicle and trailer, the pre-tow checklist (coupler and ball match, safety
   chains, tires, wheel bearings, lights, tie-downs, drain plug, outboard position), and launch-ramp etiquette
   (USCG Auxiliary, Safe Trailering Operations; BoatUS trailering checklist).
7. **PWC rules** — the extra rules for personal watercraft on top of every other motorboat rule: minimum age,
   wearable life jackets, the engine cutoff lanyard, no operation between sunset and sunrise, the 50-foot
   no-wake rule, and reckless operation (Code of Virginia Title 29.1, Chapter 7, Article 4).
8. **Cold water and hypothermia safety** — why cold water cools the body about 25x faster than air, the four
   stages of cold-water immersion, the 1-10-1 principle, and the HELP and huddle positions (USCG Cold Water
   Survival & Hypothermia).
9. **Fueling safety** — the refueling routine that prevents most onboard fires and explosions (shut down and
   close up, fill portable tanks ashore, then ventilate, run the blower 4 minutes and do the sniff test before
   starting the engine), plus carbon monoxide awareness (USCG Boating Safety Circular BSC-83; 33 CFR 183.610).
10. **Weather and tides** — reading a marine forecast and the NOAA WX channels, small craft advisories vs. gale
   warnings, and tide/tidal-current basics (semidiurnal tides, flood/ebb current, slack water) that affect
   anchoring and docking (NOAA National Weather Service; NOAA Tides and Currents).

Every new mark, rule or skill is taught on an intro card before it is ever tested; there is no clock; "?" reveals
the answer and counts as learning, not a miss; a round ends on a break card; progress is saved per browser and
can be exported.

## Roadmap (Lewis's bigger vision, not built yet)

Beyond the core boating curriculum above, the plan is to generalize further, the way Ground School grew advanced
tracks on top of its core curriculum:

- **Boating specialty tracks**: harbor master, tugboat operations, search and rescue (parallel to Ground School's
  advanced/specialty courses).
- **Other licensing subjects on the same engine**: driver's education, motorcycle licensing, and commercial
  driver's license (CDL) training.

None of this is built; it is recorded here so the intent is not lost before the platform extraction happens.

## Artwork

**No course artwork exists yet for this pack.** `docs/social-preview-640.jpg` referenced above is a placeholder
that does **not** exist in this repo — do not assume it was generated. Course cards render a neutral CSS
placeholder until real artwork (and a real social-preview image) is commissioned, the same way Ground School
ships new courses before their art arrives.

## Files duplicated from Ground School (to collapse into a shared dependency later)

Copied as-is or lightly trimmed from `avioweave/ground-school`'s `feature/platform` branch (its own repo and
branch were left untouched; only read from, never pushed to):

- `src/app.js`, `src/catalog-view.js`, `src/catalog-data.js`, `src/progress-view.js`, `src/progress.js`,
  `src/session.js`, `src/pack.js`, `src/storage.js`, `src/keys.js`, `src/scheduler.js`, `src/drill.js`,
  `src/scorer.js`, `src/audio.js`, `src/figures.js` — the whole pack-neutral engine.
- `src/tools/index.js` and `src/tools/dial/` — the tool registry and the one reference tool this pack uses
  (Ground School's other tools — plotter, VOR, flight computer, radio mic — are aviation-specific and were left
  out, not duplicated).
- `vendor/anywhere-store/` — the IndexedDB/localStorage progress store.
- `style.css`, `index.html` (with the `three.js` import map removed; this pack has no 3D course yet).
- `templates/starter-pack/` — the copy-me example pack, used as-is to build `packs/boating/`.
- `test/lib/harness.mjs`, `test/leak-rule.mjs` — the browser-test harness and the "no question answers itself"
  rule, shared verbatim.
- `scripts/pack-meta.mjs` — writes `index.html`'s `<head>` meta block from the default pack.
- `docs/COURSE-API.md`, `docs/BUILD-YOUR-OWN.md` — the course-authoring and pack-authoring guides.

**Trimmed, not copied:** Ground School's aviation course folders (`src/courses/*`), its aviation-only tools
(plotter, VOR, flight computer, flight calculator, navlog row, radio mic), and the vendored `three.js` /
AvioWeave Hangar / AvioWeave Cockpit libraries (only needed for the 3D airplane model, which this pack's courses
don't use). `test/pack.test.mjs`, `test/pack-browser.mjs`, `scripts/test.mjs` and the buoyage course's own tests
were rewritten for this repo's smaller catalog (one real course, no aviation-specific assertions), not copied.

When the platform extraction happens, the files listed above move into a published `@avioweave/platform` (or
similar) package; this repo's `src/`, `vendor/anywhere-store/`, `test/lib/harness.mjs`, `test/leak-rule.mjs`,
`scripts/pack-meta.mjs` and `templates/starter-pack/` would then be deleted in favor of a dependency, same as
Ground School's. Until then, a fix made in one repo's copy should be ported to the other by hand.

## Build your own training pack

See [docs/BUILD-YOUR-OWN.md](docs/BUILD-YOUR-OWN.md) (copied from Ground School, lightly adapted for this repo's
pack ids). `packs/boating/` is this pack; `templates/starter-pack/` is the tiny example pack to copy for a new one.

## Cross-school credit (`@avioweave/credentials`)

This repo is both a producer and a consumer of [`avioweave/credentials`](https://github.com/avioweave/credentials),
the cross-school course-credit protocol: a frozen `localStorage` namespace every AvioWeave school's published
`avioweave.github.io/<school>/` page already shares (same browser origin, different path).

- **Producer:** the moment a course here first reaches the `mastered` stage, `src/app.js` calls
  `recordCompletion(schoolRepo, courseId, { score, completedAt })` (via `src/credit-bridge.js`, which re-exports the
  vendored module at `vendor/avioweave-credentials/`). `schoolRepo` comes from `packs/boating/pack.json`'s
  `credentials.schoolRepo` field (`"boating-school"`), never a literal in the engine — the engine stays pack-neutral.
- **Consumer:** `packs/boating/catalog.json`'s `radio-vhf` course (VHF radio and the distress call) declares a real
  `satisfiedBy` entry pointing at `avioweave/ground-school`'s `distress` course (Mayday & pan-pan) — the same
  universal Mayday/Pan-Pan distress-call format, taught for marine VHF here and aviation radio there. The catalog
  card checks it with `isCompletedAnywhere()` (`src/app.js`'s `satisfiedFor`) and shows "Already covered via Ground
  School → …" when a learner already mastered that course on ground-school's page — no import of ground-school's
  code, just the shared origin storage.
- `npm run sync-credentials` re-vendors the module after bumping the pin in `package.json`;
  `test/credentials-sync.test.mjs` fails if the vendored copy ever drifts from the pin.
- `test/credentials-cross-school.test.mjs` proves the wiring end to end with the two REAL course ids above (not a
  made-up id) — including an actual headless-browser check that the "Already covered via …" text renders on the
  `radio-vhf` catalog card once ground-school's completion is present in shared storage.

## Running it locally

```sh
python3 -m http.server 8000      # or any static file server
# open http://localhost:8000/
```

## Tests

```sh
npm test                                 # unit tests: pack manifests, the buoyage course's facts and contract
npm run test:course -- buoyage           # + the buoyage course's own browser suite (needs Playwright + Chromium)
npm run test:framework                   # the platform suite (packs, rounds, breaks, Progress) on the starter pack
npm run test:all                         # everything
```

MIT licensed (see [LICENSE](LICENSE)). A study aid, not an official training source.
