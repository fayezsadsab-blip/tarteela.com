/* ==========================================================================
   Tarteela Hybrid Mobile Navigation (<= 960px only)
   - Bottom 6-tab app bar: الرئيسية | التقويم | المواقيت | القبلة | المصحف | المزيد
   - Top menu button (القائمة) + bottom "المزيد" both open the full glass drawer
   ========================================================================== */
(function () {
  "use strict";

  var TAB_ITEMS = [
    {
      href: "/", match: /^\/(index\.html)?$/, ar: "الرئيسية", en: "Home", fr: "Accueil",
      icon: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5Z"/>'
    },
    {
      href: "/calendar/", match: /^\/calendar/, ar: "التقويم", en: "Calendar", fr: "Calendrier",
      icon: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'
    },
    {
      href: "/prayer-times/", match: /^\/prayer-times/, ar: "المواقيت", en: "Prayers", fr: "Prières",
      icon: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
    },
    {
      href: "/qibla/", match: /^\/qibla/, ar: "القبلة", en: "Qibla", fr: "Qibla",
      icon: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>'
    },
    {
      href: "/read/", match: /^\/read\/(index\.html)?$/, ar: "المصحف", en: "Mushaf", fr: "Moushaf",
      icon: '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11a3 3 0 0 1 3 3v15a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 1 2 16.5v-11Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13a3 3 0 0 0-3 3v15a2 2 0 0 1 2-2h7.5a2.5 2.5 0 0 0 2.5-2.5v-11Z"/>'
    }
  ];

  var ALL_DRAWER_ITEMS = [
    TAB_ITEMS[0], // الرئيسية
    TAB_ITEMS[4], // المصحف
    {
      href: "/read/teacher/", match: /^\/read\/teacher/, ar: "المصحف المعلّم", en: "Teaching Mushaf", fr: "Moushaf Enseignant",
      icon: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>'
    },
    TAB_ITEMS[2], // المواقيت
    TAB_ITEMS[3], // القبلة
    TAB_ITEMS[1], // التقويم
    {
      href: "/read/dict/", match: /^\/read\/dict/, ar: "المعجم العربي", en: "Lexicon", fr: "Lexique arabe",
      icon: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'
    },
    {
      href: "/read/names/", match: /^\/read\/names/, ar: "أسماء الله الحسنى", en: "99 Names", fr: "99 Noms d'Allah",
      icon: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'
    },
    {
      href: "/calendar/?export=year#export-studio", match: /^\/__never__/, ar: "طباعة التقاويم", en: "Print Calendars", fr: "Imprimer (PDF)",
      icon: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>'
    }
  ];

  function isCurrent(item) {
    return item.match.test(window.location.pathname || "/");
  }

  function injectStyles() {
    if (document.getElementById("tarteela-mnav-style")) return;
    var css = [
      ".tmnav-btn, .tmnav-drawer, .tmnav-backdrop, .tmnav-tabbar { display: none; }",
      "@media (max-width: 960px) {",
      "  .site-nav { z-index: 970 !important; }",
      "  .tmnav-top-group { display: inline-flex; align-items: center; gap: 8px; }",
      "  .tmnav-btn {",
      "    display: inline-flex; align-items: center; justify-content: center; gap: 6px;",
      "    height: 36px; padding: 0 11px; border-radius: 999px;",
      "    background: rgba(249, 205, 129, 0.14); border: 1px solid rgba(249, 205, 129, 0.42);",
      "    color: #F9CD81; font-family: inherit; font-size: 0.82rem; font-weight: 700;",
      "    cursor: pointer; transition: background 0.15s ease;",
      "  }",
      "  .tmnav-btn:hover, .tmnav-btn[aria-expanded='true'] { background: rgba(249, 205, 129, 0.26); }",
      "  .tmnav-btn svg { width: 18px; height: 18px; flex-shrink: 0; }",
      "  .tmnav-backdrop {",
      "    position: fixed; top: 56px; left: 0; right: 0; bottom: 0; z-index: 940;",
      "    background: rgba(4, 12, 26, 0.56);",
      "    backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);",
      "  }",
      "  .tmnav-backdrop.is-open { display: block; }",
      "  .tmnav-drawer {",
      "    position: fixed; top: 62px; left: 12px; right: 12px; z-index: 960;",
      "    background: linear-gradient(165deg, rgba(7, 24, 50, 0.98) 0%, rgba(15, 52, 96, 0.97) 100%);",
      "    border: 1.5px solid rgba(249, 205, 129, 0.36); border-radius: 20px;",
      "    padding: 14px 14px 14px; color: #FAF4E8;",
      "    box-shadow: 0 22px 54px rgba(0, 0, 0, 0.45);",
      "    max-height: calc(100vh - 140px); overflow-y: auto;",
      "  }",
      "  .tmnav-drawer.is-open { display: block; }",
      "  .tmnav-drawer__head {",
      "    display: flex; align-items: center; justify-content: space-between; gap: 8px;",
      "    margin-bottom: 10px; padding: 0 2px;",
      "  }",
      "  .tmnav-drawer__title {",
      "    font-size: 0.78rem; font-weight: 700; color: rgba(249, 205, 129, 0.9);",
      "  }",
      "  .tmnav-drawer__close {",
      "    width: 28px; height: 28px; border-radius: 50%;",
      "    display: inline-flex; align-items: center; justify-content: center;",
      "    background: rgba(250, 244, 232, 0.08); border: 1px solid rgba(249, 205, 129, 0.3);",
      "    color: #F9CD81; cursor: pointer;",
      "  }",
      "  .tmnav-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }",
      "  .tmnav-tile {",
      "    display: flex; align-items: center; gap: 8px; padding: 10px 10px;",
      "    border-radius: 13px; background: rgba(250, 244, 232, 0.06);",
      "    border: 1px solid rgba(249, 205, 129, 0.16); color: #FAF4E8;",
      "    font-size: 0.84rem; font-weight: 700; text-decoration: none; white-space: nowrap;",
      "    transition: background 0.14s ease, border-color 0.14s ease;",
      "  }",
      "  .tmnav-tile svg { width: 17px; height: 17px; color: #F9CD81; flex-shrink: 0; }",
      "  .tmnav-tile.is-active {",
      "    background: rgba(249, 205, 129, 0.18); border-color: rgba(249, 205, 129, 0.62); color: #F9CD81;",
      "  }",
      "  .tmnav-stores {",
      "    display: grid; grid-template-columns: 1fr 1fr; gap: 8px;",
      "    margin-top: 12px; padding-top: 12px; border-top: 1px solid rgba(249, 205, 129, 0.18);",
      "  }",
      "  .tmnav-store-btn {",
      "    display: flex; align-items: center; justify-content: center; gap: 6px;",
      "    padding: 8px 10px; border-radius: 11px; font-size: 0.8rem; font-weight: 800;",
      "    background: linear-gradient(135deg, #F9CD81, #C99124); color: #071832; text-decoration: none;",
      "  }",
      "  body.has-tmnav-tabbar { padding-bottom: calc(66px + env(safe-area-inset-bottom, 0px)); }",
      "  .tmnav-tabbar {",
      "    display: grid; grid-template-columns: repeat(6, 1fr);",
      "    position: fixed; bottom: 0; left: 0; right: 0; z-index: 950;",
      "    background: rgba(7, 24, 50, 0.95);",
      "    backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);",
      "    border-top: 1px solid rgba(249, 205, 129, 0.26);",
      "    padding: 6px 4px calc(6px + env(safe-area-inset-bottom, 0px));",
      "    box-shadow: 0 -8px 26px rgba(4, 12, 26, 0.28);",
      "  }",
      "  .tmnav-tab {",
      "    position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center;",
      "    gap: 3px; padding: 4px 1px; border-radius: 10px; border: none; background: transparent;",
      "    color: rgba(250, 244, 232, 0.74); text-decoration: none; font-family: inherit;",
      "    font-size: 0.65rem; font-weight: 700; line-height: 1.15; white-space: nowrap; cursor: pointer;",
      "  }",
      "  .tmnav-tab svg { width: 19px; height: 19px; }",
      "  .tmnav-tab.is-active { color: #F9CD81; }",
      "  .tmnav-tab.is-active::before {",
      "    content: ''; position: absolute; top: -6px; width: 24px; height: 3px;",
      "    border-radius: 0 0 4px 4px; background: #F9CD81;",
      "  }",
      "}"
    ].join("\n");
    var st = document.createElement("style");
    st.id = "tarteela-mnav-style";
    st.textContent = css;
    document.head.appendChild(st);
  }

  function svgIcon(inner) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  }

  function init() {
    var navInner = document.querySelector(".site-nav__inner");
    if (!navInner) return;
    injectStyles();

    var menuBtn = document.createElement("button");
    menuBtn.type = "button";
    menuBtn.className = "tmnav-btn";
    menuBtn.id = "tmnav-toggle";
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Menu");

    var navActions = navInner.querySelector(".nav-actions");
    var langBtn = navInner.querySelector(".lang-switch, .lang-toggle");
    if (navActions) {
      navActions.appendChild(menuBtn);
    } else if (langBtn) {
      var grp = document.createElement("div");
      grp.className = "tmnav-top-group";
      langBtn.parentNode.insertBefore(grp, langBtn);
      grp.appendChild(langBtn);
      grp.appendChild(menuBtn);
    } else {
      navInner.appendChild(menuBtn);
    }

    var backdrop = document.createElement("div");
    backdrop.className = "tmnav-backdrop";
    var drawer = document.createElement("nav");
    drawer.className = "tmnav-drawer";
    drawer.setAttribute("aria-label", "All Site Pages");
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    document.body.classList.add("has-tmnav-tabbar");
    var tabbar = document.createElement("nav");
    tabbar.className = "tmnav-tabbar";
    tabbar.setAttribute("aria-label", "Quick Navigation");
    document.body.appendChild(tabbar);

    var isOpen = false;
    function setOpen(open) {
      isOpen = open;
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      drawer.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-open", open);
      renderAll();
    }

    function renderAll() {
      var lang = document.body.classList.contains("fr") ? "fr" : (document.body.classList.contains("en") ? "en" : "ar");
      var iconPath = isOpen
        ? '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'
        : '<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/>';
      var menuTxt = lang === "ar" ? "القائمة" : "Menu";
      menuBtn.innerHTML = svgIcon(iconPath) + '<span>' + menuTxt + '</span>';

      var tilesHtml = ALL_DRAWER_ITEMS.map(function (it) {
        var active = isCurrent(it) ? " is-active" : "";
        return '<a class="tmnav-tile' + active + '" href="' + it.href + '">'
          + svgIcon(it.icon) + '<span>' + (it[lang] || it.en) + '</span></a>';
      }).join("");

      var drawerTitle = lang === "ar" ? "جميع صفحات ترتيلا" : (lang === "fr" ? "Toutes les pages Tarteela" : "All Tarteela Pages");
      drawer.innerHTML =
        '<div class="tmnav-drawer__head">'
        + '<span class="tmnav-drawer__title">' + drawerTitle + '</span>'
        + '<button type="button" class="tmnav-drawer__close" id="tmnav-close-btn" aria-label="Close">'
        + '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
        + '</button>'
        + '</div>'
        + '<div class="tmnav-grid">' + tilesHtml + '</div>'
        + '<div class="tmnav-stores">'
        + '<a class="tmnav-store-btn" href="https://apps.apple.com/app/id6765689039" target="_blank" rel="noopener noreferrer">App Store</a>'
        + '<a class="tmnav-store-btn" href="https://play.google.com/store/apps/details?id=com.tarteela.app" target="_blank" rel="noopener noreferrer">Google Play</a>'
        + '</div>';

      var closeBtn = document.getElementById("tmnav-close-btn");
      if (closeBtn) closeBtn.addEventListener("click", function () { setOpen(false); });

      var moreIcon = '<circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/><circle cx="5" cy="12" r="1.4" fill="currentColor"/>';
      var tabsHtml = TAB_ITEMS.map(function (it) {
        var active = isCurrent(it) ? " is-active" : "";
        return '<a class="tmnav-tab' + active + '" href="' + it.href + '">'
          + svgIcon(it.icon) + '<span>' + (it[lang] || it.en) + '</span></a>';
      }).join("");
      var moreTxt = lang === "ar" ? "المزيد" : (lang === "fr" ? "Plus" : "More");
      tabsHtml += '<button type="button" class="tmnav-tab' + (isOpen ? ' is-active' : '') + '" id="tmnav-more-tab">'
        + svgIcon(moreIcon) + '<span>' + moreTxt + '</span></button>';
      tabbar.innerHTML = tabsHtml;

      var moreTab = document.getElementById("tmnav-more-tab");
      if (moreTab) moreTab.addEventListener("click", function () { setOpen(!isOpen); });
    }

    menuBtn.addEventListener("click", function () { setOpen(!isOpen); });
    backdrop.addEventListener("click", function () { setOpen(false); });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && isOpen) setOpen(false); });

    new MutationObserver(renderAll).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
