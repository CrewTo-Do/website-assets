/* Crew To-Do website: Premium prices by country (from Google Play Console, new prices 21.12.2026).
   [currency, monthly, yearly, team-yearly]. Country: saved choice -> time zone -> browser region -> language. */
(function () {
  var P = {"AE":["AED",13.99,104.99,279.99],"AR":["ARS",2900.0,21900.0,58500.0],"AT":["EUR",3.99,29.99,79.99],"AU":["AUD",5.99,45.99,119.99],"AZ":["AZN",2.99,22.99,59.99],"BD":["BDT",120.0,950.0,2600.0],"BE":["EUR",4.09,29.99,79.99],"BG":["EUR",1.99,14.99,39.99],"BH":["USD",3.99,29.99,79.99],"BM":["USD",3.99,29.99,79.99],"BO":["BOB",9.99,78.99,209.99],"BR":["BRL",9.99,76.99,204.99],"CA":["CAD",4.99,38.99,104.99],"CH":["CHF",3.1,23.0,60.0],"CI":["XOF",650.0,4900.0,13000.0],"CL":["CLP",3200.0,24200.0,65000.0],"CM":["XAF",650.0,4900.0,13100.0],"CO":["COP",6000.0,46500.0,123000.0],"CR":["CRC",790.0,6000.0,15900.0],"CY":["EUR",2.99,21.99,59.99],"CZ":["CZK",74.99,549.99,1499.99],"DE":["EUR",3.99,29.99,79.99],"DK":["DKK",31.0,235.0,629.0],"DZ":["DZD",125.0,950.0,2525.0],"EC":["USD",1.79,12.99,35.99],"EE":["EUR",3.09,22.99,64.99],"EG":["EGP",54.99,409.99,1099.99],"ES":["EUR",2.99,22.99,59.99],"ET":["ETB",150.0,1099.0,2900.0],"FI":["EUR",4.19,31.99,84.99],"FM":["USD",1.79,12.99,35.99],"FR":["EUR",3.99,29.99,79.99],"GB":["GBP",3.39,25.49,67.99],"GE":["GEL",5.0,39.0,99.0],"GH":["GHS",15.0,95.0,260.0],"GI":["GBP",2.79,20.99,55.99],"GR":["EUR",3.09,22.99,64.99],"HK":["HKD",28.0,209.0,568.0],"HR":["EUR",3.09,23.99,64.99],"HU":["HUF",1190.0,8790.0,23499.0],"ID":["IDR",16000.0,119000.0,329000.0],"IE":["EUR",4.09,30.99,84.99],"IL":["ILS",14.9,99.9,299.9],"IN":["INR",95.0,720.0,1950.0],"IQ":["IQD",2700.0,20350.0,54300.0],"IT":["EUR",4.09,30.99,79.99],"JO":["JOD",1.25,9.55,25.5],"JP":["JPY",480.0,3600.0,9600.0],"KE":["KES",100.0,1000.0,2700.0],"KH":["USD",0.89,6.49,17.99],"KR":["KRW",3900.0,30000.0,79000.0],"KW":["USD",3.99,29.99,79.99],"KY":["USD",3.99,29.99,79.99],"KZ":["KZT",990.0,7290.0,18990.0],"LI":["CHF",3.4,25.0,65.0],"LK":["LKR",300.0,2250.0,6000.0],"LT":["EUR",2.99,22.99,59.99],"LU":["EUR",3.89,28.99,79.99],"LV":["EUR",2.99,22.99,59.99],"MA":["MAD",21.99,169.99,444.99],"MC":["EUR",3.99,29.99,79.99],"MM":["MMK",2000.0,14000.0,38000.0],"MN":["MNT",6470.0,48800.0,130300.0],"MO":["MOP",28.88,218.0,579.0],"MX":["MXN",41.0,315.0,839.0],"MY":["MYR",7.99,60.99,164.99],"NG":["NGN",1330.0,10000.0,27000.0],"NL":["EUR",4.09,29.99,79.99],"NO":["NOK",45.0,335.0,899.0],"NZ":["NZD",7.49,59.99,154.99],"OM":["USD",2.79,20.99,54.99],"PA":["USD",1.79,12.99,35.99],"PE":["PEN",5.99,46.99,124.99],"PH":["PHP",64.0,485.0,1300.0],"PK":["PKR",240.0,1850.0,4950.0],"PL":["PLN",13.99,104.99,274.99],"PT":["EUR",3.09,22.99,59.99],"PY":["PYG",5000.0,40000.0,100000.0],"QA":["QAR",13.0,98.0,260.0],"RO":["RON",10.99,79.99,219.99],"RS":["RSD",249.0,1799.0,4799.0],"RU":["RUB",149.0,1190.0,4599.0],"SA":["SAR",11.99,86.99,234.99],"SE":["SEK",47.0,355.0,949.0],"SG":["SGD",4.99,37.99,99.99],"SI":["EUR",3.09,22.99,59.99],"SK":["EUR",3.09,22.99,59.99],"SM":["EUR",3.39,24.99,64.99],"SN":["XOF",650.0,4900.0,13000.0],"SV":["USD",0.89,6.49,17.99],"TC":["USD",3.99,29.99,79.99],"TH":["THB",65.0,500.0,1325.0],"TR":["TRY",109.99,829.99,2219.99],"TW":["TWD",93.0,700.0,1870.0],"TZ":["TZS",2900.0,22000.0,58000.0],"UA":["UAH",94.99,729.99,1949.99],"US":["USD",3.99,29.99,79.99],"UZ":["UZS",12000.0,90970.0,243000.0],"VA":["EUR",3.39,24.99,64.99],"VG":["USD",3.99,29.99,79.99],"VN":["VND",23000.0,176000.0,470000.0],"ZA":["ZAR",35.99,274.99,729.99]};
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
    en: { best: 'best value', m: 'Monthly', y: 'Yearly', t: 'Team (yearly)', pm: '/ mo', py: '/ yr', for: 'Prices for', note: 'Final price is shown in your app store and may differ slightly. Cancel anytime in one tap.' },
    de: { best: 'am günstigsten', m: 'Monatlich', y: 'Jährlich', t: 'Team (jährlich)', pm: '/ Monat', py: '/ Jahr', for: 'Preise für', note: 'Der Endpreis steht im App Store und kann leicht abweichen. Jederzeit mit einem Tipp kündbar.' },
    fr: { best: 'le plus avantageux', m: 'Mensuel', y: 'Annuel', t: 'Équipe (annuel)', pm: '/ mois', py: '/ an', for: 'Prix pour', note: 'Le prix final s’affiche dans votre boutique et peut légèrement varier. Résiliable à tout moment en un geste.' },
    es: { best: 'la mejor opción', m: 'Mensual', y: 'Anual', t: 'Equipo (anual)', pm: '/ mes', py: '/ año', for: 'Precios para', note: 'El precio final aparece en tu tienda de apps y puede variar ligeramente. Cancela cuando quieras con un toque.' },
    it: { best: 'il più conveniente', m: 'Mensile', y: 'Annuale', t: 'Team (annuale)', pm: '/ mese', py: '/ anno', for: 'Prezzi per', note: 'Il prezzo finale è indicato nello store e può variare leggermente. Annulli quando vuoi con un tocco.' },
    uk: { best: 'найвигідніше', m: 'Місяць', y: 'Рік', t: 'Команда (рік)', pm: '/ міс', py: '/ рік', for: 'Ціни для', note: 'Остаточна ціна — у магазині застосунків, вона може трохи відрізнятися. Скасування будь-коли одним дотиком.' },
    ru: { best: 'выгоднее всего', m: 'Месяц', y: 'Год', t: 'Команда (год)', pm: '/ мес', py: '/ год', for: 'Цены для', note: 'Итоговая цена — в магазине приложений, она может немного отличаться. Отмена в любой момент в одно касание.' },
    he: { best: 'הכי משתלם', m: 'חודשי', y: 'שנתי', t: 'צוות (שנתי)', pm: '/ חודש', py: '/ שנה', for: 'מחירים עבור', note: 'המחיר הסופי מופיע בחנות האפליקציות ועשוי להשתנות מעט. ביטול בכל רגע בלחיצה אחת.' },
    ar: { best: 'الأوفر', m: 'شهري', y: 'سنوي', t: 'الفريق (سنوي)', pm: '/ شهر', py: '/ سنة', for: 'الأسعار لـ', note: 'السعر النهائي يظهر في متجر التطبيقات وقد يختلف قليلًا. الإلغاء في أي وقت بنقرة واحدة.' }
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
    // Год выгоднее месяца: процент считаем по ценам страны (в большинстве стран 37%, как в приложении)
    var save = Math.round((1 - p[2] / (p[1] * 12)) * 100);
    if (save >= 10) {
      var yr = box.lastChild; yr.classList.add('best');
      var sv = document.createElement('span'); sv.className = 'save';
      sv.textContent = '\u2212' + save + '% \u00b7 ' + t.best; yr.firstChild.appendChild(sv);
    }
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
