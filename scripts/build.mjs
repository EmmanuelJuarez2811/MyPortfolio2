import { copyFileSync, existsSync, mkdirSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { renderCase } from '../content/cases.mjs';
import { renderHome } from '../content/home.mjs';
import { escapeHtml } from '../content/layout.mjs';
import { projects } from '../content/projects.mjs';
import { profile } from '../content/site.mjs';

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const destination = join(root, 'dist');

const staticFiles = [
  '.nojekyll', 'index.css', 'styles/cases.css', 'styles/experiments.css',
  'scripts/theme.js', 'scripts/site.js', 'scripts/experiments.js',
  'assets/fonts/inter.woff2', 'assets/fonts/OFL-Inter.txt', 'assets/fonts/OFL-Space-Grotesk.txt',
  'assets/icons/social.png',
];

function validateProjects() {
  const slugs = new Set();
  for (const project of projects) {
    if (!/^[a-z0-9-]+$/.test(project.slug) || slugs.has(project.slug)) {
      throw new Error(`Invalid or duplicate project slug: ${project.slug}`);
    }
    slugs.add(project.slug);
    const media = new Set(project.media.map(item => item.id));
    const sectionIds = new Set(project.sections.map(section => section.id));
    const covered = [project.cover, ...project.sections.flatMap(section => section.media || [])];
    if (media.size !== project.media.length || sectionIds.size !== project.sections.length || covered.some(id => !media.has(id))) {
      throw new Error(`Invalid media or section IDs in ${project.slug}`);
    }
  }
}

function outputFile(name, writer) {
  const path = join(destination, name);
  mkdirSync(dirname(path), { recursive: true });
  writer(path);
}

export function buildSite() {
  validateProjects();
  const files = new Set(staticFiles);

  function context(prefix) {
    return {
      person: profile,
      prefix,
      asset(path) {
        if (!path?.startsWith('assets/') || path.split('/').some(part => !part || part === '.' || part === '..' || /[\\:]/.test(part))) return '';
        const location = join(root, path);
        if (!statSync(location, { throwIfNoEntry: false })?.isFile()) return '';
        // A linked asset must still resolve below the authored assets directory.
        const assetPath = relative(root, realpathSync(location)).replaceAll('\\', '/');
        if (!assetPath.startsWith('assets/')) return '';
        files.add(path);
        return prefix + path.split('/').map(encodeURIComponent).join('/');
      },
    };
  }

  const home = context('');
  const deep = context('../../');
  const documents = new Map([['index.html', renderHome(home, projects)]]);
  projects.forEach((project, index) => {
    const previous = projects[(index + projects.length - 1) % projects.length];
    const next = projects[(index + 1) % projects.length];
    documents.set(`projects/${project.slug}/index.html`, renderCase(deep, project, previous, next));
  });

  const routes = ['', ...projects.map(project => `projects/${project.slug}/`)];
  const sitemap = routes.map(route => `  <url><loc>${escapeHtml(new URL(route, profile.website).href)}</loc></url>`).join('\n');
  documents.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`);
  for (const path of files) {
    if (!statSync(join(root, path), { throwIfNoEntry: false })?.isFile()) throw new Error(`Missing site file: ${path}`);
  }

  if (existsSync(destination)) {
    if (relative(root, realpathSync(destination)) !== 'dist') throw new Error('The dist directory must resolve inside the portfolio.');
    rmSync(destination, { recursive: true });
  }
  for (const [path, content] of documents) outputFile(path, target => writeFileSync(target, content));
  for (const path of files) outputFile(path, target => copyFileSync(join(root, path), target));

  if (home.asset(profile.resume)) {
    outputFile('assets/Luis-Juarez-Resume.pdf', target => copyFileSync(join(root, profile.resume), target));
  }
  console.log(`Built ${routes.length} pages in dist/.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) buildSite();
