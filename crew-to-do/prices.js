/* Crew To-Do website: Premium prices by country (from Google Play Console, 14.12.2026).
   [currency, monthly, yearly, team-yearly]. Country: saved choice -> time zone -> browser region -> language. */
(function () {
  var P = {"AE":["AED",7.39,56.99,224.99],"AR":["ARS",2885.35,21976.5,87023.95],"AT":["EUR",1.99,15.0,60.0],"AU":["AUD",2.99,22.99,90.99],"AZ":["AZN",3.28,24.99,98.96],"BD":["BDT",290.0,2100.0,8300.0],"BE":["EUR",1.99,15.0,60.0],"BG":["EUR",1.99,15.0,60.0],"BH":["USD",2.09,15.99,64.99],"BM":["USD",1.89,14.99,59.99],"BO":["BOB",22.99,179.99,709.99],"BR":["BRL",9.99,74.99,294.99],"CA":["CAD",2.69,20.99,81.99],"CH":["CHF",1.5,12.0,47.0],"CI":["XOF",1300.0,9900.0,39100.0],"CL":["CLP",2100.0,16300.0,64000.0],"CM":["XAF",1300.0,10000.0,39500.0],"CO":["COP",6000.0,46500.0,184000.0],"CR":["CRC",870.0,6600.0,26200.0],"CY":["EUR",1.99,15.0,60.0],"CZ":["CZK",48.99,369.99,1499.99],"DE":["EUR",1.99,15.0,60.0],"DK":["DKK",16.0,119.0,469.0],"DZ":["DZD",250.0,1950.0,7725.0],"EC":["USD",1.89,14.99,59.99],"EE":["EUR",2.09,15.99,64.99],"EG":["EGP",109.99,859.99,3399.99],"ES":["EUR",1.99,15.0,60.0],"ET":["ETB",305.87,2329.66,9225.12],"FI":["EUR",2.09,15.99,64.99],"FM":["USD",1.89,14.99,59.99],"FR":["EUR",1.99,14.99,60.0],"GB":["GBP",1.69,12.99,51.99],"GE":["GEL",6.0,44.0,174.0],"GH":["GHS",25.0,210.0,820.0],"GI":["GBP",1.39,10.99,42.99],"GR":["EUR",2.09,15.99,64.99],"HK":["HKD",15.0,118.0,458.0],"HR":["EUR",2.09,15.99,64.99],"HU":["HUF",790.0,5899.0,23499.0],"ID":["IDR",35000.0,269000.0,1090000.0],"IE":["EUR",2.09,15.99,60.0],"IL":["ILS",5.9,44.9,175.0],"IN":["INR",220.0,1650.0,6600.0],"IQ":["IQD",2500.0,19250.0,76300.0],"IT":["EUR",1.99,15.99,60.0],"JO":["JOD",1.35,10.4,41.25],"JP":["JPY",330.0,2540.0,10100.0],"KE":["KES",300.0,2200.0,8700.0],"KH":["USD",1.89,14.99,59.99],"KR":["KRW",3000.0,23000.0,90000.0],"KW":["USD",1.89,14.99,59.99],"KY":["USD",1.89,14.99,59.99],"KZ":["KZT",1090.0,8090.0,31990.0],"LI":["CHF",1.7,13.0,50.0],"LK":["LKR",650.0,4925.0,19500.0],"LT":["EUR",1.99,15.0,60.0],"LU":["EUR",1.99,15.0,59.99],"LV":["EUR",1.99,15.0,59.99],"MA":["MAD",21.99,164.99,649.99],"MC":["EUR",1.99,15.0,60.0],"MM":["MMK",4000.0,31000.0,120000.0],"MN":["MNT",6920.0,52800.0,209100.0],"MO":["MOP",15.88,119.0,469.0],"MX":["MXN",39.0,295.0,1149.0],"MY":["MYR",8.49,64.99,254.99],"NG":["NGN",2830.0,21500.0,85500.0],"NL":["EUR",1.99,15.0,60.0],"NO":["NOK",23.0,175.0,689.0],"NZ":["NZD",3.79,28.99,114.99],"OM":["USD",1.99,14.99,59.99],"PA":["USD",1.89,14.99,59.99],"PE":["PEN",6.49,49.99,199.99],"PH":["PHP",130.0,1000.0,4000.0],"PK":["PKR",520.0,4100.0,16200.0],"PL":["PLN",8.89,67.99,269.99],"PT":["EUR",2.09,15.99,60.0],"PY":["PYG",10000.0,90000.0,350000.0],"QA":["QAR",7.0,54.0,210.0],"RO":["RON",10.99,79.99,319.99],"RS":["RSD",249.0,1799.0,6999.0],"RU":["RUB",149.0,1190.0,4599.0],"SA":["SAR",8.29,62.99,249.99],"SE":["SEK",23.0,175.0,689.0],"SG":["SGD",2.49,20.98,80.99],"SI":["EUR",1.99,15.99,60.0],"SK":["EUR",2.09,15.99,60.0],"SM":["EUR",1.69,12.99,49.99],"SN":["XOF",1300.0,9900.0,39100.0],"SV":["USD",1.89,14.99,59.99],"TC":["USD",1.89,14.99,59.99],"TH":["THB",69.0,525.0,2075.0],"TR":["TRY",109.99,839.99,3319.99],"TW":["TWD",65.0,500.0,1980.0],"TZ":["TZS",5000.0,39000.0,154000.0],"UA":["UAH",104.99,789.99,3099.99],"US":["USD",1.89,14.99,59.99],"UZ":["UZS",25920.0,197520.0,782400.0],"VA":["EUR",1.69,12.99,49.99],"VG":["USD",1.89,14.99,59.99],"VN":["VND",51000.0,386000.0,1550000.0],"ZA":["ZAR",36.99,279.99,1099.99]};
  var FALLBACK = 'US';
  var TZ = {
    'Europe/Berlin':'DE','Europe/Busingen':'DE','Europe/Vienna':'AT','Europe/Zurich':'CH','Europe/Paris':'FR','Europe/Madrid':'ES','Atlantic/Canary':'ES',
    'Europe/Rome':'IT','Europe/London':'GB','Europe/Dublin':'IE','Europe/Amsterdam':'NL','Europe/Brussels':'BE','Europe/Luxembourg':'LU','Europe/Lisbon':'PT',
    'Europe/Warsaw':'PL','Europe/Prague':'CZ','Europe/Bratislava':'SK','Europe/Budapest':'HU','Europe/Bucharest':'RO','Europe/Sofia':'BG','Europe/Athens':'GR',
    'Europe/Helsinki':'FI','Europe/Stockholm':'SE','Europe/Oslo':'NO','Europe/Copenhagen':'DK','Europe/Tallinn':'EE','Europe/Riga':'LV','Europe/Vilnius':'LT',
    'Europe/Ljubljana':'SI','Europe/Zagreb':'HR','Europe/Belgrade':'RS','Europe/Istanbul':'TR','Europe/Kiev':'UA','Europe/Kyiv':'UA','Europe/Moscow':'RU',
    'Europe/Monaco':'MC','Europe/Vaduz':'LI','Europe/San_Marino':'SM','Europe/Vatican':'VA','Europe/Gibraltar':'GI','Asia/Nicosia':'CY','Europe/Nicosia':'CY',
    'Asia/Jerusalem':'IL','Asia/Tel_Aviv':'IL','Asia/Riyadh':'SA','Asia/Dubai':'AE','Asia/Qatar':'QA','Asia/Kuwait':'KW','Asia/Bahrain':'BH','Asia/Muscat':'OM',
    'Asia/Amman':'JO','Asia/Baghdad':'IQ','Africa/Cairo':'EG','Africa/Casablanca':'MA','Africa/Algiers':'DZ','Asia/Tbilisi':'GE','Asia/Baku':'AZ',
    'Asia/Almaty':'KZ','Asia/Tashkent':'UZ','Asia/Kolkata':'IN','Asia/Calcutta':'IN','Asia/Tokyo':'JP','Asia/Seoul':'KR','Asia/Singapore':'SG',
    'Asia/Hong_Kong':'HK','Asia/Taipei':'TW','Asia/Bangkok':'TH','Asia/Jakarta':'ID','Asia/Manila':'PH','Asia/Kuala_Lumpur':'MY','Asia/Ho_Chi_Minh':'VN',
    'Australia/Sydney':'AU','Australia/Melbourne':'AU','Australia/Brisbane':'AU','Australia/Perth':'AU','Pacific/Auckland':'NZ',
    'America/Toronto':'CA','America/Vancouver':'CA','America/Mexico_City':'MX','America/Sao_Paulo':'BR','America/Argentina/Buenos_Aires':'AR',
    'America/Bogota':'CO','America/Lima':'PE','America/Santiago':'CL','Africa/Johannesburg':'ZA','Africa/Lagos':'NG','Africa/Nairobi':'KE'
  };
  var BY_LANG = { en: 'US', de: 'DE', fr: 'FR', es: 'ES', it: 'IT', uk: 'UA', ru: 'RU', he: 'IL', ar: 'SA' };
  var T = {
    en: { m: 'Monthly', y: 'Yearly', t: 'Team (yearly)', pm: '/ mo', py: '/ yr', for: 'Prices for', note: 'Final price is shown in your app store and may differ slightly. Cancel anytime in one tap.' },
    de: { m: 'Monatlich', y: 'Jährlich', t: 'Team (jährlich)', pm: '/ Monat', py: '/ Jahr', for: 'Preise für', note: 'Der Endpreis steht im App Store und kann leicht abweichen. Jederzeit mit einem Tipp kündbar.' },
    fr: { m: 'Mensuel', y: 'Annuel', t: 'Équipe (annuel)', pm: '/ mois', py: '/ an', for: 'Prix pour', note: 'Le prix final s’affiche dans votre boutique et peut légèrement varier. Résiliable à tout moment en un geste.' },
    es: { m: 'Mensual', y: 'Anual', t: 'Equipo (anual)', pm: '/ mes', py: '/ año', for: 'Precios para', note: 'El precio final aparece en tu tienda de apps y puede variar ligeramente. Cancela cuando quieras con un toque.' },
    it: { m: 'Mensile', y: 'Annuale', t: 'Team (annuale)', pm: '/ mese', py: '/ anno', for: 'Prezzi per', note: 'Il prezzo finale è indicato nello store e può variare leggermente. Annulli quando vuoi con un tocco.' },
    uk: { m: 'Місяць', y: 'Рік', t: 'Команда (рік)', pm: '/ міс', py: '/ рік', for: 'Ціни для', note: 'Остаточна ціна — у магазині застосунків, вона може трохи відрізнятися. Скасування будь-коли одним дотиком.' },
    ru: { m: 'Месяц', y: 'Год', t: 'Команда (год)', pm: '/ мес', py: '/ год', for: 'Цены для', note: 'Итоговая цена — в магазине приложений, она может немного отличаться. Отмена в любой момент в одно касание.' },
    he: { m: 'חודשי', y: 'שנתי', t: 'צוות (שנתי)', pm: '/ חודש', py: '/ שנה', for: 'מחירים עבור', note: 'המחיר הסופי מופיע בחנות האפליקציות ועשוי להשתנות מעט. ביטול בכל רגע בלחיצה אחת.' },
    ar: { m: 'شهري', y: 'سنوي', t: 'الفريق (سنوي)', pm: '/ شهر', py: '/ سنة', for: 'الأسعار لـ', note: 'السعر النهائي يظهر في متجر التطبيقات وقد يختلف قليلًا. الإلغاء في أي وقت بنقرة واحدة.' }
  };

  function detect() {
    try { var s = localStorage.getItem('ctd_country'); if (s && P[s]) return s; } catch (e) {}
    try { var z = Intl.DateTimeFormat().resolvedOptions().timeZone; if (TZ[z] && P[TZ[z]]) return TZ[z]; } catch (e) {}
    var navs = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < navs.length; i++) { var m = String(navs[i]).match(/[-_]([A-Za-z]{2})$/); if (m && P[m[1].toUpperCase()]) return m[1].toUpperCase(); }
    return null;
  }
  var picked = detect();
  var lang = 'en';

  function money(v, cur) {
    try { return new Intl.NumberFormat(lang === 'ar' ? 'ar-u-nu-latn' : lang, { style: 'currency', currency: cur, minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(v); }
    catch (e) { return v + ' ' + cur; }
  }
  function country() { return picked || BY_LANG[lang] || FALLBACK; }
  function name(c) { try { return new Intl.DisplayNames([lang], { type: 'region' }).of(c); } catch (e) { return c; } }

  function render() {
    var box = document.getElementById('premPrices'); if (!box) return;
    var t = T[lang] || T.en, c = country(), p = P[c] || P[FALLBACK];
    function row(parent, label, value) {
      var r = document.createElement('div'); r.className = 'price-row';
      var a = document.createElement('span'); a.textContent = label;
      var b = document.createElement('b'); b.textContent = value;
      r.appendChild(a); r.appendChild(b); parent.appendChild(r);
    }
    function eq(v) { return '≈ ' + money(Math.round(v / 12 * 100) / 100, p[0]) + ' ' + t.pm; }
    box.innerHTML = '';
    row(box, t.m, money(p[1], p[0]) + ' ' + t.pm);
    row(box, t.y, money(p[2], p[0]) + ' ' + t.py);
    var hint = document.createElement('div'); hint.className = 'price-eq'; hint.textContent = eq(p[2]); box.appendChild(hint);
    var team = document.getElementById('teamPrices');
    if (team) {
      team.innerHTML = '';
      row(team, t.y, money(p[3], p[0]) + ' ' + t.py);
      var th = document.createElement('div'); th.className = 'price-eq'; th.textContent = eq(p[3]); team.appendChild(th);
    }
    var free = document.getElementById('freePrice'); if (free) free.textContent = money(0, p[0]);
    var note = document.querySelector('[data-i="price_note"]'); if (note) note.textContent = t.note;
    var lab = document.getElementById('priceForLabel'); if (lab) lab.textContent = t.for;
    var sel = document.getElementById('priceCountry');
    if (sel) {
      var list = Object.keys(P).map(function (k) { return [k, name(k)]; }).sort(function (a, b) { return a[1].localeCompare(b[1], lang); });
      sel.innerHTML = '';
      list.forEach(function (x) { var o = document.createElement('option'); o.value = x[0]; o.textContent = x[1]; sel.appendChild(o); });
      sel.value = c;
    }
  }

  window.SITE_ON_PRICES = function (l) { lang = l; render(); };
  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'priceCountry') {
      picked = e.target.value;
      try { localStorage.setItem('ctd_country', picked); } catch (er) {}
      render();
    }
  });
})();
