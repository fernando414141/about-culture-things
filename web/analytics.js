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
  var pendingPurchase = null;
  var banner = null;
  var temporaryAnalytics = null;
  var temporaryMarketing = null;
  var locales = {
    en: {title:'Analytics cookies',text:'With your permission, we use Google Analytics to understand visits and bookings. Optional analytics stays off unless you accept.',accept:'Accept analytics',reject:'Reject analytics',settings:'Cookie settings',privacy:'Privacy policy'},
    pt: {title:'Cookies de análise',text:'Com a sua autorização, usamos o Google Analytics para compreender as visitas e reservas. A análise opcional fica desativada até aceitar.',accept:'Aceitar análise',reject:'Rejeitar análise',settings:'Definições de cookies',privacy:'Política de privacidade'},
    es: {title:'Cookies de análisis',text:'Con tu permiso, usamos Google Analytics para comprender las visitas y reservas. El análisis opcional permanece desactivado hasta que aceptes.',accept:'Aceptar análisis',reject:'Rechazar análisis',settings:'Configurar cookies',privacy:'Política de privacidad'}
  };
  var marketingCopy = {
    en:{title:'Cookie preferences',text:'We use optional Google Analytics and Meta Pixel cookies to measure visits and advertising. Your choice does not affect booking.',analytics:'Analytics (Google)',marketing:'Marketing (Meta)',accept:'Accept all',reject:'Reject all',save:'Save preferences'},
    pt:{title:'Preferências de cookies',text:'Usamos cookies opcionais do Google Analytics e Meta Pixel para medir visitas e publicidade. A sua escolha não afeta as reservas.',analytics:'Análise (Google)',marketing:'Marketing (Meta)',accept:'Aceitar tudo',reject:'Rejeitar tudo',save:'Guardar preferências'},
    es:{title:'Preferencias de cookies',text:'Usamos cookies opcionales de Google Analytics y Meta Pixel para medir visitas y publicidad. Tu elección no afecta a las reservas.',analytics:'Análisis (Google)',marketing:'Marketing (Meta)',accept:'Aceptar todo',reject:'Rechazar todo',save:'Guardar preferencias'}
  };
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
  // The loader may run before or after this script (including async pages).
  document.addEventListener('load', function (event) {
    var target = event.target;
    if (target && target.tagName === 'SCRIPT' &&
        /widgets\.bokun\.io\/.*BokunWidgetsLoader\.js/.test(target.src || '')) syncBokunConsent();
  }, true);
  function awaitBokunConsent() {
    if (syncBokunConsent()) return;
    if (!document.querySelector('script[src*="BokunWidgetsLoader.js"]')) return;
    var attempts = 0;
    var timer = window.setInterval(function () {
      if (syncBokunConsent() || ++attempts >= 120) window.clearInterval(timer);
    }, 250);
  }
  window.addEventListener('storage', function (event) {
    if (event.key === CONSENT_KEY || event.key === MARKETING_KEY || event.key === null) syncBokunConsent();
  });
  function startMeta() {
    if (metaLoaded || marketingChoice() !== 'accepted') return;
    // Keep advertising tags off confirmation, administration and test URLs.
    if (!/^(?:\/(?:es|pt))?\/(?:experiences\/(?:sintra-coast|private-sintra|sintra-walk)\/?)?$/.test(location.pathname)) return;
    if (location.search && /[?&](ref|session_id|email|token|sessionId)=/i.test(location.search)) return;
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
    var value = (pathLanguage && pathLanguage[1]) || fromUrl || (selected && selected.value) || (function () { try {return localStorage.getItem('act-lang');} catch (_) {return null;} })() || (navigator.language || 'en').slice(0,2);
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
    if (loaded || getChoice() !== 'accepted') return;
    loaded = true;
    window.gtag('consent', 'update', {
      analytics_storage:'granted', ad_storage:'denied',
      ad_user_data:'denied', ad_personalization:'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', MEASUREMENT_ID);
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
    document.head.appendChild(tag);
    flushPurchase();
  }
  function track(name, params) {
    if (!loaded || getChoice() !== 'accepted') return;
    window.gtag('event', name, params || {});
  }
  function flushPurchase() {
    if (!loaded || !pendingPurchase || getChoice() !== 'accepted') return;
    var sale = pendingPurchase;
    pendingPurchase = null;
    // Prevent refreshes/repeated payment-status checks from duplicating a purchase.
    var key = 'act-ga-purchase-' + sale.transaction_id;
    try { if (sessionStorage.getItem(key)) return; } catch (_) {}
    track('purchase', sale);
    try { sessionStorage.setItem(key, '1'); } catch (_) {}
  }
  function purchase(sale) {
    if (!sale || !sale.transaction_id || !Number.isFinite(Number(sale.value))) return;
    pendingPurchase = {
      transaction_id:String(sale.transaction_id),
      value:Number(sale.value),
      currency:'EUR',
      items:[{item_id:String(sale.tourId || 'tour'), item_name:String(sale.tourName || 'Tour'),quantity:Math.max(1,Number(sale.persons)||1)}]
    };
    flushPurchase();
  }
  function closeBanner() {
    if (banner) { banner.remove(); banner = null; }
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
    closeBanner();
    if (analyticsChoice !== 'accepted') {
      window.gtag('consent', 'update', {
        analytics_storage:'denied', ad_storage:'denied',
        ad_user_data:'denied', ad_personalization:'denied'
      });
    }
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
  function showBanner() {
    closeBanner();
    var t = Object.assign({}, locales[language()], marketingCopy[language()]);
    banner = document.createElement('section');
    banner.className = 'act-cookie-banner';
    banner.setAttribute('role','region');
    banner.setAttribute('aria-label',t.title);
    var body = document.createElement('div');
    body.className = 'act-cookie-body';
    var heading = document.createElement('h2'); heading.textContent = t.title;
    var paragraph = document.createElement('p'); paragraph.textContent = t.text;
    var privacy = document.createElement('a'); privacy.href='/privacy/?lang='+language(); privacy.textContent=t.privacy;
    var choices = document.createElement('div');
    choices.className = 'act-cookie-choices';
    function option(label, checked) {
      var wrapper = document.createElement('label');
      var input = document.createElement('input'); input.type='checkbox'; input.checked=checked;
      wrapper.append(input, document.createTextNode(label)); choices.appendChild(wrapper);
      return input;
    }
    var analytics = option(t.analytics, getChoice() === 'accepted');
    var marketing = option(t.marketing, marketingChoice() === 'accepted');
    body.append(heading,paragraph,choices,privacy);
    var actions = document.createElement('div'); actions.className='act-cookie-actions';
    var reject = document.createElement('button');reject.type='button';reject.className='act-cookie-reject';reject.textContent=t.reject;
    var accept = document.createElement('button');accept.type='button';accept.className='act-cookie-accept';accept.textContent=t.accept;
    var save = document.createElement('button');save.type='button';save.className='act-cookie-reject';save.textContent=t.save;
    reject.addEventListener('click',function(){choose('rejected','rejected');});
    accept.addEventListener('click',function(){choose('accepted','accepted');});
    save.addEventListener('click',function(){choose(analytics.checked?'accepted':'rejected',marketing.checked?'accepted':'rejected');});
    actions.append(reject,accept,save);
    banner.append(body,actions);
    document.body.appendChild(banner);
  }
  function addSettingsLink() {
    var footer = document.querySelector('body > footer') || document.querySelector('footer');
    if (!footer || footer.querySelector('[data-cookie-settings]')) return;
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'act-cookie-settings';
    button.setAttribute('data-cookie-settings','');
    button.textContent = locales[language()].settings;
    button.addEventListener('click',showBanner);
    footer.appendChild(button);
    window.addEventListener('act:language-changed',function(){
      button.textContent=locales[language()].settings;
      if (banner) showBanner();
    });
    var legal = document.getElementById('legal-language');
    if (legal) legal.addEventListener('change',function(){button.textContent=locales[language()].settings;if (banner) showBanner();});
  }
  window.ACT_ANALYTICS = {track:track,purchase:purchase,openPreferences:showBanner};
  document.addEventListener('click',function(event) {
    var opener = event.target.closest('[data-open-tour]');
    if (opener) track('select_item',{item_list_name:'Website tours',items:[{item_id:opener.dataset.openTour}]});
    var bookButton = event.target.closest('a.button[href="#tours"],a.button[href="#booking"],a.mobile-cta[href="#tours"],a.mobile-cta[href="#booking"],[data-jump-booking]');
    if (bookButton) track('booking_cta_click',{page_path:location.pathname,cta_type:bookButton.hasAttribute('data-jump-booking')||bookButton.getAttribute('href')==='#booking'?'booking_calendar':'browse_tours'});
    var outbound = event.target.closest('a[data-external-booking], .bokun-fallback a');
    if (outbound && metaLoaded && marketingChoice() === 'accepted' && window.fbq) window.fbq('trackCustom','WebsiteBookingClick',{page_path:location.pathname});
    if (outbound) track('external_booking_click',{page_path:location.pathname,tour_id:document.body.dataset.tour||'catalogue'});
    var contact = event.target.closest('a[href^="https://wa.me/"],a[href^="tel:"],a[href^="mailto:"]');
    if (contact) track('contact_click',{page_path:location.pathname,contact_method:contact.href.startsWith('tel:')?'phone':contact.href.startsWith('mailto:')?'email':'whatsapp'});
  });
  addSettingsLink();
  awaitBokunConsent();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', awaitBokunConsent, {once:true});
  if (getChoice() === 'accepted') startAnalytics();
  startMeta();
  if (getChoice() === null || marketingChoice() === null) showBanner();
})();
