import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { configureArchive } from "./stargazer-archive.mjs";

export async function buildStargazer(source, outDir) {
  const require = createRequire(path.join(source, "package.json"));
  const { build } = await import(pathToFileURL(require.resolve("vite")).href);
  const app = path.join(source, "src", "App.jsx");

  await build({
    root: source,
    base: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/stargazer/`,
    configLoader: "runner",
    build: { outDir },
    plugins: [{
      name: "stargazer-archive",
      enforce: "pre",
      transform(code, id) {
        if (path.normalize(id) === app) return configureArchive(code);
      },
    }],
  });
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [, , source, outDir] = process.argv;
  if (!source || !outDir) throw new Error("Pass the Mission Control source directory and output directory.");
  await buildStargazer(path.resolve(source), path.resolve(outDir));
}
