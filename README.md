# Luis Juarez Corral · Portfolio

A portfolio for a computer science student at The University of Texas at El Paso working across software engineering, creative technology, and AI. It opens with selected work, then gives visitors a hands-on playground, Luis’s background, and ways to get in touch.

The case studies cover Capybara Games, AI Dyno Finance, Wayve, and a character-level language model. They include original illustrations, a configurable tournament timeline, a short finance lesson demo, and diagrams that document the technical work.

## Preview locally

Use Node.js 22 or newer. The project uses native HTML, CSS, JavaScript modules, SVG, and Canvas. Node generates the static pages and runs the optional preview server.

```bash
node scripts/serve.mjs
```

Open [the local portfolio](http://127.0.0.1:4173/MyPortfolio2/). You can pass a different port as the last argument, for example `node scripts/serve.mjs 4174`.

## Build

```bash
node scripts/build.mjs
```

This rebuilds `dist/` with the homepage, four standalone case-study pages, and their public assets. After changing source files or adding media, rebuild and refresh. The preview server can stay running between builds.

| Location | Purpose |
| --- | --- |
| `content/site.mjs` | Contact details, education, profile media, résumé path, experience, leadership, and skills |
| `content/projects.mjs` | Project copy, metrics, case-study sections, media, and external URLs |
| `content/home.mjs` and `content/cases.mjs` | Homepage and case-study layouts |
| `content/layout.mjs` and `content/media.mjs` | Shared page chrome, metadata, and media rendering |
| `content/experiments.mjs` and `content/visuals.mjs` | Demo markup, icons, and the procedural hero wireframe |
| `index.css` and `styles/` | Design tokens, responsive layouts, case studies, and experiments |
| `scripts/site.js` and `scripts/experiments.js` | Navigation, motion, gallery, media fallback behavior, and demos |
| `assets/` | Public material, locally hosted Inter and Space Grotesk, and their SIL licenses |

## Update content and media

- Update professional links, the profile image, résumé, and timeline data in `content/site.mjs`. The longer About narrative and internship availability text live in `content/home.mjs`.
- Edit a project’s `pitch` for its home card, `intro` for the case-study opening, and `sections` for its narrative. `metrics` controls the key figures. Keep any setup details or qualifiers with the relevant figure.
- Add images and videos using the filenames and media IDs in [MEDIA_GUIDE.md](MEDIA_GUIDE.md). The builder copies configured assets into `dist/` after it finds them on disk. Empty slots display project-themed illustrations.
- Add a verified public HTTPS destination to a project’s `links` array. Each entry uses `{ label: 'Play on Roblox', url: '…' }`. Rebuild to make it visible.
- Replace `assets/documents/Luis-Juarez-Resume.pdf` with the intended public PDF. If you rename it, update `profile.resume`. The download renders when that file is available. The build also serves the document at the previous résumé URL for existing bookmarks.

## GitHub Pages

The existing Pages workflow builds and publishes `dist/`. In the repository’s **Settings → Pages**, the publishing source is **GitHub Actions**. When you’re ready to publish, merge the approved changes into `main`. The workflow deploys on pushes to `main` and can also be run manually from the **Actions** tab.

Asset and navigation references resolve relative to each page. The canonical URLs and sitemap come from `profile.website`. Each case study has its own HTML file under `projects/<slug>/index.html` in the build, so a direct link or refresh works under `/MyPortfolio2/`.

## Accessibility and known limits

- Content, the case studies, and the navigation are available in the generated HTML. JavaScript enhances interactions such as theme switching, the playground, and media viewing.
- The site supports keyboard navigation, visible focus, a skip link, native dialogs, image descriptions, and `prefers-reduced-motion`. The theme choice is saved in the browser when storage is available.
- Local videos can include WebVTT captions. Add transcripts or descriptions for important sound and visual information.
- The contact action opens the visitor’s email client. Project photos, footage, and the full-size portrait await the original assets. The Capybara play button awaits the verified public Roblox URL.

See [PROJECT_STATE.md](PROJECT_STATE.md) for the implementation status and verification results.
