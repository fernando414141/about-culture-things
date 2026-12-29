// Consent-first Google Analytics 4 and Meta Pixel (independent opt-in).
// Analytics is never downloaded before the visitor opts in.
(function () {
  'use strict';
  var MEASUREMENT_ID = 'G-KKWYQK2LQM';
  var CONSENT_KEY = 'act-analytics-consent-v1';
  var MARKETING_KEY = 'act-marketing-consent-v1';
  var META_ID = '1108476268680684';
  var metaLoaded = false;
  var loaded = false;
  var banner = null;
  var temporaryAnalytics = null;
  var temporaryMarketing = null;
  var locales = {
    en: {title:'Cookie preferences',text:'We use optional cookies to improve our website and measure advertising.',accept:'Accept all',reject:'Reject all',preferences:'Preferences',settings:'Cookie preferences',privacy:'Privacy policy',analytics:'Analytics (Google Analytics)',marketing:'Advertising (Meta Pixel)',save:'Save preferences',close:'Close'},
    pt: {title:'Preferências de cookies',text:'Usamos cookies opcionais para melhorar o site e medir a publicidade.',accept:'Aceitar tudo',reject:'Rejeitar tudo',preferences:'Preferências',settings:'Preferências de cookies',privacy:'Política de privacidade',analytics:'Análise (Google Analytics)',marketing:'Publicidade (Meta Pixel)',save:'Guardar preferências',close:'Fechar'},
    es: {title:'Preferencias de cookies',text:'Usamos cookies opcionales para mejorar la web y medir la publicidad.',accept:'Aceptar todo',reject:'Rechazar todo',preferences:'Preferencias',settings:'Preferencias de cookies',privacy:'Política de privacidad',analytics:'Análisis (Google Analytics)',marketing:'Publicidad (Meta Pixel)',save:'Guardar preferencias',close:'Cerrar'}
  };
  var preferenceDialog;
  var sensitiveQuery = /[?&](ref|session_id|email|token|sessionId)=/i.test(location.search);
  var privatePage = /^\/(?:thank-you|admin|test)(?:\/|$)/.test(location.pathname);
  function marketingChoice() {
    try { return localStorage.getItem(MARKETING_KEY); } catch (_) { return temporaryMarketing; }
  }
  // Bókun exposes one tracking switch for analytics and advertising.
  // Require both opt-ins so neither independent preference is overridden.
  function syncBokunConsent() {
    var widgets = window.BokunWidgets;
    if (!widgets || typeof widgets.setTrackingEnabled !== 'function') return false;
    try {
      widgets.setTrackingEnabled(getChoice() === 'accepted' && marketingChoice() === 'accepted');
      return true;
    } catch (_) { return false; }
  }
  // The Bókun loader fetches a second script that exposes the consent API.
  document.addEventListener('load', function (event) {
    var target = event.target;
    if (target && target.tagName === 'SCRIPT' &&
        /^https:\/\/(widgets|static)\.bokun\.io\/.*BokunWidgets/.test(target.src || '')) syncBokunConsent();
  }, true);
  window.addEventListener('storage', function (event) {
    if (![CONSENT_KEY, MARKETING_KEY, null].includes(event.key)) return;
    syncBokunConsent();
    if ((loaded && getChoice() !== 'accepted') ||
        (metaLoaded && marketingChoice() !== 'accepted')) location.reload();
  });
  function startMeta() {
    if (metaLoaded || marketingChoice() !== 'accepted') return;
    // Keep advertising tags off confirmation, administration and test URLs.
    if (!/^(?:\/(?:es|pt))?\/(?:experiences\/(?:sintra-coast|private-sintra|sintra-walk)\/?)?$/.test(location.pathname)) return;
    if (sensitiveQuery) return;
    if (window.fbq) return; // Avoid reinitialising an existing pixel.
    metaLoaded = true;
    var fbq = window.fbq = function () {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
      else fbq.queue.push(arguments);
    };
    window._fbq = window._fbq || fbq;
    fbq.push = fbq; fbq.loaded = true; fbq.version = '2.0'; fbq.queue = [];
    fbq('consent', 'grant');
    fbq('init', META_ID);
    fbq('set', 'autoConfig', false, META_ID);
    fbq('track', 'PageView');
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(tag);
    // Bókun owns events within its booking widget. Never infer Purchase from a click.
  }
  function getChoice() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (_) { return temporaryAnalytics; }
  }
  function language() {
    var fromUrl = new URLSearchParams(location.search).get('lang');
    var selected = document.getElementById('language') || document.getElementById('legal-language');
    var pathLanguage = location.pathname.match(/^\/(es|pt)(?:\/|$)/);
    var pageLanguage = document.body?.classList?.contains('visitor') && document.documentElement?.lang?.slice(0,2);
    var value = pageLanguage || (pathLanguage && pathLanguage[1]) || (selected && selected.value) || fromUrl || (function () { try {return localStorage.getItem('act-lang');} catch (_) {return null;} })() || (navigator.language || 'en').slice(0,2);
    return locales[value] ? value : 'en';
  }
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  // Set all four consent fields before any tag or measurement command.
  window.gtag('consent', 'default', {
    analytics_storage:'denied', ad_storage:'denied',
    ad_user_data:'denied', ad_personalization:'denied'
  });
  function startAnalytics() {
    if (loaded || privatePage || sensitiveQuery || getChoice() !== 'accepted') return;
    loaded = true;
    window.gtag('consent', 'update', {
      analytics_storage:'granted', ad_storage:'denied',
      ad_user_data:'denied', ad_personalization:'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', MEASUREMENT_ID, {allow_google_signals:false, allow_ad_personalization_signals:false});
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
    document.head.appendChild(tag);
  }
  function track(name, params) {
    if (!loaded || getChoice() !== 'accepted') return;
    window.gtag('event', name, params || {});
  }
  function closeBanner() {
    if (banner) { banner.remove(); banner = null; }
  }
  function clearWithdrawnCookies(analyticsChoice, metaChoice) {
    for (var entry of document.cookie.split(';')) {
      var name = entry.trim().split('=')[0];
      var analytics = /^_ga(?:_|$)/.test(name) && analyticsChoice !== 'accepted';
      var marketing = /^_fb[cp]$/.test(name) && metaChoice !== 'accepted';
      if (!analytics && !marketing) continue;
      document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax';
      if (/(^|\.)aboutculturethings\.com$/.test(location.hostname)) {
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=aboutculturethings.com; SameSite=Lax; Secure';
      }
    }
  }
  function choose(analyticsChoice, metaChoice) {
    var previouslyAccepted = getChoice() === 'accepted';
    var previouslyMarketing = marketingChoice() === 'accepted';
    try {
      localStorage.setItem(CONSENT_KEY, analyticsChoice);
      localStorage.setItem(MARKETING_KEY, metaChoice);
    } catch (_) {
      temporaryAnalytics = analyticsChoice;
      temporaryMarketing = metaChoice;
    }
    syncBokunConsent();
    if (banner && banner.contains(document.activeElement)) {
      var heading = document.querySelector('#tour-heading, #booking-heading') || document.querySelector('main h1');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({preventScroll:true});
      }
    }
    closeBanner();
    if (preferenceDialog) preferenceDialog.close();
    if (analyticsChoice !== 'accepted') {
      window.gtag('consent', 'update', {
        analytics_storage:'denied', ad_storage:'denied',
        ad_user_data:'denied', ad_personalization:'denied'
      });
    }
    clearWithdrawnCookies(analyticsChoice, metaChoice);
    if (previouslyMarketing && metaChoice !== 'accepted' && metaLoaded && window.fbq) {
      window.fbq('consent', 'revoke');
    }
    if ((previouslyAccepted && analyticsChoice !== 'accepted') ||
        (previouslyMarketing && metaChoice !== 'accepted')) {
      // Unload optional scripts after consent is withdrawn.
      location.reload();
      return;
    }
    startAnalytics();
    startMeta();
  }
  function control(label, action) {
    var button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', action);
    return button;
  }
  function showBanner() {
    closeBanner();
    var t = locales[language()];
    banner = document.createElement('section');
    banner.className = 'act-cookie-banner';
    banner.setAttribute('aria-label', t.title);
    var paragraph = document.createElement('p');
    paragraph.textContent = t.text;
    var actions = document.createElement('div');
    actions.className = 'act-cookie-actions';
    var preferences = control(t.preferences, openPreferences);
    preferences.className = 'act-cookie-link';
    actions.append(
      control(t.reject, function () { choose('rejected', 'rejected'); }),
      control(t.accept, function () { choose('accepted', 'accepted'); }),
      preferences
    );
    banner.append(paragraph, actions);
    var sectionHeading = document.querySelector('#tour-heading, #booking-heading');
    var main = document.querySelector('main');
    if (sectionHeading) sectionHeading.insertAdjacentElement('afterend', banner);
    else if (main) main.insertAdjacentElement('beforebegin', banner);
    else document.body.appendChild(banner);
  }
  function openPreferences() {
    if (preferenceDialog) return;
    var t = locales[language()];
    var dialog = preferenceDialog = document.createElement('dialog');
    dialog.className = 'act-cookie-dialog';
    dialog.setAttribute('aria-labelledby', 'cookie-preferences-title');
    var heading = document.createElement('h2');
    heading.id = 'cookie-preferences-title';
    heading.textContent = t.title;
    var choices = document.createElement('div');
    choices.className = 'act-cookie-choices';
    function option(label, checked) {
      var wrapper = document.createElement('label');
      var input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = checked;
      wrapper.append(input, document.createTextNode(label));
      choices.appendChild(wrapper);
      return input;
    }
    var analytics = option(t.analytics, getChoice() === 'accepted');
    var marketing = option(t.marketing, marketingChoice() === 'accepted');
    var privacy = document.createElement('a');
    privacy.href = '/privacy/?lang=' + language();
    privacy.textContent = t.privacy;
    var actions = document.createElement('div');
    actions.className = 'act-cookie-actions';
    var save = control(t.save, function () {
      choose(analytics.checked ? 'accepted' : 'rejected', marketing.checked ? 'accepted' : 'rejected');
    });
    actions.append(save, control(t.close, function () { dialog.close(); }));
    dialog.append(heading, choices, privacy, actions);
    dialog.addEventListener('close', function () {
      dialog.remove();
      preferenceDialog = null;
    }, {once:true});
    document.body.appendChild(dialog);
    dialog.showModal();
  }
  function addSettingsLink() {
    var footer = document.querySelector('body > footer') || document.querySelector('footer');
    if (!footer || footer.querySelector('[data-cookie-settings]')) return;
    var button = control(locales[language()].settings, openPreferences);
    button.className = 'act-cookie-settings';
    button.setAttribute('data-cookie-settings','');
    (footer.querySelector('[data-cookie-slot]') || footer).appendChild(button);
    var legal = document.getElementById('legal-language');
    if (legal) legal.addEventListener('change', function () {
      button.textContent = locales[language()].settings;
      if (banner) showBanner();
    });
  }
  window.ACT_ANALYTICS = {track:track,openPreferences:openPreferences};
  document.addEventListener('click',function(event) {
    var opener = event.target.closest('[data-open-tour]');
    if (opener) track('select_item',{item_list_name:'Website tours',items:[{item_id:opener.dataset.openTour}]});
    var bookButton = event.target.closest('a.button[href="#tours"],a.button[href="#booking"],a.mobile-cta[href="#tours"],a.mobile-cta[href="#booking"],[data-jump-booking]');
    if (bookButton) track('booking_cta_click',{page_path:location.pathname,cta_type:bookButton.hasAttribute('data-jump-booking')||bookButton.getAttribute('href')==='#booking'?'booking_calendar':'browse_tours'});
    var outbound = event.target.closest('a[data-external-booking], .bokun-fallback a');
    if (outbound && metaLoaded && marketingChoice() === 'accepted' && window.fbq) window.fbq('trackCustom','WebsiteBookingClick',{page_path:location.pathname});
    if (outbound) track('booking_handoff',{page_path:location.pathname,tour_id:document.body.dataset.tour||'catalogue'});
    var share = event.target.closest('a[data-share]');
    if (share) track('share',{method:'whatsapp',content_type:'website',item_id:location.pathname});
    var contact = !share && event.target.closest('a[href^="https://wa.me/"],a[href^="tel:"],a[href^="mailto:"]');
    if (contact) track('contact_click',{page_path:location.pathname,contact_method:contact.href.startsWith('tel:')?'phone':contact.href.startsWith('mailto:')?'email':'whatsapp'});
  });
  addSettingsLink();
  syncBokunConsent();
  if (getChoice() === 'accepted') startAnalytics();
  startMeta();
  if (getChoice() === null || marketingChoice() === null) showBanner();
})();

