# Portfolio project state

## Implementation

The redesign is on the local `codex/portfolio-redesign` branch, based on the existing `MyPortfolio2` history. The homepage gives Capybara Games the largest card and presents the other three projects in the requested order. All four case studies have independent URLs.

The site uses prerendered HTML, reusable templates, CSS, and browser-native JavaScript. The build uses Node built-ins and includes only public site files and configured media. Assets resolve relative to the page so the same build can run under the GitHub Pages project path. The existing Actions workflow now publishes the static build directory when invoked on GitHub.

The homepage includes a procedural wireframe hero, two playable experiments, About, a categorized toolkit, an IT timeline, leadership, and contact details. Case studies include a four-stage tournament simulator, an illustrative finance quiz, a Wayve request-flow diagram, and transformer and loss graphics. Project images use original illustrated fallbacks. The portrait slot uses the LJ monogram until a photo is configured.

The original live résumé URL returned a 404 and the older local PDF used a different contact address. The bundled one-page public résumé uses the supplied professional information. The build provides the previous résumé URL as an alias.

## Completed checks

### Build and GitHub Pages compatibility

Built five static pages with `node scripts/build.mjs`. Loaded the homepage and every case study under `/MyPortfolio2/`. Checked 40 distinct local links and resources, including fragment targets and relative asset paths. Reloaded a case study at a section fragment. The updated workflow was reviewed locally.

### Responsive layout and visual review

Opened all five pages in Chrome at **390, 768, 1280, and 1440 px**, with an extra **320 px** check. Verified the document width matched the viewport and the hero text fit at each size. Reviewed desktop and mobile captures of the homepage and selected work, plus captures of the case studies, playground, About, leadership, and contact layouts.

### Navigation and theme

Exercised the skip link, mobile menu open and close, first-link focus, Escape and focus return, mobile anchor navigation, case-study links, and next-project navigation. Confirmed the desktop Contact indicator and the back-to-top link at the bottom of the page. Switched themes and verified persistence after reloading and moving between pages. Confirmed the homepage navigation and case-study links remained available with JavaScript disabled.

### Experiments and motion

Verified orbit field input and reset, clipboard copy and hue changes in the palette mixer, tournament roster calculations and keyboard round selection, and finance quiz answer, score, and restart states. Checked the reduced-motion styles and static hero state in Chrome. Also exercised hero pointer motion and scroll reveals with standard motion enabled.

### Media and gallery

Verified that empty slots render illustrations and that the default build has no media controls for those slots. Used temporary assets to exercise the configured image lightbox with keyboard arrows, Escape, button navigation, wraparound, focus return, and mobile taps. Played temporary MP4 and WebM clips in the rendered player and checked poster and caption paths. The default build contains the original artwork and public PDF.

### Keyboard, contrast, and console

Ran axe-core 4.14.1 with WCAG A and AA checks on all five pages in both themes and on the homepage with the mobile navigation open. The audited states reported zero violations. Checked keyboard focus and navigation in Chrome separately. The production routes produced zero console errors and zero failed HTTP responses in the browser suite.

### External links and résumé

Opened the supplied GitHub profile and the Wayve project repository. LinkedIn redirected anonymous browsing to its sign-in page. Verified the résumé download in Chrome and inspected the rendered one-page PDF, its selectable text, margins, and contact links.

## Media and public links to add

The portrait, personal photos, project screenshots, and videos await the original files. [MEDIA_GUIDE.md](MEDIA_GUIDE.md) lists 28 project media entries, recommended dimensions, suggested filenames, and the matching configuration IDs. The Capybara case study already describes the published Roblox experience. The **Play on Roblox** button will appear once the public URL is configured.

## Future improvements

- Review screenshots and footage with their actual captions and crops after adding them. Add WebVTT captions and transcripts where appropriate.
- Include a clickable source or demo link for a project when its public address is available.
- Extend device coverage with a device-level VoiceOver or TalkBack review after the real media is added.
