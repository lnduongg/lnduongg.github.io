# Developer Portfolio

Personal portfolio of Luyen Ngoc Duong, an Information Technology graduate focused on Unity and C# gameplay programming.

**Live site:** https://lnduongg.github.io/

## Projects

### SCRAPACE — featured project
Solo Unity 6 physics-based sci-fi salvage roguelite. Portfolio Demo v1.0.0; gameplay systems, dynamic cargo clusters, seeded layouts, patrol AI, transactional persistence and 298 automated test passes.

- [Download the Windows demo on itch.io](https://lnduongg.itch.io/scrapace)
- [Technical case study](https://lnduongg.github.io/scrapace.html)
- [Official gameplay trailer](https://youtu.be/SwpTHT5MOjY)
- [Technical documentation](https://github.com/lnduongg/SCRAPACE)

### You Hear That?
Solo 2026 graduation project: first-person psychological horror with utility-based monster AI, 12 CCTV viewpoints, Ink dialogue, interaction and NavMesh navigation.

- [Technical case study](https://lnduongg.github.io/youhearthat.html)
- [Windows build on itch.io](https://lnduongg.itch.io/you-hear-that)
- [Technical documentation and media](https://github.com/lnduongg/You-Hear-That)
- [Gameplay video](https://www.youtube.com/watch?v=E_q-wjqsOGI)

### Mara Hekate Escaping
Independent, non-commercial 3D horror fan game released for Windows in November 2026.

- [Game page and download](https://lnduongg.itch.io/mara-hekate-escaping)

### Additional software projects
- [GIS Weather Map](https://github.com/lnduongg/GIS_WeatherMap)
- [AI Chatbot](https://github.com/lnduongg/Chatbot-AI)

## Website structure

- `index.html`: homepage, projects, skills, about and contact.
- `scrapace.html` and `youhearthat.html`: technical case studies.
- `scrapace.css`: scoped gameplay gallery and responsive video layout.
- `styles.css`: shared styles, navigation and case study.
- `home.css`: homepage layout.
- `script.js`: automatic featured-game grouping, mobile navigation, optional reveal animations, footer year, click-to-load trailers and viewport-controlled silent gameplay clips.
- `assets/`: original project images, favicon and resume.

## Add a game or change the featured project

All game articles in `index.html` live inside the `data-game-projects` container and use the same base classes:

```html
<article class="home-project-card home-game-card">
  <!-- Thumbnail and content: copy a current game article and edit its details. -->
</article>
```

To feature a game, move the `is-featured` class from the old featured article to the new one:

```html
<article class="home-project-card home-game-card is-featured">
```

Keep exactly one `is-featured` class. The homepage automatically moves the featured game above the other games, switches card size and label, displays optional highlights, and emphasizes the primary link. Other cards remain in their source order. No CSS or JavaScript edits are needed for future games. A game with no featured class is displayed in the standard layout. If multiple games are marked, the first is used and a console warning is emitted.

When copying a card, update its image, links, title, description, standard label, date and tags. Keep both `home-feature-label` and `home-standard-label` spans; CSS decides which to show. Optional `home-project-type` and `home-project-highlights` elements are shown only for the featured card. Mark one main link with `home-project-primary`. With JavaScript disabled, the cards still render in their source order, but automatic grouping is unavailable.

## Local development

No dependencies or build step. From the repository root, start a local server:

```sh
python -m http.server 8000
```

Open http://localhost:8000/ and check both pages before committing changes. The site is deployed through GitHub Pages. The gameplay embed loads only after the visitor activates it; the direct YouTube link is available as a fallback.

## Contact

Email: lnd270403@gmail.com  
GitHub: https://github.com/lnduongg

## Media and release scope

The SCRAPACE homepage thumbnail, case-study posters and short clips are actual excerpts from the official Portfolio Demo trailer. WebP stills and silent MP4 clips live under `assets/images/scrapace/gameplay/`. Local clips have posters and controls, play only while visible and respect reduced-motion settings. The full YouTube trailer loads on demand. Older captures remain available in the repository but are no longer featured. The Windows demo is available on itch.io. Production source remains private.
