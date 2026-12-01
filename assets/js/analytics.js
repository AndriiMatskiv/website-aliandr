/* Google Tag Manager. Devices on Ukrainian time: loaded at once, with a notice and
   opt-out. Everyone else: loaded only after the visitor accepts. */
(function () {
  'use strict';

  var GTM_ID = 'GTM-KGG6JZ3W';
  var LIVE = location.hostname === 'aliandr.com'; // local previews never send data
  var KEY = 'aliandr-consent';

  var TEXT = {
    en: ['We would like to use Google Analytics cookies to see how the site is used. They are set only if you accept.', 'Accept', 'Decline', 'Cookie settings'],
    uk: ['Ми хотіли б використовувати файли cookie Google Analytics, щоб розуміти, як користуються сайтом. Вони встановлюються лише за вашої згоди.', 'Прийняти', 'Відхилити', 'Налаштування cookie'],
    de: ['Wir möchten Google-Analytics-Cookies verwenden, um zu sehen, wie die Website genutzt wird. Sie werden nur gesetzt, wenn Sie zustimmen.', 'Akzeptieren', 'Ablehnen', 'Cookie-Einstellungen'],
    es: ['Nos gustaría usar cookies de Google Analytics para saber cómo se utiliza el sitio. Solo se instalan si usted acepta.', 'Aceptar', 'Rechazar', 'Configurar cookies'],
    pl: ['Chcielibyśmy używać plików cookie Google Analytics, aby wiedzieć, jak używana jest strona. Są zapisywane tylko za Twoją zgodą.', 'Akceptuję', 'Odrzucam', 'Ustawienia cookie'],
    sv: ['Vi vill använda cookies från Google Analytics för att se hur webbplatsen används. De sätts bara om du godkänner.', 'Godkänn', 'Avvisa', 'Cookie-inställningar']
  };

  var NOTICE = {
    en: ['We use Google Analytics cookies to see how the site is used. You can opt out at any time.', 'OK', 'Opt out'],
    uk: ['Ми використовуємо файли cookie Google Analytics, щоб розуміти, як користуються сайтом. Ви можете відмовитися будь-коли.', 'Гаразд', 'Відмовитися'],
    de: ['Wir verwenden Google-Analytics-Cookies, um zu sehen, wie die Website genutzt wird. Sie können jederzeit widersprechen.', 'OK', 'Widersprechen'],
    es: ['Usamos cookies de Google Analytics para saber cómo se utiliza el sitio. Puede desactivarlas en cualquier momento.', 'De acuerdo', 'Desactivar'],
    pl: ['Używamy plików cookie Google Analytics, aby wiedzieć, jak używana jest strona. Możesz zrezygnować w każdej chwili.', 'OK', 'Rezygnuję'],
    sv: ['Vi använder cookies från Google Analytics för att se hur webbplatsen används. Du kan välja bort dem när som helst.', 'OK', 'Välj bort']
  };

  var choice = null;
  var canRemember = false;
  try {
    choice = localStorage.getItem(KEY);
    localStorage.setItem(KEY + '-test', '1');
    localStorage.removeItem(KEY + '-test');
    canRemember = true;
  } catch (e) { /* storage blocked */ }
  if (choice !== 'yes' && choice !== 'no') choice = null;

  var zone = '';
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { /* unknown: ask first */ }
  // Ask first if an opt-out could not be remembered or the browser signals "do not track"
  var optOut = /^Europe\/(Kyiv|Kiev|Uzhgorod|Zaporozhye)$/.test(zone) && canRemember &&
    !navigator.globalPrivacyControl && navigator.doNotTrack !== '1';
  var loaded = false;

  function gtag() { window.dataLayer.push(arguments); }

  function load() {
    if (loaded || !LIVE) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    // The ad_* signals stay denied: this also keeps Google from using the
    // emails and phone numbers the container is set to detect automatically.
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('js', new Date());
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(s);
  }

  function track(name, params) { if (loaded) gtag('event', name, params || {}); }

  function clearCookies() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) return;
      ['', '; domain=' + location.hostname, '; domain=.' + location.hostname].forEach(function (d) {
        document.cookie = name + '=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT' + d;
      });
    });
  }

  /* ---------- Banner ---------- */
  var bar = document.createElement('div');
  bar.className = 'consent';
  bar.setAttribute('role', 'region');
  bar.innerHTML = '<p></p><div class="consent-actions">' +
    '<button type="button" class="btn consent-btn" data-choice="yes"></button>' +
    '<button type="button" class="btn consent-btn" data-choice="no"></button></div>';
  bar.hidden = choice !== null;

  var settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'consent-settings';

  function render() {
    var lang = document.documentElement.lang;
    var ask = TEXT[lang] || TEXT.en;
    var t = optOut ? (NOTICE[lang] || NOTICE.en) : ask;
    bar.setAttribute('aria-label', ask[3]);
    bar.querySelector('p').textContent = t[0];
    bar.querySelector('[data-choice="yes"]').textContent = t[1];
    bar.querySelector('[data-choice="no"]').textContent = t[2];
    settings.textContent = ask[3];
  }

  bar.addEventListener('click', function (e) {
    var b = e.target.closest('[data-choice]');
    if (!b) return;
    choice = b.getAttribute('data-choice');
    try { localStorage.setItem(KEY, choice); } catch (err) { /* storage blocked */ }
    bar.hidden = true;
    if (choice === 'yes') {
      load();
    } else {
      clearCookies();
      if (loaded) location.reload(); // stops the scripts already running
    }
  });
  settings.addEventListener('click', function () {
    bar.hidden = false;
    bar.querySelector('button').focus();
  });

  render();
  document.body.appendChild(bar);
  var footer = document.querySelector('.footer-bottom');
  if (footer) footer.appendChild(settings);
  if (choice === 'yes' || (choice === null && optOut)) load();
  else if (choice === 'no') clearCookies();

  new MutationObserver(function () {
    render();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  /* ---------- Events (never any form contents) ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a, [data-lang]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('tel:') === 0) track('phone_click');
    else if (href.indexOf('mailto:') === 0) track('email_click');
    else if (/#contact$/.test(href) && a.classList.contains('btn')) track('quote_click');
    else if (a.hasAttribute('data-lang')) track('language_change', { site_language: a.getAttribute('data-lang') });
  });
  var form = document.getElementById('quote-form');
  if (form) form.addEventListener('submit', function () {
    // main.js validates first; the form only opens an email app, so this is an attempt
    if (form.querySelector('.form-status.is-ok')) track('quote_attempt');
  });
})();
