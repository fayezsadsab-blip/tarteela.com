/* ==========================================================================
   Tarteela Export Studio — High-Res PNG (Canvas + Web Share) & Vector A4 PDF
   5 Templates: Month Calendar, Full 12-Month Year Calendar, Crescent Birth Card,
   Annual New Moons Table, and Monthly Prayer Timetable (Imsakiyah).
   100% client-side · Verified QR for https://tarteela.com/ · AR / EN
   ========================================================================== */
(function (global) {
  "use strict";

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

  // Cached Tarteela icon image (same-origin -> zero canvas taint)
  var iconImg = null;
  var iconReady = new Promise(function (resolve) {
    var img = new Image();
    img.onload = function () { iconImg = img; resolve(img); };
    img.onerror = function () { resolve(null); };
    img.src = "/assets/icon.png";
  });

  function getPalette(theme) {
    if (theme === "navy") {
      return {
        isDark: true,
        bg: "#071730",
        bgTop: "#051124",
        bgMid: "#091F3F",
        bgBot: "#0E2D59",
        glow: "rgba(249, 205, 129, 0.14)",
        pattern: "rgba(249, 205, 129, 0.042)",
        card: "rgba(8, 25, 52, 0.78)",
        cardAlt: "rgba(15, 42, 82, 0.62)",
        cardStrong: "rgba(4, 13, 29, 0.72)",
        cardShadow: "rgba(0, 0, 0, 0.28)",
        mastTop: "#040E20",
        mastBot: "#0B2447",
        mastTitle: "#F9CD81",
        mastSub: "rgba(250, 244, 232, 0.80)",
        mastKicker: "#FAF4E8",
        ink: "#FAF4E8",
        muted: "rgba(250, 244, 232, 0.72)",
        accent: "#F9CD81",
        gold: "#F9CD81",
        goldRich: "#D9A438",
        goldBorder: "rgba(249, 205, 129, 0.42)",
        goldSoftBorder: "rgba(249, 205, 129, 0.22)",
        border: "rgba(249, 205, 129, 0.20)",
        headGrad1: "#14376A",
        headGrad2: "#0B2347",
        keyHeadGrad1: "#453314",
        keyHeadGrad2: "#261B0A",
        headBg: "rgba(249, 205, 129, 0.15)",
        headInk: "#F9CD81",
        friBg: "rgba(249, 205, 129, 0.11)",
        whiteDot: "#4ADE80",
        occBg: "rgba(249, 205, 129, 0.20)",
        nmBg: "rgba(56, 189, 248, 0.18)",
        nmBorder: "#93C5FD",
        posBg: "rgba(34, 197, 94, 0.22)",
        posInk: "#86EFAC",
        negBg: "rgba(249, 205, 129, 0.18)",
        negInk: "#F9CD81",
        footBg: "rgba(4, 14, 32, 0.72)",
        qrBg: "#FFFFFF",
        qrFg: "#071832"
      };
    }
    return {
      isDark: false,
      bg: "#FBF6E9",
      bgTop: "#FEFBF3",
      bgMid: "#FAF3E4",
      bgBot: "#F3E8D0",
      glow: "rgba(217, 164, 56, 0.12)",
      pattern: "rgba(184, 134, 11, 0.048)",
      card: "#FFFDF9",
      cardAlt: "#F7F0DF",
      cardStrong: "#F3E9D2",
      cardShadow: "rgba(9, 31, 63, 0.065)",
      mastTop: "#071832",
      mastBot: "#103563",
      mastTitle: "#FAF4E8",
      mastSub: "rgba(249, 205, 129, 0.88)",
      mastKicker: "#F9CD81",
      ink: "#222A2E",
      muted: "#646C74",
      accent: "#0F3460",
      gold: "#A87809",
      goldRich: "#D4A136",
      goldBorder: "rgba(184, 134, 11, 0.52)",
      goldSoftBorder: "rgba(184, 134, 11, 0.26)",
      border: "#DFD5C0",
      headGrad1: "#071832",
      headGrad2: "#103665",
      keyHeadGrad1: "#091F3F",
      keyHeadGrad2: "#1B4375",
      headBg: "#091F3F",
      headInk: "#F9CD81",
      friBg: "rgba(243, 229, 192, 0.52)",
      whiteDot: "#167954",
      occBg: "#FEF4D6",
      nmBg: "#E6EEF8",
      nmBorder: "#0F3460",
      posBg: "#E4F4EC",
      posInk: "#167954",
      negBg: "#F4E7C5",
      negInk: "#6B4A1A",
      footBg: "#FFFDF8",
      qrBg: "#FFFFFF",
      qrFg: "#091F3F"
    };
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawRubElHizb(ctx, cx, cy, r, strokeColor, lw) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lw || 1;
    var side = r * 1.414;
    ctx.strokeRect(-side / 2, -side / 2, side, side);
    ctx.rotate(Math.PI / 4);
    ctx.strokeRect(-side / 2, -side / 2, side, side);
    ctx.restore();
  }

  function drawCornerRosette(ctx, cx, cy, r, p) {
    ctx.save();
    // Outer ring
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = p.isDark ? "#071730" : "#FDF9EE";
    ctx.fill();
    ctx.strokeStyle = p.goldRich;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Inner 8-point star
    drawRubElHizb(ctx, cx, cy, r * 0.62, p.goldRich, 1.1);

    // Center gold dot
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
    ctx.fillStyle = p.goldRich;
    ctx.fill();
    ctx.restore();
  }

  function drawGoldDiamondRule(ctx, x1, x2, y, p) {
    var mid = (x1 + x2) / 2;
    ctx.save();
    var lg = ctx.createLinearGradient(x1, y, x2, y);
    lg.addColorStop(0, "transparent");
    lg.addColorStop(0.18, p.goldBorder);
    lg.addColorStop(0.5, p.goldRich);
    lg.addColorStop(0.82, p.goldBorder);
    lg.addColorStop(1, "transparent");
    ctx.strokeStyle = lg;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(mid - 16, y);
    ctx.moveTo(mid + 16, y);
    ctx.lineTo(x2, y);
    ctx.stroke();

    // Center diamond + flanking dots
    ctx.fillStyle = p.goldRich;
    ctx.beginPath();
    ctx.moveTo(mid, y - 5.5);
    ctx.lineTo(mid + 5.5, y);
    ctx.lineTo(mid, y + 5.5);
    ctx.lineTo(mid - 5.5, y);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(mid - 12, y, 2, 0, Math.PI * 2);
    ctx.arc(mid + 12, y, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawQrOnCanvas(ctx, x, y, size, p) {
    var pad = Math.round(size * 0.09);
    roundRect(ctx, x, y, size, size, 11);
    ctx.fillStyle = p.qrBg;
    ctx.fill();
    ctx.strokeStyle = p.goldRich;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    var n = QR_ROWS.length;
    var cell = (size - pad * 2) / n;
    ctx.fillStyle = p.qrFg;
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (QR_ROWS[r].charAt(c) === "1") {
          ctx.fillRect(x + pad + c * cell, y + pad + r * cell, Math.ceil(cell), Math.ceil(cell));
        }
      }
    }
  }

  function qrSvgHtml(size, fg, bg) {
    var n = QR_ROWS.length;
    var rects = "";
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (QR_ROWS[r].charAt(c) === "1") {
          rects += '<rect x="' + (c + 2) + '" y="' + (r + 2) + '" width="1" height="1"/>';
        }
      }
    }
    var vb = n + 4;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + vb + ' ' + vb + '" xmlns="http://www.w3.org/2000/svg" style="display:block;border-radius:8px;background:' + (bg || "#fff") + ';border:1px solid rgba(184,134,11,0.35)">'
      + '<g fill="' + (fg || "#091F3F") + '">' + rects + '</g></svg>';
  }

  function drawFrameAndBackdrop(ctx, W, H, p) {
    // Rich tri-stop manuscript backdrop
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, p.bgTop);
    grad.addColorStop(0.5, p.bgMid);
    grad.addColorStop(1, p.bgBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle top warm radial halo
    var rad = ctx.createRadialGradient(W / 2, 120, 40, W / 2, 180, W * 0.72);
    rad.addColorStop(0, p.glow);
    rad.addColorStop(1, "transparent");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, W, H * 0.55);

    // Delicate Islamic 8-point star geometric watermark lattice
    ctx.save();
    roundRect(ctx, 32, 32, W - 64, H - 64, 18);
    ctx.clip();
    var step = 112;
    for (var gy = 56; gy < H; gy += step) {
      for (var gx = 56; gx < W; gx += step) {
        drawRubElHizb(ctx, gx, gy, 24, p.pattern, 1);
      }
    }
    ctx.restore();

    // Illuminated double manuscript frame
    roundRect(ctx, 20, 20, W - 40, H - 40, 24);
    ctx.strokeStyle = p.goldRich;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    roundRect(ctx, 30, 30, W - 60, H - 60, 18);
    ctx.strokeStyle = p.goldSoftBorder;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Four corner illuminated rosettes
    drawCornerRosette(ctx, 30, 30, 12, p);
    drawCornerRosette(ctx, W - 30, 30, 12, p);
    drawCornerRosette(ctx, 30, H - 30, 12, p);
    drawCornerRosette(ctx, W - 30, H - 30, 12, p);
  }

  function drawBrandHeader(ctx, W, title, subtitle, badge, p, isAr) {
    var padX = 52;
    var topY = 48;
    var mh = 104;
    var mw = W - padX * 2;

    // Signature Royal Tarteela Masthead Plaque
    ctx.save();
    roundRect(ctx, padX, topY, mw, mh, 18);
    var mg = ctx.createLinearGradient(padX, topY, padX + mw, topY + mh);
    mg.addColorStop(0, p.mastTop);
    mg.addColorStop(1, p.mastBot);
    ctx.fillStyle = mg;
    ctx.shadowColor = p.cardShadow;
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 4;
    ctx.fill();
    ctx.restore();

    // Subtle geometric filigree inside masthead
    ctx.save();
    roundRect(ctx, padX, topY, mw, mh, 18);
    ctx.clip();
    for (var sx = padX + 46; sx < padX + mw; sx += 92) {
      drawRubElHizb(ctx, sx, topY + mh / 2, 22, "rgba(249, 205, 129, 0.06)", 1);
    }
    // Delicate gold shimmer bar along bottom edge of masthead
    ctx.fillStyle = p.goldRich;
    ctx.fillRect(padX, topY + mh - 3, mw, 3);
    ctx.restore();

    roundRect(ctx, padX, topY, mw, mh, 18);
    ctx.strokeStyle = p.goldRich;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Tarteela Icon in gilded double frame
    var iconS = 68;
    var ix = isAr ? (padX + mw - 18 - iconS) : (padX + 18);
    var iy = topY + (mh - iconS) / 2 - 1;
    if (iconImg) {
      ctx.save();
      roundRect(ctx, ix, iy, iconS, iconS, 16);
      ctx.clip();
      ctx.drawImage(iconImg, ix, iy, iconS, iconS);
      ctx.restore();
      roundRect(ctx, ix, iy, iconS, iconS, 16);
      ctx.strokeStyle = "#F9CD81";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Prestige Badge on opposite side
    var bw = 0;
    if (badge) {
      ctx.font = "700 16px Cairo, 'IBM Plex Sans', sans-serif";
      bw = Math.max(150, ctx.measureText(badge).width + 44);
      var bx = isAr ? (padX + 20) : (padX + mw - 20 - bw);
      var by = topY + (mh - 42) / 2 - 1;
      roundRect(ctx, bx, by, bw, 42, 21);
      ctx.fillStyle = "rgba(249, 205, 129, 0.14)";
      ctx.fill();
      ctx.strokeStyle = "rgba(249, 205, 129, 0.55)";
      ctx.lineWidth = 1.3;
      ctx.stroke();

      ctx.direction = isAr ? "rtl" : "ltr";
      ctx.fillStyle = "#F9CD81";
      ctx.textAlign = "center";
      ctx.fillText("✦  " + badge + "  ✦", bx + bw / 2, by + 27);
    }

    // Brand Kicker + Title + Subtitle
    ctx.direction = isAr ? "rtl" : "ltr";
    ctx.textAlign = isAr ? "right" : "left";
    var tx = isAr ? (ix - 18) : (ix + iconS + 18);
    var maxTxtW = mw - iconS - bw - 82;

    ctx.fillStyle = p.mastKicker;
    ctx.font = "700 14.5px Cairo, 'IBM Plex Sans', sans-serif";
    ctx.fillText(
      isAr ? "ترتيلا  ✦  tarteela.com" : "TARTEELA  ✦  tarteela.com",
      tx, topY + 27, maxTxtW
    );

    ctx.fillStyle = p.mastTitle;
    ctx.font = "800 32px Cairo, 'IBM Plex Sans', sans-serif";
    ctx.fillText(title, tx, topY + 62, maxTxtW);

    ctx.fillStyle = p.mastSub;
    ctx.font = "600 16.5px Cairo, 'IBM Plex Sans', sans-serif";
    ctx.fillText(subtitle, tx, topY + 89, maxTxtW);
  }

  function cfgLang(cfg) {
    if (cfg && (cfg.lang === "ar" || cfg.lang === "en" || cfg.lang === "fr")) return cfg.lang;
    return (cfg && cfg.isAr) ? "ar" : "en";
  }

  function drawBrandFooter(ctx, W, H, noteText, p, lang) {
    var lg = (lang === true || lang === "ar") ? "ar" : (lang === "fr" ? "fr" : "en");
    var isAr = lg === "ar";
    var padX = 52;
    var footH = 100;
    var fy = H - 42 - footH;
    var fw = W - padX * 2;

    // Ornamental diamond divider above footer
    drawGoldDiamondRule(ctx, padX + 20, W - padX - 20, fy - 7, p);

    // Framed gilded footer plaque
    ctx.save();
    roundRect(ctx, padX, fy + 4, fw, footH - 6, 16);
    ctx.fillStyle = p.footBg;
    ctx.shadowColor = p.cardShadow;
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 2;
    ctx.fill();
    ctx.restore();

    roundRect(ctx, padX, fy + 4, fw, footH - 6, 16);
    ctx.strokeStyle = p.goldBorder;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // QR Code Plaque
    var qrS = 74;
    var qrX = isAr ? (padX + 14) : (padX + fw - 14 - qrS);
    var qrY = fy + 14;
    drawQrOnCanvas(ctx, qrX, qrY, qrS, p);

    // QR Caption
    ctx.direction = isAr ? "rtl" : "ltr";
    ctx.textAlign = isAr ? "left" : "right";
    var qtx = isAr ? (qrX + qrS + 14) : (qrX - 14);
    ctx.fillStyle = p.accent;
    ctx.font = "800 18.5px Cairo, 'IBM Plex Sans', sans-serif";
    ctx.fillText("tarteela.com", qtx, qrY + 24);

    ctx.fillStyle = p.ink;
    ctx.font = "700 13.5px Cairo, 'IBM Plex Sans', sans-serif";
    ctx.fillText(
      lg === "ar" ? "امسح الرمز لتحميل تطبيق ترتيلا" : (lg === "fr" ? "Scannez pour télécharger Tarteela" : "Scan to download Tarteela App"),
      qtx, qrY + 46
    );

    ctx.fillStyle = p.gold;
    ctx.font = "700 12px Cairo, 'IBM Plex Sans', sans-serif";
    ctx.fillText("App Store  ·  Google Play", qtx, qrY + 66);

    // Brand Identity on Opposite Side (with mini Tarteela emblem)
    var miniS = 40;
    var mx = isAr ? (padX + fw - 16 - miniS) : (padX + 16);
    var my = fy + 26;
    if (iconImg) {
      ctx.save();
      roundRect(ctx, mx, my, miniS, miniS, 10);
      ctx.clip();
      ctx.drawImage(iconImg, mx, my, miniS, miniS);
      ctx.restore();
      roundRect(ctx, mx, my, miniS, miniS, 10);
      ctx.strokeStyle = p.goldRich;
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }

    ctx.textAlign = isAr ? "right" : "left";
    var bx = isAr ? (mx - 13) : (mx + miniS + 13);
    var maxNoteW = fw - qrS - miniS - 290;
    ctx.fillStyle = p.accent;
    ctx.font = "800 19.5px Cairo, 'IBM Plex Sans', sans-serif";
    ctx.fillText(
      lg === "ar" ? "ترتيلا — تطبيق القرآن الكريم والمصحف الشريف"
        : (lg === "fr" ? "Tarteela — L'application du Noble Coran" : "Tarteela — The Noble Quran & Mushaf App"),
      bx, qrY + 26, Math.max(300, maxNoteW)
    );
    if (noteText) {
      ctx.fillStyle = p.muted;
      ctx.font = "600 13.5px Cairo, 'IBM Plex Sans', sans-serif";
      ctx.fillText(noteText, bx, qrY + 54, Math.max(300, maxNoteW));
    }
  }

  function setupCanvas(canvas, W, H, scale) {
    var s = scale || 1;
    canvas.width = Math.round(W * s);
    canvas.height = Math.round(H * s);
    var ctx = canvas.getContext("2d");
    ctx.setTransform(s, 0, 0, s, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    return ctx;
  }

  function getExportScale(template) {
    // Print-grade ~300-350 DPI while staying safely under iOS Safari's 16.7M px canvas cap
    if (template === "year") return 1.8;      // 2880 x 4068 (~348 DPI on A4)
    if (template === "imsakiyah") return 2.0; // 2480 x 3508 (exact 300 DPI on A4)
    return 2.0;                               // 3200 x 2280 (month/newmoons) or 2160 x 2700 (crescent)
  }

  // ---- Template 1: Monthly Dual Calendar (1600 x 1140 logical -> 3200 x 2280 export) ----
  function renderMonthCanvas(canvas, cfg, scale) {
    var T = global.TarteelaIslamic;
    var W = 1600, H = 1140;
    var ctx = setupCanvas(canvas, W, H, scale);
    var p = getPalette(cfg.theme);
    var lang = cfgLang(cfg);
    var isAr = lang === "ar";
    var city = cfg.prefs.city;
    var hMonths = T.getHijriMonths(lang);
    var gMonths = T.getGregMonths(lang);

    drawFrameAndBackdrop(ctx, W, H, p);

    var cells = [], firstWd = 0, title = "", sub = "";
    if (cfg.calMode === "hijri") {
      var len = T.hijriMonthLength(cfg.viewHy, cfg.viewHm, cfg.prefs.hijriAdj);
      var fG = T.hijriToGregorian(cfg.viewHy, cfg.viewHm, 1, cfg.prefs.hijriAdj);
      var lG = T.hijriToGregorian(cfg.viewHy, cfg.viewHm, len, cfg.prefs.hijriAdj);
      firstWd = T.getWeekday(fG.y, fG.m, fG.d);
      title = T.pick(lang,
        "تقويم شهر " + hMonths[cfg.viewHm - 1] + " " + T.toArDigits(cfg.viewHy) + " هـ",
        hMonths[cfg.viewHm - 1] + " " + cfg.viewHy + " AH Calendar",
        "Calendrier de " + hMonths[cfg.viewHm - 1] + " " + cfg.viewHy + " H"
      );
      sub = T.formatGregorianDate(fG.y, fG.m, fG.d, lang) + " — " + T.formatGregorianDate(lG.y, lG.m, lG.d, lang);
      for (var hd = 1; hd <= len; hd++) {
        var g = T.hijriToGregorian(cfg.viewHy, cfg.viewHm, hd, cfg.prefs.hijriAdj);
        cells.push({ y: g.y, m: g.m, d: g.d, hy: cfg.viewHy, hm: cfg.viewHm, hd: hd, main: hd,
          alt: T.fmtNum(g.d, lang) + " " + (isAr ? gMonths[g.m - 1] : gMonths[g.m - 1].slice(0, 4)) });
      }
    } else {
      var glen = T.gregorianMonthLength(cfg.viewGy, cfg.viewGm);
      firstWd = T.getWeekday(cfg.viewGy, cfg.viewGm, 1);
      var fH = T.gregorianToHijri(cfg.viewGy, cfg.viewGm, 1, cfg.prefs.hijriAdj);
      var lH = T.gregorianToHijri(cfg.viewGy, cfg.viewGm, glen, cfg.prefs.hijriAdj);
      title = T.pick(lang,
        "تقويم شهر " + gMonths[cfg.viewGm - 1] + " " + T.toArDigits(cfg.viewGy) + " م",
        gMonths[cfg.viewGm - 1] + " " + cfg.viewGy + " Calendar",
        "Calendrier de " + gMonths[cfg.viewGm - 1] + " " + cfg.viewGy
      );
      sub = T.formatHijriDate(fH, lang) + " — " + T.formatHijriDate(lH, lang);
      for (var gd = 1; gd <= glen; gd++) {
        var h = T.gregorianToHijri(cfg.viewGy, cfg.viewGm, gd, cfg.prefs.hijriAdj);
        cells.push({ y: cfg.viewGy, m: cfg.viewGm, d: gd, hy: h.hy, hm: h.hm, hd: h.hd, main: gd,
          alt: T.fmtNum(h.hd, lang) + " " + (isAr ? hMonths[h.hm - 1] : hMonths[h.hm - 1].slice(0, 4)) });
      }
    }

    drawBrandHeader(ctx, W, title, sub, T.getCityName(city, lang), p, isAr);

    var gx = 52, gy = 166, gw = W - 104;
    var gap = 10, colW = (gw - gap * 6) / 7;
    var wdNames = T.getWeekdays(lang, false);
    var headH = 44;

    for (var wi = 0; wi < 7; wi++) {
      var colIdx = isAr ? (6 - wi) : wi;
      var cx = gx + colIdx * (colW + gap);
      roundRect(ctx, cx, gy, colW, headH, 11);
      if (wi === 5) {
        ctx.fillStyle = p.isDark ? "rgba(249, 205, 129, 0.28)" : "#F2E2B6";
      } else {
        var whg = ctx.createLinearGradient(cx, gy, cx, gy + headH);
        whg.addColorStop(0, p.headGrad1);
        whg.addColorStop(1, p.headGrad2);
        ctx.fillStyle = whg;
      }
      ctx.fill();
      ctx.strokeStyle = wi === 5 ? p.goldRich : p.goldSoftBorder;
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.fillStyle = wi === 5 ? (p.isDark ? "#FFF4D2" : "#6B4A1A") : p.headInk;
      ctx.textAlign = "center";
      ctx.font = "800 18px Cairo, 'IBM Plex Sans', sans-serif";
      ctx.fillText(wdNames[wi], cx + colW / 2, gy + 29);
    }

    var totalSlots = firstWd + cells.length;
    var numRows = Math.ceil(totalSlots / 7);
    var gridTop = gy + headH + 10;
    var gridH = H - 166 - gridTop;
    var rowH = (gridH - gap * (numRows - 1)) / numRows;

    cells.forEach(function (c, i) {
      var slot = firstWd + i;
      var row = Math.floor(slot / 7);
      var wd = slot % 7;
      var colIdx = isAr ? (6 - wd) : wd;
      var x = gx + colIdx * (colW + gap);
      var y = gridTop + row * (rowH + gap);

      var occ = T.getIslamicOccasion(c.hm, c.hd);
      var white = T.isWhiteDay(c.hm, c.hd);
      var conj = T.getConjunctionOnLocalDate(city, c.y, c.m, c.d, cfg.prefs.hijriAdj, cfg.prefs.method, cfg.prefs.madhab);

      roundRect(ctx, x, y, colW, rowH, 14);
      ctx.fillStyle = conj ? p.nmBg : occ ? p.occBg : (wd === 5 ? p.friBg : p.card);
      ctx.fill();
      ctx.strokeStyle = conj ? p.nmBorder : occ ? p.goldBorder : p.border;
      ctx.lineWidth = (conj || occ) ? 1.8 : 1;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = conj ? p.accent : p.ink;
      ctx.font = "800 34px Cairo, 'IBM Plex Sans', sans-serif";
      ctx.fillText(T.fmtNum(c.main, isAr), x + colW / 2, y + rowH * 0.44);

      ctx.fillStyle = p.muted;
      ctx.font = "600 16px Cairo, 'IBM Plex Sans', sans-serif";
      ctx.fillText(c.alt, x + colW / 2, y + rowH * 0.69);

      var tag = conj
        ? T.pick(lang, "ولادة الهلال", "New Moon", "Nouvelle lune")
        : occ ? (occ[lang] || occ.en)
        : white ? T.pick(lang, "الأيام البيض", "White Day", "Jour blanc") : "";
      if (tag) {
        ctx.fillStyle = conj ? p.accent : occ ? p.gold : p.whiteDot;
        ctx.font = "700 13px Cairo, 'IBM Plex Sans', sans-serif";
        ctx.fillText(tag, x + colW / 2, y + rowH - 12, colW - 12);
      }
    });

    var note = T.pick(lang,
      "تقويم أم القرى الرسمي · مميّز عليه الأيام البيض (١٣–١٥) ويوم ولادة الهلال والمناسبات الإسلامية",
      "Official Umm Al-Qura Calendar · Highlighting White Days (13-15), New Moon Conjunction & Islamic Occasions",
      "Calendrier officiel d'Oumm al-Qoura · Jours blancs (13–15), Nouvelle lune & fêtes islamiques"
    );
    drawBrandFooter(ctx, W, H, note, p, lang);
  }

  // ---- Template 2: Full 12-Month Year Calendar on ONE Page (1600 x 2260 logical -> 2880 x 4068 export, 348 DPI) ----
  function renderYearCanvas(canvas, cfg, scale) {
    var T = global.TarteelaIslamic;
    var W = 1600, H = 2260;
    var ctx = setupCanvas(canvas, W, H, scale);
    var p = getPalette(cfg.theme);
    var lang = cfgLang(cfg);
    var isAr = lang === "ar";
    var isHijri = (cfg.calMode === "hijri");
    var city = cfg.prefs.city;
    var hMonths = T.getHijriMonths(lang);
    var gMonths = T.getGregMonths(lang);

    drawFrameAndBackdrop(ctx, W, H, p);

    var title = "", sub = "";
    if (isHijri) {
      var sG = T.hijriToGregorian(cfg.viewHy, 1, 1, cfg.prefs.hijriAdj);
      var eG = T.hijriToGregorian(cfg.viewHy, 12, T.hijriMonthLength(cfg.viewHy, 12, cfg.prefs.hijriAdj), cfg.prefs.hijriAdj);
      title = T.pick(lang,
        "التقويم الهجري والميلادي لسنة " + T.toArDigits(cfg.viewHy) + " هـ",
        "Hijri & Gregorian Calendar — " + cfg.viewHy + " AH",
        "Calendrier Hégirien & Grégorien — " + cfg.viewHy + " H"
      );
      sub = T.formatGregorianDate(sG.y, sG.m, sG.d, lang) + " — " + T.formatGregorianDate(eG.y, eG.m, eG.d, lang);
    } else {
      var sH = T.gregorianToHijri(cfg.viewGy, 1, 1, cfg.prefs.hijriAdj);
      var eH = T.gregorianToHijri(cfg.viewGy, 12, 31, cfg.prefs.hijriAdj);
      title = T.pick(lang,
        "التقويم الميلادي والهجري لسنة " + T.toArDigits(cfg.viewGy) + " م",
        "Gregorian & Hijri Calendar — " + cfg.viewGy,
        "Calendrier Grégorien & Hégirien — " + cfg.viewGy
      );
      sub = T.formatHijriDate(sH, lang) + " — " + T.formatHijriDate(eH, lang);
    }

    drawBrandHeader(ctx, W, title, sub, T.pick(lang, "تقويم أم القرى", "Umm Al-Qura", "Oumm al-Qoura"), p, isAr);

    var padX = 52, startY = 166;
    var cols = 3, rows = 4, gapX = 16, gapY = 16;
    var boxW = (W - padX * 2 - gapX * (cols - 1)) / cols;
    var boxH = (H - 166 - startY - gapY * (rows - 1)) / rows;
    var wdFull = isAr ? T.WEEKDAYS_AR : T.getWeekdays(lang, true);

    for (var m = 1; m <= 12; m++) {
      var idx = m - 1;
      var r = Math.floor(idx / cols);
      var cRaw = idx % cols;
      var cCol = isAr ? (cols - 1 - cRaw) : cRaw;
      var bx = padX + cCol * (boxW + gapX);
      var by = startY + r * (boxH + gapY);
      var isKeyMon = (isHijri && (m === 9 || m === 10 || m === 12));

      // Elevated manuscript month card with soft print shadow
      ctx.save();
      roundRect(ctx, bx, by, boxW, boxH, 16);
      ctx.fillStyle = p.card;
      ctx.shadowColor = p.cardShadow;
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 2.5;
      ctx.fill();
      ctx.restore();

      roundRect(ctx, bx, by, boxW, boxH, 16);
      ctx.strokeStyle = isKeyMon ? p.goldRich : p.border;
      ctx.lineWidth = isKeyMon ? 1.8 : 1.1;
      ctx.stroke();

      // Rich gilded gradient mini-month header bar
      var hhBar = 40;
      ctx.save();
      roundRect(ctx, bx + 7, by + 7, boxW - 14, hhBar, 10);
      var hg = ctx.createLinearGradient(bx + 7, by + 7, bx + boxW - 7, by + 7 + hhBar);
      hg.addColorStop(0, isKeyMon ? p.keyHeadGrad1 : p.headGrad1);
      hg.addColorStop(1, isKeyMon ? p.keyHeadGrad2 : p.headGrad2);
      ctx.fillStyle = hg;
      ctx.fill();
      ctx.clip();
      ctx.fillStyle = p.goldRich;
      ctx.fillRect(bx + 7, by + 7 + hhBar - 2.2, boxW - 14, 2.2);
      ctx.restore();

      var mCells = [], mFirstWd = 0, mTitle = "", mSub = "";
      if (isHijri) {
        var mLen = T.hijriMonthLength(cfg.viewHy, m, cfg.prefs.hijriAdj);
        var fg = T.hijriToGregorian(cfg.viewHy, m, 1, cfg.prefs.hijriAdj);
        var lg = T.hijriToGregorian(cfg.viewHy, m, mLen, cfg.prefs.hijriAdj);
        mFirstWd = T.getWeekday(fg.y, fg.m, fg.d);
        mTitle = T.fmtNum(m, lang) + " — " + hMonths[m - 1] + (isKeyMon ? " ✦" : "");
        var gSpan = isAr
          ? (fg.m === lg.m ? gMonths[fg.m - 1] : gMonths[fg.m - 1] + "–" + gMonths[lg.m - 1]) + " " + T.toArDigits(lg.y)
          : (fg.m === lg.m ? gMonths[fg.m - 1].slice(0, 4) : gMonths[fg.m - 1].slice(0, 3) + "–" + gMonths[lg.m - 1].slice(0, 3)) + " " + lg.y;
        mSub = gSpan;
        for (var d1 = 1; d1 <= mLen; d1++) {
          var gg = T.hijriToGregorian(cfg.viewHy, m, d1, cfg.prefs.hijriAdj);
          mCells.push({ main: d1, alt: gg.d, hm: m, hd: d1, y: gg.y, m: gg.m, d: gg.d });
        }
      } else {
        var gl = T.gregorianMonthLength(cfg.viewGy, m);
        mFirstWd = T.getWeekday(cfg.viewGy, m, 1);
        var fh = T.gregorianToHijri(cfg.viewGy, m, 1, cfg.prefs.hijriAdj);
        var lh = T.gregorianToHijri(cfg.viewGy, m, gl, cfg.prefs.hijriAdj);
        var gNameCap = isAr ? gMonths[m - 1] : (gMonths[m - 1].charAt(0).toUpperCase() + gMonths[m - 1].slice(1));
        mTitle = T.fmtNum(m, lang) + " — " + gNameCap;
        mSub = isAr
          ? (fh.hm === lh.hm ? hMonths[fh.hm - 1] : hMonths[fh.hm - 1] + "–" + hMonths[lh.hm - 1]) + " " + T.toArDigits(lh.hy)
          : (fh.hm === lh.hm ? hMonths[fh.hm - 1] : hMonths[fh.hm - 1].slice(0, 4) + "–" + hMonths[lh.hm - 1].slice(0, 4)) + " " + lh.hy;
        for (var d2 = 1; d2 <= gl; d2++) {
          var hh = T.gregorianToHijri(cfg.viewGy, m, d2, cfg.prefs.hijriAdj);
          mCells.push({ main: d2, alt: hh.hd, hm: hh.hm, hd: hh.hd, y: cfg.viewGy, m: m, d: d2 });
        }
      }

      ctx.direction = isAr ? "rtl" : "ltr";
      ctx.fillStyle = p.headInk;
      ctx.font = "800 18px Cairo, 'IBM Plex Sans', sans-serif";
      ctx.textAlign = isAr ? "right" : "left";
      ctx.fillText(mTitle, isAr ? bx + boxW - 16 : bx + 16, by + 33, boxW * 0.56);

      ctx.fillStyle = "rgba(250, 244, 232, 0.84)";
      ctx.font = "600 12.5px Cairo, 'IBM Plex Sans', sans-serif";
      ctx.textAlign = isAr ? "left" : "right";
      ctx.fillText(mSub, isAr ? bx + 16 : bx + boxW - 16, by + 32, boxW * 0.40);

      // Full weekday names row (no single-letter abbreviations in Arabic)
      var innerX = bx + 9, innerW = boxW - 18, cw = innerW / 7;
      var wdY = by + 65;
      ctx.textAlign = "center";
      for (var w = 0; w < 7; w++) {
        var wc = isAr ? (6 - w) : w;
        ctx.fillStyle = w === 5 ? p.gold : p.muted;
        ctx.font = isAr ? "700 11.5px Cairo, 'IBM Plex Sans', sans-serif" : "700 12px 'IBM Plex Sans', Cairo, sans-serif";
        ctx.fillText(wdFull[w], innerX + wc * cw + cw / 2, wdY, cw - 3);
      }

      // Days grid (6 rows max) — large prominent primary number + secondary date tucked in bottom corner
      var dayTop = wdY + 9;
      var cellH = (by + boxH - 10 - dayTop) / 6;
      var cellBorderCol = p.isDark ? "rgba(249, 205, 129, 0.11)" : "rgba(227, 221, 208, 0.72)";
      mCells.forEach(function (dc, di) {
        var sl = mFirstWd + di;
        var dr = Math.floor(sl / 7);
        var dw = sl % 7;
        var dCol = isAr ? (6 - dw) : dw;
        var dx = innerX + dCol * cw;
        var dy = dayTop + dr * cellH;
        var isWhite = T.isWhiteDay(dc.hm, dc.hd);
        var isOcc = !!T.getIslamicOccasion(dc.hm, dc.hd);

        roundRect(ctx, dx + 1.5, dy + 1.5, cw - 3, cellH - 3, 7);
        if (isOcc || dw === 5) {
          ctx.fillStyle = isOcc ? p.occBg : p.friBg;
          ctx.fill();
        }
        ctx.strokeStyle = isOcc ? p.goldBorder : cellBorderCol;
        ctx.lineWidth = isOcc ? 1.15 : 0.75;
        ctx.stroke();

        // Prominent large primary day number (readable from afar)
        ctx.textAlign = "center";
        ctx.fillStyle = isOcc ? p.gold : isWhite ? p.whiteDot : p.ink;
        ctx.font = "800 24px Cairo, 'IBM Plex Sans', sans-serif";
        var mainX = dx + cw * (isAr ? 0.56 : 0.44);
        var mainY = dy + cellH * 0.58;
        ctx.fillText(T.fmtNum(dc.main, isAr), mainX, mainY);

        // Secondary date tucked neatly in the bottom corner (bottom-left in AR RTL, bottom-right in EN LTR)
        ctx.textAlign = isAr ? "left" : "right";
        ctx.fillStyle = dc.alt === 1 ? p.accent : p.muted;
        ctx.font = (dc.alt === 1 ? "800 " : "600 ") + "11px Cairo, 'IBM Plex Sans', sans-serif";
        var subX = isAr ? (dx + 5.5) : (dx + cw - 5.5);
        var subY = dy + cellH - 5.5;
        ctx.fillText(T.fmtNum(dc.alt, isAr), subX, subY);
      });
    }

    var yNote = T.pick(lang,
      (isHijri ? "الأكبر: التاريخ الهجري · الزاوية السفلية: الميلادي" : "الأكبر: التاريخ الميلادي · الزاوية السفلية: الهجري")
        + " · الأخضر: الأيام البيض · الذهبي: المناسبات والجمعة",
      (isHijri ? "Large: Hijri · Bottom corner: Gregorian" : "Large: Gregorian · Bottom corner: Hijri")
        + " · Green: White Days · Gold: Occasions & Fridays",
      (isHijri ? "Principal : Hégirien · Coin : Grégorien" : "Principal : Grégorien · Coin : Hégirien")
        + " · Vert : Jours blancs · Or : Fêtes & vendredis"
    );
    drawBrandFooter(ctx, W, H, yNote, p, lang);
  }

  // ---- Template 3: Crescent Birth Social Card (1080 x 1350 logical -> 2160 x 2700 export) ----
  function renderCrescentCanvas(canvas, cfg, scale) {
    var T = global.TarteelaIslamic;
    var W = 1080, H = 1350;
    var ctx = setupCanvas(canvas, W, H, scale);
    var p = getPalette(cfg.theme);
    var lang = cfgLang(cfg);
    var isAr = lang === "ar";
    var city = cfg.prefs.city;
    var cityLbl = T.getCityName(city, lang);
    var hMonths = T.getHijriMonths(lang);
    var wdFull = T.getWeekdays(lang, false);

    drawFrameAndBackdrop(ctx, W, H, p);

    var rep = T.getConjunctionForHijriMonth(city, cfg.crescentHy, cfg.crescentHm, cfg.prefs.hijriAdj, cfg.prefs.method, cfg.prefs.madhab);
    var mName = hMonths[rep.targetHm - 1];
    var bWd = T.getWeekday(rep.birthLocal.y, rep.birthLocal.m, rep.birthLocal.d);

    // Centered top emblem with gilded double frame + Tarteela wordmark
    if (iconImg) {
      ctx.save();
      roundRect(ctx, W / 2 - 44, 58, 88, 88, 22);
      ctx.clip();
      ctx.drawImage(iconImg, W / 2 - 44, 58, 88, 88);
      ctx.restore();
      roundRect(ctx, W / 2 - 44, 58, 88, 88, 22);
      ctx.strokeStyle = p.goldRich; ctx.lineWidth = 2.4; ctx.stroke();
    }

    ctx.direction = isAr ? "rtl" : "ltr";
    ctx.textAlign = "center";

    ctx.fillStyle = p.gold;
    ctx.font = "800 17px Cairo, 'IBM Plex Sans', sans-serif";
    ctx.fillText(isAr ? "ترتيلا  ✦  tarteela.com" : "TARTEELA  ✦  tarteela.com", W / 2, 174);

    // Kicker pill
    var kicker = T.pick(lang,
      "تحرّي الهلال · بتوقيت " + cityLbl,
      "Crescent Watch · " + cityLbl + " Local Time",
      "Observation du croissant · Heure de " + cityLbl
    );
    ctx.font = "700 19px Cairo, 'IBM Plex Sans', sans-serif";
    var kw = ctx.measureText(kicker).width + 44;
    roundRect(ctx, W / 2 - kw / 2, 190, kw, 40, 20);
    ctx.fillStyle = p.headBg; ctx.fill();
    ctx.strokeStyle = p.goldBorder; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.fillStyle = p.headInk;
    ctx.fillText(kicker, W / 2, 217);

    // Title
    ctx.fillStyle = p.accent;
    ctx.font = "800 46px Cairo, 'IBM Plex Sans', sans-serif";
    ctx.fillText(
      T.pick(lang,
        "ولادة هلال " + mName + " " + T.toArDigits(rep.targetHy) + " هـ",
        mName + " " + rep.targetHy + " AH New Moon",
        "Nouvelle lune · " + mName + " " + rep.targetHy + " H"
      ),
      W / 2, 294, W - 120
    );

    // Date line + diamond rule
    var dateLine = wdFull[bWd] + (isAr ? " " : ", ")
      + T.formatHijriDate(rep.birthHijri, lang) + " (" + T.formatGregorianDate(rep.birthLocal.y, rep.birthLocal.m, rep.birthLocal.d, lang) + ")";
    ctx.fillStyle = p.muted;
    ctx.font = "700 22px Cairo, 'IBM Plex Sans', sans-serif";
    ctx.fillText(dateLine, W / 2, 338, W - 120);
    drawGoldDiamondRule(ctx, 180, W - 180, 362, p);

    // Big Birth Time Hero Box
    roundRect(ctx, 130, 382, W - 260, 128, 22);
    ctx.fillStyle = p.card; ctx.fill();
    ctx.strokeStyle = p.goldBorder; ctx.lineWidth = 2; ctx.stroke();

    ctx.fillStyle = p.muted;
    ctx.font = "700 20px Cairo, 'IBM Plex Sans', sans-serif";
    ctx.fillText(T.pick(lang, "وقت ولادة القمر (الاقتران المركزي)", "Exact New Moon Conjunction", "Conjonction lunaire exacte"), W / 2, 424);

    ctx.fillStyle = p.gold;
    ctx.font = "800 54px Cairo, 'IBM Plex Sans', sans-serif";
    ctx.fillText(T.formatTime(rep.birthDate, city.tz, lang, cfg.prefs.use24), W / 2, 486);

    // Visual 3-Point Chronological Timeline Card
    var tlY = 548, tlH = 270;
    roundRect(ctx, 74, tlY, W - 148, tlH, 24);
    ctx.fillStyle = p.cardStrong; ctx.fill();
    ctx.strokeStyle = p.border; ctx.lineWidth = 1.5; ctx.stroke();

    ctx.fillStyle = p.muted;
    ctx.font = "700 19px Cairo, 'IBM Plex Sans', sans-serif";
    ctx.fillText(T.pick(lang, "التسلسل الزمني يوم الولادة", "Chronological Timeline on Birth Day", "Chronologie du jour de conjonction"), W / 2, tlY + 40);

    var evs = [
      { kind: "birth", t: rep.birthDate ? rep.birthDate.getTime() : 0, lbl: T.pick(lang, "ولادة القمر", "Moon Birth", "Conjonction"), val: T.formatTime(rep.birthDate, city.tz, lang, cfg.prefs.use24) },
      { kind: "sun", t: rep.sunset ? rep.sunset.getTime() : 0, lbl: T.pick(lang, "غروب الشمس", "Sunset", "Coucher soleil"), val: T.formatTime(rep.sunset, city.tz, lang, cfg.prefs.use24) },
      { kind: "moon", t: rep.moonset ? rep.moonset.getTime() : 0, lbl: T.pick(lang, "غروب القمر", "Moonset", "Coucher lune"), val: T.formatTime(rep.moonset, city.tz, lang, cfg.prefs.use24) }
    ].sort(function (a, b) { return a.t - b.t; });

    var lineY = tlY + 114;
    var xs = isAr ? [W - 210, W / 2, 210] : [210, W / 2, W - 210];
    ctx.beginPath();
    ctx.moveTo(210, lineY);
    ctx.lineTo(W - 210, lineY);
    ctx.strokeStyle = p.goldBorder; ctx.lineWidth = 3; ctx.stroke();

    evs.forEach(function (ev, idx) {
      var cx = xs[idx];
      ctx.beginPath();
      ctx.arc(cx, lineY, 26, 0, Math.PI * 2);
      ctx.fillStyle = ev.kind === "birth" ? "#F9CD81" : ev.kind === "sun" ? "#F59E0B" : "#0F3460";
      ctx.fill();
      ctx.strokeStyle = p.isDark ? "#071832" : "#FFFDF8";
      ctx.lineWidth = 4; ctx.stroke();

      ctx.fillStyle = ev.kind === "moon" ? "#F9CD81" : "#071832";
      ctx.font = "800 22px Cairo, sans-serif";
      ctx.fillText(ev.kind === "birth" ? "★" : ev.kind === "sun" ? "☀" : "☾", cx, lineY + 8);

      ctx.fillStyle = p.muted;
      ctx.font = "700 20px Cairo, 'IBM Plex Sans', sans-serif";
      ctx.fillText(ev.lbl, cx, lineY + 62);

      ctx.fillStyle = ev.kind === "birth" ? p.gold : p.ink;
      ctx.font = "800 28px Cairo, 'IBM Plex Sans', sans-serif";
      ctx.fillText(ev.val, cx, lineY + 100);
    });

    // Horizon Stay Summary Box
    var isPos = (rep.ageAtSunsetMin !== null && rep.ageAtSunsetMin > 0 && rep.lagMin !== null && rep.lagMin > 0);
    roundRect(ctx, 74, 852, W - 148, 92, 18);
    ctx.fillStyle = isPos ? p.posBg : p.negBg; ctx.fill();
    ctx.strokeStyle = p.goldBorder; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = isPos ? p.posInk : p.negInk;
    ctx.font = "800 23px Cairo, 'IBM Plex Sans', sans-serif";
    ctx.fillText(T.formatCrescentHorizonNote(rep, lang), W / 2, 907, W - 188);

    // Extra row: Moonrise + 1st of Month (Umm Al-Qura)
    var bW = (W - 148 - 20) / 2;
    [
      [T.pick(lang, "شروق القمر يوم الولادة", "Moonrise on Birth Day", "Lever de la lune"), T.formatTime(rep.moonrise, city.tz, lang, cfg.prefs.use24)],
      [T.pick(lang, "غرة الشهر (تقويم أم القرى)", "1st of Month (Umm Al-Qura)", "1er du mois (Oumm al-Qoura)"), T.formatGregorianDate(rep.monthStartGreg.y, rep.monthStartGreg.m, rep.monthStartGreg.d, lang)]
    ].forEach(function (pair, i) {
      var bx = (isAr ? (i === 0 ? W - 74 - bW : 74) : (i === 0 ? 74 : 74 + bW + 20));
      roundRect(ctx, bx, 976, bW, 114, 18);
      ctx.fillStyle = p.card; ctx.fill();
      ctx.strokeStyle = p.border; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = p.muted;
      ctx.font = "700 18px Cairo, 'IBM Plex Sans', sans-serif";
      ctx.fillText(pair[0], bx + bW / 2, 1018, bW - 24);
      ctx.fillStyle = p.accent;
      ctx.font = "800 27px Cairo, 'IBM Plex Sans', sans-serif";
      ctx.fillText(pair[1], bx + bW / 2, 1064, bW - 24);
    });

    var note = T.pick(lang,
      "حساب فلكي للاسترشاد · ويثبت دخول الشهر بالرؤية الشرعية المعتمدة في كل بلد",
      "Astronomical calculation for guidance · Official start follows local legal sighting",
      "Calcul astronomique indicatif · Le début officiel suit l'observation légale locale"
    );
    drawBrandFooter(ctx, W, H, note, p, lang);
  }

  // ---- Template 4: Annual 12 New Moons Table (1600 x 1140 logical -> 3200 x 2280 export) ----
  function renderNewMoonsCanvas(canvas, cfg, scale) {
    var T = global.TarteelaIslamic;
    var W = 1600, H = 1140;
    var ctx = setupCanvas(canvas, W, H, scale);
    var p = getPalette(cfg.theme);
    var lang = cfgLang(cfg);
    var isAr = lang === "ar";
    var city = cfg.prefs.city;
    var cityLbl = T.getCityName(city, lang);
    var hMonths = T.getHijriMonths(lang);

    drawFrameAndBackdrop(ctx, W, H, p);

    var title = T.pick(lang,
      "جدول ولادات أهلة سنة " + T.toArDigits(cfg.nmYear) + " هـ",
      "Annual New Moon Conjunctions — " + cfg.nmYear + " AH",
      "Nouvelles lunes de l'année " + cfg.nmYear + " H"
    );
    var sub = T.pick(lang,
      "وقت الولادة وشروق وغروب القمر والشمس ومدة المكث بتوقيت " + cityLbl,
      "Birth time, moonrise, sunset, moonset & crescent lag in " + cityLbl,
      "Conjonction, lever/coucher lunaire, coucher du soleil & durée à " + cityLbl
    );
    drawBrandHeader(ctx, W, title, sub, cityLbl, p, isAr);

    var list = T.getNewMoonsForHijriYear(city, cfg.nmYear, cfg.prefs.hijriAdj, cfg.prefs.method, cfg.prefs.madhab);
    var tx = 52, ty = 166, tw = W - 104;
    var colFracs = [0.13, 0.21, 0.11, 0.11, 0.11, 0.18, 0.15];
    var headers = T.pick(lang,
      ["هلال شهر", "ولادة القمر", "شروق القمر", "غروب الشمس", "غروب القمر", "مكث الهلال", "غرة الشهر"],
      ["Month", "New Moon Birth", "Moonrise", "Sunset", "Moonset", "Crescent Lag", "1st of Month"],
      ["Mois", "Nouvelle lune", "Lever lune", "Coucher soleil", "Coucher lune", "Durée croissant", "1er du mois"]
    );

    var colXs = [], acc = 0;
    for (var i = 0; i < colFracs.length; i++) {
      var cw = tw * colFracs[i];
      var cx = isAr ? (tx + tw - acc - cw) : (tx + acc);
      colXs.push({ x: cx, w: cw });
      acc += cw;
    }

    // Header row with gilded gradient
    ctx.save();
    roundRect(ctx, tx, ty, tw, 48, 12);
    var nmhg = ctx.createLinearGradient(tx, ty, tx + tw, ty + 48);
    nmhg.addColorStop(0, p.headGrad1);
    nmhg.addColorStop(1, p.headGrad2);
    ctx.fillStyle = nmhg;
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = p.goldRich;
    ctx.fillRect(tx, ty + 45.5, tw, 2.5);
    ctx.restore();
    ctx.fillStyle = p.headInk;
    ctx.textAlign = "center";
    ctx.font = "800 17px Cairo, 'IBM Plex Sans', sans-serif";
    headers.forEach(function (h, hi) {
      ctx.fillText(h, colXs[hi].x + colXs[hi].w / 2, ty + 31);
    });

    var rowTop = ty + 54;
    var rowH = (H - 166 - rowTop) / 12;
    list.forEach(function (r, idx) {
      var ry = rowTop + idx * rowH;
      var isKey = (r.targetHm === 9 || r.targetHm === 10 || r.targetHm === 12);
      roundRect(ctx, tx, ry + 2, tw, rowH - 4, 9);
      ctx.fillStyle = isKey ? p.occBg : (idx % 2 === 0 ? p.card : p.cardAlt);
      ctx.fill();
      ctx.strokeStyle = isKey ? p.goldBorder : p.border;
      ctx.lineWidth = isKey ? 1.4 : 0.8;
      ctx.stroke();

      var mName = hMonths[r.targetHm - 1] + (isKey ? " ★" : "");
      var bStr = T.formatGregorianDate(r.birthLocal.y, r.birthLocal.m, r.birthLocal.d, lang) + " · " + T.formatTime(r.birthDate, city.tz, lang, cfg.prefs.use24);
      var vals = [
        mName,
        bStr,
        T.formatTime(r.moonrise, city.tz, lang, cfg.prefs.use24),
        T.formatTime(r.sunset, city.tz, lang, cfg.prefs.use24),
        T.formatTime(r.moonset, city.tz, lang, cfg.prefs.use24),
        T.formatLagLabel(r, lang),
        T.formatGregorianDate(r.monthStartGreg.y, r.monthStartGreg.m, r.monthStartGreg.d, lang)
      ];
      var isPos = (r.ageAtSunsetMin !== null && r.ageAtSunsetMin > 0 && r.lagMin !== null && r.lagMin > 0);
      vals.forEach(function (v, vi) {
        ctx.textAlign = "center";
        ctx.fillStyle = vi === 0 ? p.accent : vi === 5 ? (isPos ? p.posInk : p.negInk) : p.ink;
        ctx.font = (vi === 0 || vi === 5 ? "800 " : "600 ") + (vi === 1 ? "14.5px" : "15.5px") + " Cairo, 'IBM Plex Sans', sans-serif";
        ctx.fillText(v, colXs[vi].x + colXs[vi].w / 2, ry + rowH * 0.62, colXs[vi].w - 10);
      });
    });

    var note = T.pick(lang,
      "حسابات فلكية دقيقة (معادلات جان ميوس) للاسترشاد · ويثبت دخول الشهر بالرؤية الشرعية",
      "Astronomical calculations (Jean Meeus) for guidance · Official start follows local legal sighting",
      "Calculs astronomiques (Jean Meeus) à titre indicatif · Début officiel selon l'observation légale"
    );
    drawBrandFooter(ctx, W, H, note, p, lang);
  }

  // ---- Template 5: Monthly Prayer Timetable / Imsakiyah (1240 x 1754 logical -> 2480 x 3508 export, 300 DPI) ----
  function renderImsakiyahCanvas(canvas, cfg, scale) {
    var T = global.TarteelaIslamic;
    var W = 1240, H = 1754;
    var ctx = setupCanvas(canvas, W, H, scale);
    var p = getPalette(cfg.theme);
    var lang = cfgLang(cfg);
    var isAr = lang === "ar";
    var city = cfg.prefs.city;
    var cityLbl = T.getCityName(city, lang);
    var hMonths = T.getHijriMonths(lang);
    var gMonths = T.getGregMonths(lang);

    drawFrameAndBackdrop(ctx, W, H, p);

    var rows = [], title = "", sub = "";
    var methodName = T.getMethodLabel(T.resolveMethodKey(city, cfg.prefs.method), lang);
    if (cfg.calMode === "hijri") {
      var len = T.hijriMonthLength(cfg.viewHy, cfg.viewHm, cfg.prefs.hijriAdj);
      var fG = T.hijriToGregorian(cfg.viewHy, cfg.viewHm, 1, cfg.prefs.hijriAdj);
      var lG = T.hijriToGregorian(cfg.viewHy, cfg.viewHm, len, cfg.prefs.hijriAdj);
      title = T.pick(lang,
        "إمساكية شهر " + hMonths[cfg.viewHm - 1] + " " + T.toArDigits(cfg.viewHy) + " هـ",
        hMonths[cfg.viewHm - 1] + " " + cfg.viewHy + " AH Prayer Times",
        "Horaires de prière · " + hMonths[cfg.viewHm - 1] + " " + cfg.viewHy + " H"
      );
      sub = cityLbl + " · " + methodName + " · " + T.formatGregorianDate(fG.y, fG.m, fG.d, lang) + " — " + T.formatGregorianDate(lG.y, lG.m, lG.d, lang);
      for (var hd = 1; hd <= len; hd++) {
        var g = T.hijriToGregorian(cfg.viewHy, cfg.viewHm, hd, cfg.prefs.hijriAdj);
        rows.push({ y: g.y, m: g.m, d: g.d, main: T.fmtNum(hd, lang),
          alt: T.fmtNum(g.d, lang) + " " + (isAr ? gMonths[g.m - 1] : gMonths[g.m - 1].slice(0, 4)) });
      }
    } else {
      var glen = T.gregorianMonthLength(cfg.viewGy, cfg.viewGm);
      var fH = T.gregorianToHijri(cfg.viewGy, cfg.viewGm, 1, cfg.prefs.hijriAdj);
      var lH = T.gregorianToHijri(cfg.viewGy, cfg.viewGm, glen, cfg.prefs.hijriAdj);
      var gmCap = isAr ? gMonths[cfg.viewGm - 1] : (gMonths[cfg.viewGm - 1].charAt(0).toUpperCase() + gMonths[cfg.viewGm - 1].slice(1));
      title = T.pick(lang,
        "مواقيت شهر " + gMonths[cfg.viewGm - 1] + " " + T.toArDigits(cfg.viewGy) + " م",
        gmCap + " " + cfg.viewGy + " Prayer Times",
        "Horaires de prière · " + gmCap + " " + cfg.viewGy
      );
      sub = cityLbl + " · " + methodName + " · " + T.formatHijriDate(fH, lang) + " — " + T.formatHijriDate(lH, lang);
      for (var gd = 1; gd <= glen; gd++) {
        var h = T.gregorianToHijri(cfg.viewGy, cfg.viewGm, gd, cfg.prefs.hijriAdj);
        rows.push({ y: cfg.viewGy, m: cfg.viewGm, d: gd, main: T.fmtNum(gd, lang),
          alt: T.fmtNum(h.hd, lang) + " " + (isAr ? hMonths[h.hm - 1] : hMonths[h.hm - 1].slice(0, 4)) });
      }
    }

    drawBrandHeader(ctx, W, title, sub, cityLbl, p, isAr);

    var tx = 52, ty = 166, tw = W - 104;
    var colFracs = [0.15, 0.13, 0.12, 0.12, 0.12, 0.12, 0.12, 0.12];
    var headers = T.pick(lang,
      ["اليوم", "الموافق", "الفجر", "الشروق", "الظهر", "العصر", "المغرب", "العشاء"],
      ["Day", "Date", "Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"],
      ["Jour", "Date", "Fajr", "Chourouq", "Dhouhr", "Asr", "Maghrib", "Icha"]
    );

    var colXs = [], acc = 0;
    for (var i = 0; i < colFracs.length; i++) {
      var cw = tw * colFracs[i];
      var cx = isAr ? (tx + tw - acc - cw) : (tx + acc);
      colXs.push({ x: cx, w: cw });
      acc += cw;
    }

    ctx.save();
    roundRect(ctx, tx, ty, tw, 46, 11);
    var imhg = ctx.createLinearGradient(tx, ty, tx + tw, ty + 46);
    imhg.addColorStop(0, p.headGrad1);
    imhg.addColorStop(1, p.headGrad2);
    ctx.fillStyle = imhg;
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = p.goldRich;
    ctx.fillRect(tx, ty + 43.5, tw, 2.5);
    ctx.restore();
    ctx.fillStyle = p.headInk;
    ctx.textAlign = "center";
    ctx.font = "800 17px Cairo, 'IBM Plex Sans', sans-serif";
    headers.forEach(function (h, hi) { ctx.fillText(h, colXs[hi].x + colXs[hi].w / 2, ty + 30); });

    var rowTop = ty + 52;
    var rowH = (H - 166 - rowTop) / rows.length;
    rows.forEach(function (r, idx) {
      var ry = rowTop + idx * rowH;
      var wd = T.getWeekday(r.y, r.m, r.d);
      var isFri = wd === 5;
      var pt = T.computePrayerTimes(city, r.y, r.m, r.d, cfg.prefs.method, cfg.prefs.madhab);
      ctx.fillStyle = isFri ? p.friBg : (idx % 2 === 0 ? p.card : p.cardAlt);
      ctx.fillRect(tx, ry, tw, rowH - 1);

      var wdStr = isAr ? T.WEEKDAYS_AR[wd] : T.getWeekdays(lang, true)[wd];
      var vals = [
        wdStr + " " + r.main,
        r.alt,
        T.formatTime(pt.fajr, city.tz, lang, cfg.prefs.use24),
        T.formatTime(pt.sunrise, city.tz, lang, cfg.prefs.use24),
        T.formatTime(pt.dhuhr, city.tz, lang, cfg.prefs.use24),
        T.formatTime(pt.asr, city.tz, lang, cfg.prefs.use24),
        T.formatTime(pt.maghrib, city.tz, lang, cfg.prefs.use24),
        T.formatTime(pt.isha, city.tz, lang, cfg.prefs.use24)
      ];
      vals.forEach(function (v, vi) {
        ctx.textAlign = "center";
        ctx.fillStyle = vi === 0 ? p.accent : vi === 1 ? p.muted : p.ink;
        ctx.font = (vi === 0 || isFri ? "800 " : "600 ") + "15px Cairo, 'IBM Plex Sans', sans-serif";
        ctx.fillText(v, colXs[vi].x + colXs[vi].w / 2, ry + rowH * 0.68);
      });
    });

    var note = T.pick(lang,
      "حسب " + methodName + (cfg.prefs.madhab === "hanafi" ? " · المذهب الحنفي" : "") + " · جميع الأوقات بالتوقيت المحلي",
      "Method: " + methodName + (cfg.prefs.madhab === "hanafi" ? " · Hanafi" : "") + " · Local city times",
      "Méthode : " + methodName + (cfg.prefs.madhab === "hanafi" ? " · Hanafite" : "") + " · Heure locale"
    );
    drawBrandFooter(ctx, W, H, note, p, lang);
  }

  function renderToCanvas(canvas, cfg, scale) {
    var s = scale || (cfg && cfg.hiRes ? getExportScale(cfg.template) : 1);
    var renderFn = function () {
      if (cfg.template === "month") renderMonthCanvas(canvas, cfg, s);
      else if (cfg.template === "year") renderYearCanvas(canvas, cfg, s);
      else if (cfg.template === "crescent") renderCrescentCanvas(canvas, cfg, s);
      else if (cfg.template === "newmoons") renderNewMoonsCanvas(canvas, cfg, s);
      else renderImsakiyahCanvas(canvas, cfg, s);
    };
    var fontsP = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    return Promise.all([iconReady, fontsP]).then(renderFn);
  }

  function renderHiResOffscreen(cfg) {
    var off = document.createElement("canvas");
    var scale = getExportScale(cfg.template);
    return renderToCanvas(off, cfg, scale).then(function () { return off; });
  }

  function buildFileName(cfg, ext) {
    var city = cfg.prefs.city.id || "makkah";
    if (cfg.template === "month") return "tarteela-month-" + (cfg.calMode === "hijri" ? cfg.viewHy + "-" + cfg.viewHm : cfg.viewGy + "-" + cfg.viewGm) + "." + ext;
    if (cfg.template === "year") return "tarteela-year-" + (cfg.calMode === "hijri" ? cfg.viewHy + "H" : cfg.viewGy) + "." + ext;
    if (cfg.template === "crescent") return "tarteela-crescent-" + cfg.crescentHy + "-" + cfg.crescentHm + "-" + city + "." + ext;
    if (cfg.template === "newmoons") return "tarteela-newmoons-" + cfg.nmYear + "H-" + city + "." + ext;
    return "tarteela-imsakiyah-" + city + "-" + (cfg.calMode === "hijri" ? cfg.viewHy + "-" + cfg.viewHm : cfg.viewGy + "-" + cfg.viewGm) + "." + ext;
  }

  function downloadPng(canvas, cfg) {
    return renderHiResOffscreen(cfg).then(function (hiCanvas) {
      return new Promise(function (resolve) {
        hiCanvas.toBlob(function (blob) {
          var a = document.createElement("a");
          a.download = buildFileName(cfg, "png");
          if (blob) {
            var url = URL.createObjectURL(blob);
            a.href = url;
            document.body.appendChild(a); a.click(); document.body.removeChild(a);
            setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
          } else {
            a.href = hiCanvas.toDataURL("image/png");
            document.body.appendChild(a); a.click(); document.body.removeChild(a);
          }
          resolve();
        }, "image/png");
      });
    });
  }

  function buildShareCopy(cfg) {
    var T = global.TarteelaIslamic;
    var lang = cfgLang(cfg);
    var city = cfg.prefs.city;
    var cityLbl = T.getCityName(city, lang);
    var hMonths = T.getHijriMonths(lang);
    var gMonths = T.getGregMonths(lang);
    var label = "";

    if (cfg.template === "year") {
      label = cfg.calMode === "hijri"
        ? T.pick(lang,
            "التقويم الهجري والميلادي لسنة " + T.toArDigits(cfg.viewHy) + " هـ",
            "Hijri & Gregorian Calendar — " + cfg.viewHy + " AH",
            "Calendrier Hégirien & Grégorien — " + cfg.viewHy + " H")
        : T.pick(lang,
            "التقويم الميلادي والهجري لسنة " + T.toArDigits(cfg.viewGy) + " م",
            "Gregorian & Hijri Calendar — " + cfg.viewGy,
            "Calendrier Grégorien & Hégirien — " + cfg.viewGy);
    } else if (cfg.template === "month") {
      label = cfg.calMode === "hijri"
        ? T.pick(lang,
            "تقويم شهر " + hMonths[cfg.viewHm - 1] + " " + T.toArDigits(cfg.viewHy) + " هـ",
            hMonths[cfg.viewHm - 1] + " " + cfg.viewHy + " AH Calendar",
            "Calendrier de " + hMonths[cfg.viewHm - 1] + " " + cfg.viewHy + " H")
        : T.pick(lang,
            "تقويم شهر " + gMonths[cfg.viewGm - 1] + " " + T.toArDigits(cfg.viewGy) + " م",
            gMonths[cfg.viewGm - 1] + " " + cfg.viewGy + " Calendar",
            "Calendrier de " + gMonths[cfg.viewGm - 1] + " " + cfg.viewGy);
    } else if (cfg.template === "crescent") {
      var mName = hMonths[cfg.crescentHm - 1];
      label = T.pick(lang,
        "ولادة هلال " + mName + " " + T.toArDigits(cfg.crescentHy) + " هـ — بتوقيت " + cityLbl,
        mName + " " + cfg.crescentHy + " AH New Moon — " + cityLbl,
        "Nouvelle lune de " + mName + " " + cfg.crescentHy + " H — " + cityLbl);
    } else if (cfg.template === "newmoons") {
      label = T.pick(lang,
        "جدول ولادات أهلة سنة " + T.toArDigits(cfg.nmYear) + " هـ — " + cityLbl,
        "Annual New Moons " + cfg.nmYear + " AH — " + cityLbl,
        "Nouvelles lunes " + cfg.nmYear + " H — " + cityLbl);
    } else {
      label = cfg.calMode === "hijri"
        ? T.pick(lang,
            "إمساكية شهر " + hMonths[cfg.viewHm - 1] + " " + T.toArDigits(cfg.viewHy) + " هـ — " + cityLbl,
            hMonths[cfg.viewHm - 1] + " " + cfg.viewHy + " AH Prayer Times — " + cityLbl,
            "Horaires de prière · " + hMonths[cfg.viewHm - 1] + " " + cfg.viewHy + " H — " + cityLbl)
        : T.pick(lang,
            "مواقيت شهر " + gMonths[cfg.viewGm - 1] + " " + T.toArDigits(cfg.viewGy) + " م — " + cityLbl,
            gMonths[cfg.viewGm - 1] + " " + cfg.viewGy + " Prayer Times — " + cityLbl,
            "Horaires de prière · " + gMonths[cfg.viewGm - 1] + " " + cfg.viewGy + " — " + cityLbl);
    }

    return {
      title: label + (lang === "ar" ? " — ترتيلا" : " — Tarteela"),
      text: label + "\n" + (lang === "ar" ? "ترتيلا: https://tarteela.com" : "Tarteela: https://tarteela.com")
    };
  }

  function sharePng(canvas, cfg) {
    return renderHiResOffscreen(cfg).then(function (hiCanvas) {
      return new Promise(function (resolve) {
        hiCanvas.toBlob(function (blob) {
          if (!blob) { downloadPng(canvas, cfg); resolve("download"); return; }
          var fname = buildFileName(cfg, "png");
          var file = new File([blob], fname, { type: "image/png" });
          var copy = buildShareCopy(cfg);
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            navigator.share({
              files: [file],
              title: copy.title,
              text: copy.text
            }).then(function () { resolve("shared"); }).catch(function () { resolve("cancelled"); });
          } else {
            var url = URL.createObjectURL(blob);
            var a = document.createElement("a");
            a.download = fname; a.href = url;
            document.body.appendChild(a); a.click(); document.body.removeChild(a);
            setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
            resolve("download");
          }
        }, "image/png");
      });
    });
  }

  // ---- Pure Client-Side Single-Page A4 PDF Generator (300+ DPI JPEG @ 0.98, PDF 1.4) ----
  function buildSinglePageA4PdfBlob(canvas, isLandscape) {
    var dataUrl = canvas.toDataURL("image/jpeg", 0.98);
    var b64 = dataUrl.split(",")[1];
    var binStr = atob(b64);
    var jpgLen = binStr.length;
    var jpgBytes = new Uint8Array(jpgLen);
    for (var i = 0; i < jpgLen; i++) jpgBytes[i] = binStr.charCodeAt(i);

    var pw = isLandscape ? 841.89 : 595.28;
    var ph = isLandscape ? 595.28 : 841.89;
    var margin = 14;
    var imgW = canvas.width;
    var imgH = canvas.height;
    var scale = Math.min((pw - margin * 2) / imgW, (ph - margin * 2) / imgH);
    var dw = imgW * scale;
    var dh = imgH * scale;
    var dx = (pw - dw) / 2;
    var dy = (ph - dh) / 2;

    var chunks = [];
    var totalLen = 0;
    function pushStr(str) {
      var arr = new Uint8Array(str.length);
      for (var k = 0; k < str.length; k++) arr[k] = str.charCodeAt(k) & 0xff;
      chunks.push(arr);
      totalLen += arr.length;
    }
    function pushBytes(arr) {
      chunks.push(arr);
      totalLen += arr.length;
    }
    function pad10(n) {
      var s = String(n);
      while (s.length < 10) s = "0" + s;
      return s;
    }

    // PDF header + binary marker
    pushStr("%PDF-1.4\n");
    pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

    var offsets = [0];

    // Obj 1: Catalog
    offsets.push(totalLen);
    pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

    // Obj 2: Pages
    offsets.push(totalLen);
    pushStr("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");

    // Obj 3: Page
    offsets.push(totalLen);
    pushStr(
      "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + pw.toFixed(2) + " " + ph.toFixed(2) + "] "
      + "/Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n"
    );

    // Obj 4: JPEG Image XObject
    offsets.push(totalLen);
    pushStr(
      "4 0 obj\n<< /Type /XObject /Subtype /Image /Width " + imgW + " /Height " + imgH
      + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpgLen + " >>\nstream\n"
    );
    pushBytes(jpgBytes);
    pushStr("\nendstream\nendobj\n");

    // Obj 5: Content stream placing the image centered on A4
    var content = "q\n" + dw.toFixed(2) + " 0 0 " + dh.toFixed(2) + " " + dx.toFixed(2) + " " + dy.toFixed(2) + " cm\n/Im0 Do\nQ\n";
    offsets.push(totalLen);
    pushStr("5 0 obj\n<< /Length " + content.length + " >>\nstream\n" + content + "endstream\nendobj\n");

    // Cross-reference table
    var xrefPos = totalLen;
    pushStr("xref\n0 6\n0000000000 65535 f \n");
    for (var oi = 1; oi <= 5; oi++) {
      pushStr(pad10(offsets[oi]) + " 00000 n \n");
    }
    pushStr("trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF\n");

    var out = new Uint8Array(totalLen);
    var pos = 0;
    for (var ci = 0; ci < chunks.length; ci++) {
      out.set(chunks[ci], pos);
      pos += chunks[ci].length;
    }
    return new Blob([out], { type: "application/pdf" });
  }

  function printPdf(canvas, cfg) {
    return renderHiResOffscreen(cfg).then(function (hiCanvas) {
      var isLandscape = (cfg.template === "month" || cfg.template === "newmoons");
      var blob = buildSinglePageA4PdfBlob(hiCanvas, isLandscape);
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.download = buildFileName(cfg, "pdf");
      a.href = url;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
      return "downloaded";
    });
  }

  global.TarteelaExport = {
    QR_ROWS: QR_ROWS,
    qrSvgHtml: qrSvgHtml,
    renderToCanvas: renderToCanvas,
    downloadPng: downloadPng,
    sharePng: sharePng,
    downloadPdf: printPdf,
    printPdf: printPdf
  };
})(window);
