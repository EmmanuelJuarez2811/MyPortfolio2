# Portfolio media guide

Put public-ready files in the folders below, point the matching configuration entries at those files, and run `node scripts/build.mjs`. Open the local preview to check cropping, captions, and playback.

## Images

- Use WebP or AVIF for screenshots and photos. PNG also works well for diagrams or images with fine text. Aim for **1600 × 900** or **1920 × 1080** for covers and **1200 × 675** or larger for gallery images.
- Keep important subjects within the middle 70% of a cover. Project cards crop wide images at some widths. The lightbox shows the whole image.
- Preserve readable text in code and chart captures. A focused crop of one component is easier to read than a full desktop capture.
- Edit each entry’s `alt` and `caption` to describe the actual file and explain why it matters. For a photo gallery or multiple model views, add more image entries with unique IDs and reference those IDs in the intended section’s `media` array.

### Profile

| File in `assets/images/profile/` | Recommended dimensions | Configuration entry |
| --- | --- | --- |
| `luis-portrait.webp` | 1200 × 1200 or larger, with room around the face | `profile.portrait.path` and `alt` in `content/site.mjs` |
| `personal-01.webp`, `personal-02.webp` | 1600 × 900 or original crop | `profile.photos[]` in `content/site.mjs` |

Each optional personal photo uses `{ id, title, path, alt, caption }`. A single portrait supplies both the homepage thumbnail and the About card.

### Capybara Games

Image paths start with `assets/images/capybara/`. Update the named media entry in the `capybara` record in `content/projects.mjs`.

| Image filename | Media ID | What to capture |
| --- | --- | --- |
| `lobby.webp` | `lobby` | A wide shot of the island lobby and its gathering area. This is the cover. |
| `round-01-red-light.webp` | `round-1` | Red Light, Green Light with the course and referee visible. |
| `round-02-obby.webp` | `round-2` | Capybara Obby with platforms and checkpoints visible. |
| `round-03-glass-bridge.webp` | `round-3` | Glass Bridge from an angle that shows the panel rows. |
| `round-04-dont-fall.webp` | `round-4` | Don’t Fall, Capybara! with multiple floors visible. |
| `meshes.webp` | `models` | A contact sheet of original meshes, or individual images for the gallery. |
| `hud-and-spectator.webp` | `hud` | A round HUD and a spectator-camera view. |
| `mobile-hud.webp` | `mobile-hud` | A phone screenshot that shows the in-round HUD and touch controls. |
| `lighting-before-after.webp` | `visual-comparison` | Matched before-and-after views with the same camera angle. |
| `semester-social.webp` | `event` | A club event photo suitable for public use. |

Set the **Play on Roblox** entry in `capybara.links` to the public experience URL that opens the game’s listing.

### AI Dyno Finance

Image paths start with `assets/images/dyno-finance/`. Use the `dyno-finance` record.

| Image filename | Media ID | What to capture |
| --- | --- | --- |
| `portfolio-dashboard.webp` | `dashboard` | A clean dashboard shot with the simulated portfolio. This is the cover. |
| `application-overview.webp` | `application` | The app entry point or a composite of key screens. |
| `lesson.webp` | `lesson` | An investing lesson with the learning flow visible. |
| `quiz.webp` | `quiz` | A quiz question and its feedback state. |
| `design-process.webp` | `design-process` | A user flow, design iteration, or an annotated wireframe. |
| `backend-architecture.png` | `architecture` | React, Node.js, Supabase, and GPT guidance with clear data-flow labels. |

### Wayve

Image paths start with `assets/images/wayve/`. Use the `wayve` record.

| Image filename | Media ID | What to capture |
| --- | --- | --- |
| `navigation.webp` | `navigation` | The live prototype with route and voice controls visible. This is the cover. |
| `interface-design.webp` | `interface` | Request, confirmation, or navigation interface designs. |
| `border-hackathon-team.webp` | `team` | The four-person team at the hackathon. |
| `border-hackathon-award.webp` | `award` | The award or a public team photo with the award. |

### Character-level language model

Image paths start with `assets/images/language-model/`. Use the `language-model` record.

| Image filename | Media ID | What to capture |
| --- | --- | --- |
| `transformer-architecture.png` | `architecture` | A labeled decoder diagram. This is the cover. |
| `model-code.png` | `code` | A readable excerpt of the model, such as the attention block. |
| `generated-text.png` | `outputs` | Real samples produced by the trained model. |
| `training-loss.png` | `training-chart` | A chart of documented observations. If you have only the two endpoint values, show those. |

## Videos and posters

Export a **1080p** MP4 (H.264 with AAC if there is audio) or WebM (VP9 with Opus if there is audio). Aim for 30 fps and under **25 MB** per local clip as a practical starting point. Use an actual 1600 × 900 frame for the poster and a UTF-8 WebVTT file for captions. Caption narration and any audio cues relevant to the interaction.

| Project | Local clip under `assets/videos/` | Poster under `assets/images/` | Media ID |
| --- | --- | --- | --- |
| Capybara Games | `capybara/gameplay-trailer.mp4` | `capybara/trailer-poster.webp` | `trailer` |
| Capybara Games | `capybara/mobile-gameplay.mp4` | `capybara/mobile-gameplay-poster.webp` | `mobile` |
| AI Dyno Finance | `dyno-finance/product-demo.mp4` | `dyno-finance/demo-poster.webp` | `demo` |
| Wayve | `wayve/voice-navigation.mp4` | `wayve/demo-poster.webp` | `demo` |

For a narrated clip, add a caption file next to it and set `captions` to that path. A portrait mobile clip can play inside the same frame as the other videos. Use a landscape poster that fits the frame while showing the phone capture at a readable size.

For instance, these fields configure the Capybara trailer. Set the optional values to the files you are providing.

```js
{
  id: 'trailer',
  kind: 'video',
  title: 'Cinematic gameplay trailer',
  path: 'assets/videos/capybara/gameplay-trailer.mp4',
  sources: ['assets/videos/capybara/gameplay-trailer.webm'],
  poster: 'assets/images/capybara/trailer-poster.webp',
  captions: 'assets/videos/capybara/gameplay-trailer.en.vtt',
  external: '',
  caption: 'A walkthrough of the island, four arenas, and winner ceremony.'
}
```

A direct HTTPS `.mp4` or `.webm` URL in `external` can play in the local player. A public watch page in `external` appears as a link to that page. Visitors start playback themselves. The native player and the enlarged image gallery open when usable media has been configured.

The résumé files live in `assets/documents/`. The design’s illustrations, favicon, and social card live in `assets/icons/`. The site fonts and their licenses live in `assets/fonts/`.
