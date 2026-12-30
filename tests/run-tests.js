/* Jacquard BD unit tests — node tests/run-tests.js */
'use strict';
const C = require('../js/core.js');
let pass = 0, fail = 0;
function eq(name, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  ok ? pass++ : fail++;
  console.log(ok ? 'ok' : 'FAIL', name, ok ? '' : `got ${JSON.stringify(got)} want ${JSON.stringify(want)}`);
}
function ok(name, cond) { eq(name, !!cond, true); }

// Data integrity
eq('8 facts', C.FACTS.length, 8);
eq('8 types', C.TYPES.length, 8);
eq('8 garments', C.GARMENTS.length, 8);
eq('8 quiz', C.QUIZ.length, 8);
ok('facts bilingual + sourced', C.FACTS.every(f => f.en.t && f.en.b && f.bn.t && f.bn.b && f.src.includes('2026-12-30')));
ok('types bilingual, gsm band sane', C.TYPES.every(t => t.en.name && t.bn.name && t.en.note && t.bn.note && t.gsm[0] > 0 && t.gsm[1] > t.gsm[0] && t.stiff >= 1 && t.stiff <= 5));
ok('quiz answers in range', C.QUIZ.every(q => q.answer >= 0 && q.answer < q.options.length && q.q.en && q.q.bn));
ok('unique fact ids', new Set(C.FACTS.map(f => f.id)).size === 8);
ok('unique type ids', new Set(C.TYPES.map(t => t.id)).size === 8);
ok('method-not-fabric fact', C.FACTS.find(f => f.id === 'method').en.b.includes('not a fibre'));
ok('inventor dates', C.FACTS.find(f => f.id === 'inventor').en.b.includes('1752–1834') && C.FACTS.find(f => f.id === 'inventor').en.b.includes('1804'));
ok('24000 cards labelled reported', C.FACTS.find(f => f.id === 'cards').en.b.includes('24,000') && C.FACTS.find(f => f.id === 'cards').en.b.includes('reported'));
ok('knit caution present', C.FACTS.find(f => f.id === 'knit').en.b.includes('not woven'));
ok('no BD stats claimed', C.FACTS.find(f => f.id === 'bd').en.b.includes('no Bangladesh production or price statistics'));
ok('verdicts bilingual', Object.values(C.VERDICTS).every(v => v.en && v.bn));
eq('knit type is contrast', C.TYPES.find(t => t.id === 'knit').category, 'contrast');

// Estimator
eq('panjabi default 2.75m', C.fabricNeeded('panjabi', 58, 1, 10, 0).metres, 2.75);
eq('repeat 20cm adds 0.2m', C.fabricNeeded('panjabi', 58, 1, 10, 20).metres, 2.95);
eq('repeat allowance reported', C.fabricNeeded('panjabi', 58, 2, 10, 20).repeatAllowance, 0.4);
eq('narrower width needs more', C.fabricNeeded('panjabi', 44, 1, 0, 0).metres, 3.3);
eq('layers scale', C.fabricNeeded('blouse', 58, 2, 0, 0).metres, 1.6);
eq('unknown garment null', C.fabricNeeded('nope', 58, 1, 10, 0), null);
eq('bad width null', C.fabricNeeded('panjabi', 10, 1, 10, 0), null);
eq('bad layers null', C.fabricNeeded('panjabi', 58, 1.5, 10, 0), null);
eq('bad waste null', C.fabricNeeded('panjabi', 58, 1, 99, 0), null);
eq('bad repeat null', C.fabricNeeded('panjabi', 58, 1, 10, 101), null);
eq('repeat optional', C.fabricNeeded('panjabi', 58, 1, 10).metres, 2.75);
ok('yards > metres', C.fabricNeeded('saree', 58, 1, 0, 0).yards > 5.5);

// Conversions / cost / weight
eq('metresToYards 1', C.metresToYards(1), 1.09);
eq('metresToYards negative null', C.metresToYards(-1), null);
eq('gsmToOz 220', C.gsmToOzPerYd2(220), 6.49);
eq('cost 2.75m @ 800', C.costEstimate(2.75, 800), 2200);
eq('cost negative price null', C.costEstimate(2.75, -5), null);
eq('weight 3x1.47x220', C.pieceWeightGrams(3, 1.47, 220), 970.2);
eq('weight bad gsm null', C.pieceWeightGrams(3, 1.47, 0), null);

// Punched cards (one card per pick)
eq('cards 10cm x 20 picks', C.punchedCards(10, 20).cards, 200);
eq('cards 7.5cm x 16 picks', C.punchedCards(7.5, 16).cards, 120);
eq('cards rounding 2.5 x 13', C.punchedCards(2.5, 13).cards, 33);
eq('cards exact kept', C.punchedCards(2.5, 13).exact, 32.5);
eq('cards zero repeat null', C.punchedCards(0, 20), null);
eq('cards negative picks null', C.punchedCards(10, -1), null);
eq('cards huge repeat null', C.punchedCards(501, 20), null);
eq('cards huge picks null', C.punchedCards(10, 201), null);
eq('cards NaN null', C.punchedCards(NaN, 20), null);

// Identify
eq('identify woven', C.identify({ wovenIn: true, printedSurface: false, stitchedOnTop: false, stretchKnit: false, smallGeometric: false }), 'woven');
eq('identify dobby small geometric', C.identify({ wovenIn: true, smallGeometric: true }), 'dobby');
eq('identify printed', C.identify({ wovenIn: false, printedSurface: true }), 'printed');
eq('identify embroidered wins', C.identify({ wovenIn: true, stitchedOnTop: true }), 'embroidered');
eq('identify knit wins over woven claim', C.identify({ wovenIn: true, stretchKnit: true }), 'knit');
eq('identify all no unknown', C.identify({ wovenIn: false, printedSurface: false, stitchedOnTop: false, stretchKnit: false, smallGeometric: false }), 'unknown');
eq('identify empty unknown', C.identify({}), 'unknown');
eq('identify null unknown', C.identify(null), 'unknown');

// Search / filter
eq('search tapestry finds 1', C.searchTypes('tapestry').map(t => t.id), ['tapestry']);
eq('search empty all', C.searchTypes('').length, 8);
eq('search bangla name', C.searchTypes('মাতলাসে').length, 1);
eq('filter classic = 3', C.filterByCategory('classic').length, 3);
eq('filter textured = 2', C.filterByCategory('textured').length, 2);
eq('filter everyday = 2', C.filterByCategory('everyday').length, 2);
eq('filter contrast = 1', C.filterByCategory('contrast').length, 1);
eq('filter all = 8', C.filterByCategory('all').length, 8);
eq('filter unknown = 0', C.filterByCategory('wool').length, 0);

// Formatting
eq('bnDigits', C.bnDigits('2026'), '২০২৬');
eq('fmt bn', C.fmt(2.75, 'bn'), '২.৭৫');
eq('fmt en', C.fmt(2200, 'en'), '2,200');
eq('fmt bad', C.fmt(NaN, 'en'), '—');

// Log validation / import / totals
eq('valid entry', C.validateLogEntry({ date: '2026-12-30', item: 'Navy jacquard', metres: 3, price: 5000 }, '2026-12-30'), null);
eq('future date rejected', C.validateLogEntry({ date: '2999-01-01', item: 'x', metres: 1 }, '2026-12-30'), 'future-date');
eq('empty item rejected', C.validateLogEntry({ date: '2026-12-30', item: ' ', metres: 1 }, '2026-12-30'), 'item');
eq('zero metres rejected', C.validateLogEntry({ date: '2026-12-30', item: 'x', metres: 0 }, '2026-12-30'), 'metres');
eq('negative price rejected', C.validateLogEntry({ date: '2026-12-30', item: 'x', metres: 1, price: -1 }, '2026-12-30'), 'price');
eq('bad date rejected', C.validateLogEntry({ date: '30-12-2026', item: 'x', metres: 1 }, '2026-12-30'), 'date');
ok('parseImport ok', Array.isArray(C.parseImport('[{"date":"2026-12-30","item":"x","metres":1}]', '2026-12-30')));
eq('parseImport garbage null', C.parseImport('not json', '2026-12-30'), null);
eq('parseImport non-array null', C.parseImport('{"a":1}', '2026-12-30'), null);
eq('parseImport future entry null', C.parseImport('[{"date":"2999-01-01","item":"x","metres":1}]', '2026-12-30'), null);
eq('logTotals sums', C.logTotals([{ metres: 2.5, price: 1000 }, { metres: 1.5, price: null }, { metres: 1, price: 500 }]), { count: 3, metres: 5, price: 1500, priced: 2 });
eq('logTotals empty', C.logTotals([]), { count: 0, metres: 0, price: 0, priced: 0 });
eq('logTotals non-array null', C.logTotals('x'), null);

console.log(`\n${pass}/${pass + fail} unit passed`);
process.exit(fail ? 1 : 0);
