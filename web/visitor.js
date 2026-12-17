'use strict';

const switcher = document.querySelector('.language');
if (switcher) {
  try {
    localStorage.setItem('act-lang', document.documentElement.lang.slice(0, 2));
  } catch (_) {}

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && switcher.open) {
      switcher.open = false;
      switcher.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!switcher.contains(event.target)) switcher.open = false;
  });
} else {
  try {
    const saved = localStorage.getItem('act-lang');
    if (['pt', 'es'].includes(saved)) {
      for (const link of document.querySelectorAll('[data-localized-link]')) {
        link.href = '/' + saved + link.pathname + link.hash;
      }
    }
  } catch (_) {}
}

const masthead = document.querySelector('.landing .masthead');
if (masthead) {
  const updateHeader = () => masthead.classList.toggle('is-scrolled', window.scrollY > 24);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}
const video = document.querySelector('.hero-video');
if (video) {
  const button = document.querySelector('.video-toggle');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = matchMedia('(max-width: 700px) and (orientation: portrait)');
  const data = matchMedia('(prefers-reduced-data: reduce)');
  const saveData = () => data.matches || navigator.connection?.saveData;
  let visible = true;
  let manuallyPaused = false;

  function play() {
    if (motion.matches || saveData() || manuallyPaused || !visible || document.hidden) return;
    if (!video.src) {
      video.hidden = false;
      video.muted = true;
      const slowConnection = ['slow-2g', '2g', '3g'].includes(navigator.connection?.effectiveType);
      video.src = portrait.matches && (slowConnection || window.devicePixelRatio <= 1) ? video.dataset.mobileSrc : video.dataset.src;
    }
    video.play().catch(() => {});
  }

  video.addEventListener('playing', () => {
    video.classList.add('is-started');
    button.hidden = false;
    button.dataset.playing = 'true';
    button.setAttribute('aria-label', button.dataset.pause);
  });
  video.addEventListener('pause', () => {
    button.dataset.playing = 'false';
    button.setAttribute('aria-label', button.dataset.play);
  });
  video.addEventListener('error', () => {
    video.hidden = true;
    button.hidden = true;
  });
  button.addEventListener('click', () => {
    manuallyPaused = !video.paused;
    if (manuallyPaused) video.pause();
    else play();
  });
  function visibilityChanged() {
    if (visible && !document.hidden && !motion.matches && !saveData()) play();
    else video.pause();
  }
  motion.addEventListener('change', visibilityChanged);
  data.addEventListener('change', visibilityChanged);
  navigator.connection?.addEventListener('change', visibilityChanged);
  document.addEventListener('visibilitychange', visibilityChanged);
  window.addEventListener('load', () => {
    if (!('IntersectionObserver' in window)) { play(); return; }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visibilityChanged();
    });
    observer.observe(video.closest('.hero'));
  }, { once: true });
}

const calendar = document.querySelector('[data-calendar]');
if (calendar) {
  const fallback = document.querySelector('[data-calendar-fallback]');
  const status = document.querySelector('[data-calendar-status]');
  const link = fallback.querySelector('a');
  const source = new URL(link.href);
  const channel = source.pathname.split('/')[2];

  function loadCalendar() {
    // The calendar is part of the checkout, independently of optional advertising.
    calendar.classList.add('bokunWidget');
    calendar.dataset.src = source.href;
    fallback.hidden = true;
    status.hidden = false;

    const loader = document.createElement('script');
    loader.async = true;
    loader.src = source.origin + '/assets/javascripts/apps/build/BokunWidgetsLoader.js?bookingChannelUUID=' + channel;
    const timeout = setTimeout(showFallback, 10000);
    const observer = new MutationObserver(() => {
      const frame = calendar.querySelector('iframe');
      if (frame) frame.title = calendar.dataset.title;
    });
    observer.observe(calendar, { childList: true, subtree: true });

    function onReady(event) {
      const frame = calendar.querySelector('iframe');
      if (event.origin !== source.origin || !frame || event.source !== frame.contentWindow) return;
      // The widget uses iframe-resizer to report its rendered size.
      const size = typeof event.data === 'string' && event.data.match(/^\[iFrameSizer\][^:]+:(\d+):/);
      if (!size || Number(size[1]) < 100) return;
      clearTimeout(timeout);
      window.removeEventListener('message', onReady);
      status.hidden = true;
      fallback.hidden = true;
      window.ACT_ANALYTICS?.track('booking_calendar_ready', {tour_id:source.pathname.split('/').pop()});
    }

    function showFallback() {
      status.hidden = true;
      fallback.hidden = false;
      calendar.replaceChildren();
      calendar.classList.remove('bokunWidget');
      calendar.removeAttribute('data-src');
      observer.disconnect();
      window.removeEventListener('message', onReady);
    }

    window.addEventListener('message', onReady);
    loader.addEventListener('error', () => {
      clearTimeout(timeout);
      showFallback();
    }, { once: true });
    document.head.append(loader);
  }

  if (!('IntersectionObserver' in window)) loadCalendar();
  else {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    loadCalendar();
  }, { rootMargin: '240px' });
  observer.observe(document.getElementById('booking'));
  }
}
