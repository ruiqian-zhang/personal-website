## Repository preference

Make website changes in `C:\Users\mckra\GitHub\personal-website` by default. This is the primary website repository. `C:\Users\mckra\GitHub\website2.0` is for prototypes; use it only when the user explicitly requests prototype work.

That folder is separate from this repository's `website2.0` branch, which is the default branch and deploys to ruiqian.dev on every push. `main` holds the previous site.

## Project documentation

- `README.md`: commands, repository layout, deployment, Project Stargazer, and unpublished work.
- `DESIGN.md`: project article structure, adding a project, and translations.

Update the relevant file when a change affects what it describes. Before pushing, run `npm run typecheck`, `node --test tests/*.test.mjs`, and `npm run build`. The build rewrites the import paths in `next-env.d.ts`; leave that change out of commits.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
