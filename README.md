# Developer Portfolio

Personal portfolio of Luyen Ngoc Duong, an Information Technology graduate focused on Unity and C# gameplay programming.

**Live site:** https://lnduongg.github.io/

## Projects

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
- `youhearthat.html`: technical case study.
- `styles.css`: shared styles, navigation and case study.
- `home.css`: homepage layout.
- `script.js`: automatic featured-game grouping, mobile navigation, optional reveal animations, footer year and click-to-load video.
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

## SCRAPACE portfolio milestone

The homepage features SCRAPACE and retains You Hear That? and other projects. `scrapace.html` uses the shared responsive stylesheet with a scoped `scrapace.css`. The authentic title and C5 captures live under `assets/images/scrapace/`. C5 captures are labeled Development, not Release. The public technical repository is [lnduongg/SCRAPACE](https://github.com/lnduongg/SCRAPACE). No direct download is linked while final package/rights approval is pending; replace the pending note and add the real itch.io link only after the approved upload exists.
