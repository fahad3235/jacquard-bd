# Test results — jacquard-bd (run #797, 2026-12-30)

- Unit: `node tests/run-tests.js` → **78/78 passed** (data integrity incl.
  source labels and the reported-figure label on the ~24,000-card portrait,
  estimator incl. pattern-repeat allowance, punched-card calculator incl.
  validation/rounding, identify verdicts incl. knit/embroidered precedence,
  search/category filter, formatting, log validation/import/totals).
- Smoke: `node tests/smoke.mjs` → **46/46 passed** (headless Chromium at 1280px
  and 390px: 8 fact + 8 type cards, 24,000-card fact shown, search/filter,
  favourite persisted, estimator 2.75 m → 2.95 m with 20 cm repeat, identify =
  woven jacquard then jacquard knit, weight 970.2 g, punched cards 200 for
  10 cm × 20 picks/cm, log add + totals + future-date reject, quiz 8/8, Bangla
  toggle persisted, no horizontal overflow in EN or বাংলা, 0 console errors,
  0 external requests).
- Repair cycles: none needed.
