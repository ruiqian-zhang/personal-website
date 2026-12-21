# ruiqian.dev

This is the source for [ruiqian.dev](https://ruiqian.dev), my personal space on the internet. I’m Rhema, an electrical engineering student at Virginia Tech, and I use the site to share my resume and write about what I build.

## What’s inside

- **About** introduces me and features a few projects.
- **Projects** has an article for each build, including an [analog ECG system](https://ruiqian.dev/projects/analog-ecg/), a [wheeled bipedal robot](https://ruiqian.dev/projects/toby/), and [rosu!](https://ruiqian.dev/projects/rosu/), an osu!-style version of my portfolio.
- **Resume** shows my current resume.
- **[Project Stargazer](https://ruiqian.dev/stargazer/)** is a dashboard I built for NASA’s Artemis II mission.

The site has light and dark themes and is available in English, Simplified Chinese, Traditional Chinese, Japanese, Korean, and Thai.

## How it was built

The site uses Next.js, React, and TypeScript, with handwritten CSS. Every page is exported as static HTML and hosted on GitHub Pages, so there is no server behind it.

- **Images** are converted to WebP and AVIF during the build.
- **Search** runs in the browser, using an index built from the finished pages and my resume.
- **Translations** live in one file that matches each English phrase to the other five languages.
- **Project Stargazer** is a [separate app](https://github.com/ruiqian-zhang/mission-control) that is built into the site when it deploys.

## Structure

| Folder | What it holds |
| --- | --- |
| `app/` | Pages, shared components, styles, and translations |
| `app/projects/` | Project articles |
| `app/project-assets/` | Original project images |
| `public/` | Resume, icons, and footer artwork |
| `scripts/` | Image, search, and Stargazer build steps |
| `tests/` | Tests for search, navigation, and the typewriter greeting |
| `vendor/` | Source of the footer landscape generator |

## Credits

- Headings are set in [PP Kyoto](https://pangrampangram.com/products/kyoto) by Pangram Pangram.
- Social icons are from [Font Awesome Free](https://github.com/FortAwesome/Font-Awesome/tree/6.7.2), licensed under [CC BY 4.0](public/icons/FONT-AWESOME-LICENSE.txt).
- The footer landscape was made with [Shan, Shui](https://github.com/LingDong-/shan-shui-inf) by Lingdong Huang, licensed under [MIT](vendor/shan-shui/LICENSE.txt).
