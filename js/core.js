/* Jacquard BD — core data + logic (UMD: browser + Node tests). No network. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.JacquardCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var SRC = 'Wikipedia / trade guides (Nosetta, TextileTuts, WearItOnMe, Adorno), checked 2026-12-30';

  var FACTS = [
    { id:'method', icon:'🧵',
      en:{t:'A method, not a fabric', b:'“Jacquard” names a weaving method and loom mechanism, not a fibre and not one single fabric. The mechanism controls each warp (lengthwise) thread individually, so a large, detailed pattern can be woven into the cloth itself — not printed on the surface and not embroidered afterwards. Cotton, silk, polyester and blends can all be jacquard-woven.'},
      bn:{t:'পদ্ধতি, কাপড় নয়', b:'“জ্যাকার্ড” একটি বুনন-পদ্ধতি ও তাঁতের যন্ত্রের নাম, কোনো ফাইবার নয়, একক কোনো কাপড়ও নয়। এই যন্ত্র প্রতিটি টানা-সুতা (লম্বালম্বি সুতা) আলাদা করে নিয়ন্ত্রণ করে, তাই বড় ও সূক্ষ্ম নকশা কাপড়ের ভেতরেই বোনা যায় — পৃষ্ঠে প্রিন্ট নয়, পরে এমব্রয়ডারিও নয়। সুতি, রেশম, পলিয়েস্টার ও মিশ্রণ — সবই জ্যাকার্ড-বোনা হতে পারে।'},
      src:SRC },
    { id:'inventor', icon:'👨‍🏭',
      en:{t:'Joseph Marie Jacquard of Lyon', b:'Joseph Marie Jacquard (1752–1834), a Lyon silk weaver, demonstrated his loom attachment in 1801 and patented it in 1804. He built on earlier work by Bouchon (1725), Falcon (1728) and Vaucanson (1740), combining their ideas into a practical system a single weaver could run.'},
      bn:{t:'লিয়ঁর জোসেফ মারি জ্যাকার্ড', b:'জোসেফ মারি জ্যাকার্ড (১৭৫২–১৮৩৪), লিয়ঁর রেশম-তাঁতি, ১৮০১ সালে তাঁর তাঁত-সংযোজন প্রদর্শন করেন এবং ১৮০৪ সালে পেটেন্ট নেন। তিনি বুশোঁ (১৭২৫), ফ্যালকন (১৭২৮) ও ভোকানসোঁর (১৭৪০) আগের কাজের ওপর ভিত্তি করে সেগুলোকে এক তাঁতির চালানোর মতো ব্যবহারিক ব্যবস্থায় রূপ দেন।'},
      src:SRC },
    { id:'cards', icon:'🕳️',
      en:{t:'One punched card per row', b:'Each punched card controlled one weft row (one “pick”): where there was a hole, the matching warp thread was raised; where there was no hole, it stayed down. Cards were laced into a long chain, so changing the pattern meant changing the cards. The mechanism replaced the drawboy who had pulled cords by hand on a drawloom. A famous 1839 Lyon silk portrait of Jacquard is reported to have needed about 24,000 punched cards (a reported figure, not a count we can verify today).'},
      bn:{t:'প্রতি সারিতে একটি ছিদ্রযুক্ত কার্ড', b:'প্রতিটি ছিদ্রযুক্ত কার্ড একটি বুনন-সারি (একটি “পিক”) নিয়ন্ত্রণ করত: যেখানে ছিদ্র, সেখানকার টানা-সুতা উঠত; ছিদ্র না থাকলে তা নিচেই থাকত। কার্ডগুলো লম্বা শৃঙ্খলে গাঁথা হতো, তাই নকশা বদলানো মানে কার্ড বদলানো। এই যন্ত্র ড্রলুমে হাতে দড়ি টানা ড্রবয়ের কাজের জায়গা নেয়। জ্যাকার্ডের বিখ্যাত ১৮৩৯ সালের লিয়ঁ রেশম-প্রতিকৃতিতে প্রায় ২৪,০০০ ছিদ্রযুক্ত কার্ড লেগেছিল বলে জানা যায় (এটি প্রচলিত তথ্য, আজ যাচাই করা সংখ্যা নয়)।'},
      src:SRC },
    { id:'computing', icon:'💻',
      en:{t:'From loom to computer', b:'A chain of punched cards is a stored, binary instruction set — hole or no hole, raise or not — that a machine reads step by step. Charles Babbage adopted punched cards for his Analytical Engine, and punched cards stayed in data processing into the 1970s. That is why the jacquard loom is so often called an ancestor of the computer.'},
      bn:{t:'তাঁত থেকে কম্পিউটার', b:'ছিদ্রযুক্ত কার্ডের শৃঙ্খল হলো সংরক্ষিত বাইনারি নির্দেশের সেট — ছিদ্র আছে কি নেই, সুতা উঠবে কি উঠবে না — যা যন্ত্র ধাপে ধাপে পড়ে। চার্লস ব্যাবেজ তাঁর অ্যানালিটিক্যাল ইঞ্জিনের জন্য ছিদ্রযুক্ত কার্ড গ্রহণ করেন, এবং ১৯৭০-এর দশক পর্যন্ত ডেটা প্রসেসিংয়ে ছিদ্রযুক্ত কার্ড ব্যবহৃত হয়েছে। তাই জ্যাকার্ড তাঁতকে প্রায়ই কম্পিউটারের পূর্বসূরি বলা হয়।'},
      src:SRC },
    { id:'modern', icon:'⚙️',
      en:{t:'Electronic heads, same principle — and dobby', b:'Modern electronic jacquard heads read digital pattern files instead of card chains and can control thousands of warp threads individually; the principle is unchanged. A dobby loom is different: it moves warp threads in groups on shafts/harnesses, which suits small geometric repeats. In short, grouped control (dobby) for small repeats, individual control (jacquard) for large, complex motifs — though modern equipment blurs the line, so ask how a given cloth was made.'},
      bn:{t:'ইলেকট্রনিক হেড, একই নীতি — আর ডবি', b:'আধুনিক ইলেকট্রনিক জ্যাকার্ড হেড কার্ড-শৃঙ্খলের বদলে ডিজিটাল নকশা-ফাইল পড়ে এবং হাজার হাজার টানা-সুতা আলাদা করে নিয়ন্ত্রণ করতে পারে; নীতি একই আছে। ডবি তাঁত আলাদা: এটি শ্যাফ্ট/হার্নেসে টানা-সুতাগুলো দলবদ্ধভাবে নাড়ায়, যা ছোট জ্যামিতিক রিপিটের জন্য উপযোগী। সংক্ষেপে, ছোট রিপিটে দলগত নিয়ন্ত্রণ (ডবি), বড় জটিল মোটিফে আলাদা নিয়ন্ত্রণ (জ্যাকার্ড) — তবে আধুনিক যন্ত্রে সীমা ঝাপসা, তাই নির্দিষ্ট কাপড় কীভাবে তৈরি তা জেনে নিন।'},
      src:SRC },
    { id:'family', icon:'👑',
      en:{t:'The jacquard family', b:'Damask (flat, reversible, pattern from satin/sateen light-and-shadow contrast), brocade (raised supplementary weft, floats on the back, not reversible), matelassé (quilted-look double cloth), cloqué (puckered surface) and tapestry (pictorial, many weft colours) are all jacquard-woven types. So every brocade and every damask is jacquard-woven — but not every jacquard is a brocade or a damask.'},
      bn:{t:'জ্যাকার্ড পরিবার', b:'দামাস্ক (সমতল, দুই দিকে চলে, সাটিন/সাটিন-ধাঁচের আলো-ছায়ার বৈপরীত্য থেকে নকশা), ব্রোকেড (উঁচু বাড়তি বুনন-সুতা, পেছনে ভাসমান সুতা, দুই দিকে চলে না), মাতলাসে (কুইল্ট-দেখতে ডাবল কাপড়), ক্লোকে (কুঁচকানো পৃষ্ঠ) ও ট্যাপেস্ট্রি (ছবিময়, অনেক বুনন-রঙ) — সবই জ্যাকার্ড-বোনা ধরন। তাই প্রতিটি ব্রোকেড ও প্রতিটি দামাস্ক জ্যাকার্ড-বোনা — কিন্তু প্রতিটি জ্যাকার্ড ব্রোকেড বা দামাস্ক নয়।'},
      src:SRC },
    { id:'knit', icon:'🧶',
      en:{t:'Caution: jacquard knit is not woven', b:'“Jacquard knit” is a different thing: the pattern is knitted in loops, not woven, and the cloth usually stretches. Many dresses and blazers sold as “jacquard” are actually jacquard knit. Check the label and the stretch before you buy, and do not plan woven-jacquard sewing or care for a knit piece.'},
      bn:{t:'সতর্কতা: জ্যাকার্ড নিট বোনা নয়', b:'“জ্যাকার্ড নিট” আলাদা জিনিস: নকশা লুপে নিট করা, বোনা নয়, এবং কাপড় সাধারণত টানে। “জ্যাকার্ড” নামে বিক্রি হওয়া অনেক ড্রেস ও ব্লেজার আসলে জ্যাকার্ড নিট। কেনার আগে লেবেল ও টান যাচাই করুন, আর নিট টুকরোর জন্য বোনা জ্যাকার্ডের সেলাই বা যত্নের পরিকল্পনা করবেন না।'},
      src:SRC },
    { id:'bd', icon:'🇧🇩',
      en:{t:'Buying and care in Bangladesh', b:'Jacquard sarees, panjabis, blazers, upholstery and curtains are common in Bangladeshi markets — but this app claims no Bangladesh production or price statistics, and every price here is one you type in yourself. Care follows the fibre label, not the word “jacquard”. Raised pattern yarns and back floats snag easily, so line garments where needed; and because motifs repeat, pattern matching at seams needs extra length (the estimator has a repeat allowance).'},
      bn:{t:'বাংলাদেশে কেনা ও যত্ন', b:'বাংলাদেশের বাজারে জ্যাকার্ড শাড়ি, পাঞ্জাবি, ব্লেজার, আপহোলস্টারি ও পর্দা প্রচলিত — তবে এই অ্যাপ বাংলাদেশের উৎপাদন বা দামের কোনো পরিসংখ্যান দাবি করে না, এবং এখানকার প্রতিটি দাম আপনার নিজের দেওয়া। যত্ন নির্ভর করে ফাইবারের লেবেলের ওপর, “জ্যাকার্ড” শব্দের ওপর নয়। উঁচু নকশা-সুতা ও পেছনের ভাসমান সুতা সহজে আটকে যায়, তাই প্রয়োজনে লাইনিং দিন; আর মোটিফ পুনরাবৃত্ত হয় বলে সিমে নকশা মেলাতে বাড়তি দৈর্ঘ্য লাগে (এস্টিমেটরে রিপিট অ্যালাউন্স আছে)।'},
      src:SRC }
  ];

  /* GSM bands are typical published ranges, labelled estimates — mills vary widely. */
  var TYPES = [
    { id:'damask', category:'classic', gsm:[150,250], stiff:3,
      en:{name:'Damask jacquard', note:'Flat and reversible; the motif shows as light-and-shadow contrast between satin and sateen weave zones, usually in one colour.', use:'Table linen, sarees, curtains, upholstery'},
      bn:{name:'দামাস্ক জ্যাকার্ড', note:'সমতল ও দুই দিকে চলে; মোটিফ দেখা যায় সাটিন ও সাটিন-ধাঁচের বুনন-অঞ্চলের আলো-ছায়ার বৈপরীত্যে, সাধারণত এক রঙে।', use:'টেবিল লিনেন, শাড়ি, পর্দা, আপহোলস্টারি'} },
    { id:'brocade', category:'classic', gsm:[180,300], stiff:5,
      en:{name:'Brocade jacquard', note:'Raised supplementary-weft pattern, often multi-colour or metallic, with floats on the back; not reversible, usually lined.', use:'Bridal sarees, sherwanis, festive panjabis'},
      bn:{name:'ব্রোকেড জ্যাকার্ড', note:'উঁচু বাড়তি বুনন-সুতার নকশা, প্রায়ই বহুরঙা বা ধাতব, পেছনে ভাসমান সুতা; দুই দিকে চলে না, সাধারণত লাইনিং লাগে।', use:'ব্রাইডাল শাড়ি, শেরওয়ানি, উৎসবের পাঞ্জাবি'} },
    { id:'matelasse', category:'textured', gsm:[250,400], stiff:4,
      en:{name:'Matelassé jacquard', note:'Double cloth with a padded, quilted look — pattern areas puff up without any stitching. The name is French for “padded”.', use:'Blazers, dresses, bed covers, cushion covers'},
      bn:{name:'মাতলাসে জ্যাকার্ড', note:'প্যাডেড, কুইল্ট-দেখতে ডাবল কাপড় — সেলাই ছাড়াই নকশার অংশ ফুলে ওঠে। নামটি ফরাসি, অর্থ “প্যাড দেওয়া”।', use:'ব্লেজার, ড্রেস, বিছানার চাদর, কুশন কভার'} },
    { id:'cloque', category:'textured', gsm:[180,280], stiff:4,
      en:{name:'Cloqué jacquard', note:'Puckered, blistered surface woven in by yarns that shrink unevenly; holds a sculptural shape.', use:'Structured dresses, jackets, evening wear'},
      bn:{name:'ক্লোকে জ্যাকার্ড', note:'অসমানভাবে সংকুচিত সুতায় বোনা কুঁচকানো, ফোসকা-ধাঁচের পৃষ্ঠ; ভাস্কর্যের মতো আকার ধরে রাখে।', use:'কাঠামোবদ্ধ ড্রেস, জ্যাকেট, সন্ধ্যার পোশাক'} },
    { id:'tapestry', category:'classic', gsm:[300,500], stiff:5,
      en:{name:'Tapestry jacquard', note:'Pictorial pattern built from many weft colours; heavy and firm, closer to a woven picture than a dress fabric.', use:'Wall hangings, bags, cushion covers, upholstery'},
      bn:{name:'ট্যাপেস্ট্রি জ্যাকার্ড', note:'অনেক বুনন-রঙে তৈরি ছবিময় নকশা; ভারী ও শক্ত, পোশাকের কাপড়ের চেয়ে বোনা ছবির কাছাকাছি।', use:'দেয়াল সাজ, ব্যাগ, কুশন কভার, আপহোলস্টারি'} },
    { id:'cotton', category:'everyday', gsm:[140,220], stiff:2,
      en:{name:'Cotton jacquard', note:'Woven-in pattern on a cotton ground; matte, breathable and softer in hand than polyester versions.', use:'Panjabis, kurtis, shirts, bed linen'},
      bn:{name:'সুতি জ্যাকার্ড', note:'সুতি ভিত্তিতে বোনা নকশা; ম্যাট, বাতাস চলাচল করে, পলিয়েস্টার সংস্করণের চেয়ে নরম।', use:'পাঞ্জাবি, কুর্তি, শার্ট, বিছানার লিনেন'} },
    { id:'polyester', category:'everyday', gsm:[150,250], stiff:3,
      en:{name:'Polyester jacquard', note:'The most common market type: crisp pattern, bright colour, easy care; check the fibre label before ironing hot.', use:'Sarees, panjabis, blazers, curtains'},
      bn:{name:'পলিয়েস্টার জ্যাকার্ড', note:'বাজারের সবচেয়ে প্রচলিত ধরন: স্পষ্ট নকশা, উজ্জ্বল রঙ, যত্ন সহজ; গরম ইস্ত্রির আগে ফাইবার লেবেল দেখুন।', use:'শাড়ি, পাঞ্জাবি, ব্লেজার, পর্দা'} },
    { id:'knit', category:'contrast', gsm:[200,320], stiff:1,
      en:{name:'Jacquard knit (contrast)', note:'Not woven at all: the pattern is knitted in loops and the cloth stretches. Included so you can tell it apart at the counter.', use:'Dresses, blazers, sweaters — as a knit, not a weave'},
      bn:{name:'জ্যাকার্ড নিট (বৈপরীত্য)', note:'মোটেও বোনা নয়: নকশা লুপে নিট করা এবং কাপড় টানে। কাউন্টারে আলাদা করে চেনার জন্যই এখানে রাখা।', use:'ড্রেস, ব্লেজার, সোয়েটার — নিট হিসেবে, বুনন নয়'} }
  ];

  /* Planning estimates: metres needed at 58-inch width, single layer, before repeat matching. */
  var GARMENTS = [
    { id:'panjabi', base:2.5, en:'Panjabi', bn:'পাঞ্জাবি' },
    { id:'saree', base:5.5, en:'Saree (full)', bn:'শাড়ি (পুরো)' },
    { id:'blazer', base:2.0, en:'Blazer / jacket', bn:'ব্লেজার / জ্যাকেট' },
    { id:'sherwani', base:3.0, en:'Sherwani', bn:'শেরওয়ানি' },
    { id:'dress', base:3.0, en:'Dress', bn:'ড্রেস' },
    { id:'blouse', base:0.8, en:'Blouse', bn:'ব্লাউজ' },
    { id:'curtain', base:2.5, en:'Curtain panel', bn:'পর্দার প্যানেল' },
    { id:'cushion', base:0.5, en:'Cushion cover', bn:'কুশন কভার' }
  ];

  var QUIZ = [
    { q:{en:'“Jacquard” is best described as…', bn:'“জ্যাকার্ড”-কে সবচেয়ে ঠিক বলা যায়…'}, options:['A fibre','A weaving method / loom mechanism','A dye'], answer:1 },
    { q:{en:'Jacquard demonstrated his loom attachment in… and patented it in…', bn:'জ্যাকার্ড তাঁর তাঁত-সংযোজন প্রদর্শন করেন… এবং পেটেন্ট নেন…'}, options:['1801 … 1804','1725 … 1728','1839 … 1970'], answer:0 },
    { q:{en:'On a card loom, one punched card controlled…', bn:'কার্ড তাঁতে একটি ছিদ্রযুক্ত কার্ড নিয়ন্ত্রণ করত…'}, options:['The whole pattern','One warp thread','One weft row (pick)'], answer:2 },
    { q:{en:'The 1839 Lyon silk portrait of Jacquard is reported to have used about…', bn:'১৮৩৯ সালের লিয়ঁ রেশম-প্রতিকৃতিতে প্রায় কত কার্ড লেগেছিল বলে জানা যায়?'}, options:['240 cards','24,000 cards','24 cards'], answer:1 },
    { q:{en:'Who adopted punched cards for the Analytical Engine?', bn:'অ্যানালিটিক্যাল ইঞ্জিনের জন্য ছিদ্রযুক্ত কার্ড কে গ্রহণ করেন?'}, options:['Charles Babbage','Joseph Marie Jacquard','A drawboy'], answer:0 },
    { q:{en:'Dobby vs jacquard?', bn:'ডবি বনাম জ্যাকার্ড?'}, options:['Identical','Dobby controls each warp thread; jacquard groups them','Dobby groups warp threads on shafts; jacquard controls them individually'], answer:2 },
    { q:{en:'Which statement is right?', bn:'কোন বক্তব্যটি ঠিক?'}, options:['Every jacquard is a brocade','Every brocade is jacquard-woven, but not every jacquard is brocade','Damask is raised and not reversible'], answer:1 },
    { q:{en:'A stretchy “jacquard” blazer is most likely…', bn:'টান-ধরা “জ্যাকার্ড” ব্লেজার সম্ভবত…'}, options:['Jacquard knit — knitted, not woven','Damask','Tapestry'], answer:0 }
  ];

  var VERDICTS = {
    woven:{en:'Likely woven jacquard — the pattern is part of the cloth structure itself. Check the back for the yarn structure, and read the fibre label for care.',
           bn:'সম্ভবত বোনা জ্যাকার্ড — নকশা কাপড়ের গঠনেরই অংশ। পেছনে সুতার গঠন দেখুন, আর যত্নের জন্য ফাইবার লেবেল পড়ুন।'},
    dobby:{en:'Likely dobby weave — a small geometric repeat is usually made by grouping warp threads on shafts, not by individual jacquard control. (Modern equipment blurs this, so treat it as a guide.)',
           bn:'সম্ভবত ডবি বুনন — ছোট জ্যামিতিক রিপিট সাধারণত শ্যাফ্টে টানা-সুতা দলবদ্ধ করে তৈরি হয়, আলাদা জ্যাকার্ড নিয়ন্ত্রণে নয়। (আধুনিক যন্ত্রে সীমা ঝাপসা, তাই এটিকে নির্দেশিকা হিসেবে নিন।)'},
    printed:{en:'Likely printed, not woven jacquard — the design sits on the surface as colour, and the back is usually pale or plain.',
             bn:'সম্ভবত প্রিন্ট করা, বোনা জ্যাকার্ড নয় — নকশা রঙ হিসেবে পৃষ্ঠে বসে আছে, আর পেছন সাধারণত ফ্যাকাশে বা সাদামাটা।'},
    embroidered:{en:'Likely embroidered — the design is stitched with a needle onto finished cloth, not woven in.',
                 bn:'সম্ভবত এমব্রয়ডারি করা — নকশা তৈরি কাপড়ের ওপর সুই দিয়ে সেলাই করা, বোনা নয়।'},
    knit:{en:'Likely jacquard knit — pattern knitted in loops, cloth stretches. It is not woven jacquard; sew and care for it as a knit.',
          bn:'সম্ভবত জ্যাকার্ড নিট — নকশা লুপে নিট করা, কাপড় টানে। এটি বোনা জ্যাকার্ড নয়; নিট হিসেবেই সেলাই ও যত্ন করুন।'},
    unknown:{en:'Not enough signs — check whether the pattern is in the yarn structure, look at the back, and test for stretch and surface print.',
             bn:'যথেষ্ট লক্ষণ নেই — নকশা সুতার গঠনে আছে কিনা দেখুন, পেছন দেখুন, টান ও পৃষ্ঠের প্রিন্ট পরীক্ষা করুন।'}
  };

  function isNum(x){ return typeof x === 'number' && isFinite(x); }
  function round2(x){ return Math.round(x * 100) / 100; }

  function metresToYards(m){ if(!isNum(m) || m < 0) return null; return round2(m * 1.09361); }
  function gsmToOzPerYd2(g){ if(!isNum(g) || g <= 0) return null; return round2(g * 0.0294935); }

  /* Fabric needed: base metres at 58" width, scaled by width/layers/waste,
     plus one pattern-repeat length per layer for motif matching. */
  function fabricNeeded(garmentId, widthIn, layers, wastePct, repeatCm){
    var g = null;
    for (var i = 0; i < GARMENTS.length; i++) if (GARMENTS[i].id === garmentId) g = GARMENTS[i];
    if (!g) return null;
    if (!isNum(widthIn) || widthIn < 20 || widthIn > 120) return null;
    if (!isNum(layers) || layers < 1 || layers > 6 || Math.floor(layers) !== layers) return null;
    if (!isNum(wastePct) || wastePct < 0 || wastePct > 50) return null;
    var rep = repeatCm === undefined || repeatCm === null ? 0 : repeatCm;
    if (!isNum(rep) || rep < 0 || rep > 100) return null;
    var metres = g.base * (58 / widthIn) * layers * (1 + wastePct / 100) + (rep / 100) * layers;
    return { metres: round2(metres), yards: metresToYards(metres), base: g.base, repeatAllowance: round2((rep / 100) * layers) };
  }

  function costEstimate(metres, pricePerMetre){
    if (!isNum(metres) || metres <= 0) return null;
    if (!isNum(pricePerMetre) || pricePerMetre < 0) return null;
    return round2(metres * pricePerMetre);
  }

  function pieceWeightGrams(lengthM, widthM, gsm){
    if (!isNum(lengthM) || lengthM <= 0) return null;
    if (!isNum(widthM) || widthM <= 0) return null;
    if (!isNum(gsm) || gsm <= 0) return null;
    return round2(lengthM * widthM * gsm);
  }

  /* Historical card looms only: one punched card per weft pick, so cards per
     pattern repeat = repeat height (cm) x picks per cm. Modern electronic
     jacquard heads read digital files instead of cards. */
  function punchedCards(repeatCm, picksPerCm){
    if (!isNum(repeatCm) || repeatCm <= 0 || repeatCm > 500) return null;
    if (!isNum(picksPerCm) || picksPerCm <= 0 || picksPerCm > 200) return null;
    var exact = repeatCm * picksPerCm;
    return { cards: Math.round(exact), exact: round2(exact) };
  }

  /* signs: {wovenIn, printedSurface, stitchedOnTop, stretchKnit, smallGeometric} booleans (or null). */
  function identify(signs){
    if (!signs || typeof signs !== 'object') return 'unknown';
    if (signs.stitchedOnTop === true) return 'embroidered';
    if (signs.stretchKnit === true) return 'knit';
    if (signs.printedSurface === true) return 'printed';
    if (signs.wovenIn === true && signs.smallGeometric === true) return 'dobby';
    if (signs.wovenIn === true) return 'woven';
    return 'unknown';
  }

  function searchTypes(query){
    var q = String(query || '').trim().toLowerCase();
    if (!q) return TYPES.slice();
    return TYPES.filter(function(t){
      var hay = (t.en.name + ' ' + t.en.note + ' ' + t.en.use + ' ' + t.bn.name + ' ' + t.category).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }
  function filterByCategory(category){
    if (!category || category === 'all') return TYPES.slice();
    return TYPES.filter(function(t){ return t.category === category; });
  }

  var BN_DIGITS = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
  function bnDigits(s){
    return String(s).replace(/[0-9]/g, function(d){ return BN_DIGITS[Number(d)]; });
  }
  function fmt(n, lang){
    if (!isNum(n)) return '—';
    var s = n.toLocaleString('en-US', { maximumFractionDigits: 2 });
    return lang === 'bn' ? bnDigits(s) : s;
  }

  function validateLogEntry(e, todayIso){
    if (!e || typeof e !== 'object') return 'entry';
    if (!e.date || !/^\d{4}-\d{2}-\d{2}$/.test(e.date)) return 'date';
    if (todayIso && e.date > todayIso) return 'future-date';
    if (!e.item || !String(e.item).trim()) return 'item';
    if (!isNum(e.metres) || e.metres <= 0 || e.metres > 10000) return 'metres';
    if (e.price !== undefined && e.price !== null && (!isNum(e.price) || e.price < 0)) return 'price';
    return null;
  }
  function parseImport(text, todayIso){
    var data;
    try { data = JSON.parse(text); } catch (err) { return null; }
    if (!Array.isArray(data)) return null;
    for (var i = 0; i < data.length; i++) if (validateLogEntry(data[i], todayIso)) return null;
    return data;
  }
  function logTotals(entries){
    if (!Array.isArray(entries)) return null;
    var metres = 0, price = 0, priced = 0;
    entries.forEach(function(e){
      if (e && isNum(e.metres)) metres += e.metres;
      if (e && isNum(e.price)) { price += e.price; priced++; }
    });
    return { count: entries.length, metres: round2(metres), price: round2(price), priced: priced };
  }

  return {
    FACTS: FACTS, TYPES: TYPES, GARMENTS: GARMENTS, QUIZ: QUIZ, VERDICTS: VERDICTS,
    metresToYards: metresToYards, gsmToOzPerYd2: gsmToOzPerYd2,
    fabricNeeded: fabricNeeded, costEstimate: costEstimate,
    pieceWeightGrams: pieceWeightGrams, punchedCards: punchedCards, identify: identify,
    searchTypes: searchTypes, filterByCategory: filterByCategory,
    bnDigits: bnDigits, fmt: fmt, validateLogEntry: validateLogEntry,
    parseImport: parseImport, logTotals: logTotals
  };
});
