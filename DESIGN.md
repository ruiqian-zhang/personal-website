# Project articles

The project articles use the site’s existing light and dark palettes, PP Kyoto headings, and sans-serif body text. Center each article in the site’s 660 px reading column with responsive gutters. Align the title, introduction, and body text to the same column edges. Fit technical images within that column and preserve their aspect ratios.

## Article structure

1. Open with a concise project title and a short introduction that states what the project does and your role when relevant. When the start date is known, place it below the title. For a project with a known end date, show the range. Mark each date with a `time` element and use its known precision.
2. Add the primary project link when one exists. Name its destination, such as “Project story on Devpost.”
3. Show one captioned lead image from the project. Use screenshots, photos, or drawings that help the reader understand the work. Preserve their aspect ratios so details stay visible.
4. Organize the write-up under descriptive level-two headings. Give dated development entries level-three headings under a single development log. Keep figures near the text they illustrate, with concise captions and alternative text that describes what the image shows.
5. Close with the links to all projects and the next project. Use a subtle rule to separate navigation from the article.

## Implementation

Use `ProjectArticle` and `ProjectFigure` from [`app/projects/project-article.tsx`](app/projects/project-article.tsx). Keep the shared title and start date in [`app/project-data.ts`](app/project-data.ts), and define page-specific sections in each route. Use the theme and spacing variables in [`app/globals.css`](app/globals.css). Check new articles on a narrow viewport and in both themes.
