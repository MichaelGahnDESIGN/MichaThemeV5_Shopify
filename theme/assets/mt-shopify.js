/* MichaThemeV5 Shopify JS - kein Drittanbieter, kein Tracking. Vorlage > MichaThemeV5-Pro/themes/shopify/assets
   Hell/Dunkel, Textgröße + Favoriten > mt-theme.js (aus dem Kern), hier nur Handy-Menü, Tabs
   Cookie-Button: kein eigenes Banner, nur privacyBanner von Shopify oder Event mt:consent-open für Consent-Apps
   2-Klick Video + verwandte Artikel nachladen */
(function () {
  'use strict';
  var root = document.documentElement;
  function setupNav() {
    document.querySelectorAll('[data-mt-nav-toggle]').forEach(function (btn) {
      var nav = document.getElementById(btn.getAttribute('aria-controls'));
      if (!nav) { return; }
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        nav.classList.toggle('is-open', open);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
          btn.setAttribute('aria-expanded', 'false');
          nav.classList.remove('is-open');
          btn.focus();
        }
      });
    });
  }

  function setupTabs() {
    if (root.getAttribute('data-mt-tabs') !== 'tabs') { return; }
    document.querySelectorAll('[data-mt-panels]').forEach(function (wrap, w) {
      var panels = Array.prototype.slice.call(wrap.querySelectorAll(':scope > details.mt-panel'));
      if (panels.length < 2) { return; }
      var list = document.createElement('div');
      list.className = 'mt-tablist';
      list.setAttribute('role', 'tablist');
      var tabs = panels.map(function (p, i) {
        var tab = document.createElement('button');
        tab.type = 'button';
        tab.className = 'mt-tab';
        tab.id = 'mt-tab-' + w + '-' + i;
        tab.setAttribute('role', 'tab');
        tab.textContent = p.querySelector('summary').textContent.trim();
        var body = p.querySelector('.mt-panel__body');
        body.id = body.id || 'mt-tabpanel-' + w + '-' + i;
        body.setAttribute('role', 'tabpanel');
        body.setAttribute('aria-labelledby', tab.id);
        body.setAttribute('tabindex', '0');
        tab.setAttribute('aria-controls', body.id);
        list.appendChild(tab);
        return tab;
      });
      function select(i, focus) {
        tabs.forEach(function (t, j) {
          var on = i === j;
          t.setAttribute('aria-selected', on ? 'true' : 'false');
          t.tabIndex = on ? 0 : -1;
          panels[j].open = on;
          panels[j].hidden = !on;
        });
        if (focus) { tabs[i].focus(); }
      }
      list.addEventListener('click', function (e) {
        var i = tabs.indexOf(e.target.closest('[role="tab"]'));
        if (i >= 0) { select(i, false); }
      });
      list.addEventListener('keydown', function (e) {
        var i = tabs.indexOf(document.activeElement);
        if (i < 0) { return; }
        if (e.key === 'ArrowRight') { select((i + 1) % tabs.length, true); e.preventDefault(); }
        if (e.key === 'ArrowLeft') { select((i - 1 + tabs.length) % tabs.length, true); e.preventDefault(); }
        if (e.key === 'Home') { select(0, true); e.preventDefault(); }
        if (e.key === 'End') { select(tabs.length - 1, true); e.preventDefault(); }
      });
      wrap.insertBefore(list, wrap.firstChild);
      wrap.classList.add('mt-panels--tabs');
      select(0, false);
    });
  }

  function consentAvailable() {
    return !!(window.privacyBanner && typeof window.privacyBanner.showPreferences === 'function');
  }
  function setupConsent() {
    var buttons = document.querySelectorAll('[data-mt-consent-open]');
    if (!buttons.length) { return; }
    var show = function () { document.querySelectorAll('[data-mt-consent-item]').forEach(function (li) { li.hidden = false; }); };
    if (consentAvailable() || window.mtConsentProvider === true) { show(); }
    document.addEventListener('mt:consent-ready', show);
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        document.dispatchEvent(new CustomEvent('mt:consent-open'));
        if (consentAvailable()) { window.privacyBanner.showPreferences(); }
      });
    });
  }

  // 2-Klick Video: iframe erst hier nach Klick, youtube-nocookie bzw. vimeo dnt
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-mt-video-load]') : null;
    if (b) { loadVideo(b); }
  });
  var embeds = {
    youtube: { id: /^[A-Za-z0-9_-]{6,20}$/, url: 'https://www.youtube-nocookie.com/embed/', query: '?autoplay=1&rel=0' },
    vimeo: { id: /^[0-9]{1,15}$/, url: 'https://player.vimeo.com/video/', query: '?autoplay=1&dnt=1' }
  };
  function loadVideo(btn) {
    var box = btn.closest('[data-mt-video]');
    if (!box) { return; }
    var e = embeds[box.getAttribute('data-mt-video-provider')];
    var id = box.getAttribute('data-mt-video-id') || '';
    if (!e || !e.id.test(id)) { return; }
    var frame = document.createElement('iframe');
    frame.src = e.url + id + e.query;
    frame.title = box.getAttribute('data-mt-video-title') || '';
    frame.allow = 'autoplay; fullscreen; picture-in-picture';
    frame.allowFullscreen = true;
    frame.className = 'mt-video__frame';
    box.textContent = '';
    box.appendChild(frame);
    box.classList.add('is-loaded');
    frame.focus();
  }

  // verwandte Artikel > Section-Rendering von Shopify, gleiche Domain
  function setupRecommendations() {
    document.querySelectorAll('[data-mt-recommendations]').forEach(function (box) {
      var url = box.getAttribute('data-url');
      if (!url || url.charAt(0) !== '/' || !window.fetch) { return; }
      fetch(url).then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
        if (!html) { return; }
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var fresh = doc.querySelector('[data-mt-recommendations]');
        if (fresh && fresh.children.length) {
          box.innerHTML = fresh.innerHTML;
          // neue Karten > Herz-Status nachziehen
          document.dispatchEvent(new Event('mt:favs-sync'));
        }
      }).catch(function () { /* ohne Empfehlungen bleibt die Section leer */ });
    });
  }

  // Höhe Kopfzeile für sticky Header (Desktop hat zwei Zeilen)
  function setupHeaderHeight() {
    var header = document.querySelector('.mt-header');
    if (!header) { return; }
    var set = function () { root.style.setProperty('--mt-header-h', header.offsetHeight + 'px'); };
    set();
    window.addEventListener('resize', set);
  }

  // Kaufkasten: Gesamt = Preis x Menge, Liefertermin aus Werktagen (ohne Sa/So), Handy-Leiste weg wenn echter Knopf sichtbar
  // Galerie: Pfeile, aktives Vorschaubild, Start beim Bild der Variante. Ohne JS bleibt Wischen + Sprunglinks
  // Filter-Box am Desktop immer offen, am Handy eingeklappt
  function setupFiltersBox() {
    var boxes = document.querySelectorAll('[data-mt-filters-box]');
    if (!boxes.length) return;
    var mq = window.matchMedia('(min-width: 64rem)');
    var sync = function () { boxes.forEach(function (b) { if (mq.matches) b.open = true; }); };
    sync();
    if (mq.addEventListener) mq.addEventListener('change', sync);
  }

  function setupGallery() {
    document.querySelectorAll('[data-mt-gallery-box]').forEach(function (wrap) {
      var list = wrap.querySelector('.mt-gallery');
      var items = list ? list.children : [];
      if (!list || items.length < 2) { return; }
      var thumbs = wrap.parentElement.querySelectorAll('.mt-thumbs__link');
      var prev = wrap.querySelector('[data-mt-gallery-prev]');
      var next = wrap.querySelector('[data-mt-gallery-next]');
      var smooth = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      var idx = function () { return Math.round(list.scrollLeft / Math.max(1, list.clientWidth)); };
      var go = function (i, how) {
        i = Math.max(0, Math.min(items.length - 1, i));
        list.scrollTo({ left: i * list.clientWidth, behavior: how || smooth });
      };
      var paint = function () {
        var i = idx();
        thumbs.forEach(function (t, n) {
          if (n === i) { t.setAttribute('aria-current', 'true'); } else { t.removeAttribute('aria-current'); }
        });
        if (prev) { prev.disabled = i === 0; }
        if (next) { next.disabled = i >= items.length - 1; }
      };
      var ticking = false;
      list.addEventListener('scroll', function () {
        if (ticking) { return; }
        ticking = true;
        requestAnimationFrame(function () { ticking = false; paint(); });
      }, { passive: true });
      list.addEventListener('scrollend', paint);
      thumbs.forEach(function (t, n) {
        // Sprunglink abfangen, sonst springt die ganze Seite
        t.addEventListener('click', function (e) { e.preventDefault(); go(n); });
      });
      if (prev) { prev.hidden = false; prev.addEventListener('click', function () { go(idx() - 1); }); }
      if (next) { next.hidden = false; next.addEventListener('click', function () { go(idx() + 1); }); }
      var start = document.getElementById(wrap.getAttribute('data-mt-start') || '');
      if (start) { go(Array.prototype.indexOf.call(items, start), 'instant'); }
      paint();
    });
  }

  function setupBuybox() {
    var box = document.querySelector('[data-mt-buybox]');
    if (!box) { return; }
    var form = box.closest('form');
    var qty = form ? form.querySelector('input[name="quantity"]') : null;
    var out = box.querySelector('[data-mt-total]');
    var cents = parseInt(box.getAttribute('data-price'), 10) || 0;
    var money = box.getAttribute('data-money') || '';
    // Waehrungsformat vom Shop uebernehmen: Zahl im Text tauschen, Rest (Zeichen, Abstand) bleibt
    var fmt = function (c) {
      var m = money.match(/[0-9][0-9.,\s\u00a0]*[0-9]/);
      if (!m) { return money; }
      var dec = /,[0-9]{2}$/.test(m[0]) ? ',' : '.';
      var grp = dec === ',' ? '.' : ',';
      var v = (c / 100).toFixed(2).split('.');
      var whole = v[0].replace(/\B(?=(\d{3})+(?!\d))/g, grp);
      return money.replace(m[0], whole + dec + v[1]);
    };
    if (qty && out) {
      qty.addEventListener('input', function () {
        var n = Math.max(1, parseInt(qty.value, 10) || 1);
        out.textContent = fmt(cents * n);
      });
    }
    var del = box.querySelector('[data-mt-delivery]');
    if (del) {
      var m = (del.getAttribute('data-mt-delivery') || '').match(/^\s*(\d{1,2})\s*(?:[-–]\s*(\d{1,2}))?\s*$/);
      if (m) {
        var lo = parseInt(m[1], 10), hi = m[2] ? parseInt(m[2], 10) : lo;
        var add = function (n) {
          var d = new Date();
          while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6) { n--; } }
          return d;
        };
        var lang = del.getAttribute('data-lang') || document.documentElement.lang || 'de';
        var f = new Intl.DateTimeFormat(lang, { weekday: 'short', day: 'numeric', month: 'numeric' });
        var a = f.format(add(lo)), b = f.format(add(Math.max(lo, hi)));
        del.querySelector('[data-mt-delivery-out]').textContent = (del.getAttribute('data-prefix') || '') + ' ' + (a === b ? a : a + ' – ' + b);
        del.hidden = false;
      }
    }
    var bar = document.querySelector('[data-mt-sticky-bar]');
    var btn = form ? form.querySelector('.mt-buy__button') : null;
    if (bar && btn && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        bar.classList.toggle('is-away', e[0].isIntersecting);
      }).observe(btn);
    }
  }

  // Warenkorb: -/+ an der Menge, Aenderung schickt das Formular ab (ohne JS bleibt Aktualisieren-Knopf)
  function setupCart() {
    var form = document.getElementById('mt-cart-form');
    if (!form) { return; }
    var upd = form.querySelector('[data-mt-cart-update]');
    var send = function () {
      if (form.requestSubmit && upd) { form.requestSubmit(upd); } else if (upd) { upd.click(); }
    };
    form.querySelectorAll('[data-mt-qty]').forEach(function (box) {
      var input = box.querySelector('input');
      box.querySelectorAll('[data-mt-qty-step]').forEach(function (b) {
        b.hidden = false;
        b.addEventListener('click', function () {
          var v = Math.max(0, (parseInt(input.value, 10) || 0) + parseInt(b.getAttribute('data-mt-qty-step'), 10));
          input.value = v;
          send();
        });
      });
      input.addEventListener('change', send);
    });
    if (upd) { upd.hidden = true; }
    // Handy-Streifen weg, sobald der echte Kasse-Knopf im Bild ist
    var bar = document.querySelector('[data-mt-cart-bar]');
    var real = form.querySelector('[data-mt-cart-proceed]');
    if (bar && real && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        bar.classList.toggle('is-away', e[e.length - 1].isIntersecting);
      }).observe(real);
    }
  }

  setupHeaderHeight();
  setupNav();
  setupTabs();
  setupConsent();
  setupRecommendations();
  setupBuybox();
  setupFiltersBox();
  setupGallery();
  setupCart();

  // Passwortseite: Augen-Knopf zum Anzeigen/Verbergen
  document.querySelectorAll('[data-mt-pw-toggle]').forEach(function (btn) {
    var input = document.getElementById(btn.getAttribute('aria-controls'));
    if (!input) { return; }
    btn.hidden = false;
    btn.addEventListener('click', function () {
      var show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.setAttribute('aria-pressed', show ? 'true' : 'false');
      btn.setAttribute('aria-label', btn.getAttribute(show ? 'data-hide' : 'data-show'));
    });
  });
})();

// Footer: am Handy starten die Gruppen zugeklappt, am Rechner bleiben sie offen
(function () {
  'use strict';
  var mq = window.matchMedia('(max-width: 749px)');
  document.querySelectorAll('details[data-mt-fcol]').forEach(function (d) {
    if (mq.matches) { d.open = false; }
    d.addEventListener('toggle', function () { if (!mq.matches && !d.open) { d.open = true; } });
  });
})();

// Lese-Layout: Tabellen wischbar, ab 4 Zwischenueberschriften die Liste "Auf dieser Seite" (laeuft beim Lesen mit)
(function () {
  'use strict';
  var MIN = 4;
  document.querySelectorAll('[data-mt-prose]').forEach(function (prose) {
    prose.querySelectorAll('table').forEach(function (t) {
      if (t.parentElement.classList.contains('mt-table-scroll')) { return; }
      var w = document.createElement('div');
      w.className = 'mt-table-scroll';
      w.tabIndex = 0;
      t.parentNode.insertBefore(w, t);
      w.appendChild(t);
    });
    var hs = Array.prototype.filter.call(prose.querySelectorAll('h2'), function (h) { return h.textContent.trim() !== ''; });
    // Schalter content_toc im Theme-Editor aus > keine Liste
    if (hs.length < MIN || document.documentElement.getAttribute('data-mt-content-toc') === '0') { return; }
    var box = prose.closest('.mt-read');
    if (!box) {
      // Shopware/JTL: langer Text aus dem Seiten-Editor > selbst einrahmen, kurze Texte bleiben wie sie sind
      box = document.createElement('div');
      box.className = 'mt-read mt-read--auto';
      prose.parentNode.insertBefore(box, prose);
      box.appendChild(prose);
      prose.classList.add('mt-prose');
    }
    var nav = document.createElement('nav');
    nav.className = 'mt-toc';
    nav.setAttribute('aria-label', prose.getAttribute('data-mt-toc-label') || (document.documentElement.lang.indexOf('de') === 0 ? 'Auf dieser Seite' : 'On this page'));
    var title = document.createElement('p');
    title.className = 'mt-toc__title';
    title.textContent = nav.getAttribute('aria-label');
    var ul = document.createElement('ul');
    var links = [];
    hs.forEach(function (h, i) {
      if (!h.id) { h.id = 'mt-abschnitt-' + (i + 1); }
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent.trim();
      var li = document.createElement('li');
      li.appendChild(a);
      ul.appendChild(li);
      links.push(a);
    });
    nav.appendChild(title);
    nav.appendChild(ul);
    box.appendChild(nav);
    box.classList.add('mt-read--toc');
    if (!('IntersectionObserver' in window)) { return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        links.forEach(function (a) { a.removeAttribute('aria-current'); });
        var on = links[hs.indexOf(e.target)];
        if (on) { on.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '0px 0px -70% 0px' });
    hs.forEach(function (h) { io.observe(h); });
  });
})();
