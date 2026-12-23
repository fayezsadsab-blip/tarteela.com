/* ==========================================================================
   Tarteela Classical Dictionary Engine (Client-Side Port of Al-Diwan dict_engine)
   - Arabic morphological stemming & root candidate extraction (0 backend needed)
   - Form-specific concise meaning lookup (headwords -> Mufradat/Sihah -> Maqayis)
   - Structured classical lexicon tabs with word-prioritized paragraphs + full toggle
   - Shared by both /read/ (Mushaf instant word card) and /read/dict/ (full lexicon)
   ========================================================================== */
(function (global) {
  "use strict";

  var TASH_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u08D3-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g;
  var NON_AR_RE = /[^\u0621-\u064A]/g;
  var WAQF_ONLY_RE = /^[\u06D6-\u06ED\u06DE\u06E9]+$/;

  var PROCLITICS = [
    "وبال","فبال","وكال","فكال","ولل","فلل","وال","فال","بال","كال","لل","ال",
    "وب","فب","ول","فل","وك","فك","وس","فس","و","ف","ب","ك","ل","س"
  ];
  var ENCLITICS = [
    "تما","تكم","تهم","تهن","تنا","هما","كما","هم","هن","كم","كن","نا","ني",
    "ها","وا","ون","ين","ان","ات","تن","تم","تي","ت","ه","ك","ي","ا"
  ];

  var AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
  function toArDigits(v) {
    return String(v).replace(/\d/g, function (d) { return AR_DIGITS[+d]; });
  }

  function esc(s) {
    return (s || "").replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function stripTash(s) {
    return (s || "").replace(TASH_RE, "");
  }

  function normAr(s) {
    // Handle Uthmani superscript alif (ٰ) carefully: keep standard normalization matching dict_engine.py
    var x = (s || "").replace(/\u0670/g, "").replace(TASH_RE, "");
    x = x.replace(/[أإآٱ]/g, "ا")
         .replace(/ى/g, "ي")
         .replace(/ؤ/g, "و")
         .replace(/ئ/g, "ي")
         .replace(/ة/g, "ه");
    return x.replace(NON_AR_RE, "");
  }

  // Variant normalization that converts dagger alif (ٰ) to ا (for Quranic spellings like ٱلرَّحْمَٰنِ -> الرحمان)
  function normQuran(s) {
    var x = (s || "").replace(/\u0670/g, "ا").replace(TASH_RE, "");
    x = x.replace(/[أإآٱ]/g, "ا")
         .replace(/ى/g, "ي")
         .replace(/ؤ/g, "و")
         .replace(/ئ/g, "ي")
         .replace(/ة/g, "ه");
    return x.replace(NON_AR_RE, "");
  }

  function generateStems(rawWord) {
    var out = [];
    var seen = {};
    function add(x) {
      if (x && x.length >= 2 && !seen[x]) { seen[x] = 1; out.push(x); }
    }

    var forms = [normAr(rawWord)];
    var qn = normQuran(rawWord);
    if (qn && qn !== forms[0]) forms.push(qn);

    forms.forEach(function (w) {
      if (!w) return;
      add(w);
      var bases = [w];
      for (var i = 0; i < PROCLITICS.length; i++) {
        var p = PROCLITICS[i];
        if (w.indexOf(p) === 0 && w.length - p.length >= 3) {
          var sub = w.slice(p.length);
          add(sub);
          bases.push(sub);
          if ((p === "و" || p === "ف") && sub.indexOf("ال") === 0 && sub.length >= 5) {
            add(sub.slice(2));
            bases.push(sub.slice(2));
          }
        }
      }
      bases.forEach(function (b) {
        for (var j = 0; j < ENCLITICS.length; j++) {
          var suf = ENCLITICS[j];
          if (b.length - suf.length >= 3 && b.slice(-suf.length) === suf) {
            if (suf === "ان" && b.length === 5 && b[0] === "ا") continue;
            var s2 = b.slice(0, b.length - suf.length);
            add(s2);
            if (s2.slice(-1) === "ت" && s2.length >= 4) add(s2.slice(0, -1) + "ه");
            if (suf === "ي" && s2.length >= 3) add(s2 + "ه");
          }
        }
      });
    });
    return out;
  }

  function morphRootCandidates(stem) {
    var cands = [];
    var seen = {};
    function add(r) {
      if (r && r.length >= 2 && r.length <= 5 && !seen[r]) { seen[r] = 1; cands.push(r); }
    }
    var n = stem.length;
    if (n === 3 || n === 4) add(stem);
    if (n === 2) add(stem + stem[1]);
    if (n === 3 && stem[1] === "ا") { add(stem[0] + "و" + stem[2]); add(stem[0] + "ي" + stem[2]); }
    if (n === 3 && (stem[2] === "ا" || stem[2] === "ي")) { add(stem.slice(0, 2) + "و"); add(stem.slice(0, 2) + "ي"); }

    var s = (n >= 4 && stem.slice(-1) === "ه") ? stem.slice(0, -1) : stem;
    var sn = s.length;
    if (sn === 3 || sn === 4) add(s);

    if (sn === 4) {
      if (s[1] === "ا") add(s[0] + s[2] + s[3]);
      if ("يوا".indexOf(s[2]) !== -1) add(s[0] + s[1] + s[3]);
      if ("امتين".indexOf(s[0]) !== -1) {
        add(s.slice(1));
        if (s[2] === "ا") { add(s[1] + "و" + s[3]); add(s[1] + "ي" + s[3]); }
        if (s[2] === "ي") { add(s[1] + "ي" + s[3]); add(s[1] + "و" + s[3]); }
      }
      if (s[3] === "ا" || s[3] === "ي") add(s.slice(0, 3));
    }

    if (sn === 5) {
      if (s[0] === "م" && s[3] === "و") add(s[1] + s[2] + s[4]);
      if (s[0] === "ا" && s[3] === "ا") add(s[1] + s[2] + s[4]);
      if (s[2] === "ا" && s[3] === "ي") add(s[0] + s[1] + s[4]);
      if (s[0] === "م" && s[2] === "ا") add(s[1] + s[3] + s[4]);
      if ((s[0] === "ت" || s[0] === "م") && s[3] === "ي") add(s[1] + s[2] + s[4]);
      if ("اميتن".indexOf(s[0]) !== -1 && s[2] === "ت") add(s[1] + s[3] + s[4]);
      if ("تيم".indexOf(s[0]) !== -1 && (s[1] === "ت" || s[1] === "ن")) add(s.slice(2));
      if (s[0] === "ا" && s[1] === "ن") add(s.slice(2));
      if (s[3] === "ا" && (s[4] === "ء" || s[4] === "ا")) add(s.slice(0, 3));
      if (s.slice(-2) === "ان") add(s.slice(0, 3));
      if (s[2] === "ا") add(s[0] + s[1] + s[3] + s[4]);
      if (s[1] === "و" && s[2] === "ا") add(s[0] + s[3] + s[4]);
      if ("ميت".indexOf(s[0]) !== -1 && s[1] === "ت") add(s.slice(2));
    }

    if (sn === 6) {
      if (/^(است|مست|يست|تست|نست)/.test(s)) add(s.slice(3));
      if (s[0] === "م" && s[2] === "ا" && s[4] === "ي") add(s[1] + s[3] + s[5]);
      if (s[0] === "ا" && s[2] === "ت" && s[4] === "ا") add(s[1] + s[3] + s[5]);
      if ("يتمن".indexOf(s[0]) !== -1 && s[1] === "ت" && s[3] === "ا") add(s[2] + s[4] + s[5]);
    }

    var extra = [];
    cands.forEach(function (r) {
      if (r.length === 3) {
        if (r[1] === "ا") { extra.push(r[0] + "و" + r[2]); extra.push(r[0] + "ي" + r[2]); }
        if (r[2] === "ا") { extra.push(r.slice(0, 2) + "و"); extra.push(r.slice(0, 2) + "ي"); }
        if (r[1] === "ي") extra.push(r[0] + "و" + r[2]);
        if (r[2] === "ي") extra.push(r.slice(0, 2) + "و");
        if (r[2] === "و") extra.push(r.slice(0, 2) + "ي");
      }
    });
    extra.forEach(add);
    return cands;
  }

  function cleanSentenceSnippet(para, maxLen) {
    var limit = maxLen || 235;
    var sents = (para || "").trim().split(/(?<=[.؟!])\s+/);
    var snip = sents.slice(0, 2).join(" ").trim();
    if (snip.length > limit) {
      var cut = snip.slice(0, limit - 4);
      var sp = cut.lastIndexOf(" ");
      snip = (sp > 60 ? cut.slice(0, sp) : cut) + "…";
    }
    return snip;
  }

  // Extract form-specific concise meaning for rawWord within a loaded root JSON
  function resolveConcise(rootData, rawWord) {
    var stems = rawWord ? generateStems(rawWord) : [];
    var hw = rootData.headwords || [];

    // Tier 1a: Exact stem match in headwords (including stem + "ه")
    if (stems.length && hw.length) {
      var hwMap = {};
      for (var i = 0; i < hw.length; i++) {
        if (!hwMap[hw[i][0]]) hwMap[hw[i][0]] = hw[i];
      }
      for (var s = 0; s < stems.length; s++) {
        var st = stems[s];
        if (hwMap[st]) return { text: hwMap[st][2], src: hwMap[st][3], matchedWord: hwMap[st][1] };
        if (st.slice(-1) !== "ه" && hwMap[st + "ه"]) {
          return { text: hwMap[st + "ه"][2], src: hwMap[st + "ه"][3], matchedWord: hwMap[st + "ه"][1] };
        }
      }
      // Tier 1b: Partial stem containment (length >= 3)
      for (var s2 = 0; s2 < stems.length; s2++) {
        var st2 = stems[s2];
        if (st2.length < 3) continue;
        for (var k = 0; k < hw.length; k++) {
          var hwn = hw[k][0];
          if (hwn.length >= 3 && (st2 === hwn || hwn.indexOf(st2) !== -1 || st2.indexOf(hwn) !== -1)) {
            return { text: hw[k][2], src: hw[k][3], matchedWord: hw[k][1] };
          }
        }
      }
    }

    // Tier 2: Closest matching paragraph in Mufradat / Sihah / Maqayis / Lisan
    var entries = rootData.entries || [];
    var longStems = stems.filter(function (x) { return x.length >= 3; }).slice(0, 4);
    if (longStems.length && entries.length) {
      var prefOrder = { mufradat: 0, sihah: 1, maqayis: 2, lisan: 3 };
      var sorted = entries.slice().sort(function (a, b) {
        return (prefOrder[a.src] !== undefined ? prefOrder[a.src] : 9) - (prefOrder[b.src] !== undefined ? prefOrder[b.src] : 9);
      });
      for (var ei = 0; ei < sorted.length; ei++) {
        var paras = sorted[ei].paragraphs || [];
        for (var pi = 0; pi < paras.length; pi++) {
          var pn = normAr(paras[pi]);
          for (var si = 0; si < longStems.length; si++) {
            if (pn.indexOf(longStems[si]) !== -1) {
              return { text: cleanSentenceSnippet(paras[pi], 235), src: sorted[ei].label || "", matchedWord: "" };
            }
          }
        }
      }
    }

    // Tier 3: Root default concise / maqayis_core
    if (rootData.concise) {
      return { text: rootData.concise, src: rootData.concise_src || "", matchedWord: "" };
    }
    if (rootData.maqayis_core) {
      return { text: rootData.maqayis_core, src: "مقاييس اللغة", matchedWord: "" };
    }
    return { text: "", src: "", matchedWord: "" };
  }

  // Order paragraphs cleanly: lift paragraphs mentioning the queried word to the top
  function prioritizeParagraphs(paragraphs, rawWord, showFull) {
    var all = paragraphs || [];
    var stems = rawWord ? generateStems(rawWord).filter(function (x) { return x.length >= 3; }).slice(0, 3) : [];
    var matched = [], rest = [];
    if (stems.length && all.length > 2) {
      for (var i = 0; i < all.length; i++) {
        var pn = normAr(all[i]);
        var hit = false;
        for (var j = 0; j < stems.length; j++) {
          if (pn.indexOf(stems[j]) !== -1) { hit = true; break; }
        }
        if (hit) matched.push({ text: all[i], hit: true });
        else rest.push({ text: all[i], hit: false });
      }
    } else {
      rest = all.map(function (t) { return { text: t, hit: false }; });
    }
    var ordered = matched.concat(rest);
    var limit = 8;
    if (showFull || ordered.length <= limit) {
      return { items: ordered, truncated: false, total: ordered.length };
    }
    var topMatched = matched.slice(0, 4);
    var combined = topMatched.concat(matched.slice(4), rest).slice(0, limit);
    return { items: combined, truncated: true, total: ordered.length };
  }

  // Resolve the exact Arabic surface word clicked in /read/ from ayah text + word index + root derivatives
  function resolveMushafSurfaceWord(rootData, surah, ayah, wordIdxInAyah) {
    var ayahs = rootData.ayahs || [];
    var found = null;
    for (var i = 0; i < ayahs.length; i++) {
      if (ayahs[i].s === surah && ayahs[i].a === ayah) { found = ayahs[i]; break; }
    }
    if (!found || !found.t) return rootData.root || "";

    var rawText = found.t.trim();
    // Strip leading Bismillah for surah != 1, ayah == 1 (Mushaf renders Bismillah in its own header line)
    if (surah !== 1 && ayah === 1) {
      var parts = rawText.split(/\s+/);
      if (parts.length > 4 && normAr(parts[0]) === "بسم" && normAr(parts[1]) === "الله") {
        rawText = parts.slice(4).join(" ");
      }
    }
    var words = rawText.split(/\s+/).filter(function (w) { return w && !WAQF_ONLY_RE.test(w); });
    if (!words.length) return rootData.root || "";

    // Build quick derivative lookup set for this root
    var derivSet = {};
    (rootData.derivatives || []).forEach(function (d) {
      var n1 = normAr(d.w), n2 = normQuran(d.w);
      if (n1) derivSet[n1] = 1;
      if (n2) derivSet[n2] = 1;
    });
    var rootNorm = normAr(rootData.root || "");

    function belongsToRoot(w) {
      var n1 = normAr(w), n2 = normQuran(w);
      if (derivSet[n1] || derivSet[n2]) return true;
      var st = generateStems(w);
      for (var k = 0; k < st.length; k++) {
        if (derivSet[st[k]] || st[k] === rootNorm) return true;
        var rc = morphRootCandidates(st[k]);
        if (rc.indexOf(rootNorm) !== -1) return true;
      }
      return false;
    }

    // Check exact index first, then spiral outward (±1, ±2, ...)
    if (wordIdxInAyah >= 0 && wordIdxInAyah < words.length && belongsToRoot(words[wordIdxInAyah])) {
      return words[wordIdxInAyah];
    }
    for (var delta = 1; delta < words.length; delta++) {
      var i1 = wordIdxInAyah - delta;
      var i2 = wordIdxInAyah + delta;
      if (i1 >= 0 && i1 < words.length && belongsToRoot(words[i1])) return words[i1];
      if (i2 >= 0 && i2 < words.length && belongsToRoot(words[i2])) return words[i2];
    }
    // Fallback to exact index even if unusual Uthmani spelling
    if (wordIdxInAyah >= 0 && wordIdxInAyah < words.length) return words[wordIdxInAyah];
    return rootData.root || "";
  }

  // Resolve a search query to [rootId, lemma] using index.json + roots-map.json + morphological stemmer
  function lookupQueryInIndex(query, indexData, rootsMap) {
    var qClean = (query || "").trim();
    if (!qClean) return null;

    // Direct spaced-root input (e.g. "ر ح م" or "هـ د ي")
    var compact = qClean.replace(/ـ/g, "").replace(/\s+/g, "");
    var nCompact = normAr(compact);
    if (rootsMap && rootsMap[nCompact]) {
      return [rootsMap[nCompact], ""];
    }

    var n1 = normAr(qClean), n2 = normQuran(qClean);
    if (indexData[n1]) return indexData[n1];
    if (indexData[n2]) return indexData[n2];

    var stems = generateStems(qClean);
    for (var i = 0; i < stems.length; i++) {
      var st = stems[i];
      if (indexData[st]) return indexData[st];
      if (st.slice(-1) !== "ه" && indexData[st + "ه"]) return indexData[st + "ه"];
    }

    if (rootsMap) {
      for (var j = 0; j < stems.length; j++) {
        var rcs = morphRootCandidates(stems[j]);
        for (var k = 0; k < rcs.length; k++) {
          if (rootsMap[rcs[k]]) return [rootsMap[rcs[k]], ""];
        }
      }
    }
    return null;
  }

  // Render the unified Diwan-inspired structured dictionary body into any container!
  // opts: { rootData, rootId, word, activeTab, showFull, isModal, dictPageUrl, onTab, onFull }
  function renderStructuredDict(container, opts) {
    var d = opts.rootData;
    var word = opts.word || d.root || "";
    var entries = d.entries || [];
    var activeTab = opts.activeTab || 0;
    if (activeTab >= entries.length) activeTab = 0;
    var showFull = Boolean(opts.showFull);

    var conciseObj = resolveConcise(d, word);
    var html = "";

    // 1. Concise Meaning Card (form-specific!)
    if (conciseObj.text) {
      html += '<div class="td-concise">'
        + '<div class="td-concise__top">'
        + '<span class="td-concise__lbl">المعنى المختصر'
        + (conciseObj.matchedWord && normAr(conciseObj.matchedWord) !== normAr(word) ? ' · <bdi>' + esc(conciseObj.matchedWord) + '</bdi>' : '')
        + '</span>'
        + (conciseObj.src ? '<span class="td-concise__src">' + esc(conciseObj.src) + '</span>' : '')
        + '</div>'
        + '<div class="td-concise__text">' + esc(conciseObj.text) + '</div>'
        + '</div>';
    }

    // 2. Root Essence from Maqayis al-Lugha (Ibn Faris)
    if (d.maqayis_core && d.maqayis_core !== conciseObj.text) {
      html += '<div class="td-essence">'
        + '<div class="td-essence__lbl">أصل معنى الجذر · مقاييس اللغة لابن فارس</div>'
        + '<div class="td-essence__text">' + esc(d.maqayis_core) + '</div>'
        + '</div>';
    }

    // 3. Structured Classical Lexicon Tabs + Prioritized Paragraphs + Full Entry Toggle
    if (entries.length) {
      var cur = entries[activeTab];
      var pRes = prioritizeParagraphs(cur.paragraphs, word, showFull);

      html += '<div class="td-lex-wrap">'
        + '<div class="td-lex-head">المعاجم التراثية</div>'
        + '<div class="td-tabs" role="tablist">';
      entries.forEach(function (e, idx) {
        html += '<button type="button" role="tab" aria-selected="' + (idx === activeTab ? 'true' : 'false') + '" class="td-tab' + (idx === activeTab ? ' is-active' : '') + '" data-tab="' + idx + '">'
          + esc(e.label) + '</button>';
      });
      html += '</div>';

      html += '<div class="td-panel' + (opts.isModal ? ' td-panel--scroll' : '') + '">';
      if (cur.author) {
        html += '<div class="td-panel__author">' + esc(cur.label) + ' · ' + esc(cur.author) + '</div>';
      }
      pRes.items.forEach(function (it) {
        html += '<p class="td-para' + (it.hit ? ' is-hit' : '') + '">' + esc(it.text) + '</p>';
      });
      if (pRes.truncated) {
        var rem = pRes.total - pRes.items.length;
        html += '<div class="td-more-wrap"><button type="button" class="td-more-btn" data-action="full">'
          + 'عرض المادة الكاملة بدون اختصار (+' + toArDigits(rem) + ' فقرة)'
          + '</button></div>';
      } else if (showFull && cur.paragraphs.length > 8) {
        html += '<div class="td-more-wrap"><button type="button" class="td-more-btn" data-action="compact">'
          + 'عرض الخلاصة المرتّبة'
          + '</button></div>';
      }
      html += '</div></div>';
    }

    // Optional modal footer link to full dictionary page (Quranic occurrences + derivatives + poetry)
    if (opts.isModal && opts.dictPageUrl) {
      var cntTxt = d.count ? (' (' + toArDigits(d.count) + ' موضعاً في القرآن)') : '';
      html += '<div class="td-foot">'
        + '<span class="td-foot__note">معاجم التراث العربي · ' + esc(d.root_spaced || d.root) + '</span>'
        + '<a class="td-foot__link" href="' + esc(opts.dictPageUrl) + '">المشتقات والآيات والشواهد' + cntTxt + ' ←</a>'
        + '</div>';
    }

    container.innerHTML = html;

    container.querySelectorAll(".td-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (opts.onTab) opts.onTab(Number(btn.dataset.tab) || 0);
      });
    });
    var moreBtn = container.querySelector(".td-more-btn");
    if (moreBtn) {
      moreBtn.addEventListener("click", function () {
        if (opts.onFull) opts.onFull(moreBtn.dataset.action === "full");
      });
    }
  }

  // Inject shared Diwan-style Tarteela dictionary styles once
  function injectStyles() {
    if (document.getElementById("tarteela-dict-ui-css")) return;
    var st = document.createElement("style");
    st.id = "tarteela-dict-ui-css";
    st.textContent = [
      /* Shared structured card blocks (used in both /read/ modal and /read/dict/ page) */
      ".td-concise{background:linear-gradient(145deg,#FFFDF6,#F7ECD3);border:1px solid rgba(184,134,11,0.42);border-radius:16px;padding:14px 16px;margin-bottom:12px;}",
      ".td-concise__top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;font-size:0.76rem;font-weight:800;color:#8A5D07;}",
      ".td-concise__src{background:rgba(184,134,11,0.14);color:#6B4A1A;padding:2px 9px;border-radius:999px;font-size:0.72rem;}",
      ".td-concise__text{font-family:'Amiri',serif;font-size:1.26rem;line-height:1.9;color:#1D2428;font-weight:700;}",
      ".td-essence{background:#F8F3E6;border-inline-start:3.5px solid #B8860B;border-radius:11px;padding:10px 14px;margin-bottom:14px;}",
      ".td-essence__lbl{font-size:0.76rem;font-weight:800;color:#0F3460;margin-bottom:3px;}",
      ".td-essence__text{font-size:0.9rem;line-height:1.78;color:#3E464C;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;}",
      ".td-lex-wrap{display:flex;flex-direction:column;gap:9px;}",
      ".td-lex-head{font-size:0.8rem;font-weight:800;color:#6B4A1A;}",
      ".td-tabs{display:flex;flex-wrap:wrap;gap:6px;}",
      ".td-tab{border:1px solid #DFD5C0;background:#FBF6E9;color:#475569;font-family:'Cairo',sans-serif;font-size:0.82rem;font-weight:700;padding:6px 13px;border-radius:999px;cursor:pointer;transition:all 0.14s ease;}",
      ".td-tab:hover{border-color:#B8860B;color:#0F3460;}",
      ".td-tab.is-active{background:linear-gradient(145deg,#091F3F,#0F3460);border-color:#091F3F;color:#F9CD81;box-shadow:0 4px 12px rgba(9,31,63,0.16);}",
      ".td-panel{background:#FFFDF8;border:1px solid #E3DDD0;border-radius:16px;padding:14px 16px;}",
      ".td-panel--scroll{max-height:270px;overflow-y:auto;}",
      ".td-panel__author{font-size:0.76rem;font-weight:700;color:#6B7280;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid #EFE8D8;}",
      ".td-para{font-family:'Amiri',serif;font-size:1.16rem;line-height:1.95;color:#222A2E;margin:0;padding:8px 0;border-bottom:1px dashed #E7DFCE;}",
      ".td-para:last-of-type{border-bottom:none;padding-bottom:2px;}",
      ".td-para.is-hit{background:rgba(243,230,195,0.38);padding:8px 10px;border-radius:9px;margin-bottom:4px;border-bottom:none;}",
      ".td-more-wrap{text-align:center;margin-top:10px;padding-top:6px;}",
      ".td-more-btn{border:1px solid rgba(15,52,96,0.28);background:#F3E6C3;color:#091F3F;font-family:'Cairo',sans-serif;font-size:0.8rem;font-weight:700;padding:6px 15px;border-radius:999px;cursor:pointer;transition:all 0.14s ease;}",
      ".td-more-btn:hover{background:#091F3F;color:#F9CD81;border-color:#091F3F;}",
      ".td-foot{margin-top:14px;padding-top:11px;border-top:1px solid #E8E0CE;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;}",
      ".td-foot__note{font-size:0.76rem;color:#6B7280;font-weight:600;}",
      ".td-foot__link{display:inline-flex;align-items:center;gap:5px;padding:6px 14px;border-radius:999px;background:linear-gradient(145deg,#091F3F,#0F3460);color:#F9CD81 !important;font-size:0.8rem;font-weight:700;text-decoration:none !important;transition:transform 0.14s ease;}",
      ".td-foot__link:hover{transform:translateY(-1px);filter:brightness(1.08);}",

      /* Instant Word Meaning Modal for /read/ (Parchment & Navy-Gold Royal Chrome) */
      ".td-backdrop{position:fixed;inset:0;z-index:1150;background:rgba(7,20,42,0.68);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;pointer-events:none;transition:opacity 0.18s ease;}",
      ".td-backdrop.is-open{opacity:1;pointer-events:auto;}",
      ".td-modal{width:100%;max-width:660px;max-height:90vh;display:flex;flex-direction:column;overflow:hidden;background:#FBF6E9;color:#222A2E;border:1px solid rgba(184,134,11,0.45);border-radius:22px;box-shadow:0 28px 64px rgba(4,12,26,0.48);font-family:'Cairo','IBM Plex Sans',sans-serif;direction:rtl;transform:translateY(14px) scale(0.98);transition:transform 0.2s ease;}",
      ".td-backdrop.is-open .td-modal{transform:translateY(0) scale(1);}",
      ".td-mhead{flex-shrink:0;background:linear-gradient(155deg,#071832,#0F3460);color:#FAF4E8;padding:19px 18px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid rgba(249,205,129,0.28);}",
      ".td-mhead__left{display:flex;align-items:baseline;flex-wrap:wrap;gap:10px;}",
      ".td-mword{font-family:'Amiri',serif;font-size:1.95rem;font-weight:700;color:#F9CD81;line-height:1.3;}",
      ".td-mroot{font-size:0.82rem;font-weight:700;padding:3px 11px;border-radius:999px;background:rgba(249,205,129,0.16);border:1px solid rgba(249,205,129,0.38);color:#FAF4E8;}",
      ".td-mclose{width:34px;height:34px;border-radius:10px;border:1px solid rgba(249,205,129,0.3);background:rgba(255,255,255,0.07);color:#FAF4E8;font-size:1.1rem;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;}",
      ".td-mclose:hover{background:rgba(249,205,129,0.22);color:#F9CD81;}",
      ".td-mbody{padding:16px 18px 18px;overflow-y:auto;flex:1;}",
      ".td-loading{text-align:center;padding:28px 12px;color:#6B7280;font-size:0.92rem;}",
      "@media (max-width:640px){.td-backdrop{align-items:flex-end;padding:0;}.td-modal{border-radius:22px 22px 0 0;max-height:88vh;}.td-mhead{padding:13px 15px;}.td-mword{font-size:1.65rem;}.td-mbody{padding:13px 14px 18px;}.td-concise__text{font-size:1.16rem;}.td-para{font-size:1.08rem;}.td-panel--scroll{max-height:220px;}}"
    ].join("\n");
    document.head.appendChild(st);
  }

  // Modal controller for /read/ Mushaf Reader
  var rootCache = {};
  function fetchRootJson(rid, basePath) {
    var base = (basePath || "/read/dict/roots/").replace(/\/+$/, "") + "/";
    if (!rootCache[rid]) {
      rootCache[rid] = fetch(base + rid + ".json", { credentials: "same-origin" })
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .catch(function (e) { delete rootCache[rid]; throw e; });
    }
    return rootCache[rid];
  }

  var modalWrap = null;
  var mState = { rid: null, word: "", rootData: null, activeTab: 0, showFull: false, dictBase: "/read/dict/" };

  function ensureModal() {
    injectStyles();
    if (modalWrap) return modalWrap;
    var el = document.createElement("div");
    el.className = "td-backdrop";
    el.id = "td-backdrop";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.innerHTML =
      '<div class="td-modal">'
        + '<div class="td-mhead">'
          + '<div class="td-mhead__left">'
            + '<span class="td-mword" id="td-mword">—</span>'
            + '<span class="td-mroot" id="td-mroot" style="display:none"></span>'
          + '</div>'
          + '<button type="button" class="td-mclose" id="td-mclose" aria-label="إغلاق">✕</button>'
        + '</div>'
        + '<div class="td-mbody" id="td-mbody"></div>'
      + '</div>';
    document.body.appendChild(el);
    modalWrap = el;

    el.addEventListener("click", function (e) { if (e.target === el) closeWordModal(); });
    el.querySelector("#td-mclose").addEventListener("click", closeWordModal);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modalWrap && modalWrap.classList.contains("is-open")) closeWordModal();
    });
    return el;
  }

  function renderModalBody() {
    if (!modalWrap || !mState.rootData) return;
    var d = mState.rootData;
    var wordDisp = mState.word || d.root || "";
    modalWrap.querySelector("#td-mword").textContent = wordDisp;
    var rootPill = modalWrap.querySelector("#td-mroot");
    rootPill.textContent = "الجذر: " + (d.root_spaced || d.root);
    rootPill.style.display = "inline-block";

    var dictUrl = mState.dictBase + "?q=" + encodeURIComponent(stripTash(wordDisp) || d.root) + "&rid=" + encodeURIComponent(mState.rid);
    renderStructuredDict(modalWrap.querySelector("#td-mbody"), {
      rootData: d,
      rootId: mState.rid,
      word: wordDisp,
      activeTab: mState.activeTab,
      showFull: mState.showFull,
      isModal: true,
      dictPageUrl: dictUrl,
      onTab: function (idx) { mState.activeTab = idx; mState.showFull = false; renderModalBody(); },
      onFull: function (full) { mState.showFull = full; renderModalBody(); }
    });
  }

  function openMushafWord(opts) {
    ensureModal();
    var rid = String(opts.rootId);
    mState.rid = rid;
    mState.activeTab = 0;
    mState.showFull = false;
    mState.rootData = null;
    mState.word = opts.word || "";
    mState.dictBase = opts.dictBase || "/read/dict/";

    modalWrap.querySelector("#td-mword").textContent = opts.word || "…";
    modalWrap.querySelector("#td-mroot").style.display = "none";
    modalWrap.querySelector("#td-mbody").innerHTML = '<div class="td-loading">جاري استخراج المعنى من المعاجم التراثية…</div>';
    modalWrap.classList.add("is-open");

    fetchRootJson(rid, opts.rootsBase || "/read/dict/roots/").then(function (d) {
      if (mState.rid !== rid) return;
      mState.rootData = d;
      if (!mState.word && opts.surah && opts.ayah) {
        mState.word = resolveMushafSurfaceWord(d, opts.surah, opts.ayah, opts.wordIdx);
      }
      renderModalBody();
    }).catch(function () {
      if (mState.rid === rid) {
        modalWrap.querySelector("#td-mbody").innerHTML = '<div class="td-loading">تعذّر تحميل المدخل المعجمي.</div>';
      }
    });
  }

  function closeWordModal() {
    if (modalWrap) modalWrap.classList.remove("is-open");
  }

  global.TarteelaDict = {
    esc: esc,
    toArDigits: toArDigits,
    stripTash: stripTash,
    normAr: normAr,
    normQuran: normQuran,
    generateStems: generateStems,
    morphRootCandidates: morphRootCandidates,
    resolveConcise: resolveConcise,
    prioritizeParagraphs: prioritizeParagraphs,
    resolveMushafSurfaceWord: resolveMushafSurfaceWord,
    lookupQueryInIndex: lookupQueryInIndex,
    renderStructuredDict: renderStructuredDict,
    injectStyles: injectStyles,
    fetchRootJson: fetchRootJson,
    openMushafWord: openMushafWord,
    closeWordModal: closeWordModal
  };
})(window);
