import { escapeHtml as e, secureLink } from './layout.mjs';
import { icon } from './visuals.mjs';

const mediaVariants = ['rings', 'grid', 'steps', 'lattice'];

export function projectMedia(project, id) {
  return project.media.find(item => item.id === id);
}

export function projectArtwork(ctx, project) {
  return ctx.asset(`assets/icons/project-${project.slug}.svg`);
}

export function projectCover(ctx, project, { gallery = false, eager = false } = {}) {
  const slot = projectMedia(project, project.cover);
  const source = ctx.asset(slot.path);
  const art = projectArtwork(ctx, project);
  const optimized = eager ? ' fetchpriority="high"' : ' loading="lazy"';
  const fallback = art
    ? `<img class="artwork" src="${art}" alt=""${source ? ' loading="lazy"' : optimized} decoding="async">`
    : '';
  const photo = source ? `<img class="media-image" src="${source}" alt="${e(slot.alt)}" data-media-image${optimized} decoding="async">` : '';
  const content = `${fallback}<span class="media-badge">Concept artwork</span>${photo}`;
  const className = `project-visual project-visual--${project.slug}${source ? ' has-media' : ''}`;
  if (gallery && source) {
    return galleryLink({ source, className, slot, content });
  }
  return `<div class="${className}">${content}</div>`;
}

function galleryLink({ source, className, slot, content }) {
  return `<a class="${className}" href="${source}" data-gallery-item data-gallery-alt="${e(slot.alt)}" data-gallery-caption="${e(slot.caption || slot.title)}" aria-label="Enlarge ${e(slot.title)}">
    ${content}<span class="media-expand">${icon('expand')}</span>
  </a>`;
}

function illustratedSlot(slot, index, poster) {
  const variant = {
    architecture: 'lattice', code: 'grid', comparison: 'steps', dashboard: 'grid',
    hud: 'grid', interface: 'steps', lesson: 'steps', mobile: 'steps',
  }[slot.variant] || mediaVariants[index % mediaVariants.length];
  return `<span class="media-illustration media-illustration--${variant}" aria-hidden="true">
    <span class="media-illustration-icon">${icon(slot.kind === 'video' ? 'video' : 'image')}</span>
  </span>
  <span class="media-badge">Concept illustration</span>
  ${poster ? `<img class="media-image media-poster" src="${poster}" alt="" loading="lazy" decoding="async" data-media-image>` : ''}`;
}

function directVideoType(path) {
  const extension = path.match(/\.(mp4|webm)(?:[?#].*)?$/i)?.[1]?.toLowerCase();
  return extension ? `video/${extension}` : '';
}

function videoMarkup(ctx, slot, poster) {
  const candidates = [slot.path, ...(slot.sources || [])];
  const sources = candidates.flatMap(path => {
    const type = directVideoType(path || '');
    const url = type && ctx.asset(path);
    return url ? [{ url, type }] : [];
  });
  const external = secureLink(slot.external);
  const externalType = directVideoType(external);
  if (externalType) sources.push({ url: external, type: externalType });
  const captions = sources.length && ctx.asset(slot.captions);
  const video = sources.length ? `<video controls playsinline preload="none" data-media-video aria-label="${e(slot.title)}"${poster ? ` poster="${poster}"` : ''}>
    ${sources.map(({ url, type }) => `<source src="${e(url)}" type="${type}">`).join('')}
    ${captions ? `<track kind="captions" srclang="en" label="English" src="${captions}">` : ''}
  </video>` : '';
  const link = external && !externalType ? `<a class="text-link media-watch" href="${e(external)}">Watch ${e(slot.title.toLowerCase())} ${icon('external')}</a>` : '';
  return { video, link };
}

export function mediaFigure(ctx, slot, index = 0) {
  const poster = slot.kind === 'video' ? ctx.asset(slot.poster) : '';
  const illustration = illustratedSlot(slot, index, poster);
  let viewport = `<div class="media-viewport">${illustration}</div>`;
  let action = '';
  if (slot.kind === 'video') {
    const { video, link } = videoMarkup(ctx, slot, poster);
    viewport = `<div class="media-viewport">${illustration}${video}</div>`;
    action = link;
  } else {
    const source = ctx.asset(slot.path);
    if (source) {
      const photo = `<img class="media-image" src="${source}" alt="${e(slot.alt)}" loading="lazy" decoding="async" data-media-image>`;
      viewport = galleryLink({ source, className: 'media-viewport has-media', slot, content: illustration + photo });
    }
  }
  return `<figure class="case-media">
    ${viewport}
    <figcaption><strong>${e(slot.title)}</strong>${slot.caption ? `<span>${e(slot.caption)}</span>` : ''}${action}</figcaption>
  </figure>`;
}
