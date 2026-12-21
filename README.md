# Ruiqian Zhang

My personal website and engineering project journal.

[Visit ruiqian.dev](https://ruiqian.dev)

I’m Rhema, an electrical engineering student at Virginia Tech interested in hardware, power electronics, PCB design, and robotics. This site brings together my background, resume, and projects, including an analog ECG system, a wheeled bipedal robot, and MePad, a programmable USB macro keypad.

## Built with

Next.js 16 (App Router), React 19, TypeScript, and MDX for data tables. Statically exported for GitHub Pages, with light and dark themes and six languages: English, Simplified Chinese, Traditional Chinese, Japanese, Korean, and Thai.

## Local development

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

The site runs at `http://127.0.0.1:3000`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Generate images, build the Stargazer preview if available, and start the development server |
| `npm run build` | Generate images, export the static site to `out/`, and build the search index |
| `npm run typecheck` | Check types without emitting files |
| `node --test tests/*.test.mjs` | Run the search, mobile navigation, and typewriter tests |
| `npm run images` | Regenerate image variants |
| `npm run search:index` | Rebuild the search index from an existing `out/` |

`tests/mobile-navigation.browser.js` is a separate browser check. Its header comment explains how to run it with Playwright CLI against a running site. CI does not run the tests, so run them before pushing.

## Repository layout

| Path | Contents |
| --- | --- |
| `app/page.tsx`, `app/resume/` | About and Resume pages |
| `app/projects/` | Project index, one folder per article, and the shared article components |
| `app/project-data.ts` | Project titles, dates, captions, and thumbnails |
| `app/language.tsx`, `app/translations.json` | Language selection and translations |
| `app/image-sources/`, `app/project-assets/` | Original images |
| `app/rabbit-hole/` | Unpublished Rabbit Hole section |
| `public/projects/` | Redirects from old project URLs |
| `scripts/` | Image, search, landscape, and Stargazer build scripts |
| `vendor/shan-shui/` | Original source for the landscape generator |

See [DESIGN.md](DESIGN.md) for how to write, translate, and add a project article.

## Images

Image variants are generated automatically before development and production builds. Keep original portraits in `app/image-sources/` and project images in `app/project-assets/`. `npm run images` writes AVIF and WebP files to the ignored `app/generated-images/` and `public/generated-images/` directories.

Project images are listed by filename in [`scripts/optimize-images.mjs`](scripts/optimize-images.mjs), so add each new JPEG or PNG there. Thumbnails need an entry in the second list as well.

## Languages

English text in the components is the translation key. `app/translations.json` maps each key to its Simplified Chinese, Traditional Chinese, Japanese, Korean, and Thai text, in that order. Text without an entry appears in English. The choice is saved in the browser and does not change the URL.

## Site search

Use Ctrl+K (Cmd+K on Mac) or the header search button to search project details, other pages, and the resume PDF. Home-page content is excluded from results. Arrow keys select results, Enter opens them, and Escape closes search. Queries stay in the browser.

The search index is generated from rendered HTML and PDF text after every production build. `npm run dev` updates it automatically when page content or the resume changes. For an already-running development server, run `npm run search:index -- --origin http://127.0.0.1:3000`. The generated `public/search-index.json` is ignored by Git and copied into `out/` at build time.

## Project Stargazer

The dashboard at [`/stargazer/`](https://ruiqian.dev/stargazer/) is a separate Vite app maintained in [mission-control](https://github.com/ruiqian-zhang/mission-control). Its write-up is at `/projects/stargazer/`.

- **Deployment** checks out `main` from mission-control and builds it into `out/stargazer/`.
- **Local preview** needs a mission-control checkout beside this repository with its dependencies installed. `npm run dev` then builds it into the ignored `public/stargazer/`. Without that checkout, the preview is skipped and the rest of the site works normally.

[`scripts/stargazer-archive.mjs`](scripts/stargazer-archive.mjs) changes the app’s source during the build to show the completed mission and replay videos. It matches exact code in mission-control’s `src/App.jsx`, so edits there can stop the build with “Mission Control source no longer matches the archive configuration.” Update the matching replacement when that happens.

## Deployment

Pushing to `website2.0`, the default branch, runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). It builds the site and Project Stargazer, then publishes `out/` to GitHub Pages at ruiqian.dev. The workflow can also be started manually. Changes to mission-control do not trigger a deployment, so run the workflow manually to publish them.

`main` holds the previous version of the site and does not deploy.

## Unpublished work

- **Rabbit Hole:** `app/rabbit-hole/` has an index and one unfinished entry, but no `page.tsx`, so neither has a URL. To publish it, add the routes, finish the entry, point its `href` to the local page, and add the section to the navigation in `app/site-header.tsx`.
- **Home page:** the experience and education timeline and the photo stickers are turned off by `timelineEnabled` and `stickersEnabled` in `app/page.tsx`.

## Credits

- Typography: [PP Kyoto by Pangram Pangram](https://pangrampangram.com/products/kyoto).
- Social icons: [Font Awesome Free](https://github.com/FortAwesome/Font-Awesome/tree/6.7.2), licensed under CC BY 4.0. License details are included in [public/icons/FONT-AWESOME-LICENSE.txt](public/icons/FONT-AWESOME-LICENSE.txt).
- Footer landscape: Lingdong Huang’s MIT-licensed [Shan, Shui](https://github.com/LingDong-/shan-shui-inf) generator. The source, license, and artwork notes are in [vendor/shan-shui/](vendor/shan-shui/README.md).
