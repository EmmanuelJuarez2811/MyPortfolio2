import { playgroundMarkup } from './experiments.mjs';
import { emailHref, escapeHtml as e, page, projectHref, resumeLink, socialLinks } from './layout.mjs';
import { mediaFigure, projectCover } from './media.mjs';
import { experience, interests, leadership, skills } from './site.mjs';
import { heroWireframe, icon, monogram } from './visuals.mjs';

function hero(ctx) {
  const portrait = ctx.asset(ctx.person.portrait.path);
  return `<section class="hero wrap" id="home" aria-labelledby="hero-heading">
    <div class="hero-grid">
      <div class="hero-copy">
        <p class="hero-role"><span aria-hidden="true"></span>${e(ctx.person.role)}</p>
        <h1 id="hero-heading"><span>I build</span> <span>experiences</span> <span>people <em>enjoy<span class="period">.</span></em></span></h1>
        <p class="hero-intro">I’m Luis, a Computer Science student at UTEP. I build games, web apps, and AI prototypes to see what happens when code and design meet.</p>
        <div class="hero-actions">
          <a class="button button--primary" href="#projects">Explore my work ${icon('arrow-down')}</a>
          ${resumeLink(ctx)}
        </div>
        ${socialLinks(ctx.person)}
      </div>
      <figure class="field-study" data-hero-field>
        <figcaption class="field-head"><span>Procedural wireframe</span>${icon('cross')}</figcaption>
        <div class="field-viewport">${heroWireframe()}</div>
        <div class="field-foot">
          <a href="#about" class="field-profile">
            <span class="field-avatar">${monogram()}${portrait ? `<img src="${portrait}" alt="" data-media-image decoding="async">` : ''}</span>
            <span><strong>${e(ctx.person.name)}</strong><small>${e(ctx.person.location)}</small></span>
          </a>
          <span class="field-hint">Move to explore</span>
        </div>
      </figure>
    </div>
    <a class="scroll-link" href="#projects">${icon('arrow-down')}<span>Scroll to selected work</span></a>
  </section>`;
}

function heading(id, title, explanation = '') {
  return `<header class="section-heading" data-reveal>
    <h2 id="${id}">${title}</h2>${explanation ? `<p>${explanation}</p>` : ''}
  </header>`;
}

export function metricsList(metrics, classes = 'metrics') {
  return `<dl class="${classes}">${metrics.map(metric => `<div>
    <dt>${e(metric.label)}</dt><dd>${e(metric.value)}</dd>
    ${metric.note ? `<dd class="metric-note">${e(metric.note)}</dd>` : ''}
  </div>`).join('')}</dl>`;
}

export function tagList(items, classes = 'tags', label = '') {
  return `<ul class="${classes}"${label ? ` aria-label="${e(label)}"` : ''}>${items.map(item => `<li>${e(item)}</li>`).join('')}</ul>`;
}

function projectCard(ctx, project) {
  const metrics = project.metrics.slice(0, 2).map(({ value, label }) => ({ value, label }));
  const href = projectHref(ctx, project.slug);
  const flagship = project.slug === 'capybara';
  return `<article class="project-card project--${project.slug}" data-reveal>
    <div class="project-card-art">
      ${projectCover(ctx, project, { eager: flagship })}
    </div>
    <div class="project-card-body">
      <p class="project-label"><span>${e(project.number)}</span><span>${e(project.category)}</span></p>
      <h3>${project.subtitle ? `${e(project.shortName)} <span>${e(project.subtitle)}</span>` : e(project.name)}</h3>
      <p class="project-pitch">${e(project.pitch)}</p>
      ${metricsList(metrics, 'metrics card-metrics')}
      ${tagList(project.tech.slice(0, flagship ? 4 : 3), 'tags card-tags', 'Technologies')}
      <a class="case-link" href="${href}" aria-label="Read case study for ${e(project.name)}">Read case study <span>${icon('arrow')}</span></a>
    </div>
  </article>`;
}

function selectedWork(ctx, projects) {
  return `<section class="section work-section" id="projects" aria-labelledby="work-heading">
    <div class="wrap">
      ${heading('work-heading', 'Selected work<span>.</span>', 'Projects across multiplayer games, assistive technology, learning design, and machine learning.')}
      <div class="project-grid">${projects.map(project => projectCard(ctx, project)).join('')}</div>
    </div>
  </section>`;
}

function playground() {
  return `<section class="section playground-section" id="playground" aria-labelledby="playground-heading">
    <div class="wrap">
      ${heading('playground-heading', 'Creative playground<span>.</span>', 'Small experiments you can play with right here.')}
      ${playgroundMarkup()}
    </div>
  </section>`;
}

function about(ctx) {
  const photo = ctx.asset(ctx.person.portrait.path);
  const photos = ctx.person.photos.filter(item => ctx.asset(item.path));
  return `<section class="section about-section" id="about" aria-labelledby="about-heading">
    <div class="wrap">
      ${heading('about-heading', 'About me<span>.</span>')}
      <div class="about-grid" data-reveal>
        <div class="about-story">
          <p class="about-lead">I’m ${e(ctx.person.name)}, a Computer Science student at The University of Texas at El Paso.</p>
          <p>I first got interested in tech while completing a degree during high school, where I studied programming and web design. Seeing a page come together from code made me want to understand everything happening behind it.</p>
          <p>At UTEP, that curiosity grew into software engineering, AI, and interactive design. I like building things people can use, from a way to practice a new skill to a game that gives a club a reason to get together.</p>
          <h3 class="subheading">What I’m exploring</h3>
          ${tagList(interests, 'tags about-tags')}
        </div>
        <div class="about-bento">
          <figure class="portrait">
            <div class="portrait-surface">
              ${monogram()}
              ${photo ? `<img src="${photo}" alt="${e(ctx.person.portrait.alt)}" data-media-image loading="lazy" decoding="async">` : ''}
            </div>
            <figcaption><strong>${e(ctx.person.name)}</strong><span>${icon('pin')} ${e(ctx.person.location)}</span></figcaption>
          </figure>
          <div class="about-facts">
            <div class="education">
              <h3>B.S. in Computer Science</h3>
              <p>The University of Texas at El Paso</p>
              <dl><div><dt>Expected graduation</dt><dd>${e(ctx.person.graduation)}</dd></div><div><dt>GPA</dt><dd>${e(ctx.person.gpa)}</dd></div></dl>
              ${ctx.person.honors ? `<p>${e(ctx.person.honors)}</p>` : ''}
            </div>
            <div class="beyond">
              <h3>Beyond the code</h3>
              <p>I enjoy learning languages. By December 2026, I’d kept a 500-day Duolingo streak going.</p>
            </div>
          </div>
        </div>
      </div>
      ${photos.length ? `<div class="media-grid personal-media">${photos.map((item, index) => mediaFigure(ctx, { ...item, kind: 'image' }, index)).join('')}</div>` : ''}
      <div class="skills" data-reveal>
        <h3>Technical toolkit</h3>
        <div class="skills-grid">${skills.map(group => `<div class="skill-group">
          ${icon(group.icon)}<h4>${e(group.title)}</h4>
          ${tagList(group.list, 'skill-tags')}
        </div>`).join('')}</div>
      </div>
    </div>
  </section>`;
}

function workHistory() {
  return `<section class="section experience-section" id="experience" aria-labelledby="experience-heading">
    <div class="wrap split-section">
      ${heading('experience-heading', 'Experience<span>.</span>', 'Helping people keep their technology working at UTEP.')}
      <ol class="timeline" data-reveal>${experience.map(item => `<li>
        <p class="timeline-date">${e(item.period)}</p><h3>${e(item.title)}</h3><p class="timeline-detail">${e(item.detail)}</p>
        <ul>${item.points.map(point => `<li>${e(point)}</li>`).join('')}</ul>
      </li>`).join('')}</ol>
    </div>
  </section>`;
}

function community() {
  return `<section class="section leadership-section" id="leadership" aria-labelledby="leadership-heading">
    <div class="wrap">
      ${heading('leadership-heading', 'Leadership<span>.</span>', 'I help students practice interviews, ship projects, and find people to build with.')}
      <div class="leader-grid" data-reveal>${leadership.map(item => `<article class="leader-card">
        <div class="leader-group">${icon(item.icon)}<h3>${e(item.group)}</h3></div>
        <p class="leader-role">${e(item.title)}</p>
        ${item.earlier ? `<p class="leader-earlier">${e(item.earlier)}</p>` : ''}
        <p class="leader-description">${e(item.description)}</p>
        <p class="leader-metric"><strong>${e(item.metric)}</strong>${e(item.measure)}</p>
      </article>`).join('')}</div>
    </div>
  </section>`;
}

function contact(ctx) {
  return `<section class="section contact-section" id="contact" aria-labelledby="contact-heading">
    <div class="wrap">
      <div class="contact-card" data-reveal>
        <div class="contact-copy">
          <h2 id="contact-heading">Let’s talk<span>.</span></h2>
          <p>I’m looking for Summer 2027 internships in software engineering, AI engineering, and creative technology. If you’re working on something I could help build, I’d like to hear about it.</p>
          <a class="contact-email" href="${e(emailHref(ctx.person))}">${e(ctx.person.email)} ${icon('external')}</a>
          <div class="contact-links">
            ${socialLinks(ctx.person)}${resumeLink(ctx, 'text-link contact-resume')}
          </div>
        </div>
        <div class="contact-mark" aria-hidden="true">${monogram()}</div>
      </div>
    </div>
  </section>`;
}

export function renderHome(ctx, projects) {
  return page(ctx, {
    description: 'Explore Luis Juarez Corral’s creative technology, software engineering, and AI projects, from a multiplayer Roblox tournament to assistive navigation.',
    body: `<main id="main" tabindex="-1">
      ${hero(ctx)}
      ${selectedWork(ctx, projects)}
      ${playground()}
      ${about(ctx)}
      ${workHistory()}
      ${community()}
      ${contact(ctx)}
    </main>`,
  });
}
