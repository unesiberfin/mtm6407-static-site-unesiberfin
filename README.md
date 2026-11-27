# Chalk & Stone

- Name: Berfin Unesi
- Student number: 041166295
- Static site generator: VitePress 1.6.4
- Course: MTM6407 — Web Development IV
- Topic: Indoor bouldering and climbing

## About the site

Chalk & Stone is a five-page beginner's guide to indoor bouldering. It covers planning a first visit, equipment, movement, and gym etiquette. Sources are linked on each page. The site includes an original SVG climbing-wall illustration and an AI-generated climbing hero image. See `IMAGE_CREDITS.md` for the image prompt and design reference.

## Run locally

Open a terminal in this folder and run:

```sh
npm ci
npm run docs:dev
```

Open the local address printed in the terminal, including the repository path.

## Build and preview

```sh
npm run docs:build
npm run docs:preview
```

The generated site is in `docs/.vitepress/dist`. Rebuild after changing source files before checking the preview.

## Pages and templates

| Page | File | Template |
| --- | --- | --- |
| Home | `docs/index.md` | `home` |
| Getting Started | `docs/getting-started.md` | `doc` |
| Gear | `docs/gear.md` | `doc` |
| Movement | `docs/movement.md` | `doc` |
| Gym Etiquette | `docs/gym-etiquette.md` | `doc` |

Both templates are built into VitePress's default theme. Each page selects its template with frontmatter. The shared menu is in `docs/.vitepress/config.mjs`.

## Styling and JavaScript

`docs/.vitepress/theme/index.js` imports the default theme and `custom.css`, as in the Week 11 lesson. CSS changes the colours, typography, spacing, image shapes, and guide grid. Two media queries adjust the grid and desktop layout. VitePress provides the responsive navigation and reading layout.

There are no custom Vue components or application scripts. The only JavaScript files are the VitePress configuration and theme entry.

## Publish with GitHub Pages

1. Create the public repository `mtm6407-static-site-unesiberfin` on GitHub.
2. Push this project's source files to its `main` branch. Do not commit `node_modules` or the generated build folder.
3. In the repository, open **Settings → Pages** and select **GitHub Actions** as the source.
4. Run **Publish VitePress** from the Actions tab, or push a change to `main`.
5. After the workflow passes, use **Settings → Pages → Visit site** to get and verify the public URL.

The `base` setting already matches the required repository name. The workflow follows the course's GitHub Pages example.

Submit the repository URL and the verified public site URL to Brightspace.

## References

- MTM6407 Week 11 slides and GTA VI Launch Notebook classroom guide
- [VitePress home layout](https://vuejs.github.io/vitepress/v1/reference/default-theme-home-page)
- [VitePress deployment](https://vuejs.github.io/vitepress/v1/guide/deploy)
- [Visual style inspiration: Tennis Landing Page Design by Obayedul Islam for Growmelab](https://dribbble.com/shots/26430165-Tennis-Landing-Page-Design)
- Climbing references are linked in the relevant pages.
