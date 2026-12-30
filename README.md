# Jacquard BD — জ্যাকার্ড গাইড

Offline bilingual (EN/বাংলা) guide to **jacquard** for Bangladesh buyers, tailors
and classrooms: jacquard as a weaving method (not a fibre), Joseph Marie
Jacquard and the punched-card loom, the damask/brocade/matelassé/cloqué/tapestry
family, the jacquard-knit trap, and practical tools for buying and sewing.

Factory run #797 · MUSE Project Factory Ω · 2026-12-30 (18:00 slot, Asia/Dhaka)

## Problem

Shops use "jacquard" for almost any patterned cloth — woven, printed,
embroidered, even knitted. Buyers in Bangladesh (jacquard sarees, panjabis,
blazers, upholstery, curtains) need to know what they are actually holding, how
much to buy when motifs must match at seams, and why care follows the fibre
label rather than the word "jacquard". This app answers that offline, in English
and Bangla, with every fact source-labelled (Wikipedia / trade guides — Nosetta,
TextileTuts, WearItOnMe, Adorno — checked 2026-12-30).

## Features

- **Guide** — 8 source-labelled facts: method-not-a-fabric, Joseph Marie
  Jacquard (1752–1834; demonstrated 1801, patented 1804; Bouchon 1725, Falcon
  1728, Vaucanson 1740), one punched card per weft pick and the reported
  ~24,000-card 1839 Lyon silk portrait, the Babbage/computing link, modern
  electronic heads and jacquard vs dobby, the jacquard family (every brocade
  and damask is jacquard-woven, not vice versa), the jacquard-knit caution, and
  honest Bangladesh buying/care framing (no BD production or price statistics
  claimed; prices are user-entered only).
- **Types** — 8 searchable/filterable types (damask, brocade, matelassé, cloqué,
  tapestry, cotton jacquard, polyester jacquard, and jacquard knit as a
  not-woven contrast) with GSM bands labelled as typical estimates, stiffness
  ratings, and ☆ favourites persisted in localStorage.
- **Tools** — fabric-needed estimator (garment base metres at 58-inch width ×
  width/layers/waste, plus a pattern-repeat allowance per layer, optional ৳ cost
  from your own price), an identify checker (woven jacquard / dobby / printed /
  embroidered / jacquard knit from five signs), a piece-weight calculator
  (length × width × GSM), and a punched-card estimator for historical card
  looms (cards per repeat = repeat height cm × picks per cm; modern electronic
  heads read digital files).
- **Purchase log** — localStorage only, no-future-date validation, running
  totals (entries, metres, ৳), JSON export/strict import, typed-DELETE erase.
- **Quiz** — 8 bilingual questions, best score persisted.
- EN/বাংলা toggle persisted, Bengali digits, zero network requests, responsive
  (verified at 1280px and 390px).

## Stack

Vanilla HTML/CSS/JS, no dependencies, no build step. Core data + logic in
`js/core.js` (UMD, shared by browser and Node tests), UI wiring in `js/app.js`.

## Prerequisites

Any modern browser. Node.js only for running tests.

## Install / run

```bash
git clone https://github.com/fahad3235/jacquard-bd.git
cd jacquard-bd
# open index.html in a browser, or serve statically:
python3 -m http.server 8000
```

## Environment

No environment variables, no secrets, no network calls. The purchase log,
favourites, language choice and quiz best score stay in your browser's
localStorage.

## Testing

```bash
node tests/run-tests.js   # unit tests (core logic)
node tests/smoke.mjs      # headless-Chromium smoke @1280px + 390px
```

Results recorded in `TEST_RESULTS.md` (78/78 unit, 46/46 smoke at first run).

## Deployment

GitHub Pages, `main` branch, root folder. Any static host works — there is no
server component.

## Limitations

- GSM bands and garment metre bases are planning estimates; mills and tailors
  vary. Ask for the fibre content and GSM of the exact bolt, and confirm
  yardage with your tailor.
- The ~24,000-card figure for the 1839 Lyon portrait is a reported figure,
  labelled as such. No Bangladesh production or price statistics are claimed;
  the cost tool only multiplies your own entered price.
- The identify checker and the dobby/jacquard distinction are guides from
  visible signs and typical equipment, not lab tests; modern machinery blurs
  the dobby/jacquard line.
- The punched-card estimator models historical card looms only.

## Status

Factory run #797 · MUSE Project Factory Ω · 2026-12-30 (18:00 slot, Asia/Dhaka).
Built and tested locally (see `TEST_RESULTS.md`); repo creation, push and Pages
verification are handled by the factory parent run — see the project ledger for
the verified publication status of this run.
