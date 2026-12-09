import { initExperiments } from './experiments.js';

const lightTheme = 'light';
const themeStorageKey = 'luis-portfolio-theme';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function initTheme() {
  const root = document.documentElement;
  const button = document.querySelector('[data-theme-toggle]');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let transitionTimer;

  function updateLabel() {
    const light = root.dataset.theme === lightTheme;
    const description = light ? 'Switch to dark mode' : 'Switch to light mode';
    button.setAttribute('aria-label', description);
    button.title = description;
    themeColor.content = light ? '#f4f3ec' : '#101113';
  }

  updateLabel();
  button.hidden = false;
  button.addEventListener('click', () => {
    const next = root.dataset.theme === lightTheme ? 'dark' : lightTheme;
    if (!reducedMotion.matches) {
      root.classList.add('theme-changing');
      clearTimeout(transitionTimer);
      transitionTimer = setTimeout(() => root.classList.remove('theme-changing'), 280);
    }
    root.dataset.theme = next;
    updateLabel();
    try {
      localStorage.setItem(themeStorageKey, next);
    } catch {
      // Switching still works for the current page.
    }
  });
}

function initNavigation() {
  const header = document.querySelector('.site-header');
  const nav = document.querySelector('.site-nav');
  const menu = document.querySelector('.menu-toggle');
  const mobile = matchMedia('(max-width: 46rem)');
  const links = Array.from(nav.querySelectorAll('a'));
  const pages = links.map(link => document.getElementById(link.hash.slice(1)));

  function setMenu(open, returnFocus = false) {
    nav.classList.toggle('is-open', open);
    nav.inert = mobile.matches && !open;
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    if (open) links[0].focus({ preventScroll: true });
    if (returnFocus) menu.focus();
  }

  setMenu(false);
  document.documentElement.classList.add('js');
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
  mobile.addEventListener('change', () => setMenu(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') setMenu(false, true);
  });
  document.addEventListener('pointerdown', event => {
    if (!header.contains(event.target) && menu.getAttribute('aria-expanded') === 'true') setMenu(false);
  });
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !mobile.matches || menu.getAttribute('aria-expanded') !== 'true') return;
    setMenu(false);
    if (link.pathname === location.pathname && link.hash) {
      const section = document.getElementById(link.hash.slice(1));
      if (section) {
        section.setAttribute('tabindex', '-1');
        section.focus({ preventScroll: true });
      }
    }
  });

  let currentLink;
  function markCurrent(link) {
    if (link === currentLink) return;
    currentLink?.removeAttribute('aria-current');
    link?.setAttribute('aria-current', 'location');
    currentLink = link;
  }

  if (pages.every(page => !page)) {
    markCurrent(links[0]);
    return;
  }

  let frame = 0;
  function updateCurrent() {
    const marker = Math.min(innerHeight * .36, 250);
    let active = -1;
    pages.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= marker) active = index;
    });
    if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 3) {
      active = pages.length - 1;
    }
    markCurrent(links[active]);
    frame = 0;
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(updateCurrent);
  }

  updateCurrent();
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
}

function initReveals() {
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('[data-reveal]').forEach(element => {
    if (element.getBoundingClientRect().top < innerHeight + 20) return;
    element.classList.add('reveal-ready');
    observer.observe(element);
  });
  reducedMotion.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    document.querySelectorAll('.reveal-ready').forEach(element => element.classList.remove('reveal-ready'));
  });
}

function initHeroField() {
  const study = document.querySelector('[data-hero-field]');
  if (!study) return;

  const reset = () => {
    study.style.removeProperty('--field-x');
    study.style.removeProperty('--field-y');
  };

  study.addEventListener('pointermove', event => {
    if (reducedMotion.matches || event.pointerType === 'touch') return;
    const bounds = study.getBoundingClientRect();
    study.style.setProperty('--field-x', `${(event.clientX - bounds.left - bounds.width / 2) * .045}px`);
    study.style.setProperty('--field-y', `${(event.clientY - bounds.top - bounds.height / 2) * .044}px`);
  }, { passive: true });
  study.addEventListener('pointerleave', reset);
}

function initMediaFallbacks() {
  document.querySelectorAll('[data-media-image]').forEach(image => {
    function showFallback() {
      image.hidden = true;
      const opener = image.closest('[data-gallery-item]');
      if (!opener) return;
      opener.removeAttribute('href');
      opener.removeAttribute('aria-label');
      opener.removeAttribute('data-gallery-item');
      opener.querySelector('.media-expand').hidden = true;
    }
    image.addEventListener('error', showFallback);
    if (image.complete && !image.naturalWidth) showFallback();
  });
  document.querySelectorAll('[data-media-video]').forEach(video => {
    video.addEventListener('error', () => { video.hidden = true; });
    const sources = video.querySelectorAll('source');
    let unavailable = 0;
    for (const source of sources) {
      source.addEventListener('error', () => {
        unavailable += 1;
        if (unavailable === sources.length) video.hidden = true;
      }, { once: true });
    }
  });
}

function initGallery() {
  const gallery = document.querySelector('.lightbox');
  if (!gallery?.showModal) return;
  const image = gallery.querySelector('img');
  const caption = gallery.querySelector('figcaption');
  const count = gallery.querySelector('[data-gallery-count]');
  const close = gallery.querySelector('[data-gallery-close]');
  const next = gallery.querySelector('[data-gallery-next]');
  const previous = gallery.querySelector('[data-gallery-previous]');
  let items = [];
  let active = 0;
  let opener;

  function show(index) {
    active = (index + items.length) % items.length;
    const item = items[active];
    image.hidden = false;
    image.alt = item.dataset.galleryAlt;
    image.src = item.href;
    caption.textContent = item.dataset.galleryCaption;
    count.textContent = `${active + 1} / ${items.length}`;
    next.hidden = previous.hidden = items.length < 2;
  }

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const trigger = event.target.closest('[data-gallery-item]');
    if (!trigger) return;
    items = [...document.querySelectorAll('[data-gallery-item]')];
    opener = trigger;
    event.preventDefault();
    show(items.indexOf(trigger));
    gallery.showModal();
    close.focus();
  });

  close.addEventListener('click', () => gallery.close());
  previous.addEventListener('click', () => show(active - 1));
  next.addEventListener('click', () => show(active + 1));
  gallery.addEventListener('click', event => {
    if (event.target === gallery) gallery.close();
  });
  gallery.addEventListener('close', () => {
    image.hidden = true;
    image.removeAttribute('src');
    opener?.focus({ preventScroll: true });
  });
  image.addEventListener('error', () => {
    image.hidden = true;
    caption.textContent = 'This image is unavailable.';
  });
  gallery.addEventListener('keydown', event => {
    if (items.length < 2) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(active + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
}

initTheme();
initNavigation();
initReveals();
initHeroField();
initMediaFallbacks();
initGallery();
initExperiments();
