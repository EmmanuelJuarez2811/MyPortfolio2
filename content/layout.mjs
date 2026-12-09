import { icon, monogram } from './visuals.mjs';

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

const e = escapeHtml;
const navigation = [
  ['projects', 'Work'], ['playground', 'Playground'], ['about', 'About'],
  ['experience', 'Experience'], ['leadership', 'Leadership'], ['contact', 'Contact'],
];

export function secureLink(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch {
    return '';
  }
}

export function projectHref(ctx, slug) {
  return `${ctx.prefix}projects/${slug}/`;
}

export function emailHref(person) {
  return `mailto:${person.email}`;
}

export function resumeLink(ctx, classes = 'button button--quiet') {
  const file = ctx.asset(ctx.person.resume);
  return file ? `<a class="${classes}" href="${e(file)}" download>Download resume ${icon('download')}</a>` : '';
}

export function socialLinks(person, classes = 'social-links') {
  return `<ul class="${classes}" aria-label="Social links">
    <li><a href="${e(person.github)}">GitHub ${icon('external')}</a></li>
    <li><a href="${e(person.linkedin)}">LinkedIn ${icon('external')}</a></li>
  </ul>`;
}

function header(ctx) {
  const home = ctx.prefix ? ctx.prefix : '';
  return `<a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header" id="site-header">
    <div class="wrap header-row">
      <a class="wordmark" href="${home}#home" aria-label="${e(ctx.person.displayName)}, home">
        ${monogram()}<span>${e(ctx.person.displayName)}</span>
      </a>
      <nav class="site-nav" id="site-nav" aria-label="Main navigation">
        ${navigation.map(([id, title]) => `<a href="${home}#${id}">${title}</a>`).join('')}
      </nav>
      <div class="header-controls">
        <button class="icon-button theme-toggle" type="button" data-theme-toggle hidden aria-label="Switch to light mode" title="Switch to light mode">
          ${icon('sun', 'sun-icon')}${icon('moon', 'moon-icon')}
        </button>
        <button class="icon-button menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open navigation">
          ${icon('menu', 'menu-icon')}${icon('close', 'menu-close-icon')}
        </button>
      </div>
    </div>
  </header>`;
}

export function footer(ctx) {
  const home = ctx.prefix ? ctx.prefix : '';
  return `<footer class="site-footer">
    <div class="wrap footer-row">
      <a class="wordmark" href="${home}#home" aria-label="${e(ctx.person.name)}, home">${monogram()}<span>${e(ctx.person.name)}</span></a>
      <span class="footer-location">${e(ctx.person.location)}</span>
      <a class="back-top" href="#main">Back to top ${icon('arrow-up')}</a>
    </div>
  </footer>`;
}

export function galleryDialog() {
  return `<dialog class="lightbox" id="portfolio-gallery" aria-labelledby="gallery-caption">
    <div class="lightbox-frame">
      <button type="button" class="icon-button lightbox-close" data-gallery-close aria-label="Close image gallery" autofocus>${icon('close')}</button>
      <figure>
        <img alt="" hidden>
        <figcaption id="gallery-caption" aria-live="polite"></figcaption>
      </figure>
      <div class="lightbox-controls">
        <button type="button" class="icon-button" data-gallery-previous aria-label="Previous image">${icon('arrow-left')}</button>
        <span data-gallery-count></span>
        <button type="button" class="icon-button" data-gallery-next aria-label="Next image">${icon('arrow')}</button>
      </div>
    </div>
  </dialog>`;
}

export function page(ctx, { title, description, route = '', body, type = 'website', bodyClasses = '' }) {
  const canonical = new URL(route, ctx.person.website).href;
  const socialImage = new URL('assets/icons/social.png', ctx.person.website).href;
  const fullTitle = title || `${ctx.person.displayName} | ${ctx.person.role}`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${e(description)}">
  <meta name="theme-color" content="#101113">
  <meta name="color-scheme" content="dark light">
  <title>${e(fullTitle)}</title>
  <link rel="canonical" href="${e(canonical)}">
  <meta property="og:locale" content="en_US">
  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="${e(ctx.person.displayName)}">
  <meta property="og:title" content="${e(fullTitle)}">
  <meta property="og:description" content="${e(description)}">
  <meta property="og:url" content="${e(canonical)}">
  <meta property="og:image" content="${e(socialImage)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${e(ctx.person.displayName)}’s LJ monogram on a lime-on-charcoal wireframe">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${e(fullTitle)}">
  <meta name="twitter:description" content="${e(description)}">
  <meta name="twitter:image" content="${e(socialImage)}">
  <link rel="icon" href="${ctx.asset('assets/icons/lj.svg')}" type="image/svg+xml">
  <script src="${ctx.prefix}scripts/theme.js"></script>
  <link rel="preload" href="${ctx.asset('assets/fonts/space-grotesk.woff2')}" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${ctx.prefix}index.css">
  ${type === 'article' ? `<link rel="stylesheet" href="${ctx.prefix}styles/cases.css">` : ''}
  <link rel="stylesheet" href="${ctx.prefix}styles/experiments.css">
  <script type="module" src="${ctx.prefix}scripts/site.js"></script>
</head>
<body class="${e(bodyClasses)}">
  ${header(ctx)}
  ${body}
  ${footer(ctx)}
  ${galleryDialog()}
</body>
</html>
`;
}
