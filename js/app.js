/* Jacquard BD — UI wiring. Offline; localStorage only. */
(function () {
  'use strict';
  var C = window.JacquardCore;
  var lang = localStorage.getItem('jacquard-lang') || 'en';
  var STR = {
    en:{title:'Jacquard BD',tagline:'Pattern woven in, thread by thread — jacquard types, tools and buying checks for Bangladesh. Fully offline.',gsmNote:'GSM bands are typical published ranges (estimates) — mills vary widely; ask for the spec of the exact bolt. Tap ☆ to favourite a type.',needTitle:'Fabric needed estimator',garment:'Garment',width:'Fabric width (inches)',layers:'Layers',waste:'Cutting waste %',repeat:'Pattern repeat (cm, for motif matching)',price:'Your price per metre (৳, optional)',calc:'Calculate',needNote:'Planning estimate at 58-inch width, scaled by your width/layers/waste, plus one repeat length per layer. Confirm with your tailor.',identifyTitle:'Woven jacquard, print, embroidery, knit or dobby?',qWoven:'Is the pattern part of the yarn structure (visible in the back)?',qPrinted:'Does the design sit on the surface as colour, with a pale/plain back?',qStitched:'Is the design stitched on top of finished cloth?',qKnit:'Does the cloth stretch, with looped knit structure?',qSmall:'Is it a small geometric repeat only?',identify:'Identify',weightTitle:'Piece weight',len:'Length (m)',wid:'Width (m)',cardsTitle:'Punched cards per repeat (historical looms)',repeatHeight:'Pattern repeat height (cm)',picks:'Weft picks per cm',cardsNote:'Historical card looms only: one card per pick, so cards per repeat = repeat height × picks per cm. Modern electronic jacquard heads read digital files instead.',cardsWord:'punched cards per repeat',logTitle:'Purchase log (this device only)',date:'Date',item:'Item',metres:'Metres',totalPrice:'Total price ৳ (optional)',add:'Add',quizTitle:'Quiz',submit:'Submit answers',footer:'Jacquard BD · Muse Project Factory run #797 · No network requests; log stays in your browser.',invalid:'Please check the values.',future:'Date cannot be in the future.',needAll:'Fill date, item and metres.',best:'Best score',score:'Score',metresWord:'metres',yardsWord:'yards',costWord:'estimated cost ৳',grams:'grams',stiff:'Stiffness',use:'Use',repeatWord:'includes repeat allowance',totalWord:'Total',entriesWord:'entries',fav:'Favourite'},
    bn:{title:'জ্যাকার্ড বিডি',tagline:'সুতোয় সুতোয় বোনা নকশা — বাংলাদেশের জন্য জ্যাকার্ডের ধরন, টুল ও কেনার যাচাই। সম্পূর্ণ অফলাইন।',gsmNote:'GSM রেঞ্জ সাধারণ প্রকাশিত মান (আনুমানিক) — মিলভেদে অনেক পার্থক্য; ঠিক থানটির স্পেসিফিকেশন চেয়ে নিন। পছন্দের ধরনে ☆ চাপুন।',needTitle:'কত কাপড় লাগবে',garment:'পোশাক',width:'কাপড়ের প্রস্থ (ইঞ্চি)',layers:'লেয়ার',waste:'কাটার অপচয় %',repeat:'নকশার রিপিট (সেমি, মোটিফ মেলানোর জন্য)',price:'প্রতি মিটারের দাম (৳, ঐচ্ছিক)',calc:'হিসাব করুন',needNote:'৫৮-ইঞ্চি প্রস্থের পরিকল্পনা-আনুমানিক, আপনার প্রস্থ/লেয়ার/অপচয় অনুযায়ী, সঙ্গে প্রতি লেয়ারে এক রিপিট দৈর্ঘ্য। দর্জির কাছে নিশ্চিত করুন।',identifyTitle:'বোনা জ্যাকার্ড, প্রিন্ট, এমব্রয়ডারি, নিট নাকি ডবি?',qWoven:'নকশা কি সুতার গঠনের অংশ (পেছনে দেখা যায়)?',qPrinted:'নকশা কি রঙ হিসেবে পৃষ্ঠে বসে আছে, পেছন ফ্যাকাশে/সাদামাটা?',qStitched:'নকশা কি তৈরি কাপড়ের ওপর সেলাই করা?',qKnit:'কাপড় কি টানে, লুপের নিট গঠনসহ?',qSmall:'এটি কি শুধু ছোট জ্যামিতিক রিপিট?',identify:'শনাক্ত করুন',weightTitle:'টুকরোর ওজন',len:'দৈর্ঘ্য (মি)',wid:'প্রস্থ (মি)',cardsTitle:'প্রতি রিপিটে ছিদ্রযুক্ত কার্ড (ঐতিহাসিক তাঁত)',repeatHeight:'নকশার রিপিটের উচ্চতা (সেমি)',picks:'প্রতি সেমিতে বুনন-পিক',cardsNote:'শুধু ঐতিহাসিক কার্ড তাঁতের জন্য: প্রতি পিকে একটি কার্ড, তাই প্রতি রিপিটে কার্ড = রিপিটের উচ্চতা × প্রতি সেমিতে পিক। আধুনিক ইলেকট্রনিক জ্যাকার্ড হেড এর বদলে ডিজিটাল ফাইল পড়ে।',cardsWord:'টি ছিদ্রযুক্ত কার্ড প্রতি রিপিটে',logTitle:'কেনার লগ (শুধু এই ডিভাইসে)',date:'তারিখ',item:'জিনিস',metres:'মিটার',totalPrice:'মোট দাম ৳ (ঐচ্ছিক)',add:'যোগ করুন',quizTitle:'কুইজ',submit:'উত্তর জমা দিন',footer:'জ্যাকার্ড বিডি · Muse Project Factory run #797 · কোনো নেটওয়ার্ক অনুরোধ নেই; লগ ব্রাউজারেই থাকে।',invalid:'মানগুলো যাচাই করুন।',future:'তারিখ ভবিষ্যতের হতে পারে না।',needAll:'তারিখ, জিনিস ও মিটার দিন।',best:'সেরা স্কোর',score:'স্কোর',metresWord:'মিটার',yardsWord:'গজ',costWord:'আনুমানিক খরচ ৳',grams:'গ্রাম',stiff:'শক্ততা',use:'ব্যবহার',repeatWord:'রিপিট অ্যালাউন্সসহ',totalWord:'মোট',entriesWord:'টি এন্ট্রি',fav:'পছন্দের'}
  };
  function t(k){ return STR[lang][k] || k; }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function $(id){ return document.getElementById(id); }
  function loadFavs(){
    try { var f = JSON.parse(localStorage.getItem('jacquard-favs') || '[]'); return Array.isArray(f) ? f : []; } catch (e) { return []; }
  }

  function renderStatic(){
    document.querySelectorAll('[data-i18n]').forEach(function(el){ el.textContent = t(el.getAttribute('data-i18n')); });
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
    $('langToggle').textContent = lang === 'bn' ? 'English' : 'বাংলা';
  }
  function renderFacts(){
    $('facts').innerHTML = C.FACTS.map(function(f){
      return '<article class="card fact"><h3>' + f.icon + ' ' + esc(f[lang].t) + '</h3><p>' + esc(f[lang].b) + '</p><p class="src">' + esc(f.src) + '</p></article>';
    }).join('');
  }
  function renderTypes(){
    var favs = loadFavs();
    var list = C.filterByCategory($('categoryFilter').value);
    var q = $('typeSearch').value.trim().toLowerCase();
    if (q) list = list.filter(function(x){ return C.searchTypes(q).indexOf(x) !== -1; });
    $('typesEmpty').hidden = list.length > 0;
    $('types').innerHTML = list.map(function(x){
      var on = favs.indexOf(x.id) !== -1;
      return '<article class="card type"><button type="button" class="favBtn' + (on ? ' on' : '') + '" data-fav="' + x.id + '" aria-label="' + esc(t('fav')) + '">' + (on ? '★' : '☆') + '</button>' +
        '<h3>' + esc(x[lang].name) + '</h3>' +
        '<span class="badge">' + C.fmt(x.gsm[0], lang) + '–' + C.fmt(x.gsm[1], lang) + ' GSM</span>' +
        '<span class="badge">' + esc(t('stiff')) + ' ' + C.fmt(x.stiff, lang) + '/5</span>' +
        '<p>' + esc(x[lang].note) + '</p><p class="note">' + esc(t('use')) + ': ' + esc(x[lang].use) + '</p></article>';
    }).join('');
    $('types').querySelectorAll('[data-fav]').forEach(function(b){
      b.addEventListener('click', function(){
        var f = loadFavs(), id = b.getAttribute('data-fav'), i = f.indexOf(id);
        if (i === -1) f.push(id); else f.splice(i, 1);
        localStorage.setItem('jacquard-favs', JSON.stringify(f));
        renderTypes();
      });
    });
  }
  function renderGarments(){
    var cur = $('garment').value;
    $('garment').innerHTML = C.GARMENTS.map(function(g){
      return '<option value="' + g.id + '">' + esc(g[lang]) + '</option>';
    }).join('');
    if (cur) $('garment').value = cur;
  }
  function todayIso(){ return new Date().toISOString().slice(0, 10); }
  function loadLog(){
    try { return JSON.parse(localStorage.getItem('jacquard-log') || '[]'); } catch (e) { return []; }
  }
  function saveLog(l){ localStorage.setItem('jacquard-log', JSON.stringify(l)); }
  function renderLog(){
    var log = loadLog();
    $('logEmpty').hidden = log.length > 0;
    $('logList').innerHTML = log.map(function(e, i){
      return '<li><span>' + esc(lang === 'bn' ? C.bnDigits(e.date) : e.date) + ' · ' + esc(e.item) + ' · ' +
        C.fmt(e.metres, lang) + ' ' + esc(t('metresWord')) +
        (e.price != null ? ' · ৳' + C.fmt(e.price, lang) : '') +
        '</span><button type="button" data-del="' + i + '">✕</button></li>';
    }).join('');
    var tot = C.logTotals(log);
    $('logTotals').textContent = log.length
      ? t('totalWord') + ': ' + C.fmt(tot.count, lang) + ' ' + t('entriesWord') + ' · ' +
        C.fmt(tot.metres, lang) + ' ' + t('metresWord') +
        (tot.priced ? ' · ৳' + C.fmt(tot.price, lang) : '')
      : '';
    $('logList').querySelectorAll('[data-del]').forEach(function(b){
      b.addEventListener('click', function(){
        var l = loadLog(); l.splice(Number(b.getAttribute('data-del')), 1); saveLog(l); renderLog();
      });
    });
  }
  function renderQuiz(){
    var best = localStorage.getItem('jacquard-quiz-best');
    $('quizBest').textContent = best ? t('best') + ': ' + C.fmt(Number(best), lang) + '/' + C.fmt(C.QUIZ.length, lang) : '';
    $('quizBox').innerHTML = C.QUIZ.map(function(q, qi){
      return '<div class="quizQ"><p><strong>' + C.fmt(qi + 1, lang) + '.</strong> ' + esc(q.q[lang]) + '</p>' +
        q.options.map(function(o, oi){
          return '<label><input type="radio" name="q' + qi + '" value="' + oi + '"> ' + esc(o) + '</label>';
        }).join('') + '</div>';
    }).join('');
  }
  function renderAll(){ renderStatic(); renderFacts(); renderTypes(); renderGarments(); renderLog(); renderQuiz(); }

  document.querySelectorAll('#tabs button').forEach(function(b){
    b.addEventListener('click', function(){
      document.querySelectorAll('#tabs button').forEach(function(x){ x.classList.remove('active'); });
      b.classList.add('active');
      ['guide','types','tools','log','quiz'].forEach(function(id){
        $('tab-' + id).hidden = id !== b.getAttribute('data-tab');
      });
    });
  });
  $('langToggle').addEventListener('click', function(){
    lang = lang === 'bn' ? 'en' : 'bn';
    localStorage.setItem('jacquard-lang', lang);
    renderAll();
  });
  $('typeSearch').addEventListener('input', renderTypes);
  $('categoryFilter').addEventListener('change', renderTypes);

  $('calcNeed').addEventListener('click', function(){
    var r = C.fabricNeeded($('garment').value, Number($('widthIn').value), Number($('layers').value), Number($('waste').value), Number($('repeatCm').value));
    if (!r) { $('needOut').textContent = t('invalid'); return; }
    var out = C.fmt(r.metres, lang) + ' ' + t('metresWord') + ' (' + C.fmt(r.yards, lang) + ' ' + t('yardsWord') + ')';
    if (r.repeatAllowance > 0) out += ' · ' + t('repeatWord') + ' ' + C.fmt(r.repeatAllowance, lang) + ' m';
    var price = Number($('price').value);
    if (price > 0) out += ' · ' + t('costWord') + C.fmt(C.costEstimate(r.metres, price), lang);
    $('needOut').textContent = out;
  });
  function sign(id){ var v = $(id).value; return v === 'yes' ? true : v === 'no' ? false : null; }
  $('calcIdentify').addEventListener('click', function(){
    var verdict = C.identify({ wovenIn: sign('signWoven'), printedSurface: sign('signPrinted'),
      stitchedOnTop: sign('signStitched'), stretchKnit: sign('signKnit'), smallGeometric: sign('signSmall') });
    $('identifyOut').textContent = C.VERDICTS[verdict][lang];
  });
  $('calcWeight').addEventListener('click', function(){
    var w = C.pieceWeightGrams(Number($('lenM').value), Number($('widM').value), Number($('wGsm').value));
    $('weightOut').textContent = w === null ? t('invalid') : C.fmt(w, lang) + ' ' + t('grams');
  });
  $('calcCards').addEventListener('click', function(){
    var r = C.punchedCards(Number($('cardRepeatCm').value), Number($('picksPerCm').value));
    $('cardsOut').textContent = r === null ? t('invalid') : C.fmt(r.cards, lang) + ' ' + t('cardsWord');
  });

  $('logAdd').addEventListener('click', function(){
    var priceRaw = $('logPrice').value;
    var entry = { date: $('logDate').value, item: $('logItem').value.trim(),
      metres: Number($('logMetres').value), price: priceRaw === '' ? null : Number(priceRaw) };
    var err = C.validateLogEntry(entry, todayIso());
    if (err) { $('logError').textContent = err === 'future-date' ? t('future') : t('needAll'); return; }
    $('logError').textContent = '';
    var log = loadLog(); log.push(entry); saveLog(log); renderLog();
    $('logItem').value = ''; $('logMetres').value = ''; $('logPrice').value = '';
  });
  $('logExport').addEventListener('click', function(){
    var blob = new Blob([JSON.stringify(loadLog(), null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'jacquard-log.json'; a.click();
    URL.revokeObjectURL(a.href);
  });
  $('logImport').addEventListener('change', function(ev){
    var file = ev.target.files[0]; if (!file) return;
    file.text().then(function(text){
      var data = C.parseImport(text, todayIso());
      if (!data) { $('logError').textContent = t('invalid'); return; }
      saveLog(data); $('logError').textContent = ''; renderLog();
    });
  });
  $('logErase').addEventListener('click', function(){
    var word = window.prompt('Type DELETE to erase the log');
    if (word === 'DELETE') { saveLog([]); renderLog(); }
  });

  $('quizSubmit').addEventListener('click', function(){
    var score = 0;
    C.QUIZ.forEach(function(q, qi){
      var sel = document.querySelector('input[name="q' + qi + '"]:checked');
      if (sel && Number(sel.value) === q.answer) score++;
    });
    $('quizOut').textContent = t('score') + ': ' + C.fmt(score, lang) + '/' + C.fmt(C.QUIZ.length, lang);
    var best = Number(localStorage.getItem('jacquard-quiz-best') || 0);
    if (score > best) { localStorage.setItem('jacquard-quiz-best', String(score)); renderQuiz(); }
  });

  renderAll();
})();
