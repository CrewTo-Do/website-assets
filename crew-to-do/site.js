/* Crew To-Do website: language choice + RTL (he, ar). */
(function () {
  var I = window.SITE_I18N || {};
  var NAMES = { he: 'עברית', ar: 'العربية', en: 'English', ru: 'Русский', uk: 'Українська', de: 'Deutsch', es: 'Español', fr: 'Français', it: 'Italiano' };
  var ORDER = ['en', 'de', 'fr', 'es', 'it', 'uk', 'ru', 'he', 'ar'];
  var RTL = { he: 1, ar: 1 };
  var FLAG = { he: 'il', ar: 'sa', en: 'us', ru: 'ru', uk: 'ua', de: 'de', es: 'es', fr: 'fr', it: 'it' };
  var BASE = (window.CTD_BASE || (function () { var s = document.querySelector('script[src*="/crew-to-do/site.js"]'); return s ? s.src.replace(/site\.js.*$/, '') : '/'; })());
  function flagImg(c) { var i = document.createElement('img'); i.className = 'flag'; i.alt = ''; i.width = 22; i.height = 16; i.src = BASE + 'img/flags/' + FLAG[c] + '.svg'; return i; }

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
    // FAQ «как удалить аккаунт»: адрес страницы удаления — кликабельная ссылка
    document.querySelectorAll('[data-i="faq_delete_a"]').forEach(function (el) {
      var s = el.textContent, k = 'crew-to-do.com/delete-account', i = s.indexOf(k);
      if (i < 0) return;
      var a = document.createElement('a'); a.href = '/delete-account'; a.textContent = k;
      el.replaceChildren(s.slice(0, i), a, s.slice(i + k.length));
    });
    document.querySelectorAll('[data-i-content]').forEach(function (el) {
      var v = t[el.getAttribute('data-i-content')];
      if (v != null) el.setAttribute('content', v);
    });
    const heading=document.querySelector('h1[data-i="tagline"]');
    if(heading){
      const cut=t.tagline.indexOf(".")+1;
      const mark=document.createElement('em');
      mark.textContent=t.tagline.slice(cut).trim();
      heading.replaceChildren(t.tagline.slice(0,cut)+' ',mark);
    }
    if(lang==='he'){
      document.querySelectorAll('h1[data-i="tagline"] em,[data-i="how3_t"],[data-i="f2_d"],[data-i="cta_sub"]').forEach(el=>{
        const pieces=el.textContent.split('✓');
        if(pieces.length!==2)return;
        const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
        icon.setAttribute('class','tick-mark');icon.setAttribute('viewBox','0 0 32 28');icon.setAttribute('role','img');icon.setAttribute('aria-label','סימון השלמה');
        icon.innerHTML='<path d="M4 14.5 12 22 28 5" fill="none" stroke="currentColor" stroke-width="6.3" stroke-linecap="round" stroke-linejoin="round"/>';
        el.replaceChildren(pieces[0],icon,pieces[1])
      })
    }
    document.title = 'Crew To-Do - ' + t.tagline;
    if (window.SITE_ON_LANG) window.SITE_ON_LANG(lang); // legal pages
    if (window.SITE_ON_PRICES) window.SITE_ON_PRICES(lang); // prices by country
    document.querySelectorAll('a[href^="/"]').forEach(function(link){
      const url = new URL(link.href);
      if(url.origin === location.origin){
        url.searchParams.set('lang',lang);
        link.setAttribute('href',url.pathname+url.search+url.hash);
      }
    });
    sel.value = lang;
    if (lpBtn) { lpBtn.replaceChild(flagImg(lang), lpBtn.firstChild); lpBtn.children[1].textContent = NAMES[lang]; }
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

  // language picker with flags (emoji flags do not draw on Windows, so SVG)
  var lpBtn = null;
  var label = sel.closest('.lang');
  if (label) {
    var wrap = document.createElement('div'); wrap.className = 'langpick';
    lpBtn = document.createElement('button'); lpBtn.type = 'button'; lpBtn.className = 'lp-btn';
    lpBtn.setAttribute('aria-haspopup', 'listbox'); lpBtn.setAttribute('aria-expanded', 'false'); lpBtn.setAttribute('aria-label', 'Language');
    lpBtn.appendChild(flagImg('en'));
    lpBtn.appendChild(document.createElement('span'));
    lpBtn.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 12 8" width="10" height="7" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>');
    var list = document.createElement('ul'); list.className = 'lp-list'; list.setAttribute('role', 'listbox'); list.hidden = true;
    ORDER.forEach(function (c) {
      var li = document.createElement('li'); li.setAttribute('role', 'option'); li.tabIndex = 0; li.setAttribute('data-lang', c);
      li.appendChild(flagImg(c));
      var n = document.createElement('span'); n.textContent = NAMES[c]; n.dir = RTL[c] ? 'rtl' : 'ltr'; li.appendChild(n);
      list.appendChild(li);
    });
    function openList(on) { if(on) requestAnimationFrame(function(){list.querySelector('[data-lang='+sel.value+']').focus()}); list.hidden = !on; lpBtn.setAttribute('aria-expanded', on ? 'true' : 'false'); }
    function choose(c) {
      openList(false); sel.value = c; sel.dispatchEvent(new Event('change')); lpBtn.focus();
    }
    lpBtn.addEventListener('click', function (e) { e.stopPropagation(); openList(list.hidden); });
    list.addEventListener('click', function (e) { var li = e.target.closest('li'); if (li) choose(li.getAttribute('data-lang')); });
    list.addEventListener('keydown', function (e) { var li = e.target.closest('li'); if (li && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choose(li.getAttribute('data-lang')); } });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) openList(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') openList(false); });
    wrap.appendChild(lpBtn); wrap.appendChild(list);
    label.parentNode.insertBefore(wrap, label);
    label.style.display = 'none';
  }

  document.getElementById('yr').textContent = new Date().getFullYear();
  apply(pick());
})();

