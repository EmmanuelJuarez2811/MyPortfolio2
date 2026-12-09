import { demoMarkup } from './experiments.mjs';
import { metricsList, tagList } from './home.mjs';
import { escapeHtml as e, page, projectHref, secureLink } from './layout.mjs';
import { mediaFigure, projectCover, projectMedia } from './media.mjs';
import { icon } from './visuals.mjs';

function externalLinks(project) {
  return project.links.flatMap(({ label, url }) => {
    const href = secureLink(url);
    return href ? [`<a class="button button--quiet" href="${e(href)}">${e(label)} ${icon('external')}</a>`] : [];
  }).join('');
}

function caseHeader(ctx, project) {
  const links = externalLinks(project);
  const cover = projectMedia(project, project.cover);
  const coverSource = ctx.asset(cover.path);
  return `<header class="case-header">
    <div class="wrap">
      <a class="case-back text-link" href="${ctx.prefix}#projects">${icon('arrow-left')} Selected work</a>
      <div class="case-title">
        <p class="project-label"><span>${e(project.number)}</span><span>${e(project.category)}</span></p>
        <h1>${e(project.name)}</h1>
        <p class="case-intro">${e(project.intro)}</p>
        <p class="case-context">${[project.context, project.date].filter(Boolean).map(value => `<span>${e(value)}</span>`).join('')}</p>
        ${links ? `<div class="case-actions">${links}</div>` : ''}
      </div>
      <figure class="case-cover">
        ${projectCover(ctx, project, { gallery: true, eager: true })}
        ${coverSource && cover.caption ? `<figcaption>${e(cover.caption)}</figcaption>` : ''}
      </figure>
      ${metricsList(project.metrics, 'metrics case-metrics')}
    </div>
  </header>`;
}

function toc(project) {
  return `<aside class="case-aside">
    <nav aria-label="Case study contents">
      <p>In this case study</p>
      <ol>${project.sections.map(section => `<li><a href="#${e(section.id)}">${e(section.title)}</a></li>`).join('')}</ol>
    </nav>
    <div class="case-stack"><h2>Technology</h2>${tagList(project.tech)}</div>
  </aside>`;
}

function caseSections(ctx, project) {
  return `<div class="wrap case-layout">
    ${toc(project)}
    <div class="case-article">${project.sections.map(section => {
      const media = (section.media || []).map(id => projectMedia(project, id));
      return `<section class="case-section" id="${e(section.id)}" aria-labelledby="heading-${e(section.id)}" data-reveal>
        <h2 id="heading-${e(section.id)}">${e(section.title)}</h2>
        ${section.paragraphs.map(paragraph => `<p>${e(paragraph)}</p>`).join('')}
        ${section.points?.length ? `<ul class="case-points">${section.points.map(point => `<li>${e(point)}</li>`).join('')}</ul>` : ''}
        ${section.demo ? demoMarkup(section.demo) : ''}
        ${media.length ? `<div class="media-grid">${media.map((slot, index) => mediaFigure(ctx, slot, index)).join('')}</div>` : ''}
      </section>`;
    }).join('')}</div>
  </div>`;
}

function moreWork(ctx, previous, next) {
  return `<nav class="wrap more-work" aria-label="Explore other case studies">
    <a href="${projectHref(ctx, previous.slug)}"><span>${icon('arrow-left')} Previous project</span><strong>${e(previous.shortName)}</strong></a>
    <a href="${projectHref(ctx, next.slug)}"><span>Next project ${icon('arrow')}</span><strong>${e(next.shortName)}</strong></a>
  </nav>`;
}

export function renderCase(ctx, project, previous, next) {
  return page(ctx, {
    title: `${project.name} | ${ctx.person.displayName}`,
    description: project.pitch,
    route: `projects/${project.slug}/`,
    type: 'article',
    bodyClasses: `case-page project--${project.slug}`,
    body: `<main id="main" tabindex="-1">
      ${caseHeader(ctx, project)}${caseSections(ctx, project)}${moreWork(ctx, previous, next)}
    </main>`,
  });
}
