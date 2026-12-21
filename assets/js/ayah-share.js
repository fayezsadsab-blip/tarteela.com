/* ==========================================================================
   Tarteela Ayah Share Card Studio — Authentic Madinah Mushaf 1441H (QCF4)
   Triggered by clicking any ayah number (.end-mark) in /read/ or from the
   Homepage Daily Reflection card. 100% client-side, high-DPI PNG + Web Share.
   ========================================================================== */
(function (global) {
  "use strict";

  var QCF4_INDEX = [
    1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,
    4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,
    8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,
    12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,
    15,16,16,16,16,16,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,19,19,
    19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,
    23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,
    27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,30,30,30,30,30,30,30,30,30,30,30,30,30,31,31,31,31,31,31,31,
    31,31,31,31,31,31,31,32,32,32,32,32,32,32,32,32,32,32,32,32,33,33,33,33,33,33,33,33,33,33,33,33,33,34,34,34,34,34,34,34,34,34,34,34,34,34,35,35,35,35,
    35,35,35,35,35,35,35,35,36,36,36,36,36,36,36,36,36,36,36,36,36,37,37,37,37,37,37,37,37,37,37,37,37,37,38,38,38,38,38,38,38,38,38,38,38,38,38,39,39,39,
    39,39,39,39,39,39,39,39,39,40,40,40,40,40,40,40,40,40,40,40,40,40,41,41,41,41,41,41,41,41,41,41,41,41,41,42,42,42,42,42,42,42,42,42,42,42,42,42,43,43,
    43,43,43,43,43,43,43,43,43,43,43,44,44,44,44,44,44,44,44,44,44,44,44,45,45,45,45,45,45,45,45,45,45,45,45,46,46,46,46,46,46,47,47,47,47,47,47,47,47,47,
    47,47,47,47,47
  ];

  var SURAH_NAMES_AR = [
    "الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس",
    "هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه",
    "الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم",
    "لقمان","السجدة","الأحزاب","سبإ","فاطر","يس","الصافات","ص","الزمر","غافر",
    "فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق",
    "الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة",
    "الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج",
    "نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبإ","النازعات","عبس",
    "التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد",
    "الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات",
    "القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر",
    "المسد","الإخلاص","الفلق","الناس"
  ];

  var SURAH_NAMES_LATIN = [
    "Al-Fatihah","Al-Baqarah","Aal-E-Imran","An-Nisa","Al-Ma'idah","Al-An'am","Al-A'raf","Al-Anfal","At-Tawbah","Yunus",
    "Hud","Yusuf","Ar-Ra'd","Ibrahim","Al-Hijr","An-Nahl","Al-Isra","Al-Kahf","Maryam","Ta-Ha",
    "Al-Anbiya","Al-Hajj","Al-Mu'minun","An-Nur","Al-Furqan","Ash-Shu'ara","An-Naml","Al-Qasas","Al-Ankabut","Ar-Rum",
    "Luqman","As-Sajdah","Al-Ahzab","Saba","Fatir","Ya-Sin","As-Saffat","Sad","Az-Zumar","Ghafir",
    "Fussilat","Ash-Shura","Az-Zukhruf","Ad-Dukhan","Al-Jathiyah","Al-Ahqaf","Muhammad","Al-Fath","Al-Hujurat","Qaf",
    "Adh-Dhariyat","At-Tur","An-Najm","Al-Qamar","Ar-Rahman","Al-Waqi'ah","Al-Hadid","Al-Mujadilah","Al-Hashr","Al-Mumtahanah",
    "As-Saff","Al-Jumu'ah","Al-Munafiqun","At-Taghabun","At-Talaq","At-Tahrim","Al-Mulk","Al-Qalam","Al-Haqqah","Al-Ma'arij",
    "Nuh","Al-Jinn","Al-Muzzammil","Al-Muddaththir","Al-Qiyamah","Al-Insan","Al-Mursalat","An-Naba","An-Nazi'at","Abasa",
    "At-Takwir","Al-Infitar","Al-Mutaffifin","Al-Inshiqaq","Al-Buruj","At-Tariq","Al-A'la","Al-Ghashiyah","Al-Fajr","Al-Balad",
    "Ash-Shams","Al-Layl","Ad-Duha","Ash-Sharh","At-Tin","Al-Alaq","Al-Qadr","Al-Bayyinah","Az-Zalzalah","Al-Adiyat",
    "Al-Qari'ah","At-Takathur","Al-Asr","Al-Humazah","Al-Fil","Quraysh","Al-Ma'un","Al-Kawthar","Al-Kafirun","An-Nasr",
    "Al-Masad","Al-Ikhlas","Al-Falaq","An-Nas"
  ];

  var SURAH_COUNTS = [
    7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,
    112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,
    54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,
    14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,
    29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,
    11,8,3,9,5,4,7,3,6,3,5,4,5,6
  ];

  // Verified 25x25 Version 2-M QR Matrix for "https://tarteela.com/"
  var QR_ROWS = [
    "1111111011000110001111111",
    "1000001000000100001000001",
    "1011101010001100001011101",
    "1011101000010111001011101",
    "1011101001010010101011101",
    "1000001011000110101000001",
    "1111111010101010101111111",
    "0000000000000010000000000",
    "1010001101100001100100101",
    "0110100100010101101101011",
    "1101001110111101111111101",
    "1100100000101010110101000",
    "0000101010111010101000001",
    "0110010100001101111100011",
    "1110001100001001011001101",
    "0000100011111010101111000",
    "1100001111000111111110010",
    "0000000011000100100010001",
    "1111111010110000101010001",
    "1000001001000101100010010",
    "1011101001011101111110001",
    "1011101001101001010010110",
    "1011101010001110100111011",
    "1000001000011010110110000",
    "1111111011100110111001001"
  ];

  var AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
  function toArDigits(v) {
    return String(v).replace(/\d/g, function (d) { return AR_DIGITS[+d]; });
  }
  function pad2(n) { return ("0" + n).slice(-2); }
  function pad3(n) { return ("000" + n).slice(-3); }
  function fontNumForPage(p) { return QCF4_INDEX[Math.max(0, Math.min(603, p - 1))] || 1; }

  function detectLang() {
    try {
      var l = document.documentElement.getAttribute("lang") || localStorage.getItem("tarteela_lang") || "ar";
      return (l === "en" || l === "fr") ? l : "ar";
    } catch (e) { return "ar"; }
  }
  function pick(lang, ar, en, fr) {
    return lang === "fr" ? (fr || en) : (lang === "en" ? en : ar);
  }

  // Asset loaders (same-origin -> zero canvas taint)
  var iconImg = null, bannerImg = null;
  var assetsReady = Promise.all([
    new Promise(function (res) {
      var img = new Image();
      img.onload = function () { iconImg = img; res(); };
      img.onerror = function () { res(); };
      img.src = "/assets/icon.png";
    }),
    new Promise(function (res) {
      var img = new Image();
      img.onload = function () { bannerImg = img; res(); };
      img.onerror = function () { res(); };
      img.src = "/read/static/chrome/surah-banner.png";
    })
  ]);

  // QCF4 font loader cache
  var loadedFonts = {};
  function ensureQcfFont(nn) {
    var fam = "qcf4-f" + nn;
    if (loadedFonts[nn]) return loadedFonts[nn];
    var file = "QCF4_Hafs_" + pad2(nn) + "_W";
    var url = "/read/static/fonts/qpc_v4/" + file + ".woff2";
    loadedFonts[nn] = (function () {
      if (typeof FontFace !== "undefined" && document.fonts) {
        var ff = new FontFace(fam, "url('" + url + "') format('woff2')");
        return ff.load().then(function (loaded) {
          document.fonts.add(loaded);
          return fam;
        }).catch(function () { return fam; });
      }
      return Promise.resolve(fam);
    })();
    return loadedFonts[nn];
  }

  // Page HTML fragment cache & parser
  var pageCache = {};
  function fetchPageTokens(pageNum) {
    if (pageNum < 1 || pageNum > 604) return Promise.resolve([]);
    if (pageCache[pageNum]) return pageCache[pageNum];
    var nn = fontNumForPage(pageNum);
    var url = "/read/pages/" + pad3(pageNum) + ".html";
    pageCache[pageNum] = fetch(url, { credentials: "same-origin" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        var nodes = doc.querySelectorAll(".mushaf-v1-page .word, .mushaf-v1-page .end-mark");
        var out = [];
        nodes.forEach(function (el) {
          var key = el.getAttribute("data-ayah") || "";
          var parts = key.split(":");
          var s = parseInt(parts[0], 10) || 0;
          var a = parseInt(parts[1], 10) || 0;
          out.push({
            s: s,
            a: a,
            text: (el.textContent || "").trim(),
            isEnd: el.classList.contains("end-mark"),
            fontNum: nn,
            fontFam: "qcf4-f" + nn,
            page: pageNum
          });
        });
        return out;
      })
      .catch(function () { return []; });
    return pageCache[pageNum];
  }

  // Collect complete tokens for surah:fromAyah..toAyah (automatically crossing page boundaries!)
  function collectPassageTokens(anchorPage, surah, fromAyah, toAyah) {
    var pagesToCheck = [anchorPage];
    if (anchorPage > 1) pagesToCheck.unshift(anchorPage - 1);
    if (anchorPage < 604) pagesToCheck.push(anchorPage + 1);
    if (anchorPage + 2 <= 604) pagesToCheck.push(anchorPage + 2);

    return Promise.all(pagesToCheck.map(fetchPageTokens)).then(function (lists) {
      var all = [];
      lists.forEach(function (arr) {
        for (var i = 0; i < arr.length; i++) {
          var tok = arr[i];
          if (tok.s === surah && tok.a >= fromAyah && tok.a <= toAyah) {
            all.push(tok);
          }
        }
      });
      // Ensure every needed QCF4 font is loaded
      var fontNums = {};
      all.forEach(function (t) { fontNums[t.fontNum] = 1; });
      var fontPromises = Object.keys(fontNums).map(function (k) { return ensureQcfFont(Number(k)); });
      return Promise.all(fontPromises).then(function () { return all; });
    });
  }

  // Palette definitions
  function getTheme(theme) {
    if (theme === "navy") {
      return {
        isDark: true,
        bgTop: "#051226",
        bgMid: "#091F3F",
        bgBot: "#0E305D",
        glow: "rgba(249, 205, 129, 0.14)",
        pattern: "rgba(249, 205, 129, 0.04)",
        frameOuter: "rgba(249, 205, 129, 0.58)",
        frameInner: "rgba(249, 205, 129, 0.28)",
        ink: "#FAF4E8",
        endMark: "#F9CD81",
        surahText: "#F9CD81",
        subText: "rgba(250, 244, 232, 0.78)",
        captionBg: "rgba(249, 205, 129, 0.09)",
        captionBorder: "rgba(249, 205, 129, 0.28)",
        captionInk: "rgba(250, 244, 232, 0.9)",
        footBg: "rgba(4, 13, 29, 0.72)",
        footBorder: "rgba(249, 205, 129, 0.24)",
        qrBg: "#FFFFFF",
        qrFg: "#071832",
        rosette: "#F9CD81"
      };
    }
    if (theme === "pure") {
      return {
        isDark: false,
        bgTop: "#FFFFFF",
        bgMid: "#FDFCFA",
        bgBot: "#F7F4EC",
        glow: "rgba(184, 134, 11, 0.06)",
        pattern: "rgba(15, 52, 96, 0.028)",
        frameOuter: "rgba(184, 134, 11, 0.56)",
        frameInner: "rgba(15, 52, 96, 0.16)",
        ink: "#16202A",
        endMark: "#B22234",
        surahText: "#0F3460",
        subText: "#5B6470",
        captionBg: "rgba(15, 52, 96, 0.045)",
        captionBorder: "rgba(15, 52, 96, 0.15)",
        captionInk: "#2D3748",
        footBg: "rgba(247, 244, 236, 0.85)",
        footBorder: "rgba(184, 134, 11, 0.28)",
        qrBg: "#FFFFFF",
        qrFg: "#091F3F",
        rosette: "#B8860B"
      };
    }
    // Default: Parchment (Authentic Madinah Mushaf Cream)
    return {
      isDark: false,
      bgTop: "#FFFDF6",
      bgMid: "#FBF5E6",
      bgBot: "#F2E6CC",
      glow: "rgba(217, 164, 56, 0.14)",
      pattern: "rgba(184, 134, 11, 0.046)",
      frameOuter: "rgba(184, 134, 11, 0.65)",
      frameInner: "rgba(107, 74, 26, 0.26)",
      ink: "#1A1A1A",
      endMark: "#B22234",
      surahText: "#52360E",
      subText: "#6B4A1A",
      captionBg: "rgba(184, 134, 11, 0.085)",
      captionBorder: "rgba(184, 134, 11, 0.3)",
      captionInk: "#3E2B10",
      footBg: "rgba(255, 253, 246, 0.78)",
      footBorder: "rgba(184, 134, 11, 0.34)",
      qrBg: "#FFFFFF",
      qrFg: "#071832",
      rosette: "#B8860B"
    };
  }

  function getDimensions(ratio) {
    if (ratio === "story") return { w: 1080, h: 1920, expScale: 1.5 };
    if (ratio === "portrait") return { w: 1080, h: 1350, expScale: 2 };
    return { w: 1080, h: 1080, expScale: 2 };
  }

  // Canvas drawing helpers
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawStarPattern(ctx, w, h, strokeColor) {
    ctx.save();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.2;
    var step = 112;
    for (var y = -step / 2; y < h + step; y += step) {
      for (var x = -step / 2; x < w + step; x += step) {
        var r = 24;
        ctx.beginPath();
        ctx.rect(x - r * 0.7, y - r * 0.7, r * 1.4, r * 1.4);
        ctx.stroke();
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.PI / 4);
        ctx.beginPath();
        ctx.rect(-r * 0.7, -r * 0.7, r * 1.4, r * 1.4);
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  function drawCornerRosette(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 1.6;
    for (var rot = 0; rot < 2; rot++) {
      ctx.save();
      ctx.rotate(rot * Math.PI / 4);
      ctx.strokeRect(-r * 0.68, -r * 0.68, r * 1.36, r * 1.36);
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawQr(ctx, x, y, size, bg, fg) {
    var pad = Math.round(size * 0.08);
    ctx.save();
    roundRect(ctx, x, y, size, size, 10);
    ctx.fillStyle = bg;
    ctx.fill();
    var inner = size - pad * 2;
    var cell = inner / QR_ROWS.length;
    ctx.fillStyle = fg;
    for (var r = 0; r < QR_ROWS.length; r++) {
      var row = QR_ROWS[r];
      for (var c = 0; c < row.length; c++) {
        if (row[c] === "1") {
          ctx.fillRect(x + pad + c * cell, y + pad + r * cell, Math.ceil(cell), Math.ceil(cell));
        }
      }
    }
    ctx.restore();
  }

  // Group tokens into atomic clusters so an end-mark NEVER starts a new line orphaned
  function groupTokensToClusters(tokens) {
    var clusters = [];
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      if (t.isEnd && clusters.length > 0) {
        clusters[clusters.length - 1].push(t);
      } else {
        clusters.push([t]);
      }
    }
    return clusters;
  }

  function measureCluster(ctx, cluster, fontSize) {
    var w = 0;
    for (var i = 0; i < cluster.length; i++) {
      var tok = cluster[i];
      ctx.font = fontSize + "px '" + tok.fontFam + "', 'Amiri Quran', serif";
      w += ctx.measureText(tok.text).width;
      if (i < cluster.length - 1) {
        w += fontSize * (cluster[i + 1].isEnd ? 0.06 : 0.14);
      }
    }
    return w;
  }

  function layoutQcfLines(ctx, clusters, fontSize, maxWidth) {
    var spaceW = fontSize * 0.15;
    var lines = [];
    var cur = [];
    var curW = 0;
    for (var i = 0; i < clusters.length; i++) {
      var cl = clusters[i];
      var cw = measureCluster(ctx, cl, fontSize);
      var addW = cur.length ? (spaceW + cw) : cw;
      if (cur.length && curW + addW > maxWidth) {
        lines.push({ clusters: cur, width: curW });
        cur = [cl];
        curW = cw;
      } else {
        cur.push(cl);
        curW += addW;
      }
    }
    if (cur.length) lines.push({ clusters: cur, width: curW });
    return lines;
  }

  function wrapPlainText(ctx, text, maxWidth) {
    var words = (text || "").trim().split(/\s+/);
    var lines = [], cur = "";
    for (var i = 0; i < words.length; i++) {
      var next = cur ? (cur + " " + words[i]) : words[i];
      if (cur && ctx.measureText(next).width > maxWidth) {
        lines.push(cur);
        cur = words[i];
      } else {
        cur = next;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function formatRefArabic(surah, fromAyah, toAyah) {
    var sName = SURAH_NAMES_AR[surah - 1] || "";
    if (fromAyah === toAyah) {
      return "سورة " + sName + "  ·  الآية " + toArDigits(fromAyah);
    }
    return "سورة " + sName + "  ·  الآيات " + toArDigits(fromAyah) + "–" + toArDigits(toAyah);
  }

  function formatRefLatin(surah, fromAyah, toAyah, lang) {
    var sName = SURAH_NAMES_LATIN[surah - 1] || ("Surah " + surah);
    var prefix = lang === "fr" ? "Sourate " : "Surah ";
    return prefix + sName + " · " + surah + ":" + (fromAyah === toAyah ? fromAyah : (fromAyah + "–" + toAyah));
  }

  function renderAyahCard(canvas, cfg, scale) {
    var dim = getDimensions(cfg.ratio || "square");
    var sc = scale || 1;
    var W = dim.w, H = dim.h;
    canvas.width = Math.round(W * sc);
    canvas.height = Math.round(H * sc);

    var ctx = canvas.getContext("2d");
    var pal = getTheme(cfg.theme || "parchment");
    var lang = cfg.lang || detectLang();

    return Promise.all([
      assetsReady,
      document.fonts ? document.fonts.ready : Promise.resolve(),
      collectPassageTokens(cfg.page, cfg.surah, cfg.fromAyah, cfg.toAyah)
    ]).then(function (results) {
      var tokens = results[2];
      ctx.save();
      ctx.scale(sc, sc);

      // 1. Background gradient + subtle radiance + Islamic star geometry
      var bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, pal.bgTop);
      bg.addColorStop(0.5, pal.bgMid);
      bg.addColorStop(1, pal.bgBot);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      var rad = ctx.createRadialGradient(W * 0.5, H * 0.42, 40, W * 0.5, H * 0.42, W * 0.72);
      rad.addColorStop(0, pal.glow);
      rad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, W, H);

      drawStarPattern(ctx, W, H, pal.pattern);

      // 2. Illuminated double border + corner rosettes
      var m1 = 36, m2 = 48;
      roundRect(ctx, m1, m1, W - m1 * 2, H - m1 * 2, 26);
      ctx.strokeStyle = pal.frameOuter;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      roundRect(ctx, m2, m2, W - m2 * 2, H - m2 * 2, 18);
      ctx.strokeStyle = pal.frameInner;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      drawCornerRosette(ctx, m2 + 12, m2 + 12, 11, pal.rosette);
      drawCornerRosette(ctx, W - m2 - 12, m2 + 12, 11, pal.rosette);
      drawCornerRosette(ctx, m2 + 12, H - m2 - 12, 11, pal.rosette);
      drawCornerRosette(ctx, W - m2 - 12, H - m2 - 12, 11, pal.rosette);

      // 3. Top Surah Banner
      var topY = cfg.ratio === "story" ? 132 : 84;
      var sNameAr = "سُورَةُ " + (SURAH_NAMES_AR[cfg.surah - 1] || "");
      var bannerW = Math.min(620, W - 180);
      var bannerH = 92;
      var bannerX = (W - bannerW) / 2;

      if (bannerImg && !pal.isDark) {
        ctx.drawImage(bannerImg, bannerX, topY, bannerW, bannerH);
      } else {
        // Luminous gold ornamental cartouche for Navy theme
        roundRect(ctx, bannerX + 20, topY + 12, bannerW - 40, bannerH - 24, 34);
        ctx.fillStyle = "rgba(249, 205, 129, 0.11)";
        ctx.fill();
        ctx.strokeStyle = "rgba(249, 205, 129, 0.52)";
        ctx.lineWidth = 1.8;
        ctx.stroke();
        // Side diamonds
        drawCornerRosette(ctx, bannerX + 48, topY + bannerH / 2, 8, pal.rosette);
        drawCornerRosette(ctx, bannerX + bannerW - 48, topY + bannerH / 2, 8, pal.rosette);
      }

      ctx.save();
      ctx.fillStyle = pal.surahText;
      ctx.font = "700 40px 'Amiri', 'Cairo', serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.direction = "rtl";
      ctx.fillText(sNameAr, W / 2, topY + bannerH / 2 + 5);
      ctx.restore();

      // 4. Footer area coordinates (reserve clean space at bottom)
      var footH = 128;
      var footY = H - m2 - footH - 18;
      var footX = m2 + 24;
      var footW = W - (m2 + 24) * 2;

      // Optional caption (e.g. reflection / translation)
      var showCaption = Boolean(cfg.showCaption && cfg.caption && cfg.caption.trim());
      var capLines = [];
      var capBoxH = 0;
      var capFontSize = 27;
      if (showCaption) {
        ctx.save();
        ctx.font = "600 " + capFontSize + "px 'Cairo', 'IBM Plex Sans', sans-serif";
        capLines = wrapPlainText(ctx, cfg.caption.trim(), W - 210);
        if (capLines.length > 3) capLines = capLines.slice(0, 3);
        capBoxH = capLines.length * 40 + 34;
        ctx.restore();
      }

      // 5. Ayah Calligraphy Zone (dynamically auto-sized to fit beautifully!)
      var bodyTop = topY + bannerH + (cfg.ratio === "story" ? 64 : 34);
      var bodyBot = footY - (showCaption ? capBoxH + 34 : 26);
      var availH = Math.max(220, bodyBot - bodyTop);
      var availW = W - 176;

      var clusters = groupTokensToClusters(tokens);
      var chosenSize = 86;
      var lines = [];
      var lineH = 120;

      if (clusters.length > 0) {
        for (var fs = 92; fs >= 34; fs -= 3) {
          var testLines = layoutQcfLines(ctx, clusters, fs, availW);
          var lh = fs * 1.62;
          if (testLines.length * lh <= availH) {
            chosenSize = fs;
            lines = testLines;
            lineH = lh;
            break;
          }
          if (fs === 34) {
            chosenSize = 34;
            lines = testLines;
            lineH = fs * 1.52;
          }
        }

        // Draw lines vertically centered in the calligraphy zone, strictly RTL token-by-token
        var totalH = lines.length * lineH;
        var startY = bodyTop + (availH - totalH) / 2 + lineH * 0.56;
        var spaceW = chosenSize * 0.15;

        ctx.save();
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.direction = "rtl";

        for (var li = 0; li < lines.length; li++) {
          var line = lines[li];
          var cy = startY + li * lineH;
          var cursorX = (W + line.width) / 2;

          for (var ci = 0; ci < line.clusters.length; ci++) {
            var cl = line.clusters[ci];
            for (var ti = 0; ti < cl.length; ti++) {
              var tok = cl[ti];
              ctx.font = chosenSize + "px '" + tok.fontFam + "', 'Amiri Quran', serif";
              ctx.fillStyle = tok.isEnd ? pal.endMark : pal.ink;
              var tw = ctx.measureText(tok.text).width;
              ctx.fillText(tok.text, cursorX, cy);
              cursorX -= tw;
              if (ti < cl.length - 1) {
                cursorX -= chosenSize * (cl[ti + 1].isEnd ? 0.06 : 0.14);
              }
            }
            if (ci < line.clusters.length - 1) {
              cursorX -= spaceW;
            }
          }
        }
        ctx.restore();
      }

      // 6. Optional Reflection / Translation Box
      if (showCaption && capLines.length) {
        var capY = footY - capBoxH - 18;
        var capX = m2 + 40;
        var capW = W - (m2 + 40) * 2;
        roundRect(ctx, capX, capY, capW, capBoxH, 16);
        ctx.fillStyle = pal.captionBg;
        ctx.fill();
        ctx.strokeStyle = pal.captionBorder;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.save();
        ctx.fillStyle = pal.captionInk;
        ctx.font = "600 " + capFontSize + "px 'Cairo', 'IBM Plex Sans', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.direction = cfg.captionDir || (lang === "ar" ? "rtl" : "ltr");
        var capStartY = capY + 28 + (capBoxH - 34 - capLines.length * 40) / 2 + 8;
        for (var k = 0; k < capLines.length; k++) {
          ctx.fillText(capLines[k], W / 2, capStartY + k * 40);
        }
        ctx.restore();
      }

      // 7. Luxury Branded Footer Bar with Tarteela Icon, Reference & Verified QR
      roundRect(ctx, footX, footY, footW, footH, 18);
      ctx.fillStyle = pal.footBg;
      ctx.fill();
      ctx.strokeStyle = pal.footBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // QR on left side of footer
      var qrSize = 96;
      var qrX = footX + 18;
      var qrY = footY + (footH - qrSize) / 2;
      drawQr(ctx, qrX, qrY, qrSize, pal.qrBg, pal.qrFg);

      // Tarteela Icon on right side of footer
      var icoSize = 72;
      var icoX = footX + footW - icoSize - 20;
      var icoY = footY + (footH - icoSize) / 2;
      if (iconImg) {
        ctx.save();
        roundRect(ctx, icoX, icoY, icoSize, icoSize, 16);
        ctx.clip();
        ctx.drawImage(iconImg, icoX, icoY, icoSize, icoSize);
        ctx.restore();
      }

      // Center-right reference & branding text
      var textRightX = icoX - 18;
      ctx.save();
      ctx.direction = "rtl";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillStyle = pal.surahText;
      ctx.font = "800 28px 'Cairo', 'IBM Plex Sans', sans-serif";
      ctx.fillText(formatRefArabic(cfg.surah, cfg.fromAyah, cfg.toAyah), textRightX, footY + 44);

      ctx.fillStyle = pal.subText;
      ctx.font = "600 21px 'Cairo', 'IBM Plex Sans', sans-serif";
      var brandLine = lang === "ar"
        ? "تطبيق ترتيلا للقرآن الكريم  ·  tarteela.com"
        : formatRefLatin(cfg.surah, cfg.fromAyah, cfg.toAyah, lang) + "  ·  tarteela.com";
      ctx.fillText(brandLine, textRightX, footY + 84);
      ctx.restore();

      ctx.restore();
    });
  }

  // Modal UI
  var modalEl = null;
  var state = {
    page: 1,
    surah: 1,
    fromAyah: 1,
    toAyah: 1,
    theme: "parchment",
    ratio: "square",
    caption: "",
    captionDir: "rtl",
    showCaption: false,
    lang: "ar",
    renderSeq: 0
  };

  function injectModalStyles() {
    if (document.getElementById("tarteela-ayah-share-css")) return;
    var st = document.createElement("style");
    st.id = "tarteela-ayah-share-css";
    st.textContent = [
      ".tsh-backdrop{position:fixed;inset:0;z-index:1200;background:rgba(4,12,26,0.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;pointer-events:none;transition:opacity 0.18s ease;}",
      ".tsh-backdrop.is-open{opacity:1;pointer-events:auto;}",
      ".tsh-modal{width:100%;max-width:780px;max-height:92vh;overflow-y:auto;background:linear-gradient(165deg,#0B2245,#071630);color:#FAF4E8;border:1px solid rgba(249,205,129,0.34);border-radius:22px;box-shadow:0 28px 64px rgba(0,0,0,0.52);padding:18px 20px 20px;font-family:'Cairo','IBM Plex Sans',-apple-system,sans-serif;transform:translateY(14px) scale(0.98);transition:transform 0.2s ease;}",
      ".tsh-backdrop.is-open .tsh-modal{transform:translateY(0) scale(1);}",
      ".tsh-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:12px;border-bottom:1px solid rgba(249,205,129,0.18);margin-bottom:14px;}",
      ".tsh-title{font-size:1.05rem;font-weight:800;color:#F9CD81;display:flex;align-items:center;gap:8px;}",
      ".tsh-sub{font-size:0.78rem;color:rgba(250,244,232,0.72);font-weight:600;}",
      ".tsh-close{width:34px;height:34px;border-radius:10px;border:1px solid rgba(249,205,129,0.28);background:rgba(255,255,255,0.06);color:#FAF4E8;font-size:1.15rem;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;}",
      ".tsh-close:hover{background:rgba(249,205,129,0.2);color:#F9CD81;}",
      ".tsh-grid{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(240px,0.92fr);gap:18px;align-items:start;}",
      ".tsh-preview-wrap{background:rgba(4,12,26,0.55);border:1px solid rgba(249,205,129,0.2);border-radius:16px;padding:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:280px;}",
      "#tsh-canvas{display:block;max-width:100%;max-height:430px;width:auto;height:auto;border-radius:10px;box-shadow:0 12px 30px rgba(0,0,0,0.35);}",
      ".tsh-controls{display:flex;flex-direction:column;gap:12px;}",
      ".tsh-group-lbl{display:block;font-size:0.76rem;font-weight:700;color:rgba(249,205,129,0.88);margin-bottom:6px;}",
      ".tsh-range{display:grid;grid-template-columns:1fr 1fr;gap:8px;}",
      ".tsh-stepper{display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.06);border:1px solid rgba(249,205,129,0.22);border-radius:11px;padding:5px 7px;gap:6px;}",
      ".tsh-stepper span{font-size:0.82rem;font-weight:800;color:#FAF4E8;white-space:nowrap;}",
      ".tsh-step-btn{width:28px;height:28px;border-radius:8px;border:1px solid rgba(249,205,129,0.3);background:rgba(249,205,129,0.12);color:#F9CD81;font-family:inherit;font-size:1rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;}",
      ".tsh-step-btn:hover:not(:disabled){background:rgba(249,205,129,0.28);}",
      ".tsh-step-btn:disabled{opacity:0.35;cursor:default;}",
      ".tsh-pills{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;}",
      ".tsh-pill{border:1px solid rgba(250,244,232,0.18);background:rgba(255,255,255,0.05);color:rgba(250,244,232,0.84);font-family:inherit;font-size:0.78rem;font-weight:700;padding:7px 6px;border-radius:10px;cursor:pointer;transition:all 0.14s ease;}",
      ".tsh-pill:hover{border-color:rgba(249,205,129,0.45);}",
      ".tsh-pill.is-active{background:linear-gradient(135deg,#F9CD81,#D29927);color:#071630;border-color:#F9CD81;}",
      ".tsh-cap-toggle{display:flex;align-items:center;gap:8px;font-size:0.8rem;color:rgba(250,244,232,0.88);cursor:pointer;background:rgba(255,255,255,0.04);padding:7px 10px;border-radius:10px;border:1px solid rgba(249,205,129,0.18);}",
      ".tsh-cap-toggle input{accent-color:#F9CD81;width:16px;height:16px;}",
      ".tsh-actions{display:flex;flex-direction:column;gap:8px;margin-top:2px;}",
      ".tsh-btn{width:100%;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 14px;border-radius:12px;font-family:inherit;font-size:0.88rem;font-weight:800;cursor:pointer;border:1px solid transparent;transition:all 0.15s ease;}",
      ".tsh-btn svg{width:16px;height:16px;flex-shrink:0;}",
      ".tsh-btn--gold{background:linear-gradient(135deg,#F9CD81,#C99222);color:#071630;}",
      ".tsh-btn--gold:hover{filter:brightness(1.06);transform:translateY(-1px);}",
      ".tsh-btn--navy{background:rgba(249,205,129,0.14);border-color:rgba(249,205,129,0.42);color:#F9CD81;}",
      ".tsh-btn--navy:hover{background:rgba(249,205,129,0.24);}",
      ".tsh-btn--ghost{background:transparent;border-color:rgba(250,244,232,0.24);color:rgba(250,244,232,0.88);font-size:0.82rem;padding:8px 12px;}",
      ".tsh-btn--ghost:hover{border-color:#F9CD81;color:#F9CD81;}",
      ".tsh-status{min-height:18px;font-size:0.78rem;font-weight:700;color:#6EE7B7;text-align:center;}",
      ".tsh-app-note{margin-top:12px;padding-top:11px;border-top:1px solid rgba(249,205,129,0.15);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:0.76rem;color:rgba(250,244,232,0.74);}",
      ".tsh-app-links{display:inline-flex;gap:6px;}",
      ".tsh-app-links a{padding:4px 10px;border-radius:999px;background:rgba(249,205,129,0.15);border:1px solid rgba(249,205,129,0.34);color:#F9CD81;font-weight:700;text-decoration:none;font-size:0.74rem;}",
      ".tsh-app-links a:hover{background:rgba(249,205,129,0.28);}",
      "@media (max-width:700px){.tsh-backdrop{align-items:flex-end;padding:0;}.tsh-modal{border-radius:22px 22px 0 0;max-height:92vh;padding:15px 14px 20px;}.tsh-grid{grid-template-columns:1fr;gap:12px;}#tsh-canvas{max-height:300px;}.tsh-preview-wrap{min-height:210px;padding:8px;}}"
    ].join("\n");
    document.head.appendChild(st);
  }

  function buildModal() {
    if (modalEl) return modalEl;
    injectModalStyles();
    var wrap = document.createElement("div");
    wrap.className = "tsh-backdrop";
    wrap.id = "tsh-backdrop";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.innerHTML =
      '<div class="tsh-modal">'
        + '<div class="tsh-head">'
          + '<div><div class="tsh-title" id="tsh-title"></div><div class="tsh-sub" id="tsh-sub"></div></div>'
          + '<button type="button" class="tsh-close" id="tsh-close" aria-label="Close">✕</button>'
        + '</div>'
        + '<div class="tsh-grid">'
          + '<div class="tsh-preview-wrap"><canvas id="tsh-canvas" width="1080" height="1080"></canvas></div>'
          + '<div class="tsh-controls">'
            + '<div>'
              + '<span class="tsh-group-lbl" id="tsh-lbl-range"></span>'
              + '<div class="tsh-range">'
                + '<div class="tsh-stepper">'
                  + '<button type="button" class="tsh-step-btn" id="tsh-from-dec">−</button>'
                  + '<span id="tsh-from-val"></span>'
                  + '<button type="button" class="tsh-step-btn" id="tsh-from-inc">+</button>'
                + '</div>'
                + '<div class="tsh-stepper">'
                  + '<button type="button" class="tsh-step-btn" id="tsh-to-dec">−</button>'
                  + '<span id="tsh-to-val"></span>'
                  + '<button type="button" class="tsh-step-btn" id="tsh-to-inc">+</button>'
                + '</div>'
              + '</div>'
            + '</div>'
            + '<div>'
              + '<span class="tsh-group-lbl" id="tsh-lbl-theme"></span>'
              + '<div class="tsh-pills" id="tsh-themes">'
                + '<button type="button" class="tsh-pill" data-theme="parchment" id="tsh-th-parchment"></button>'
                + '<button type="button" class="tsh-pill" data-theme="navy" id="tsh-th-navy"></button>'
                + '<button type="button" class="tsh-pill" data-theme="pure" id="tsh-th-pure"></button>'
              + '</div>'
            + '</div>'
            + '<div>'
              + '<span class="tsh-group-lbl" id="tsh-lbl-ratio"></span>'
              + '<div class="tsh-pills" id="tsh-ratios">'
                + '<button type="button" class="tsh-pill" data-ratio="square" id="tsh-rt-square"></button>'
                + '<button type="button" class="tsh-pill" data-ratio="portrait" id="tsh-rt-portrait"></button>'
                + '<button type="button" class="tsh-pill" data-ratio="story" id="tsh-rt-story"></button>'
              + '</div>'
            + '</div>'
            + '<label class="tsh-cap-toggle" id="tsh-cap-wrap" style="display:none"><input type="checkbox" id="tsh-cap-chk"><span id="tsh-cap-lbl"></span></label>'
            + '<div class="tsh-actions">'
              + '<button type="button" class="tsh-btn tsh-btn--gold" id="tsh-btn-save">'
                + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'
                + '<span id="tsh-txt-save"></span>'
              + '</button>'
              + '<button type="button" class="tsh-btn tsh-btn--navy" id="tsh-btn-share">'
                + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>'
                + '<span id="tsh-txt-share"></span>'
              + '</button>'
              + '<button type="button" class="tsh-btn tsh-btn--ghost" id="tsh-btn-link">'
                + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>'
                + '<span id="tsh-txt-link"></span>'
              + '</button>'
              + '<div class="tsh-status" id="tsh-status"></div>'
            + '</div>'
          + '</div>'
        + '</div>'
        + '<div class="tsh-app-note">'
          + '<span id="tsh-app-txt"></span>'
          + '<span class="tsh-app-links">'
            + '<a href="https://apps.apple.com/app/id6765689039" target="_blank" rel="noopener noreferrer">App Store</a>'
            + '<a href="https://play.google.com/store/apps/details?id=com.tarteela.app" target="_blank" rel="noopener noreferrer">Google Play</a>'
          + '</span>'
        + '</div>'
      + '</div>';

    document.body.appendChild(wrap);
    modalEl = wrap;

    wrap.addEventListener("click", function (e) { if (e.target === wrap) closeModal(); });
    wrap.querySelector("#tsh-close").addEventListener("click", closeModal);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modalEl && modalEl.classList.contains("is-open")) closeModal();
    });

    wrap.querySelector("#tsh-from-dec").addEventListener("click", function () {
      if (state.fromAyah > 1 && (state.toAyah - (state.fromAyah - 1)) < 8) {
        state.fromAyah--;
        syncUIAndRender();
      }
    });
    wrap.querySelector("#tsh-from-inc").addEventListener("click", function () {
      if (state.fromAyah < state.toAyah) {
        state.fromAyah++;
        syncUIAndRender();
      }
    });
    wrap.querySelector("#tsh-to-dec").addEventListener("click", function () {
      if (state.toAyah > state.fromAyah) {
        state.toAyah--;
        syncUIAndRender();
      }
    });
    wrap.querySelector("#tsh-to-inc").addEventListener("click", function () {
      var maxA = SURAH_COUNTS[state.surah - 1] || 7;
      if (state.toAyah < maxA && (state.toAyah + 1 - state.fromAyah) < 8) {
        state.toAyah++;
        syncUIAndRender();
      }
    });

    wrap.querySelectorAll("#tsh-themes .tsh-pill").forEach(function (b) {
      b.addEventListener("click", function () {
        state.theme = b.dataset.theme;
        syncUIAndRender();
      });
    });
    wrap.querySelectorAll("#tsh-ratios .tsh-pill").forEach(function (b) {
      b.addEventListener("click", function () {
        state.ratio = b.dataset.ratio;
        syncUIAndRender();
      });
    });
    wrap.querySelector("#tsh-cap-chk").addEventListener("change", function () {
      state.showCaption = this.checked;
      syncUIAndRender();
    });

    wrap.querySelector("#tsh-btn-save").addEventListener("click", exportDownload);
    wrap.querySelector("#tsh-btn-share").addEventListener("click", exportShare);
    wrap.querySelector("#tsh-btn-link").addEventListener("click", copyDirectLink);

    return wrap;
  }

  function setStatus(msg) {
    if (!modalEl) return;
    var el = modalEl.querySelector("#tsh-status");
    el.textContent = msg;
    if (msg) setTimeout(function () { if (el.textContent === msg) el.textContent = ""; }, 3000);
  }

  function buildDeepLink() {
    return "https://tarteela.com/read/#p=" + state.page + "&hl=" + state.surah + ":" + state.fromAyah;
  }

  function buildFilename() {
    var range = state.fromAyah === state.toAyah ? state.fromAyah : (state.fromAyah + "-" + state.toAyah);
    return "tarteela-ayah-" + state.surah + "-" + range + ".png";
  }

  function buildShareText() {
    var lg = state.lang;
    var url = buildDeepLink();
    var refAr = formatRefArabic(state.surah, state.fromAyah, state.toAyah);
    var refLat = formatRefLatin(state.surah, state.fromAyah, state.toAyah, lg);
    if (lg === "fr") return refLat + "\nLire dans le Moushaf Tarteela : " + url;
    if (lg === "en") return refLat + "\nRead on Tarteela Mushaf: " + url;
    return refAr + "\nاقرأ في مصحف ترتيلا: " + url;
  }

  function renderHiResBlob() {
    var dim = getDimensions(state.ratio);
    var off = document.createElement("canvas");
    return renderAyahCard(off, state, dim.expScale).then(function () {
      return new Promise(function (resolve) {
        off.toBlob(function (blob) { resolve(blob); }, "image/png");
      });
    });
  }

  function exportDownload() {
    var lg = state.lang;
    setStatus(pick(lg, "جاري تجهيز البطاقة بدقة عالية…", "Rendering high-res card…", "Génération haute définition…"));
    renderHiResBlob().then(function (blob) {
      if (!blob) return;
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = buildFilename();
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      setStatus(pick(lg, "تم حفظ البطاقة بنجاح ✓", "Card saved ✓", "Carte enregistrée ✓"));
    });
  }

  function exportShare() {
    var lg = state.lang;
    setStatus(pick(lg, "جاري التجهيز للمشاركة…", "Preparing to share…", "Préparation du partage…"));
    renderHiResBlob().then(function (blob) {
      if (!blob) return;
      var file = new File([blob], buildFilename(), { type: "image/png" });
      var txt = buildShareText();
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({
          files: [file],
          title: pick(lg, "بطاقة آية — ترتيلا", "Ayah Card — Tarteela", "Carte verset — Tarteela"),
          text: txt
        }).then(function () {
          setStatus(pick(lg, "تمت المشاركة ✓", "Shared ✓", "Partagé ✓"));
        }).catch(function () { setStatus(""); });
      } else {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = buildFilename();
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
        setStatus(pick(lg, "تم حفظ الصورة للمشاركة ✓", "Image saved for sharing ✓", "Image enregistrée ✓"));
      }
    });
  }

  function copyDirectLink() {
    var lg = state.lang;
    var url = buildDeepLink();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        setStatus(pick(lg, "تم نسخ رابط الآية ✓", "Ayah link copied ✓", "Lien du verset copié ✓"));
      }).catch(function () { setStatus(url); });
    } else {
      setStatus(url);
    }
  }

  function syncUIAndRender() {
    if (!modalEl) return;
    var lg = state.lang;
    var isAr = lg === "ar";
    modalEl.querySelector(".tsh-modal").dir = isAr ? "rtl" : "ltr";

    modalEl.querySelector("#tsh-title").textContent = pick(lg, "مشاركة بطاقة الآية", "Share Ayah Card", "Partager une carte verset");
    modalEl.querySelector("#tsh-sub").textContent = isAr
      ? formatRefArabic(state.surah, state.fromAyah, state.toAyah)
      : formatRefLatin(state.surah, state.fromAyah, state.toAyah, lg);

    modalEl.querySelector("#tsh-lbl-range").textContent = pick(lg, "نطاق الآيات (حتى ٨ آيات)", "Ayah Range (up to 8)", "Plage de versets (max 8)");
    modalEl.querySelector("#tsh-from-val").textContent = pick(lg, "من " + toArDigits(state.fromAyah), "From " + state.fromAyah, "Du " + state.fromAyah);
    modalEl.querySelector("#tsh-to-val").textContent = pick(lg, "إلى " + toArDigits(state.toAyah), "To " + state.toAyah, "Au " + state.toAyah);

    var maxA = SURAH_COUNTS[state.surah - 1] || 7;
    modalEl.querySelector("#tsh-from-dec").disabled = (state.fromAyah <= 1 || (state.toAyah - state.fromAyah + 1) >= 8);
    modalEl.querySelector("#tsh-from-inc").disabled = (state.fromAyah >= state.toAyah);
    modalEl.querySelector("#tsh-to-dec").disabled = (state.toAyah <= state.fromAyah);
    modalEl.querySelector("#tsh-to-inc").disabled = (state.toAyah >= maxA || (state.toAyah - state.fromAyah + 1) >= 8);

    modalEl.querySelector("#tsh-lbl-theme").textContent = pick(lg, "المظهر", "Theme", "Thème");
    modalEl.querySelector("#tsh-th-parchment").textContent = pick(lg, "ورق المصحف", "Parchment", "Parchemin");
    modalEl.querySelector("#tsh-th-navy").textContent = pick(lg, "كحلي مذهّب", "Navy & Gold", "Bleu nuit");
    modalEl.querySelector("#tsh-th-pure").textContent = pick(lg, "أبيض نقي", "Pure White", "Blanc pur");

    modalEl.querySelector("#tsh-lbl-ratio").textContent = pick(lg, "المقاس", "Format", "Format");
    modalEl.querySelector("#tsh-rt-square").textContent = pick(lg, "مربّع 1:1", "Square 1:1", "Carré 1:1");
    modalEl.querySelector("#tsh-rt-portrait").textContent = pick(lg, "طولي 4:5", "Portrait 4:5", "Portrait 4:5");
    modalEl.querySelector("#tsh-rt-story").textContent = pick(lg, "ستوري 9:16", "Story 9:16", "Story 9:16");

    modalEl.querySelectorAll("#tsh-themes .tsh-pill").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.theme === state.theme);
    });
    modalEl.querySelectorAll("#tsh-ratios .tsh-pill").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.ratio === state.ratio);
    });

    var capWrap = modalEl.querySelector("#tsh-cap-wrap");
    if (state.caption) {
      capWrap.style.display = "flex";
      modalEl.querySelector("#tsh-cap-chk").checked = state.showCaption;
      modalEl.querySelector("#tsh-cap-lbl").textContent = pick(lg, "إظهار اللفتة التدبّرية أسفل الآية", "Show reflection note on card", "Afficher la note de méditation");
    } else {
      capWrap.style.display = "none";
    }

    modalEl.querySelector("#tsh-txt-save").textContent = pick(lg, "حفظ صورة PNG عالية الدقة", "Save High-Res PNG", "Enregistrer PNG HD");
    modalEl.querySelector("#tsh-txt-share").textContent = pick(lg, "مشاركة البطاقة مباشرةً", "Share Card Directly", "Partager la carte");
    modalEl.querySelector("#tsh-txt-link").textContent = pick(lg, "نسخ رابط الآية في المصحف", "Copy Mushaf Link", "Copier le lien du Moushaf");
    modalEl.querySelector("#tsh-app-txt").textContent = pick(
      lg,
      "لمشاركة فيديو بصوت القارئ وتتبع الكلمات — متاح في تطبيق ترتيلا:",
      "Share video with reciter audio & live word tracking in Tarteela app:",
      "Partagez en vidéo avec suivi mot à mot dans l'application Tarteela :"
    );

    var seq = ++state.renderSeq;
    var canvas = modalEl.querySelector("#tsh-canvas");
    renderAyahCard(canvas, state, 1).then(function () {
      if (seq !== state.renderSeq) return;
    });
  }

  function openModal(opts) {
    buildModal();
    state.page = Number(opts.page) || 1;
    state.surah = Number(opts.surah) || 1;
    state.fromAyah = Number(opts.fromAyah || opts.ayah) || 1;
    state.toAyah = Number(opts.toAyah || opts.ayah || state.fromAyah) || state.fromAyah;
    if (state.toAyah < state.fromAyah) state.toAyah = state.fromAyah;
    state.caption = opts.caption || "";
    state.captionDir = opts.captionDir || (detectLang() === "ar" ? "rtl" : "ltr");
    state.showCaption = Boolean(opts.caption);
    state.theme = opts.theme || state.theme || "parchment";
    state.ratio = opts.ratio || state.ratio || "square";
    state.lang = opts.lang || detectLang();

    setStatus("");
    syncUIAndRender();
    modalEl.classList.add("is-open");
  }

  function closeModal() {
    if (modalEl) modalEl.classList.remove("is-open");
  }

  global.TarteelaAyahShare = {
    open: openModal,
    close: closeModal,
    renderAyahCard: renderAyahCard,
    SURAH_NAMES_AR: SURAH_NAMES_AR,
    SURAH_NAMES_LATIN: SURAH_NAMES_LATIN,
    SURAH_COUNTS: SURAH_COUNTS
  };
})(window);
