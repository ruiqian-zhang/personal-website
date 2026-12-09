import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildStargazer } from "./build-stargazer.mjs";

const site = fileURLToPath(new URL("../", import.meta.url));
const source = path.resolve(site, "..", "mission-control");
const vite = path.join(source, "node_modules", "vite", "bin", "vite.js");

if (!existsSync(vite)) {
  console.log("Project Stargazer preview skipped. The sibling mission-control checkout needs its Vite dependencies installed.");
} else {
  await buildStargazer(source, path.join(site, "public", "stargazer"));
}
