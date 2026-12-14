/* Crew To-Do website: language choice + RTL (he, ar). */
(function () {
  var I = window.SITE_I18N || {};
  var NAMES = { he: 'עברית', ar: 'العربية', en: 'English', ru: 'Русский', uk: 'Українська', de: 'Deutsch', es: 'Español', fr: 'Français', it: 'Italiano' };
  var ORDER = ['he', 'ar', 'en', 'ru', 'uk', 'de', 'es', 'fr', 'it'];
  var RTL = { he: 1, ar: 1 };

  function pick() {
    var q = (location.search.match(/[?&]lang=([a-z]{2})/) || [])[1];
    if (q === 'ua') q = 'uk';
    if (q && I[q]) return q;
    try { var s = localStorage.getItem('ctd_lang'); if (s && I[s]) return s; } catch (e) {}
    var navs = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < navs.length; i++) {
      var c = String(navs[i]).slice(0, 2).toLowerCase();
      if (c === 'iw') c = 'he';
      if (I[c]) return c;
    }
    return 'en';
  }

  // store buttons
  var tpl = document.getElementById('storesTpl');
  if (tpl) document.querySelectorAll('[data-stores]').forEach(function (el) { el.appendChild(tpl.content.cloneNode(true)); });

  function apply(lang) {
    var t = I[lang] || I.en;
    var root = document.documentElement;
    root.lang = lang;
    root.dir = RTL[lang] ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i]').forEach(function (el) {
      var v = t[el.getAttribute('data-i')];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i-content]').forEach(function (el) {
      var v = t[el.getAttribute('data-i-content')];
      if (v != null) el.setAttribute('content', v);
    });
    document.title = 'Crew To-Do - ' + t.tagline;
    if (window.SITE_ON_LANG) window.SITE_ON_LANG(lang); // legal pages
    sel.value = lang;
    try { localStorage.setItem('ctd_lang', lang); } catch (e) {}
  }

  var sel = document.getElementById('langSel');
  ORDER.forEach(function (c) {
    var o = document.createElement('option');
    o.value = c; o.textContent = NAMES[c];
    sel.appendChild(o);
  });
  sel.addEventListener('change', function () {
    apply(sel.value);
    var u = new URL(location.href); u.searchParams.set('lang', sel.value);
    history.replaceState(null, '', u);
  });

  document.getElementById('yr').textContent = new Date().getFullYear();
  apply(pick());
})();
