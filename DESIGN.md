# Project articles

The project articles use the site’s existing light and dark palettes, PP Kyoto headings, and sans-serif body text. Center each article in the site’s 660 px reading column with responsive gutters. Align the title, introduction, and body text to the same column edges. Fit technical images within that column and preserve their aspect ratios.

## Article structure

1. Open with a concise project title and a short introduction that states what the project does and your role when relevant. When the start date is known, place it below the title. For a project with a known end date, show the range. Mark each date with a `time` element and use its known precision.
2. List the tools and skills used, then add the primary project link when one exists. Name its destination, such as “Project story on Devpost.”
3. Show one captioned lead image from the project. Use screenshots, photos, or drawings that help the reader understand the work. Preserve their aspect ratios so details stay visible.
4. Organize the write-up under descriptive level-two headings. Give dated development entries level-three headings under a single development log. Keep figures near the text they illustrate, with concise captions and alternative text that describes what the image shows.
5. End the write-up with “Engineering challenges,” followed by references when there are any.
6. Close with the links to all projects and the next project. Use a subtle rule to separate navigation from the article.

For longer articles, pass an `outline` of section IDs and labels. It adds a sticky “On this page” list beside the article on viewports at least 920 px wide and stays hidden on narrower ones. The ECG, locker, and MePad articles use it.

## Implementation

Use `ProjectArticle` and `ProjectFigure` from [`app/projects/project-article.tsx`](app/projects/project-article.tsx). `ProjectArticle` renders the header, tools and skills, lead image, engineering challenges, references, and closing navigation. Define the other sections in each route. Use the theme and spacing variables in [`app/globals.css`](app/globals.css). Check new articles on a narrow viewport, in both themes, and in at least one other language.

### Adding a project

1. Put the original images in `app/project-assets/` and add their filenames to [`scripts/optimize-images.mjs`](scripts/optimize-images.mjs). Add the thumbnail source to the second list to create its 420 px and 840 px versions. Run `npm run images`.
2. Add the project to `projectBySlug` in [`app/project-data.ts`](app/project-data.ts) with its title, description, caption, dates, and thumbnail. Its position sets the order of the Projects page and the next-project links.
3. Create `app/projects/<slug>/page.tsx` with the same slug.
4. To feature it on the home page, add it to `featuredProjects` in [`app/page.tsx`](app/page.tsx).
5. Add translations for the new text.

Search picks up the page automatically.

### Translating text

Wrap visible text in `Text` and dates in `LocalDate`, both from [`app/language.tsx`](app/language.tsx). For a sentence containing a link, use `LinkedText` with an ID, and put `{link}` where the link belongs in each translation.

In [`app/translations.json`](app/translations.json), use the exact English text (or the `LinkedText` ID) as the key. List the translations in this order: Simplified Chinese, Traditional Chinese, Japanese, Korean, Thai. Editing the English text changes its key, so update the JSON at the same time or the other languages will fall back to English.
